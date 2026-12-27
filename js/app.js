// Free PDF Signer - fill and sign PDF files in your browser.
// Copyright (C) 2026 Mirco Solato
//
// This program is free software: you can redistribute it and/or modify it under the terms of the
// GNU Affero General Public License as published by the Free Software Foundation, either version 3
// of the License, or (at your option) any later version. See the LICENSE file.

import * as pdfjsLib from '../vendor/pdf.min.mjs';
import { t, applyI18n, toggleLang, getLang } from './i18n.js';
import { APP_VERSION, checkForUpdates, scheduleWeeklyCheck } from './update.js';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', import.meta.url).href;

const $ = id => document.getElementById(id);
const LINE_HEIGHT = 1.2;      // must match .anno.text in the stylesheet
const BASELINE = 0.946;       // baseline offset of the first line, in font sizes (Helvetica/Arial)
const SIG_KEY = 'fps.signatures';
const SIG_DEFAULT_WIDTH = 160; // PDF points

const state = {
  pdf: null,
  bytes: null,
  fileName: 'document.pdf',
  scale: 1.25,
  pages: [],
  annos: [],
  selected: null,
  tool: 'select',
  pendingSig: null,
  dirty: false
};

const viewer = $('viewer');
const pagesEl = $('pages');
let nextId = 1;
let observer = null;

// ---------------------------------------------------------------- helpers

let toastTimer = 0;
function toast(msg, isError) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.toggle('error', !!isError);
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, isError ? 6000 : 4000);
}

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
}

// ---------------------------------------------------------------- document

async function openFile(file) {
  if (!file) return;
  if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) { toast(t('errNotPdf'), true); return; }
  if (state.dirty && !confirm(t('unsaved'))) return;
  let pdf, bytes;
  try {
    bytes = new Uint8Array(await file.arrayBuffer());
    pdf = await pdfjsLib.getDocument({ data: bytes.slice() }).promise;
  } catch (e) {
    console.error(e);
    toast(t('errOpen'), true);
    return;
  }
  if (state.pdf) state.pdf.destroy();
  state.pdf = pdf;
  state.bytes = bytes;
  state.fileName = file.name;
  state.annos = [];
  state.selected = null;
  state.dirty = false;
  state.pages = [];
  pagesEl.textContent = '';
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(entries => {
    for (const en of entries) {
      const p = state.pages[Number(en.target.dataset.index)];
      if (!p) continue;
      p.visible = en.isIntersecting;
      if (p.visible) renderPage(p);
    }
  }, { root: viewer, rootMargin: '400px' });

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const vp1 = page.getViewport({ scale: 1 });
    const el = document.createElement('div');
    el.className = 'page';
    el.dataset.index = String(i - 1);
    const canvas = document.createElement('canvas');
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    el.append(canvas, overlay);
    pagesEl.append(el);
    const p = { num: i, page, vp1, el, canvas, overlay, task: null, renderedScale: 0, visible: false };
    overlay.addEventListener('click', e => onOverlayClick(e, p));
    state.pages.push(p);
  }
  const first = state.pages[0];
  if (first) state.scale = clamp((viewer.clientWidth - 40) / first.vp1.width, 0.5, 1.5);
  document.body.classList.add('has-doc');
  document.title = file.name + ' - Free PDF Signer';
  setTool('select');
  layout();
  viewer.scrollTop = 0;
}

function layout() {
  $('zoomLabel').textContent = Math.round(state.scale * 100) + '%';
  for (const p of state.pages) {
    p.el.style.width = p.vp1.width * state.scale + 'px';
    p.el.style.height = p.vp1.height * state.scale + 'px';
    observer.unobserve(p.el);
    observer.observe(p.el);
  }
  for (const a of state.annos) position(a);
}

async function renderPage(p) {
  const target = state.scale;
  if (p.renderedScale === target) return;
  if (p.task) p.task.cancel();
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  let vp = p.page.getViewport({ scale: target * dpr });
  const maxPixels = 12e6;
  if (vp.width * vp.height > maxPixels) {
    vp = p.page.getViewport({ scale: target * dpr * Math.sqrt(maxPixels / (vp.width * vp.height)) });
  }
  const canvas = document.createElement('canvas');
  canvas.width = Math.floor(vp.width);
  canvas.height = Math.floor(vp.height);
  const task = p.page.render({ canvasContext: canvas.getContext('2d'), viewport: vp });
  p.task = task;
  try { await task.promise; } catch (e) { return; }
  if (p.task !== task) return;
  p.task = null;
  p.canvas.replaceWith(canvas);
  p.canvas = canvas;
  p.renderedScale = target;
}

function setZoom(factor) {
  if (!state.pdf) return;
  state.scale = clamp(state.scale * factor, 0.4, 4);
  layout();
}

// ---------------------------------------------------------------- tools

function setTool(tool, sig) {
  state.tool = tool;
  state.pendingSig = tool === 'place' ? sig : null;
  document.body.dataset.tool = tool;
  document.querySelectorAll('.tool').forEach(b => b.classList.toggle('active', b.dataset.tool === tool));
  const hints = { text: 'hintText', check: 'hintCheck', date: 'hintDate', place: 'hintPlace' };
  const hint = $('hint');
  hint.hidden = !hints[tool];
  if (hints[tool]) hint.textContent = t(hints[tool]);
}

function onOverlayClick(e, p) {
  if (e.target !== p.overlay) return;
  const rect = p.overlay.getBoundingClientRect();
  const x = (e.clientX - rect.left) / state.scale;
  const y = (e.clientY - rect.top) / state.scale;
  const size = clamp(Number($('fontSize').value) || 12, 6, 96);
  const color = $('fontColor').value;

  if (state.tool === 'text') {
    const a = addAnno({ type: 'text', page: p.num, x, y: y - size * 0.6, text: '', size, color });
    setTool('select');
    select(a);
    startEdit(a);
  } else if (state.tool === 'check' || state.tool === 'date') {
    const isCheck = state.tool === 'check';
    const text = isCheck ? '✓' : new Date().toLocaleDateString(getLang() === 'it' ? 'it-IT' : undefined);
    const a = addAnno({ type: 'text', page: p.num, x: x - (isCheck ? size * 0.4 : 0), y: y - size * 0.6, text, size, color });
    setTool('select');
    select(a);
  } else if (state.tool === 'place' && state.pendingSig) {
    const sig = state.pendingSig;
    const w = Math.min(SIG_DEFAULT_WIDTH, p.vp1.width * 0.6);
    const h = w * sig.h / sig.w;
    const a = addAnno({ type: 'image', page: p.num, x: x - w / 2, y: y - h / 2, w, h, dataUrl: sig.dataUrl });
    setTool('select');
    select(a);
  } else {
    select(null);
  }
}

// ---------------------------------------------------------------- annotations

function addAnno(a) {
  a.id = nextId++;
  const p = state.pages[a.page - 1];
  const el = document.createElement('div');
  a.el = el;
  if (a.type === 'text') {
    el.className = 'anno text';
    const txt = document.createElement('span');
    txt.className = 'txt';
    txt.textContent = a.text;
    txt.spellcheck = false;
    el.append(txt);
    a.txt = txt;
    txt.addEventListener('input', () => { a.text = readText(txt); state.dirty = true; });
    txt.addEventListener('blur', () => endEdit(a));
    txt.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); document.execCommand('insertLineBreak'); }
      if (e.key === 'Escape') { e.preventDefault(); txt.blur(); }
      e.stopPropagation();
    });
    txt.addEventListener('paste', e => {
      e.preventDefault();
      const s = (e.clipboardData || window.clipboardData).getData('text');
      document.execCommand('insertText', false, s);
    });
    el.addEventListener('dblclick', () => startEdit(a));
  } else {
    el.className = 'anno img';
    const img = document.createElement('img');
    img.src = a.dataUrl;
    img.alt = '';
    img.draggable = false;
    const handle = document.createElement('div');
    handle.className = 'handle';
    handle.addEventListener('pointerdown', e => startDrag(e, a, 'resize'));
    el.append(img, handle);
  }
  el.addEventListener('pointerdown', e => {
    if (a.editing || e.target.classList.contains('handle')) return;
    startDrag(e, a, 'move');
  });
  p.overlay.append(el);
  state.annos.push(a);
  state.dirty = true;
  position(a);
  clampInside(a);
  return a;
}

function readText(txt) {
  return txt.innerText.replace(/\r/g, '').replace(/ /g, ' ').replace(/\n+$/, '');
}

function annoSize(a) {
  if (a.type === 'image') return [a.w, a.h];
  return [a.el.offsetWidth / state.scale, a.el.offsetHeight / state.scale];
}

function clampInside(a) {
  const p = state.pages[a.page - 1];
  const [w, h] = annoSize(a);
  a.x = clamp(a.x, 0, Math.max(0, p.vp1.width - w));
  a.y = clamp(a.y, 0, Math.max(0, p.vp1.height - h));
  position(a);
}

function position(a) {
  const s = state.scale;
  a.el.style.left = a.x * s + 'px';
  a.el.style.top = a.y * s + 'px';
  if (a.type === 'text') {
    a.el.style.fontSize = a.size * s + 'px';
    a.el.style.color = a.color;
  } else {
    a.el.style.width = a.w * s + 'px';
    a.el.style.height = a.h * s + 'px';
  }
}

function select(a) {
  if (state.selected && state.selected !== a) state.selected.el.classList.remove('selected');
  state.selected = a;
  $('btnDelete').disabled = !a;
  if (!a) return;
  a.el.classList.add('selected');
  if (a.type === 'text') {
    $('fontSize').value = a.size;
    $('fontColor').value = a.color;
  }
}

function removeAnno(a) {
  if (!a) return;
  a.el.remove();
  state.annos = state.annos.filter(x => x !== a);
  if (state.selected === a) select(null);
  state.dirty = true;
}

function startEdit(a) {
  if (a.type !== 'text' || a.editing) return;
  a.editing = true;
  a.el.classList.add('editing');
  a.txt.contentEditable = 'true';
  a.txt.focus();
  const sel = window.getSelection();
  sel.selectAllChildren(a.txt);
  sel.collapseToEnd();
}

function endEdit(a) {
  if (!a.editing) return;
  a.editing = false;
  a.el.classList.remove('editing');
  a.txt.contentEditable = 'false';
  a.text = readText(a.txt);
  if (!a.text.trim()) { removeAnno(a); return; }
  a.txt.textContent = a.text;
  clampInside(a);
}

function startDrag(e, a, mode) {
  if (e.button > 0) return;
  e.preventDefault();
  e.stopPropagation();
  const active = document.activeElement;
  if (active && active.isContentEditable) active.blur();
  const wasSelected = state.selected === a;
  select(a);
  const target = e.currentTarget;
  const p = state.pages[a.page - 1];
  const sx = e.clientX, sy = e.clientY;
  const ox = a.x, oy = a.y, ow = a.w, oh = a.h;
  let moved = false;
  try { target.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }

  const onMove = ev => {
    const dx = (ev.clientX - sx) / state.scale;
    const dy = (ev.clientY - sy) / state.scale;
    if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 4) return;
    moved = true;
    if (mode === 'move') {
      const [w, h] = annoSize(a);
      a.x = clamp(ox + dx, 0, Math.max(0, p.vp1.width - w));
      a.y = clamp(oy + dy, 0, Math.max(0, p.vp1.height - h));
    } else {
      const w = clamp(ow + dx, 16, p.vp1.width - a.x);
      a.w = w;
      a.h = w * oh / ow;
    }
    state.dirty = true;
    position(a);
  };
  const onUp = () => {
    target.removeEventListener('pointermove', onMove);
    target.removeEventListener('pointerup', onUp);
    target.removeEventListener('pointercancel', onUp);
    // A second tap on an already selected text opens it for editing (touch friendly).
    if (!moved && wasSelected && mode === 'move' && a.type === 'text') startEdit(a);
  };
  target.addEventListener('pointermove', onMove);
  target.addEventListener('pointerup', onUp);
  target.addEventListener('pointercancel', onUp);
}

// ---------------------------------------------------------------- save

function rasterizeText(a) {
  const k = 4;
  const [w, h] = annoSize(a);
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w * k);
  canvas.height = Math.ceil(h * k);
  const ctx = canvas.getContext('2d');
  ctx.font = `${a.size * k}px Helvetica, Arial, sans-serif`;
  ctx.fillStyle = a.color;
  ctx.textBaseline = 'alphabetic';
  a.text.split('\n').forEach((line, i) => ctx.fillText(line, 0, (i * LINE_HEIGHT + BASELINE) * a.size * k));
  return { dataUrl: canvas.toDataURL('image/png'), w, h };
}

async function savePdf() {
  if (!state.pdf) return;
  const active = document.activeElement;
  if (active && active.isContentEditable) active.blur();
  const { PDFDocument, StandardFonts, rgb, degrees } = window.PDFLib;
  try {
    const doc = await PDFDocument.load(state.bytes);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const images = new Map();
    const embed = async dataUrl => {
      if (!images.has(dataUrl)) images.set(dataUrl, await doc.embedPng(dataUrl));
      return images.get(dataUrl);
    };
    const drawImage = async (a, dataUrl, w, h) => {
      const p = state.pages[a.page - 1];
      const [x, y] = p.vp1.convertToPdfPoint(a.x, a.y + h);
      doc.getPage(a.page - 1).drawImage(await embed(dataUrl), {
        x, y, width: w, height: h, rotate: degrees(p.vp1.rotation)
      });
    };

    for (const a of state.annos) {
      const p = state.pages[a.page - 1];
      if (a.type === 'image') { await drawImage(a, a.dataUrl, a.w, a.h); continue; }
      if (!a.text.trim()) continue;
      const lines = a.text.split('\n');
      let encodable = true;
      try { lines.forEach(l => font.encodeText(l)); } catch (e) { encodable = false; }
      if (!encodable) {
        // Characters outside the standard PDF font: embed the text as a sharp image instead.
        const r = rasterizeText(a);
        await drawImage(a, r.dataUrl, r.w, r.h);
        continue;
      }
      const [r, g, b] = hexToRgb(a.color);
      lines.forEach((line, i) => {
        if (!line) return;
        const [x, y] = p.vp1.convertToPdfPoint(a.x, a.y + (i * LINE_HEIGHT + BASELINE) * a.size);
        doc.getPage(a.page - 1).drawText(line, {
          x, y, size: a.size, font, color: rgb(r, g, b), rotate: degrees(p.vp1.rotation)
        });
      });
    }

    const out = await doc.save();
    const url = URL.createObjectURL(new Blob([out], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = state.fileName.replace(/\.pdf$/i, '') + t('signedSuffix') + '.pdf';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    state.dirty = false;
    toast(t('saved'));
  } catch (e) {
    console.error(e);
    toast(t('errSave'), true);
  }
}

// ---------------------------------------------------------------- signatures

let signatures = [];
try { signatures = JSON.parse(localStorage.getItem(SIG_KEY)) || []; } catch (e) { signatures = []; }

function persistSignatures() {
  try { localStorage.setItem(SIG_KEY, JSON.stringify(signatures)); return true; } catch (e) { return false; }
}

function renderSigList() {
  const list = $('sigList');
  list.textContent = '';
  $('sigEmpty').hidden = signatures.length > 0;
  for (const sig of signatures) {
    const item = document.createElement('div');
    item.className = 'sig-item';
    item.tabIndex = 0;
    const img = document.createElement('img');
    img.src = sig.dataUrl;
    img.alt = sig.name;
    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = sig.name;
    const del = document.createElement('button');
    del.className = 'del';
    del.type = 'button';
    del.textContent = '✕';
    del.title = t('delete');
    del.addEventListener('click', e => {
      e.stopPropagation();
      if (!confirm(t('confirmDelSig'))) return;
      signatures = signatures.filter(s => s !== sig);
      persistSignatures();
      renderSigList();
    });
    const use = () => useSignature(sig);
    item.addEventListener('click', use);
    item.addEventListener('keydown', e => { if (e.key === 'Enter') use(); });
    item.append(img, name, del);
    list.append(item);
  }
}

function useSignature(sig) {
  $('sigDialog').close();
  if (state.pdf) setTool('place', sig);
}

// --- draw tab
const drawCanvas = $('drawCanvas');
let drawDirty = false;

function sizeCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  return dpr;
}

function resetDraw() {
  sizeCanvas(drawCanvas);
  drawDirty = false;
}

drawCanvas.addEventListener('pointerdown', e => {
  e.preventDefault();
  const ctx = drawCanvas.getContext('2d');
  const rect = drawCanvas.getBoundingClientRect();
  const k = drawCanvas.width / rect.width;
  const pt = ev => [(ev.clientX - rect.left) * k, (ev.clientY - rect.top) * k];
  ctx.strokeStyle = ctx.fillStyle = $('penColor').value;
  ctx.lineWidth = 2.4 * k;
  ctx.lineCap = ctx.lineJoin = 'round';
  let [lx, ly] = pt(e);
  let [mx, my] = [lx, ly];
  ctx.beginPath();
  ctx.arc(lx, ly, ctx.lineWidth / 2, 0, Math.PI * 2);
  ctx.fill();
  drawDirty = true;
  try { drawCanvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  const onMove = ev => {
    const [x, y] = pt(ev);
    const nx = (lx + x) / 2, ny = (ly + y) / 2;
    ctx.beginPath();
    ctx.moveTo(mx, my);
    ctx.quadraticCurveTo(lx, ly, nx, ny);
    ctx.stroke();
    [lx, ly, mx, my] = [x, y, nx, ny];
  };
  const onUp = () => {
    drawCanvas.removeEventListener('pointermove', onMove);
    drawCanvas.removeEventListener('pointerup', onUp);
    drawCanvas.removeEventListener('pointercancel', onUp);
  };
  drawCanvas.addEventListener('pointermove', onMove);
  drawCanvas.addEventListener('pointerup', onUp);
  drawCanvas.addEventListener('pointercancel', onUp);
});

// --- type tab
function makeTypedCanvas() {
  const text = $('typeText').value.trim();
  if (!text) return null;
  const opt = $('typeFont').selectedOptions[0];
  const px = 120;
  const font = `${opt.dataset.italic ? 'italic ' : ''}${px}px ${opt.value}`;
  const canvas = document.createElement('canvas');
  let ctx = canvas.getContext('2d');
  ctx.font = font;
  canvas.width = Math.ceil(ctx.measureText(text).width + px * 1.2);
  canvas.height = px * 2.4;
  ctx = canvas.getContext('2d');
  ctx.font = font;
  ctx.fillStyle = $('typeColor').value;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, px * 0.6, px * 1.5);
  return canvas;
}

// --- image tab
let imgCanvas = null;
let imgSource = null;

function processImage() {
  if (!imgSource) return;
  const max = 1000;
  const k = Math.min(1, max / Math.max(imgSource.naturalWidth, imgSource.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(imgSource.naturalWidth * k));
  canvas.height = Math.max(1, Math.round(imgSource.naturalHeight * k));
  const ctx = canvas.getContext('2d');
  ctx.drawImage(imgSource, 0, 0, canvas.width, canvas.height);
  if ($('imgRemoveBg').checked) {
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = data.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1000;
      if (lum > 225) d[i + 3] = 0;
      else if (lum > 160) d[i + 3] = Math.round(d[i + 3] * (225 - lum) / 65);
    }
    ctx.putImageData(data, 0, 0);
  }
  imgCanvas = canvas;
  drawFit($('imgPreview'), canvas);
}

function drawFit(preview, src) {
  sizeCanvas(preview);
  if (!src) return;
  const ctx = preview.getContext('2d');
  const k = Math.min(preview.width / src.width, preview.height / src.height, 1) * 0.92;
  const w = src.width * k, h = src.height * k;
  ctx.drawImage(src, (preview.width - w) / 2, (preview.height - h) / 2, w, h);
}

// Crops the transparent border and returns a PNG data URL with its size, or null when empty.
function trimToPng(src) {
  const ctx = src.getContext('2d');
  const { width, height } = src;
  const d = ctx.getImageData(0, 0, width, height).data;
  let x0 = width, y0 = height, x1 = -1, y1 = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (d[(y * width + x) * 4 + 3] > 10) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) return null;
  const pad = 4;
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad);
  x1 = Math.min(width - 1, x1 + pad); y1 = Math.min(height - 1, y1 + pad);
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const k = Math.min(1, 900 / cw);
  const out = document.createElement('canvas');
  out.width = Math.max(1, Math.round(cw * k));
  out.height = Math.max(1, Math.round(ch * k));
  out.getContext('2d').drawImage(src, x0, y0, cw, ch, 0, 0, out.width, out.height);
  return { dataUrl: out.toDataURL('image/png'), w: out.width, h: out.height };
}

let activeTab = 'draw';
function setTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  ['draw', 'type', 'image'].forEach(n => { $('pane-' + n).hidden = n !== tab; });
  if (tab === 'draw') resetDraw();
  if (tab === 'type') drawFit($('typePreview'), makeTypedCanvas());
  if (tab === 'image') drawFit($('imgPreview'), imgCanvas);
}

function openSigDialog() {
  renderSigList();
  $('sigDialog').showModal();
  setTab(activeTab);
}

function saveSignature() {
  let src = null;
  if (activeTab === 'draw') src = drawDirty ? drawCanvas : null;
  else if (activeTab === 'type') src = makeTypedCanvas();
  else src = imgCanvas;
  const png = src && trimToPng(src);
  if (!png) { toast(t('errSigEmpty'), true); return; }
  const sig = {
    id: Date.now(),
    name: $('sigName').value.trim() || `${t('signature')} ${signatures.length + 1}`,
    dataUrl: png.dataUrl, w: png.w, h: png.h
  };
  signatures.push(sig);
  if (!persistSignatures()) toast(t('errStorage'), true); else toast(t('sigStored'));
  $('sigName').value = '';
  resetDraw();
  renderSigList();
  if (state.pdf) useSignature(sig);
}

// ---------------------------------------------------------------- wiring

applyI18n();

$('btnOpen').addEventListener('click', () => $('fileInput').click());
$('btnOpen2').addEventListener('click', () => $('fileInput').click());
$('fileInput').addEventListener('change', e => { openFile(e.target.files[0]); e.target.value = ''; });
$('btnSave').addEventListener('click', savePdf);
$('btnSign').addEventListener('click', openSigDialog);
$('btnDelete').addEventListener('click', () => removeAnno(state.selected));
$('zoomIn').addEventListener('click', () => setZoom(1.2));
$('zoomOut').addEventListener('click', () => setZoom(1 / 1.2));
$('btnLang').addEventListener('click', () => { toggleLang(); setTool(state.tool, state.pendingSig); renderSigList(); });
document.querySelectorAll('.tool').forEach(b => b.addEventListener('click', () => setTool(b.dataset.tool)));

$('fontSize').addEventListener('input', e => {
  const a = state.selected;
  const v = Number(e.target.value);
  if (a && a.type === 'text' && v >= 6 && v <= 96) { a.size = v; state.dirty = true; clampInside(a); }
});
$('fontColor').addEventListener('input', e => {
  const a = state.selected;
  if (a && a.type === 'text') { a.color = e.target.value; state.dirty = true; position(a); }
});

document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
$('drawClear').addEventListener('click', resetDraw);
['typeText', 'typeFont', 'typeColor'].forEach(id =>
  $(id).addEventListener('input', () => drawFit($('typePreview'), makeTypedCanvas())));
$('imgRemoveBg').addEventListener('change', processImage);
$('imgFile').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => { imgSource = img; processImage(); URL.revokeObjectURL(url); };
  img.onerror = () => { URL.revokeObjectURL(url); toast(t('errSigEmpty'), true); };
  img.src = url;
});
$('sigSave').addEventListener('click', saveSignature);

document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'select' || tag === 'textarea' || e.target.isContentEditable) return;
  if ($('sigDialog').open) return;
  if ((e.key === 'Delete' || e.key === 'Backspace') && state.selected) { e.preventDefault(); removeAnno(state.selected); }
  if (e.key === 'Escape') { setTool('select'); select(null); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); savePdf(); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'o') { e.preventDefault(); $('fileInput').click(); }
});

viewer.addEventListener('dragover', e => { e.preventDefault(); viewer.classList.add('dragover'); });
viewer.addEventListener('dragleave', () => viewer.classList.remove('dragover'));
viewer.addEventListener('drop', e => {
  e.preventDefault();
  viewer.classList.remove('dragover');
  openFile(e.dataTransfer.files[0]);
});

window.addEventListener('beforeunload', e => {
  if (state.dirty && state.annos.length) { e.preventDefault(); e.returnValue = ''; }
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* offline support is optional */ });
}

const updateOptions = { isDirty: () => state.dirty && state.annos.length > 0, notify: toast };
$('appVersion').textContent = 'v' + APP_VERSION;
$('btnUpdate').addEventListener('click', () => checkForUpdates({ ...updateOptions, manual: true }));
scheduleWeeklyCheck(updateOptions);

// Small hook used by automated checks.
window.__fps = { state, openFile, savePdf };
