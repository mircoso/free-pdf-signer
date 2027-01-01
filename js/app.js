// Free PDF Signer - fill and sign PDF files in your browser.
// Copyright (C) 2026 Mirco Solato
//
// This program is free software: you can redistribute it and/or modify it under the terms of the
// GNU Affero General Public License as published by the Free Software Foundation, either version 3
// of the License, or (at your option) any later version. See the LICENSE file.

import * as pdfjsLib from '../vendor/pdf.min.mjs';
import { t, getLocale, initLangMenu } from './i18n.js';
import { APP_VERSION, checkForUpdates, scheduleWeeklyCheck } from './update.js';
import { countVisit, countEvent } from './stats.js';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', import.meta.url).href;

const $ = id => document.getElementById(id);
const LINE_HEIGHT = 1.2;      // must match .anno.text in the stylesheet
const BASELINE = 0.946;       // baseline offset of the first line, in font sizes (Helvetica/Arial)
const SIG_KEY = 'fps.signatures';
const SIG_DEFAULT_WIDTH = 160; // PDF points
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 4;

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
  dirty: false,
  fields: [],              // form widgets of the PDF, shown as HTML controls
  formValues: new Map(),   // field name -> value
  formDirty: new Set()     // names of the fields changed by the user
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
  state.fields = [];
  state.formValues = new Map();
  state.formDirty = new Set();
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
    await buildFields(p);
  }
  const first = state.pages[0];
  if (first) state.scale = clamp((viewer.clientWidth - 40) / first.vp1.width, 0.5, 1.5);
  document.body.classList.add('has-doc');
  document.title = file.name + ' - Free PDF Signer';
  setTool('select');
  layout();
  viewer.scrollTop = 0;
}

function closePdf() {
  if (!state.pdf) return;
  if (state.dirty && !confirm(t('unsavedClose'))) return;
  if (observer) observer.disconnect();
  state.pdf.destroy();
  state.pdf = null;
  state.bytes = null;
  state.pages = [];
  state.annos = [];
  state.fields = [];
  state.formValues = new Map();
  state.formDirty = new Set();
  state.dirty = false;
  pagesEl.textContent = '';
  select(null);
  setTool('select');
  document.body.classList.remove('has-doc');
  document.title = 'Free PDF Signer';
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
  for (const f of state.fields) positionField(f);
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
  const task = p.page.render({
    canvasContext: canvas.getContext('2d'),
    viewport: vp,
    // Form fields are drawn as HTML controls on top of the page, not on the canvas.
    annotationMode: pdfjsLib.AnnotationMode.ENABLE_FORMS
  });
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
  // Keep the same point of the document in the middle of the window while zooming.
  const fx = (viewer.scrollLeft + viewer.clientWidth / 2) / viewer.scrollWidth;
  const fy = (viewer.scrollTop + viewer.clientHeight / 2) / viewer.scrollHeight;
  state.scale = clamp(state.scale * factor, MIN_ZOOM, MAX_ZOOM);
  layout();
  viewer.scrollLeft = fx * viewer.scrollWidth - viewer.clientWidth / 2;
  viewer.scrollTop = fy * viewer.scrollHeight - viewer.clientHeight / 2;
}

// Pinch with two fingers (phones, tablets) and Ctrl + wheel or trackpad pinch (computers).
let pinch = null;
const fingerDistance = touches => Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);

viewer.addEventListener('touchstart', e => {
  if (e.touches.length !== 2 || !state.pdf) return;
  const rect = pagesEl.getBoundingClientRect();
  const mx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
  const my = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
  pinch = { start: fingerDistance(e.touches), ratio: 1 };
  pagesEl.style.transformOrigin = mx + 'px ' + my + 'px';
}, { passive: true });

viewer.addEventListener('touchmove', e => {
  if (!pinch || e.touches.length !== 2) return;
  e.preventDefault(); // stop the browser from zooming the whole page
  pinch.ratio = clamp(fingerDistance(e.touches) / pinch.start, MIN_ZOOM / state.scale, MAX_ZOOM / state.scale);
  pagesEl.style.transform = 'scale(' + pinch.ratio + ')'; // cheap preview, pages are redrawn at the end
}, { passive: false });

const endPinch = e => {
  if (!pinch || e.touches.length >= 2) return;
  const ratio = pinch.ratio;
  pinch = null;
  pagesEl.style.transform = '';
  pagesEl.style.transformOrigin = '';
  if (Math.abs(ratio - 1) > 0.02) setZoom(ratio);
};
viewer.addEventListener('touchend', endPinch);
viewer.addEventListener('touchcancel', endPinch);

viewer.addEventListener('wheel', e => {
  if (!e.ctrlKey || !state.pdf) return;
  e.preventDefault();
  setZoom(e.deltaY < 0 ? 1.1 : 1 / 1.1);
}, { passive: false });

// ---------------------------------------------------------------- form fields

// Reads the form widgets of a page and shows each one as an editable HTML control.
async function buildFields(p) {
  let annots = [];
  try { annots = await p.page.getAnnotations({ intent: 'display' }); } catch (e) { return; }
  const layer = document.createElement('div');
  layer.className = 'form-layer';
  p.overlay.append(layer);

  for (const d of annots) {
    if (d.subtype !== 'Widget' || d.hidden || !d.fieldName || !d.rect) continue;
    const name = d.fieldName;
    let el, kind, initial;
    if (d.fieldType === 'Tx') {
      kind = 'text';
      el = document.createElement(d.multiLine ? 'textarea' : 'input');
      if (!d.multiLine) el.type = 'text';
      if (d.maxLen > 0) el.maxLength = d.maxLen;
      initial = typeof d.fieldValue === 'string' ? d.fieldValue : '';
    } else if (d.fieldType === 'Btn' && d.checkBox) {
      kind = 'check';
      el = document.createElement('input');
      el.type = 'checkbox';
      initial = !!d.fieldValue && d.fieldValue !== 'Off';
    } else if (d.fieldType === 'Btn' && d.radioButton) {
      kind = 'radio';
      el = document.createElement('input');
      el.type = 'radio';
      el.name = 'ff-' + name;
      el.value = d.buttonValue;
      initial = d.fieldValue && d.fieldValue !== 'Off' ? d.fieldValue : null;
    } else if (d.fieldType === 'Ch') {
      kind = 'choice';
      el = document.createElement('select');
      el.multiple = !!d.multiSelect;
      if (!d.combo) el.size = 2;
      const options = d.options || [];
      if (d.combo) el.append(new Option('', ''));
      for (const o of options) el.append(new Option(o.displayValue, o.displayValue));
      const raw = [].concat(d.fieldValue || []);
      initial = raw.map(v => (options.find(o => o.exportValue === v || o.displayValue === v) || {}).displayValue)
        .filter(v => v !== undefined);
    } else {
      continue; // push buttons and signature fields are left as they are
    }
    el.classList.add('ff');
    el.disabled = !!d.readOnly;
    el.title = d.alternativeText || name;
    el.setAttribute('aria-label', d.alternativeText || name);

    const [x1, y1, x2, y2] = p.vp1.convertToViewportRectangle(d.rect);
    const h = Math.abs(y2 - y1);
    const declared = d.defaultAppearanceData && d.defaultAppearanceData.fontSize;
    const field = {
      name, kind, el, page: p.num,
      x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h,
      multiLine: !!d.multiLine,
      // Some PDFs declare no size (automatic) or one that cannot fit the box: fall back to a readable one.
      fontSize: d.multiLine
        ? (declared && declared <= 14 ? declared : 10)
        : (declared && declared <= h * 0.85 ? declared : clamp(h * 0.62, 6, 12))
    };
    if (!state.formValues.has(name)) state.formValues.set(name, initial);
    const read = () => {
      if (kind === 'text') return el.value;
      if (kind === 'check') return el.checked;
      if (kind === 'radio') return el.value;
      return Array.from(el.selectedOptions).map(o => o.value).filter(v => v !== '');
    };
    el.addEventListener(kind === 'text' ? 'input' : 'change', () => {
      state.formValues.set(name, read());
      state.formDirty.add(name);
      state.dirty = true;
      // The same field can appear more than once in a document: keep the copies aligned.
      for (const other of state.fields) if (other.name === name && other !== field) showFieldValue(other);
    });
    layer.append(el);
    state.fields.push(field);
    showFieldValue(field);
    positionField(field);
  }
}

function showFieldValue(f) {
  const v = state.formValues.get(f.name);
  if (f.kind === 'text') f.el.value = v || '';
  else if (f.kind === 'check') f.el.checked = !!v;
  else if (f.kind === 'radio') f.el.checked = v === f.el.value;
  else for (const o of f.el.options) o.selected = (v || []).includes(o.value);
}

function positionField(f) {
  const s = state.scale;
  f.el.style.left = f.x * s + 'px';
  f.el.style.top = f.y * s + 'px';
  f.el.style.width = f.w * s + 'px';
  f.el.style.height = f.h * s + 'px';
  f.el.style.fontSize = f.fontSize * s + 'px';
}

// Writes the changed values into the real form fields of the PDF, so the result stays
// an editable form. Returns how many fields could not be written.
async function applyFormValues(doc, font, drawImage) {
  if (!state.formDirty.size) return 0;
  const L = window.PDFLib;
  let failed = 0;
  let form;
  try { form = doc.getForm(); } catch (e) { return state.formDirty.size; }
  for (const name of state.formDirty) {
    const v = state.formValues.get(name);
    try {
      const field = form.getField(name);
      if (field instanceof L.PDFTextField) {
        let encodable = true;
        try { font.encodeText(String(v || '').replace(/[\n\r\t]/g, '')); } catch (e) { encodable = false; }
        if (encodable) { field.setText(v || undefined); continue; }
        // Characters the standard PDF font cannot write: empty the field and paint the text over it.
        field.setText(undefined);
        for (const f of state.fields) {
          if (f.name !== name) continue;
          const k = 4;
          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(f.w * k);
          canvas.height = Math.ceil(f.h * k);
          const ctx = canvas.getContext('2d');
          ctx.font = `${f.fontSize * k}px Helvetica, Arial, sans-serif`;
          ctx.fillStyle = '#000';
          const lines = String(v).split('\n');
          const top = f.multiLine ? f.fontSize * 1.1 : f.h / 2 + f.fontSize * 0.35;
          lines.forEach((line, i) => ctx.fillText(line, 2 * k, (top + i * f.fontSize * 1.15) * k));
          await drawImage(f, canvas.toDataURL('image/png'), f.w, f.h);
        }
      } else if (field instanceof L.PDFCheckBox) {
        if (v) field.check(); else field.uncheck();
      } else if (field instanceof L.PDFRadioGroup) {
        if (!v) { field.clear(); continue; }
        // The viewer reports the internal state name of the chosen button, the writer wants its label.
        const options = field.getOptions();
        const states = field.acroField.getOnValues().map(n => n.decodeText());
        field.select(options.includes(v) ? v : options[states.indexOf(v)]);
      } else if (field instanceof L.PDFDropdown || field instanceof L.PDFOptionList) {
        if (v && v.length) field.select(v); else field.clear();
      } else {
        failed++;
      }
    } catch (e) {
      console.warn('Form field not written:', name, e);
      failed++;
    }
  }
  return failed;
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
    // The text tool stays active, so several texts can be added one after the other.
    const a = addAnno({ type: 'text', page: p.num, x, y: y - size * 0.6, text: '', size, color });
    select(a);
    startEdit(a);
  } else if (state.tool === 'check' || state.tool === 'date') {
    const isCheck = state.tool === 'check';
    const text = isCheck ? '✓' : new Date().toLocaleDateString(getLocale());
    const a = addAnno({ type: 'text', page: p.num, x: x - (isCheck ? size * 0.4 : 0), y: y - size * 0.6, text, size, color });
    if (!isCheck) setTool('select'); // check marks can be repeated too, the date is placed once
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
    txt.addEventListener('input', () => { a.text = readText(txt); state.dirty = true; placeProps(); });
    txt.addEventListener('blur', () => {
      if (usingProps && !readText(txt).trim()) return; // choosing the size before writing: keep the empty text
      endEdit(a);
    });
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
  if (a === state.selected) placeProps();
}

// The commands of the selected element float next to it: above, or below when there is no room.
let usingProps = false; // true while the last touch or click was on those commands
function placeProps() {
  const a = state.selected, bar = $('props');
  bar.hidden = !a;
  if (!a) return;
  const view = viewer.getBoundingClientRect(), r = a.el.getBoundingClientRect();
  const left = r.left - view.left + viewer.scrollLeft, top = r.top - view.top + viewer.scrollTop;
  const maxLeft = viewer.scrollLeft + viewer.clientWidth - bar.offsetWidth - 6;
  const above = top - bar.offsetHeight - 10;
  bar.style.left = Math.max(viewer.scrollLeft + 6, Math.min(left, maxLeft)) + 'px';
  bar.style.top = (above >= viewer.scrollTop + 4 ? above : top + r.height + 12) + 'px';
}

function select(a) {
  const prev = state.selected;
  state.selected = a;
  if (prev && prev !== a) {
    prev.el.classList.remove('selected');
    if (prev.editing && document.activeElement !== prev.txt) endEdit(prev); // left empty
  }
  if (a) {
    a.el.classList.add('selected');
    $('props').classList.toggle('for-text', a.type === 'text');
  }
  placeProps();
  if (!a) return;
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

// --- copy, paste, duplicate
let clipboard = null;

function copyAnno(a) {
  if (!a) return;
  if (a.editing) a.txt.blur();
  clipboard = a.type === 'text'
    ? { type: 'text', page: a.page, x: a.x, y: a.y, text: a.text, size: a.size, color: a.color }
    : { type: 'image', page: a.page, x: a.x, y: a.y, w: a.w, h: a.h, dataUrl: a.dataUrl };
}

// The page that fills the middle of the window.
function visiblePage() {
  const view = viewer.getBoundingClientRect();
  const mid = view.top + view.height / 2;
  let best = null, bestDistance = Infinity;
  for (const p of state.pages) {
    const r = p.el.getBoundingClientRect();
    const d = mid < r.top ? r.top - mid : mid > r.bottom ? mid - r.bottom : 0;
    if (d < bestDistance) { best = p; bestDistance = d; }
  }
  return best;
}

// Pastes on the page in view: same position on another page, slightly shifted on the same one.
function pasteAnno() {
  if (!clipboard || !state.pdf || (clipboard.type === 'text' && !clipboard.text.trim())) return;
  const data = { ...clipboard };
  const p = visiblePage();
  if (p && p.num !== data.page) data.page = p.num;
  else { data.x += 12; data.y += 12; }
  const a = addAnno(data);
  setTool('select');
  select(a);
  copyAnno(a); // the next paste continues from this copy
}

function duplicateAnno() {
  if (!state.selected) return;
  copyAnno(state.selected);
  pasteAnno();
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

// Builds the final PDF (original pages + form values + everything added) and returns its bytes.
async function buildPdf() {
  const active = document.activeElement;
  if (active && active.isContentEditable) active.blur();
  const { PDFDocument, StandardFonts, rgb, degrees } = window.PDFLib;
  {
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

    const failedFields = await applyFormValues(doc, font, drawImage);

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

    return { out: await doc.save(), failedFields };
  }
}

async function savePdf() {
  if (!state.pdf) return;
  try {
    const { out, failedFields } = await buildPdf();
    const url = URL.createObjectURL(new Blob([out], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = state.fileName.replace(/\.pdf$/i, '') + t('signedSuffix') + '.pdf';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    state.dirty = false;
    countEvent('save-pdf');
    inviteToDonate();
    if (failedFields) toast(t('errFields').replace('{n}', failedFields), true);
    else toast(t('saved'));
  } catch (e) {
    console.error(e);
    toast(t('errSave'), true);
  }
}

// ---------------------------------------------------------------- print

// The pages are printed as images of the final PDF, so that what comes out of the printer
// is exactly what "Save PDF" would write, on every browser (phones included).
let printing = false;

function clearPrint() {
  const root = $('printRoot');
  root.querySelectorAll('img').forEach(img => URL.revokeObjectURL(img.src));
  root.textContent = '';
  document.body.classList.remove('printing');
}

async function printPdf() {
  if (!state.pdf || printing) return;
  printing = true;
  toast(t('printPrep'));
  let pdf;
  try {
    const { out } = await buildPdf();
    pdf = await pdfjsLib.getDocument({ data: out }).promise;
    clearPrint();
    const root = $('printRoot');
    // Sharper for short documents, lighter on memory for long ones.
    const scale = pdf.numPages > 40 ? 1.5 : pdf.numPages > 12 ? 2 : 2.5;
    let landscape = false;
    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      const vp = page.getViewport({ scale });
      if (n === 1) landscape = vp.width > vp.height;
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport: vp, intent: 'print' }).promise;
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92));
      canvas.width = canvas.height = 0;
      const img = new Image();
      img.src = URL.createObjectURL(blob);
      await img.decode();
      const sheet = document.createElement('div');
      sheet.className = 'print-page';
      sheet.append(img);
      root.append(sheet);
    }
    $('printPageStyle').textContent = '@page { margin: 0; size: ' + (landscape ? 'landscape' : 'portrait') + '; }';
    document.body.classList.add('printing');
    $('toast').hidden = true;
    countEvent('print-pdf');
    window.print();
  } catch (e) {
    console.error(e);
    clearPrint();
    toast(t('errPrint'), true);
  } finally {
    if (pdf) pdf.destroy();
    printing = false;
  }
}

// Some browsers return from print() before the dialog closes: free the images only afterwards.
window.addEventListener('afterprint', () => setTimeout(clearPrint, 500));

// ---------------------------------------------------------------- donation invite

// Shown after a PDF has been saved, once a day at most, and never again if the user says so.
const DONATE_OFF = 'fps.donateOff';
const DONATE_LAST = 'fps.donateLast';
let donateTimer = 0;

function hideDonate() {
  clearTimeout(donateTimer);
  $('donate').hidden = true;
}

function inviteToDonate() {
  try {
    if (localStorage.getItem(DONATE_OFF)) return;
    if (Date.now() - (Number(localStorage.getItem(DONATE_LAST)) || 0) < 24 * 60 * 60 * 1000) return;
    localStorage.setItem(DONATE_LAST, String(Date.now()));
  } catch (e) { return; }
  $('donate').hidden = false;
  clearTimeout(donateTimer);
  donateTimer = setTimeout(hideDonate, 20000);
}

$('donateClose').addEventListener('click', hideDonate);
$('donateNever').addEventListener('click', () => {
  try { localStorage.setItem(DONATE_OFF, '1'); } catch (e) { /* ignore */ }
  hideDonate();
});
$('donateLink').addEventListener('click', () => { countEvent('donate-click'); hideDonate(); });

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

initLangMenu(() => { setTool(state.tool, state.pendingSig); renderSigList(); });

$('btnOpen').addEventListener('click', () => $('fileInput').click());
$('btnOpen2').addEventListener('click', () => $('fileInput').click());
$('fileInput').addEventListener('change', e => { openFile(e.target.files[0]); e.target.value = ''; });
$('btnSave').addEventListener('click', savePdf);
$('btnPrint').addEventListener('click', printPdf);
// Small screens: the less used commands are in a menu opened by the "more" button.
$('btnMore').addEventListener('click', e => {
  e.stopPropagation();
  const open = $('morePanel').classList.toggle('open');
  $('btnMore').setAttribute('aria-expanded', String(open));
});
// The menu closes after a choice; zoom and language are used in place.
document.addEventListener('click', e => {
  if ($('morePanel').contains(e.target) && (e.target === $('morePanel') || e.target.closest('.zoom-group, .lang'))) return;
  $('morePanel').classList.remove('open');
  $('btnMore').setAttribute('aria-expanded', 'false');
});
$('btnClose').addEventListener('click', closePdf);
$('btnSign').addEventListener('click', openSigDialog);
$('btnDelete').addEventListener('click', () => removeAnno(state.selected));
$('btnDuplicate').addEventListener('click', duplicateAnno);
$('zoomIn').addEventListener('click', () => setZoom(1.2));
$('zoomOut').addEventListener('click', () => setZoom(1 / 1.2));
// Pressing the active tool again leaves it.
document.querySelectorAll('.tool').forEach(b => b.addEventListener('click', () => setTool(state.tool === b.dataset.tool ? 'select' : b.dataset.tool)));

document.addEventListener('pointerdown', e => { usingProps = $('props').contains(e.target); }, true);
// The buttons do not take the focus: on phones the keyboard stays open while the text is being written.
$('props').addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
function stepSize(dir) {
  const v = Number($('fontSize').value) || 12;
  $('fontSize').value = clamp(v + dir * (v + dir > 24 ? 2 : 1), 6, 96);
  $('fontSize').dispatchEvent(new Event('input'));
}
$('sizeDown').addEventListener('click', () => stepSize(-1));
$('sizeUp').addEventListener('click', () => stepSize(1));
$('fontSize').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  e.preventDefault(); // otherwise the new line ends up in the text
  const a = state.selected;
  if (a && a.editing) a.txt.focus(); else e.target.blur();
});
new ResizeObserver(placeProps).observe(viewer);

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
  const cmd = (e.ctrlKey || e.metaKey) && e.key.toLowerCase();
  if (cmd === 'c' && state.selected) { e.preventDefault(); copyAnno(state.selected); }
  if (cmd === 'v' && clipboard) { e.preventDefault(); pasteAnno(); }
  if (cmd === 'd' && state.selected) { e.preventDefault(); duplicateAnno(); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); savePdf(); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p' && state.pdf) { e.preventDefault(); printPdf(); }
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
  if (state.dirty) { e.preventDefault(); e.returnValue = ''; }
});

// ---------------------------------------------------------------- install and file association

function showInfo(title, text) {
  $('infoTitle').textContent = title;
  $('infoText').textContent = text;
  $('infoDialog').showModal();
}

const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true ||
  document.referrer.startsWith('android-app://');
const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = /android/i.test(navigator.userAgent);
const TIP_KEY = 'fps.tipInstall';
let installEvent = null;

// Chrome, Edge and Android tell us when the app can be installed; iOS has no such signal.
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installEvent = e;
});

// Installs directly where the browser allows it, otherwise explains the steps for this device.
async function installApp() {
  if (!installEvent) {
    showInfo(t('installTitle'), t(isIos ? 'installIos' : isAndroid ? 'installAndroid' : 'installPc'));
    return;
  }
  const ev = installEvent;
  installEvent = null; // it can be used only once
  ev.prompt();
  await ev.userChoice;
}

function closeTip() {
  $('tip').hidden = true;
  try { localStorage.setItem(TIP_KEY, 'closed'); } catch (e) { /* ignore */ }
}

if (!standalone) {
  $('btnInstall').hidden = false;
  let closed = false;
  try { closed = localStorage.getItem(TIP_KEY) === 'closed'; } catch (e) { /* ignore */ }
  $(isIos || isAndroid ? 'tipPhone' : 'tipPc').hidden = false;
  $('tip').hidden = closed;
}
$('btnInstall').addEventListener('click', installApp);
$('tipHow').addEventListener('click', installApp);
$('tipClose').addEventListener('click', closeTip);

countVisit(standalone);

window.addEventListener('appinstalled', () => {
  countEvent('install');
  $('btnInstall').hidden = true;
  closeTip();
  // Where the system lets installed web apps open files, explain how to make this the PDF app.
  if ('launchQueue' in window) showInfo(t('assocTitle'), t('assocText'));
});

// A PDF opened from the file manager with "Open with" arrives here.
if ('launchQueue' in window) {
  window.launchQueue.setConsumer(async params => {
    if (params.files && params.files.length) openFile(await params.files[0].getFile());
  });
}

// A PDF shared to the app on Android is parked by the service worker and collected here.
if (new URLSearchParams(location.search).has('shared') && window.caches) {
  (async () => {
    try {
      const cache = await caches.open('fps-shared');
      const res = await cache.match('shared-pdf');
      history.replaceState(null, '', location.pathname);
      if (!res) return;
      const name = decodeURIComponent(res.headers.get('X-Name') || 'document.pdf');
      await cache.delete('shared-pdf');
      openFile(new File([await res.blob()], name, { type: 'application/pdf' }));
    } catch (e) { console.error(e); }
  })();
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* offline support is optional */ });
}

const updateOptions = { isDirty: () => state.dirty, notify: toast };
$('appVersion').textContent = 'v' + APP_VERSION;
$('btnUpdate').addEventListener('click', () => checkForUpdates({ ...updateOptions, manual: true }));
$('btnUpdate2').addEventListener('click', () => checkForUpdates({ ...updateOptions, manual: true }));
scheduleWeeklyCheck(updateOptions);

// Small hook used by automated checks.
window.__fps = { state, openFile, savePdf };
