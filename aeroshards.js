function AeroShards(container, options) {
    var o = Object.assign({
        shardColor: "#896ABD",
        accentColor: "#A855F7",
        count: 1300,
        depthOfField: 0.75,
        vignette: 0.3,
        markers: "plus",
        mouseInteraction: true,
        pulseOnClick: true,
        holdToGather: true
    }, options);

    var canvas = document.createElement("canvas");
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    container.appendChild(canvas);
    var ctx = canvas.getContext("2d");

    function hexToRgb(hex) {
        var n = parseInt(hex.slice(1), 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    var shardRgb = hexToRgb(o.shardColor);
    var accentRgb = hexToRgb(o.accentColor);
    function rgba(c, a) {
        return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a.toFixed(3) + ")";
    }

    var width = 0, height = 0, dpr = 1;
    var FOCUS = 600, ZMIN = -250, ZMAX = 900;
    var shards = [];

    function makeShard(isMarker) {
        var sides = Math.random() < 0.6 ? 3 : 4;
        var points = [];
        for (var i = 0; i < sides; i++) {
            var angle = (i / sides) * Math.PI * 2 + (Math.random() - 0.5) * 0.9;
            var r = 0.5 + Math.random() * 0.7;
            points.push([Math.cos(angle) * r, Math.sin(angle) * r]);
        }
        var hx = (Math.random() - 0.5) * width * 1.6;
        var hy = (Math.random() - 0.5) * height * 1.6;
        var hz = ZMIN + Math.random() * (ZMAX - ZMIN);
        return {
            marker: isMarker,
            points: points,
            size: isMarker ? 4 + Math.random() * 3 : 5 + Math.random() * 11,
            hx: hx, hy: hy, hz: hz,
            x: hx, y: hy, z: hz,
            vx: 0, vy: 0,
            rot: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.01,
            phase: Math.random() * Math.PI * 2,
            accent: Math.random() < 0.25
        };
    }

    function build() {
        shards = [];
        for (var i = 0; i < o.count; i++) {
            shards.push(makeShard(o.markers === "plus" && i % 12 === 0));
        }
    }

    function resize() {
        var rect = container.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width;
        height = rect.height;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        build();
    }

    var mouse = { x: 0, y: 0, inside: false, down: false };
    var pulses = [];

    function pointer(e) {
        var rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    }
    window.addEventListener("pointermove", function (e) { pointer(e); mouse.inside = true; });
    document.addEventListener("pointerout", function (e) {
        if (!e.relatedTarget) { mouse.inside = false; mouse.down = false; }
    });
    window.addEventListener("pointerdown", function (e) {
        pointer(e);
        mouse.down = true;
        mouse.downTime = performance.now();
    });
    window.addEventListener("pointerup", function () {
        if (mouse.down && o.pulseOnClick && performance.now() - mouse.downTime < 250) {
            pulses.push({ x: mouse.x, y: mouse.y, r: 0 });
        }
        mouse.down = false;
    });

    function project(s) {
        var f = FOCUS / (FOCUS + s.z);
        return { x: width / 2 + s.x * f, y: height / 2 + s.y * f, f: f };
    }

    function step(time) {
        var t = time * 0.001;
        var gathering = o.holdToGather && mouse.down && performance.now() - mouse.downTime > 250;

        for (var i = 0; i < pulses.length; i++) pulses[i].r += 14;
        pulses = pulses.filter(function (p) { return p.r < Math.max(width, height) * 1.2; });

        for (var j = 0; j < shards.length; j++) {
            var s = shards[j];
            var homeX = s.hx + Math.sin(t * 0.4 + s.phase) * 18;
            var homeY = s.hy + Math.cos(t * 0.3 + s.phase) * 18;

            s.vx += (homeX - s.x) * 0.012;
            s.vy += (homeY - s.y) * 0.012;

            var f = FOCUS / (FOCUS + s.z);
            var sx = width / 2 + s.x * f;
            var sy = height / 2 + s.y * f;

            if (mouse.inside) {
                var dx = sx - mouse.x, dy = sy - mouse.y;
                var dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
                if (gathering) {
                    s.vx -= dx / f * 0.004;
                    s.vy -= dy / f * 0.004;
                } else if (o.mouseInteraction && dist < 140) {
                    var push = (1 - dist / 140) * 2.2;
                    s.vx += (dx / dist) * push / f;
                    s.vy += (dy / dist) * push / f;
                }
            }

            for (var k = 0; k < pulses.length; k++) {
                var p = pulses[k];
                var pdx = sx - p.x, pdy = sy - p.y;
                var pd = Math.sqrt(pdx * pdx + pdy * pdy) + 0.001;
                var band = Math.abs(pd - p.r);
                if (band < 40) {
                    var kick = (1 - band / 40) * 3.5;
                    s.vx += (pdx / pd) * kick / f;
                    s.vy += (pdy / pd) * kick / f;
                }
            }

            s.vx *= 0.9;
            s.vy *= 0.9;
            s.x += s.vx;
            s.y += s.vy;
            s.rot += s.spin + Math.sqrt(s.vx * s.vx + s.vy * s.vy) * 0.004;
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        // Light mode (the "light" class on <html>) uses a pale background instead of a dark one.
        var light = document.documentElement.classList.contains("light");

        var bg = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) * 0.7);
        bg.addColorStop(0, light ? "#ffffff" : "#1b1530");
        bg.addColorStop(1, light ? "#ede9fe" : "#0b0a14");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        shards.sort(function (a, b) { return b.z - a.z; });

        for (var i = 0; i < shards.length; i++) {
            var s = shards[i];
            var p = project(s);
            if (p.x < -40 || p.x > width + 40 || p.y < -40 || p.y > height + 40) continue;

            var depth = Math.abs(s.z) / (s.z < 0 ? -ZMIN : ZMAX);
            var blur = Math.min(1, depth * o.depthOfField * 1.4);
            var size = s.size * p.f * (1 + blur * 0.8);
            var alpha = (0.85 - blur * 0.65) * Math.min(1, p.f * 1.3);
            var color = s.accent ? accentRgb : shardRgb;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(s.rot);

            if (s.marker) {
                ctx.strokeStyle = rgba(accentRgb, alpha);
                ctx.lineWidth = Math.max(1, 1.6 * p.f);
                ctx.beginPath();
                ctx.moveTo(-size, 0); ctx.lineTo(size, 0);
                ctx.moveTo(0, -size); ctx.lineTo(0, size);
                ctx.stroke();
            } else {
                ctx.beginPath();
                ctx.moveTo(s.points[0][0] * size, s.points[0][1] * size);
                for (var k = 1; k < s.points.length; k++) {
                    ctx.lineTo(s.points[k][0] * size, s.points[k][1] * size);
                }
                ctx.closePath();
                ctx.fillStyle = rgba(color, alpha * (light ? 0.5 : 0.35));
                ctx.fill();
                if (blur < 0.6) {
                    ctx.strokeStyle = (light ? "rgba(76,29,149," : "rgba(255,255,255,") + (alpha * (0.6 - blur)).toFixed(3) + ")";
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
            ctx.restore();
        }

        if (o.vignette > 0) {
            var v = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.35,
                                             width / 2, height / 2, Math.max(width, height) * 0.75);
            var edge = light ? "255,255,255" : "0,0,0";
            v.addColorStop(0, "rgba(" + edge + ",0)");
            v.addColorStop(1, "rgba(" + edge + "," + Math.min(1, o.vignette * 2.5) + ")");
            ctx.fillStyle = v;
            ctx.fillRect(0, 0, width, height);
        }
    }

    var running = false, visible = true;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function loop(time) {
        if (!visible) { running = false; return; }
        step(time);
        draw();
        requestAnimationFrame(loop);
    }
    function start() {
        if (running || reduceMotion) return;
        running = true;
        requestAnimationFrame(loop);
    }

    new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
    }).observe(container);

    new ResizeObserver(function () { resize(); draw(); }).observe(container);
    resize();
    draw();
    start();
}
