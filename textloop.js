// TextLoop - text that flows along a curved ribbon.
// Plain JavaScript version of the TextLoop component from React Bits (reactbits.dev).
// The original uses the GSAP library only for its frame timer and hover easing;
// here requestAnimationFrame does the same job, so no library is needed.

let textLoopCount = 0;

function TextLoop(container, options) {
    const o = Object.assign({
        text: 'React ✦ Bits',
        shape: 'wave',
        path: '',
        speed: 90,
        direction: 'forward',
        separator: '✦',
        curviness: 90,
        tilt: 0,
        fontSize: 46,
        fontWeight: 800,
        letterSpacing: 2,
        uppercase: true,
        color: '',
        ribbon: true,
        ribbonColor: '#5227FF',
        ribbonWidth: 86,
        edgeFade: 0,
        pauseOnHover: true,
        cross: false,
        crossColor: '',
        crossAngle: 16,
        draggable: false,
        scrollBoost: 0,
        outline: false,
        outlineWidth: 1.5
    }, options);

    const VIEW_W = 1200;
    const VIEW_H = 520;
    const CX = VIEW_W / 2;
    const CY = VIEW_H / 2;
    const EDGE_PAD = 6;
    const FADE_STEPS = 8;
    const MAX_FLING = 2600;
    const MAX_BOOST = 1600;
    const SVG_NS = 'http://www.w3.org/2000/svg';

    const smootherstep = t => t * t * t * (t * (t * 6 - 15) + 10);
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    const wrap = (v, length) => ((v % length) + length) % length;

    const circleRadius = (curviness, ribbonWidth) =>
        Math.min(90 + Math.max(0, curviness) * 0.95, Math.max(20, CY - Math.max(0, ribbonWidth) / 2 - EDGE_PAD));

    // The curve the text runs along, as SVG path data.
    const buildPath = (shape, curviness, ribbonWidth, mirrored) => {
        const c = Math.max(0, curviness);
        const room = Math.max(20, CY - Math.max(0, ribbonWidth) / 2 - EDGE_PAD);
        const flip = mirrored ? -1 : 1;
        switch (shape) {
            case 'circle': {
                const r = circleRadius(curviness, ribbonWidth);
                if (mirrored) {
                    const rx = r * 1.22;
                    const ry = r * 0.42;
                    return `M ${CX - rx} ${CY} A ${rx} ${ry} 0 1 1 ${CX + rx} ${CY} A ${rx} ${ry} 0 1 1 ${CX - rx} ${CY} Z`;
                }
                return `M ${CX - r} ${CY} A ${r} ${r} 0 1 1 ${CX + r} ${CY} A ${r} ${r} 0 1 1 ${CX - r} ${CY} Z`;
            }
            case 'infinity': {
                const r = 150 + c * 1.4;
                const h = Math.min(60 + c * 0.95, room);
                return [
                    `M ${CX} ${CY}`,
                    `C ${CX + r * 0.55} ${CY - h} ${CX + r} ${CY - h} ${CX + r} ${CY}`,
                    `C ${CX + r} ${CY + h} ${CX + r * 0.55} ${CY + h} ${CX} ${CY}`,
                    `C ${CX - r * 0.55} ${CY - h} ${CX - r} ${CY - h} ${CX - r} ${CY}`,
                    `C ${CX - r} ${CY + h} ${CX - r * 0.55} ${CY + h} ${CX} ${CY}`,
                    'Z'
                ].join(' ');
            }
            case 'arch': {
                const rise = Math.min(120 + c * 1.1, room * 2) * flip;
                return `M 120 ${CY + rise / 2} Q ${CX} ${CY - rise * 1.5} ${VIEW_W - 120} ${CY + rise / 2}`;
            }
            case 'line':
                return `M -320 ${CY} L ${VIEW_W + 320} ${CY}`;
            case 'wave':
            default: {
                const a = Math.min(c * 2.2, room * 2) * flip;
                return `M -320 ${CY} Q -160 ${CY - a} 0 ${CY} T 320 ${CY} T 640 ${CY} T 960 ${CY} T 1280 ${CY} T ${VIEW_W + 320} ${CY}`;
            }
        }
    };

    const buildFade = edgeFade => {
        const width = Math.min(1, Math.max(0, edgeFade)) * 0.3;
        if (width <= 0) return [];
        const stops = [];
        for (let i = 0; i <= FADE_STEPS; i++) {
            const t = i / FADE_STEPS;
            stops.push({ offset: t * width, opacity: smootherstep(t) });
        }
        for (let i = FADE_STEPS; i >= 0; i--) {
            const t = i / FADE_STEPS;
            stops.push({ offset: 1 - t * width, opacity: smootherstep(t) });
        }
        return stops;
    };

    const parseHex = value => {
        const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(String(value || '').trim());
        if (!match) return null;
        const hex = match[1].length === 3 ? match[1].replace(/./g, ch => ch + ch) : match[1];
        return [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
    };

    const tint = (color, amount) => {
        const rgb = parseHex(color);
        if (!rgb) return color;
        return '#' + rgb.map(v => Math.round(v + (255 - v) * amount).toString(16).padStart(2, '0')).join('');
    };

    const inkOn = color => {
        const rgb = parseHex(color);
        if (!rgb) return '#ffffff';
        const [r, g, b] = rgb.map(v => {
            const c = v / 255;
            return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? '#120f17' : '#ffffff';
    };

    // Small helper: make an SVG element with attributes.
    const el = (tag, attrs, parent) => {
        const node = document.createElementNS(SVG_NS, tag);
        for (const key in attrs) {
            if (attrs[key] !== undefined && attrs[key] !== null) node.setAttribute(key, attrs[key]);
        }
        if (parent) parent.appendChild(node);
        return node;
    };

    // ----- Work out the settings -----
    const id = 'text-loop-' + (++textLoopCount);
    const pathId = id;
    const crossId = id + '-cross';
    const fadeId = id + '-fade';
    const maskId = id + '-mask';
    const shadowId = id + '-shadow';
    const underId = id + '-under';

    const custom = Boolean(o.path);
    const d = o.path || buildPath(o.shape, o.curviness, o.ribbonWidth, false);
    const crossD = !o.cross ? '' : o.path ? o.path
        : buildPath(o.shape, o.curviness, o.ribbonWidth, o.shape === 'wave' || o.shape === 'arch' || o.shape === 'circle');
    const fade = buildFade(o.edgeFade);
    const fill = o.color || (o.ribbon ? '#ffffff' : 'currentColor');

    const half = o.cross ? o.crossAngle / 2 : 0;
    const mainAngle = o.tilt + half;
    const crossAngleDeg = o.tilt - half;
    const mainTransform = mainAngle ? `rotate(${mainAngle} ${CX} ${CY})` : undefined;
    const crossTransform = crossAngleDeg ? `rotate(${crossAngleDeg} ${CX} ${CY})` : undefined;
    const crossTape = o.crossColor || tint(o.ribbonColor, 0.62);
    const crossFill = o.ribbon ? inkOn(crossTape) : o.crossColor || 'currentColor';
    const crossDim = !o.ribbon && !o.crossColor ? 0.45 : 1;

    const base = o.uppercase ? String(o.text).toUpperCase() : String(o.text);
    const gap = o.separator ? ` ${o.separator} ` : '   ';
    const unit = base + gap;
    const textStyle = `font-size:${o.fontSize}px;font-weight:${o.fontWeight};letter-spacing:${o.letterSpacing}px`;

    const paint = (ink, opacity) => o.outline
        ? { fill: 'none', stroke: ink, 'stroke-opacity': opacity, 'stroke-width': o.outlineWidth, 'stroke-linejoin': 'round' }
        : { fill: ink, 'fill-opacity': opacity };

    // ----- Build the SVG -----
    container.classList.add('text-loop');
    if (o.draggable) container.classList.add('text-loop--draggable');
    container.textContent = '';

    // For a flat wave or line, cut off the empty space above and below the ribbon,
    // so the ribbon sits right where it is placed on the page.
    let viewTop = 0;
    let viewHeight = VIEW_H;
    if (!custom && !o.cross && !o.tilt && (o.shape === 'wave' || o.shape === 'line')) {
        const room = Math.max(20, CY - Math.max(0, o.ribbonWidth) / 2 - EDGE_PAD);
        const wave = o.shape === 'wave' ? Math.min(Math.max(0, o.curviness) * 2.2, room * 2) / 2 : 0;
        const span = Math.min(CY, wave + o.ribbonWidth / 2 + 10);
        viewTop = CY - span;
        viewHeight = span * 2;
    }

    const svg = el('svg', {
        class: 'text-loop-svg',
        viewBox: `0 ${viewTop} ${VIEW_W} ${viewHeight}`,
        preserveAspectRatio: 'xMidYMid meet',
        role: 'img',
        'aria-label': o.text
    }, container);

    const defs = el('defs', {}, svg);
    if (fade.length > 0) {
        const gradient = el('linearGradient', { id: fadeId, x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
        fade.forEach(stop => el('stop', { offset: stop.offset, 'stop-color': '#ffffff', 'stop-opacity': stop.opacity }, gradient));
        const mask = el('mask', { id: maskId, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: VIEW_W, height: VIEW_H }, defs);
        el('rect', { width: VIEW_W, height: VIEW_H, fill: `url(#${fadeId})` }, mask);
    }
    if (o.cross && o.ribbon) {
        const filter = el('filter', { id: shadowId, filterUnits: 'userSpaceOnUse', x: -VIEW_W, y: -VIEW_H, width: VIEW_W * 3, height: VIEW_H * 3 }, defs);
        el('feGaussianBlur', { stdDeviation: Math.max(4, o.ribbonWidth * 0.11) }, filter);
        const under = el('mask', { id: underId, maskUnits: 'userSpaceOnUse', x: -VIEW_W, y: -VIEW_H, width: VIEW_W * 3, height: VIEW_H * 3 }, defs);
        const ug = el('g', { transform: crossTransform }, under);
        el('path', { d: crossD, fill: 'none', stroke: '#ffffff', 'stroke-width': o.ribbonWidth, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, ug);
    }

    const measureEl = el('text', { class: 'text-loop-measure', style: textStyle, 'aria-hidden': 'true' }, svg);
    measureEl.textContent = unit;

    const group = el('g', { mask: fade.length > 0 ? `url(#${maskId})` : undefined }, svg);

    // Two copies of the text ("head" and "tail") so the loop has no gap when it wraps around.
    const makeTexts = (parent, href, paintAttrs) => {
        const textPaths = [];
        for (let i = 0; i < 2; i++) {
            const t = el('text', Object.assign({
                class: 'text-loop-text',
                style: textStyle,
                'dominant-baseline': 'central',
                'aria-hidden': 'true',
                lengthAdjust: 'spacing'
            }, paintAttrs), parent);
            textPaths.push(el('textPath', { href: '#' + href, startOffset: 0 }, t));
        }
        return textPaths;
    };

    let crossPathEl = null;
    let crossTextPaths = null;
    if (o.cross) {
        const cg = el('g', { transform: crossTransform }, group);
        crossPathEl = el('path', {
            id: crossId, d: crossD, fill: 'none',
            stroke: o.ribbon ? crossTape : 'none', 'stroke-width': o.ribbon ? o.ribbonWidth : 0,
            'stroke-linecap': 'round', 'stroke-linejoin': 'round'
        }, cg);
        crossTextPaths = makeTexts(cg, crossId, paint(crossFill, crossDim));
    }
    if (o.cross && o.ribbon) {
        const sg = el('g', { mask: `url(#${underId})` }, group);
        const blur = el('g', { filter: `url(#${shadowId})`, transform: `translate(0 ${Math.max(4, o.ribbonWidth * 0.08)})` }, sg);
        const rg = el('g', { transform: mainTransform }, blur);
        el('path', { d, fill: 'none', stroke: '#000000', 'stroke-opacity': 0.42, 'stroke-width': o.ribbonWidth, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rg);
    }

    const mg = el('g', { transform: mainTransform }, group);
    const pathEl = el('path', {
        id: pathId, d, fill: 'none',
        stroke: o.ribbon ? o.ribbonColor : 'none', 'stroke-width': o.ribbon ? o.ribbonWidth : 0,
        'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }, mg);
    const [head, tail] = makeTexts(mg, pathId, paint(fill, 1));

    // ----- Measure: how many copies of the text fit along the curve -----
    let length = 0;
    let crossLength = 0;
    let loopLength = 0;
    let crossLoopLength = 0;
    const closed = custom || o.shape === 'circle' || o.shape === 'infinity';
    const measure = () => {
        let unitWidth = 0;
        try {
            length = pathEl.getTotalLength();
            unitWidth = measureEl.getComputedTextLength();
            crossLength = crossPathEl ? crossPathEl.getTotalLength() : 0;
        } catch (e) {
            return;
        }
        if (!length) return;
        // Returns the length of one full loop of text.
        const fillTexts = (paths, total) => {
            if (closed || unitWidth <= 0) {
                // Closed shapes (circle, infinity): stretch the text so it meets itself exactly.
                const reps = unitWidth > 0 ? Math.max(1, Math.round(total / unitWidth)) : 1;
                paths.forEach(tp => {
                    tp.textContent = unit.repeat(reps);
                    tp.parentNode.setAttribute('textLength', total);
                });
                return total;
            }
            // Open shapes (line, wave, arch): keep normal letter spacing and add enough copies to fill the ribbon.
            const reps = Math.max(1, Math.ceil(total / unitWidth));
            paths.forEach(tp => {
                tp.textContent = unit.repeat(reps);
                tp.parentNode.removeAttribute('textLength');
            });
            return reps * unitWidth;
        };
        loopLength = fillTexts([head, tail], length);
        if (crossTextPaths && crossLength) crossLoopLength = fillTexts(crossTextPaths, crossLength);
        apply();
    };

    // ----- Animation -----
    let progress = 0;
    let travel = 0;
    const apply = () => {
        if (!loopLength) return;
        const offset = wrap(travel, loopLength);
        progress = offset / loopLength;
        head.setAttribute('startOffset', String(offset));
        tail.setAttribute('startOffset', String(offset - loopLength));
        if (crossTextPaths && crossLoopLength) {
            const crossOffset = wrap(-travel, crossLoopLength);
            crossTextPaths[0].setAttribute('startOffset', String(crossOffset));
            crossTextPaths[1].setAttribute('startOffset', String(crossOffset - crossLoopLength));
        }
    };

    const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const sign = o.direction === 'reverse' ? -1 : 1;
    const baseSpeed = reduced ? 0 : Math.max(0, o.speed) * sign;
    const angle = (mainAngle * Math.PI) / 180;
    const circular = !custom && o.shape === 'circle';
    const radius = circleRadius(o.curviness, o.ribbonWidth);
    const boosting = o.scrollBoost > 0 && !reduced;

    let hoverScale = 1;      // 1 = full speed, 0 = stopped (eases between them)
    let hoverTarget = 1;
    let fling = 0;
    let boost = 0;
    let scrollVelocity = 0;
    let scrollAt = 0;
    let scrollPos = 0;
    let scrollSource = null;
    let dragging = false;
    let pointerId = null;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let velocity = 0;
    let center = { x: 0, y: 0 };
    let running = false;
    let raf = 0;
    let lastFrame = 0;

    const tick = now => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min(0.05, (now - (lastFrame || now)) / 1000);
        lastFrame = now;
        if (dragging) return;
        const ease = hoverTarget === 0 ? 0.2 : 0.3;
        hoverScale += (hoverTarget - hoverScale) * (1 - Math.exp(-dt / ease));
        fling *= Math.exp(-dt / 0.55);
        if (boosting) {
            if (performance.now() - scrollAt > 90) scrollVelocity *= Math.exp(-dt / 0.12);
            const target = clamp(scrollVelocity * o.scrollBoost * 0.35 * sign, -MAX_BOOST, MAX_BOOST);
            boost += (target - boost) * (1 - Math.exp(-dt / 0.18));
        }
        const v = baseSpeed * hoverScale + fling + boost;
        if (Math.abs(v) < 0.01) return;
        travel += v * dt;
        apply();
    };

    const start = () => {
        if (running || reduced) return;
        running = true;
        lastFrame = 0;
        raf = requestAnimationFrame(tick);
    };
    const stop = () => {
        if (!running) return;
        running = false;
        cancelAnimationFrame(raf);
    };

    // ----- Mouse: pause on hover, drag to scrub -----
    const onEnter = e => { if (e.pointerType !== 'touch') hoverTarget = 0; };
    const onLeave = () => { hoverTarget = 1; };

    const onDown = e => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragging = true;
        pointerId = e.pointerId;
        if (container.setPointerCapture) container.setPointerCapture(e.pointerId);
        lastX = e.clientX;
        lastY = e.clientY;
        lastT = performance.now();
        velocity = baseSpeed * hoverScale + fling + boost;
        const rect = svg.getBoundingClientRect();
        center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        container.style.cursor = 'grabbing';
    };
    const onMove = e => {
        if (!dragging || e.pointerId !== pointerId) return;
        const now = performance.now();
        let delta;
        if (circular) {
            let turn = Math.atan2(e.clientY - center.y, e.clientX - center.x) - Math.atan2(lastY - center.y, lastX - center.x);
            if (turn > Math.PI) turn -= Math.PI * 2;
            if (turn < -Math.PI) turn += Math.PI * 2;
            delta = turn * radius;
        } else {
            const scale = VIEW_W / (svg.getBoundingClientRect().width || VIEW_W);
            delta = ((e.clientX - lastX) * Math.cos(angle) + (e.clientY - lastY) * Math.sin(angle)) * scale;
        }
        travel += delta;
        apply();
        const dt = Math.max(1, now - lastT) / 1000;
        velocity = velocity * 0.6 + (delta / dt) * 0.4;
        lastX = e.clientX;
        lastY = e.clientY;
        lastT = now;
    };
    const onUp = e => {
        if (!dragging || e.pointerId !== pointerId) return;
        dragging = false;
        pointerId = null;
        container.style.cursor = '';
        if (reduced) return;
        const release = performance.now() - lastT > 90 ? 0 : clamp(velocity, -MAX_FLING, MAX_FLING);
        fling = release - (baseSpeed * hoverScale + boost);
    };

    const onScroll = e => {
        const source = e.target;
        const isPage = source === document || source === document.documentElement || source === document.body;
        if (!isPage && !(source instanceof Node && source.contains(container))) return;
        const pos = isPage ? window.scrollY : source.scrollTop;
        const now = performance.now();
        if (source !== scrollSource || now - scrollAt > 200) {
            scrollSource = source;
            scrollPos = pos;
            scrollAt = now;
            return;
        }
        const instant = (pos - scrollPos) / (Math.max(8, now - scrollAt) / 1000);
        scrollVelocity = scrollVelocity * 0.5 + instant * 0.5;
        scrollPos = pos;
        scrollAt = now;
    };

    if (o.pauseOnHover) {
        container.addEventListener('pointerenter', onEnter);
        container.addEventListener('pointerleave', onLeave);
    }
    if (o.draggable) {
        container.addEventListener('pointerdown', onDown);
        container.addEventListener('pointermove', onMove);
        container.addEventListener('pointerup', onUp);
        container.addEventListener('pointercancel', onUp);
    }
    if (boosting) window.addEventListener('scroll', onScroll, { capture: true, passive: true });

    measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

    new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) start();
        else stop();
    }).observe(container);
}
