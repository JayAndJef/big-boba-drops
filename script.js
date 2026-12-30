document.querySelectorAll("h1, p").forEach(el => {
    const letters = [...el.textContent].map(c => {
        if (c === " ") return " ";
        const span = document.createElement("span");
        span.className = "jiggle";
        span.textContent = c;
        span.style.animationDelay = -Math.random() * 0.2 + "s";
        span.style.marginRight = Math.random() * 5 - 1 + "px";
        return span;
    });
    el.replaceChildren(...letters);
});

const RANGE = 500;
const MARGIN = 100;
const cats = [...document.querySelectorAll("img")].map(el => ({ el, x: 0, y: 0 }));

function clamp(value, max) {
    return Math.min(Math.max(value, 0), max);
}

document.addEventListener("mousemove", e => {
    cats.forEach(cat => {
        const r = cat.el.getBoundingClientRect();
        const dx = r.left + r.width / 2 - e.clientX;
        const dy = r.top + r.height / 2 - e.clientY;
        const dist = Math.hypot(dx, dy) || 1;
        const push = Math.max(0, 1 - dist / RANGE) ** 2 * 120;
        let left = clamp(r.left + dx / dist * push, innerWidth - r.width);
        let top = clamp(r.top + dy / dist * push, innerHeight - r.height);
        const stuck = push > 3 && Math.hypot(left - r.left, top - r.top) < push * 0.3;
        const touching =
            e.clientX > left - MARGIN && e.clientX < left + r.width + MARGIN &&
            e.clientY > top - MARGIN && e.clientY < top + r.height + MARGIN;
        if (stuck || touching) {
            let best = 0;
            for (let i = 0; i < 10; i++) {
                const l = Math.random() * (innerWidth - r.width);
                const t = Math.random() * (innerHeight - r.height);
                const d = Math.hypot(l + r.width / 2 - e.clientX, t + r.height / 2 - e.clientY);
                if (d > best) {
                    best = d;
                    left = l;
                    top = t;
                }
            }
        }
        cat.x += left - r.left;
        cat.y += top - r.top;
        cat.el.style.transform = `translate(${cat.x}px, ${cat.y}px)`;
    });
});
