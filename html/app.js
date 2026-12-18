'use strict';

const $ = (id) => document.getElementById(id);
const IN_GAME = typeof GetParentResourceName === 'function';
const RESOURCE = IN_GAME ? GetParentResourceName() : 'rs-crosshair';

const SHAPES = [
    'dot', 'square', 'plus', 'plusdot', 'x', 't', 'circle',
    'circledot', 'scope', 'chevron', 'diamond', 'brackets', 'heart', 'star',
    'triangle', 'squarering', 'dots4', 'dash',
];
const CATEGORY = {
    dot: 'dots', square: 'dots', dots4: 'dots',
    plus: 'crosses', plusdot: 'crosses', x: 'crosses', t: 'crosses', dash: 'crosses',
    circle: 'circles', circledot: 'circles', scope: 'circles',
};
const SLIDERS = [
    ['size', 'Size', 2, 40, 1],
    ['thickness', 'Thickness', 1, 8, 1],
    ['gap', 'Gap', 0, 20, 1],
    ['opacity', 'Opacity', 0.1, 1, 0.05],
    ['outline', 'Outline', 0, 3, 1],
    ['glow', 'Glow', 0, 20, 1],
    ['rotation', 'Rotation', 0, 90, 1],
];
const SWATCHES = [
    '#ffffff', '#00f0ff', '#2f8cff', '#39ff14', '#00ff66', '#ffd400',
    '#ff8a00', '#ff2b2b', '#ff2d95', '#ff4fd8', '#b26bff', '#000000',
];
const OUTLINES = ['#000000', '#ffffff', '#1a1a1a', '#ff2b2b', '#00f0ff', '#ffd400'];

// Style fields a preset changes (mode / on-off / hide options stay as the player set them).
const STYLE_KEYS = ['shape', 'color', 'rainbow', 'size', 'thickness', 'gap', 'opacity', 'outline', 'outlineColor', 'glow', 'rotation'];
const P = (name, shape, color, size, thickness, gap, outline, glow, extra) => Object.assign({
    name, shape, color, size, thickness, gap, outline, glow,
    opacity: 1, outlineColor: '#000000', rainbow: false, rotation: 0,
}, extra || {});
const PRESETS = [
    P('Classic Cross', 'plus', '#00ff66', 8, 2, 3, 1, 0),
    P('Tiny Dot', 'dot', '#ffffff', 3, 1, 0, 1, 0),
    P('Red Dot', 'dot', '#ff2b2b', 6, 1, 0, 1, 0),
    P('Cyan Plus', 'plusdot', '#00f0ff', 7, 2, 2, 1, 0),
    P('Green Dot', 'dot', '#39ff14', 9, 1, 0, 2, 0),
    P('White Square', 'square', '#ffffff', 4, 1, 0, 1, 0),
    P('Pink Glow', 'dot', '#ff4fd8', 4, 1, 0, 0, 8),
    P('Purple Glow', 'dot', '#b26bff', 4, 1, 0, 0, 10),
    P('Ring Dot', 'circledot', '#ffffff', 7, 1, 0, 1, 0),
    P('Scope', 'scope', '#2f8cff', 8, 2, 2, 1, 0),
    P('Neon Circle', 'circle', '#00f0ff', 9, 2, 0, 0, 6),
    P('Void', 'circle', '#2f8cff', 13, 4, 0, 0, 14),
    P('X Cross', 'x', '#ffffff', 7, 2, 3, 1, 0),
    P('T Cross', 't', '#ffd400', 8, 2, 3, 1, 0),
    P('Arrow', 'chevron', '#ff2b2b', 7, 3, 0, 1, 0),
    P('Diamond', 'diamond', '#ffffff', 6, 2, 0, 1, 0),
    P('Corners', 'brackets', '#ff3b3b', 8, 2, 2, 1, 0),
    P('Little Heart', 'heart', '#ff2d95', 7, 1, 0, 1, 0),
    P('Gold Star', 'star', '#ffd400', 8, 1, 0, 1, 0),
    P('RGB Dot', 'dot', '#ff0000', 6, 1, 0, 1, 4, { rainbow: true }),
    P('RGB Cross', 'plusdot', '#ff0000', 8, 2, 3, 1, 0, { rainbow: true }),
    P('Long Cross', 'plus', '#ffffff', 16, 1, 6, 1, 0),
    P('Fat Cross', 'plus', '#ff2b2b', 6, 4, 2, 1, 0),
    P('Big Ring', 'circle', '#ffffff', 16, 2, 0, 1, 0),
    // dots
    P('Micro Dot', 'dot', '#ffffff', 2, 1, 0, 0, 0),
    P('Yellow Dot', 'dot', '#ffd400', 5, 1, 0, 1, 0),
    P('Orange Dot', 'dot', '#ff8a00', 5, 1, 0, 1, 0),
    P('Blue Dot', 'dot', '#2f8cff', 6, 1, 0, 2, 0),
    P('Cyan Glow', 'dot', '#00f0ff', 4, 1, 0, 0, 10),
    P('Red Glow', 'dot', '#ff2b2b', 3, 1, 0, 0, 12),
    P('Green Glow', 'dot', '#39ff14', 4, 1, 0, 0, 9),
    P('Ghost Dot', 'dot', '#ffffff', 5, 1, 0, 1, 0, { opacity: 0.5 }),
    P('Cyan Square', 'square', '#00f0ff', 4, 1, 0, 1, 0),
    P('Red Square', 'square', '#ff2b2b', 3, 1, 0, 1, 0),
    P('Four Dots', 'dots4', '#ffffff', 6, 2, 2, 1, 0),
    P('Cyan Four Dots', 'dots4', '#00f0ff', 8, 2, 3, 1, 0),
    // crosses
    P('Mini Cross', 'plus', '#ffffff', 4, 1, 2, 1, 0),
    P('Pro Cross', 'plus', '#00f0ff', 5, 2, 2, 1, 0),
    P('Red Cross', 'plusdot', '#ff2b2b', 6, 2, 3, 1, 0),
    P('Yellow Cross', 'plus', '#ffd400', 7, 2, 4, 1, 0),
    P('Pink Cross', 'plusdot', '#ff4fd8', 6, 2, 2, 1, 0),
    P('No Gap Cross', 'plus', '#39ff14', 7, 2, 0, 1, 0),
    P('Wide Cross', 'plus', '#ffffff', 10, 2, 10, 1, 0),
    P('Glow Cross', 'plus', '#00f0ff', 6, 2, 3, 0, 6),
    P('Thin X', 'x', '#00ff66', 8, 1, 4, 1, 0),
    P('Red X', 'x', '#ff2b2b', 6, 2, 2, 1, 0),
    P('Cyan T', 't', '#00f0ff', 6, 2, 2, 1, 0),
    P('Sniper Line', 'dash', '#ffffff', 10, 1, 4, 1, 0),
    P('Red Line', 'dash', '#ff2b2b', 8, 2, 2, 1, 0),
    P('Tilted Cross', 'plus', '#ff8a00', 7, 2, 3, 1, 0, { rotation: 22 }),
    // circles
    P('Small Ring', 'circle', '#ffffff', 4, 1, 0, 1, 0),
    P('Red Ring Dot', 'circledot', '#ff2b2b', 6, 2, 0, 1, 0),
    P('Cyan Ring Dot', 'circledot', '#00f0ff', 8, 1, 2, 1, 0),
    P('Gold Scope', 'scope', '#ffd400', 9, 2, 3, 1, 0),
    P('Red Scope', 'scope', '#ff2b2b', 7, 1, 2, 1, 0),
    P('Black Hole', 'circle', '#b26bff', 10, 5, 0, 0, 16),
    P('Pink Ring', 'circle', '#ff2d95', 8, 3, 0, 1, 0),
    P('RGB Ring', 'circledot', '#ff0000', 8, 2, 0, 1, 4, { rainbow: true }),
    // other
    P('Triangle', 'triangle', '#ffffff', 6, 2, 0, 1, 0),
    P('Green Triangle', 'triangle', '#39ff14', 8, 1, 2, 1, 0),
    P('Box', 'squarering', '#ffffff', 5, 1, 0, 1, 0),
    P('Cyan Box', 'squarering', '#00f0ff', 7, 2, 2, 1, 0),
    P('Blue Diamond', 'diamond', '#2f8cff', 8, 2, 0, 1, 0),
    P('Yellow Arrow', 'chevron', '#ffd400', 6, 2, 2, 1, 0),
    P('Green Corners', 'brackets', '#39ff14', 10, 2, 3, 1, 0),
    P('White Corners', 'brackets', '#ffffff', 6, 1, 4, 1, 0),
    P('Red Heart', 'heart', '#ff2b2b', 8, 1, 0, 1, 0),
    P('Glow Heart', 'heart', '#ff4fd8', 7, 1, 0, 0, 8),
    P('Cyan Star', 'star', '#00f0ff', 7, 1, 0, 1, 0),
    P('RGB Star', 'star', '#ff0000', 8, 1, 0, 1, 4, { rainbow: true }),
];

let defaults = {
    enabled: true, shape: 'plus', color: '#00f0ff', rainbow: false, size: 8, thickness: 2, gap: 3,
    opacity: 1, outline: 1, outlineColor: '#000000', glow: 0, rotation: 0,
    mode: 'armed', hideInVehicle: false, hideDefault: true,
};
let settings = Object.assign({}, defaults);
let category = 'all';

/* ---------------- talking to the game ---------------- */
async function post(name, data) {
    if (!IN_GAME) return name === 'save' ? { ok: true, settings: data } : {};
    try {
        const res = await fetch(`https://${RESOURCE}/${name}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
            body: JSON.stringify(data || {}),
        });
        return await res.json();
    } catch (e) {
        return {};
    }
}

/* ---------------- drawing ---------------- */
const r2 = (n) => Math.round(n * 100) / 100;

function geometry(s) {
    const z = s.size, t = s.thickness, g = s.gap, parts = [];
    const line = (x1, y1, x2, y2) => parts.push({ k: 'line', x1, y1, x2, y2 });
    const dot = (r) => parts.push({ k: 'circle', r, fill: true });
    const ring = (r) => parts.push({ k: 'circle', r, fill: false });
    const path = (d, fill) => parts.push({ k: 'path', d, fill });
    const small = Math.max(1, t * 0.75);

    switch (s.shape) {
        case 'dot': dot(z / 2); break;
        case 'square': parts.push({ k: 'rect', w: z }); break;
        case 'plus': case 'plusdot': case 'x': case 't':
            if (s.shape !== 't') line(0, -g, 0, -g - z);
            line(0, g, 0, g + z);
            line(-g, 0, -g - z, 0);
            line(g, 0, g + z, 0);
            if (s.shape === 'plusdot') dot(small);
            break;
        case 'circle': ring(z + g); break;
        case 'circledot': ring(z + g); dot(small); break;
        case 'scope': {
            const a = z + g, b = a + Math.max(2, z / 2);
            ring(z);
            line(0, -a, 0, -b); line(0, a, 0, b); line(-a, 0, -b, 0); line(a, 0, b, 0);
            dot(Math.max(1, t * 0.6));
            break;
        }
        case 'chevron':
            path(`M${-z} ${r2(g + z * 0.7)} L0 ${g} L${z} ${r2(g + z * 0.7)}`, false);
            break;
        case 'diamond': {
            const r = z + g;
            path(`M0 ${-r} L${r} 0 L0 ${r} L${-r} 0 Z`, false);
            break;
        }
        case 'brackets': {
            const d = z + g, L = Math.max(2, z * 0.6);
            [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
                path(`M${sx * d} ${sy * (d - L)} L${sx * d} ${sy * d} L${sx * (d - L)} ${sy * d}`, false);
            });
            break;
        }
        case 'heart': {
            const k = z * 0.6;
            const pts = [[0, .9], [-.1, .8, -1, .25, -1, -.25], [-1, -.65, -.65, -.9, -.35, -.9], [-.15, -.9, -.05, -.8, 0, -.65],
                [.05, -.8, .15, -.9, .35, -.9], [.65, -.9, 1, -.65, 1, -.25], [1, .25, .1, .8, 0, .9]];
            let d = `M${r2(pts[0][0] * k)} ${r2(pts[0][1] * k)}`;
            for (let i = 1; i < pts.length; i++) d += ' C' + pts[i].map((n) => r2(n * k)).join(' ');
            path(d + ' Z', true);
            break;
        }
        case 'star': {
            let d = '';
            for (let i = 0; i < 10; i++) {
                const r = i % 2 ? z * 0.45 : z, a = Math.PI / 5 * i - Math.PI / 2;
                d += (i ? ' L' : 'M') + r2(Math.cos(a) * r) + ' ' + r2(Math.sin(a) * r);
            }
            path(d + ' Z', true);
            break;
        }
        case 'triangle': {
            const r = z + g;
            path(`M0 ${-r} L${r2(r * 0.866)} ${r2(r / 2)} L${r2(-r * 0.866)} ${r2(r / 2)} Z`, false);
            break;
        }
        case 'squarering': {
            const h = z + g;
            path(`M${-h} ${-h} L${h} ${-h} L${h} ${h} L${-h} ${h} Z`, false);
            break;
        }
        case 'dots4': {
            const d = g + z / 2 + 1, r = Math.max(1, t * 0.75);
            [[0, -d], [0, d], [-d, 0], [d, 0]].forEach(([cx, cy]) => parts.push({ k: 'circle', r, fill: true, cx, cy }));
            break;
        }
        case 'dash':
            line(-g - 2, 0, -g - 2 - z, 0);
            line(g + 2, 0, g + 2 + z, 0);
            if (g >= 3) ring(g - 1); else dot(small);
            break;
        default: dot(z / 2);
    }
    return parts;
}

function partSvg(p, s, outlineLayer) {
    const t = s.thickness, o = s.outline;
    const col = outlineLayer ? s.outlineColor : 'currentColor';
    const crisp = (s.rotation + (s.shape === 'x' ? 45 : 0)) % 90 === 0 ? ' shape-rendering="crispEdges"' : '';
    if (p.k === 'line') {
        let { x1, y1, x2, y2 } = p;
        if (outlineLayer) {
            const len = Math.hypot(x2 - x1, y2 - y1) || 1, dx = (x2 - x1) / len * o, dy = (y2 - y1) / len * o;
            x1 -= dx; y1 -= dy; x2 += dx; y2 += dy;
        }
        return `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${col}" stroke-width="${outlineLayer ? t + 2 * o : t}"${crisp}/>`;
    }
    if (p.k === 'rect') {
        const w = p.w + (outlineLayer ? 2 * o : 0);
        return `<rect x="${r2(-w / 2)}" y="${r2(-w / 2)}" width="${r2(w)}" height="${r2(w)}" fill="${col}"${crisp}/>`;
    }
    if (p.k === 'circle') {
        const at = p.cx || p.cy ? ` cx="${r2(p.cx || 0)}" cy="${r2(p.cy || 0)}"` : '';
        if (p.fill) return `<circle${at} r="${r2(p.r + (outlineLayer ? o : 0))}" fill="${col}"/>`;
        return `<circle r="${r2(p.r)}" fill="none" stroke="${col}" stroke-width="${outlineLayer ? t + 2 * o : t}"/>`;
    }
    if (p.fill) {
        return outlineLayer
            ? `<path d="${p.d}" fill="${col}" stroke="${col}" stroke-width="${2 * o}" stroke-linejoin="round"/>`
            : `<path d="${p.d}" fill="${col}"/>`;
    }
    return `<path d="${p.d}" fill="none" stroke="${col}" stroke-width="${outlineLayer ? t + 2 * o : t}" stroke-linecap="square" stroke-linejoin="miter"/>`;
}

function crosshairSvg(s, scale) {
    scale = scale || 1;
    const parts = geometry(s);
    const R = Math.ceil(s.gap + s.size * 1.6 + s.thickness + s.outline + s.glow * 2.5 + 4);
    const W = R * 2;
    const rot = (s.rotation || 0) + (s.shape === 'x' ? 45 : 0);
    const outline = s.outline > 0 ? parts.map((p) => partSvg(p, s, true)).join('') : '';
    const main = parts.map((p) => partSvg(p, s, false)).join('');
    const glow = s.glow > 0
        ? `filter:drop-shadow(0 0 ${r2(s.glow / 2)}px currentColor) drop-shadow(0 0 ${s.glow}px currentColor);` : '';
    const size = Math.round(W * scale);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${-R} ${-R} ${W} ${W}"` +
        ` ${s.rainbow ? 'data-rainbow="1" ' : ''}style="color:${s.color};opacity:${s.opacity};${glow}">` +
        `<g transform="rotate(${rot})">${outline}${main}</g></svg>`;
}

// Fits any crosshair in a box of `box` px (for the preset cards and shape buttons).
function thumbSvg(s, box, maxZoom) {
    // Glow is left out here so glowing presets are not drawn tiny.
    const R = Math.ceil(s.gap + s.size * 1.6 + s.thickness + s.outline + 4);
    return crosshairSvg(s, Math.min(maxZoom || 3, box / (R * 2)));
}

// RGB mode: change the color of every rainbow crosshair a little each frame.
let hue = 0;
setInterval(() => {
    hue = (hue + 3) % 360;
    document.querySelectorAll('svg[data-rainbow]').forEach((el) => { el.style.color = `hsl(${hue},100%,55%)`; });
}, 40);

/* ---------------- in-game crosshair ---------------- */
function drawOverlay() {
    $('overlay').innerHTML = settings.enabled ? crosshairSvg(settings) : '';
}

let toastTimer = null;
function toast(text) {
    const el = $('toast');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

/* ---------------- panel ---------------- */
function sameStyle(a, b) {
    return STYLE_KEYS.every((k) => a[k] === b[k]);
}

function buildPresets() {
    const list = PRESETS.filter((p) => category === 'all' || (CATEGORY[p.shape] || 'other') === category);
    $('presets').innerHTML = list.map((p) => {
        const i = PRESETS.indexOf(p);
        return `<button type="button" class="preset${sameStyle(p, settings) ? ' on' : ''}" data-i="${i}">` +
            `<div class="thumb">${thumbSvg(p, 70, 3)}</div>` +
            `<div class="name">${p.name}<small>${p.rainbow ? 'RGB' : p.color.toUpperCase()}</small></div></button>`;
    }).join('');
}

function buildShapes() {
    $('shapes').innerHTML = SHAPES.map((shape) => {
        const s = Object.assign({}, settings, { shape, size: 7, thickness: 2, gap: 2, glow: 0, outline: 0, opacity: 1, rotation: 0, rainbow: false, color: '#e9ecf2' });
        return `<button type="button" class="shape${settings.shape === shape ? ' on' : ''}" data-shape="${shape}" title="${shape}">${thumbSvg(s, 34, 2)}</button>`;
    }).join('');
}

function buildSwatches() {
    $('swatches').innerHTML = SWATCHES.map((c) =>
        `<button type="button" data-color="${c}" style="background:${c}"${!settings.rainbow && settings.color === c ? ' class="on"' : ''}></button>`).join('');
    $('outline-swatches').innerHTML = OUTLINES.map((c) =>
        `<button type="button" data-color="${c}" style="background:${c}"${settings.outlineColor === c ? ' class="on"' : ''}></button>`).join('');
}

function buildSliders() {
    $('sliders').innerHTML = SLIDERS.map(([key, label, min, max, step]) =>
        `<div class="slider"><label for="s-${key}">${label} <span id="v-${key}"></span></label>` +
        `<input id="s-${key}" data-key="${key}" type="range" min="${min}" max="${max}" step="${step}"></div>`).join('');
}

function showValue(key) {
    const def = SLIDERS.find((s) => s[0] === key);
    const input = $('s-' + key);
    const v = settings[key];
    input.value = v;
    input.style.setProperty('--p', ((v - def[2]) / (def[3] - def[2]) * 100) + '%');
    $('v-' + key).textContent = key === 'opacity' ? Math.round(v * 100) + '%' : key === 'rotation' ? v + '°' : v + 'px';
}

function hexToHue(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    if (!d) return 0;
    let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return Math.round((h * 60 + 360) % 360);
}

function hueToHex(h) {
    const f = (n) => {
        const k = (n + h / 60) % 6;
        const v = 1 - Math.max(0, Math.min(k, 4 - k, 1));
        return Math.round(v * 255).toString(16).padStart(2, '0');
    };
    return '#' + f(5) + f(3) + f(1);
}

function refresh(skipHex) {
    $('power').classList.toggle('on', settings.enabled);
    $('power-text').textContent = settings.enabled ? 'ON' : 'OFF';
    $('preview-x').innerHTML = crosshairSvg(settings);
    $('zoom-x').innerHTML = crosshairSvg(settings, 3);
    buildPresets();
    buildShapes();
    buildSwatches();
    SLIDERS.forEach(([key]) => showValue(key));
    if (!skipHex) {
        $('hex').value = settings.color.toUpperCase();
        $('hex').classList.remove('bad');
    }
    $('hue').value = hexToHue(settings.color);
    $('rainbow').checked = settings.rainbow;
    $('hideInVehicle').checked = settings.hideInVehicle;
    $('hideDefault').checked = settings.hideDefault;
    document.querySelectorAll('#mode button').forEach((b) => b.classList.toggle('on', b.dataset.mode === settings.mode));
}

// Every change is saved by itself (a little after the last change).
let saveTimer = null;
function change(values, skipHex) {
    Object.assign(settings, values);
    refresh(skipHex);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
        const res = await post('save', settings);
        if (res && res.settings) settings = Object.assign({}, defaults, res.settings);
        drawOverlay();
    }, 250);
}

function openPanel(data) {
    if (data.defaults) defaults = Object.assign({}, defaults, data.defaults);
    if (data.settings) settings = Object.assign({}, defaults, data.settings);
    $('panel').hidden = false;
    refresh();
}

function closePanel() {
    $('panel').hidden = true;
    post('close');
}

/* ---------------- events ---------------- */
$('tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    category = b.dataset.cat;
    document.querySelectorAll('#tabs button').forEach((x) => x.classList.toggle('on', x === b));
    buildPresets();
});

$('presets').addEventListener('click', (e) => {
    const b = e.target.closest('.preset');
    if (!b) return;
    const p = PRESETS[+b.dataset.i];
    const values = {};
    STYLE_KEYS.forEach((k) => { values[k] = p[k]; });
    values.enabled = true;
    change(values);
});

$('shapes').addEventListener('click', (e) => {
    const b = e.target.closest('.shape');
    if (b) change({ shape: b.dataset.shape });
});

$('swatches').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) change({ color: b.dataset.color, rainbow: false });
});

$('outline-swatches').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) change({ outlineColor: b.dataset.color, outline: settings.outline || 1 });
});

$('hue').addEventListener('input', (e) => change({ color: hueToHex(+e.target.value), rainbow: false }));

$('hex').addEventListener('input', (e) => {
    let v = e.target.value.trim();
    if (v && v[0] !== '#') v = '#' + v;
    const ok = /^#[0-9a-fA-F]{6}$/.test(v);
    e.target.classList.toggle('bad', !ok);
    if (ok) change({ color: v.toLowerCase(), rainbow: false }, true);
});

$('rainbow').addEventListener('change', (e) => change({ rainbow: e.target.checked }));
$('hideInVehicle').addEventListener('change', (e) => change({ hideInVehicle: e.target.checked }));
$('hideDefault').addEventListener('change', (e) => change({ hideDefault: e.target.checked }));

$('sliders').addEventListener('input', (e) => {
    const key = e.target.dataset.key;
    if (key) change({ [key]: +e.target.value });
});

$('mode').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) change({ mode: b.dataset.mode });
});

$('power').addEventListener('click', () => change({ enabled: !settings.enabled }));

$('bgs').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    $('preview').dataset.bg = b.dataset.bg;
    document.querySelectorAll('#bgs button').forEach((x) => x.classList.toggle('on', x === b));
});

$('reset').addEventListener('click', () => change(Object.assign({}, defaults)));
$('done').addEventListener('click', closePanel);
$('close').addEventListener('click', closePanel);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('panel').hidden) closePanel();
});

window.addEventListener('message', (e) => {
    const d = e.data || {};
    switch (d.action) {
        case 'open': openPanel(d); break;
        case 'close': $('panel').hidden = true; break;
        case 'settings':
            settings = Object.assign({}, defaults, d.settings);
            drawOverlay();
            if (!$('panel').hidden) refresh();
            break;
        case 'visible': document.body.classList.toggle('visible', !!d.value); break;
        case 'toast': toast(d.text); break;
    }
});

/* ---------------- start ---------------- */
buildSliders();
document.querySelectorAll('#tabs button').forEach((b) => {
    const cat = b.dataset.cat;
    const n = PRESETS.filter((p) => cat === 'all' || (CATEGORY[p.shape] || 'other') === cat).length;
    b.textContent += ` (${n})`;
});
$('panel').querySelector('.mark').innerHTML = crosshairSvg(Object.assign({}, defaults, {
    shape: 'plusdot', color: '#ffc94d', size: 6, gap: 2, thickness: 2, outline: 0, glow: 0, opacity: 1, rotation: 0, rainbow: false,
}));

post('ready').then((data) => {
    if (data && data.defaults) defaults = Object.assign({}, defaults, data.defaults);
    if (data && data.settings) settings = Object.assign({}, defaults, data.settings);
    drawOverlay();
    // Browser test: open index.html#open
    if (!IN_GAME && location.hash === '#open') openPanel({});
    if (!IN_GAME && location.hash === '#overlay') document.body.classList.add('visible');});
