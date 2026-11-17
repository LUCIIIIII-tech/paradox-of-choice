
// ================= the scenes call these; they now draw the redrawn objects =================
function stake(x, y, h, t) { const P = post2(x, y, h * 1.5, t); return [P.x + P.rx * .9, P.ty]; }
function rope(p0, p1, w, tension, t) { return ropeSpan(p0, p1, w * 1.7, tension, t); }
function anklet(p, w, wound, t) { const rx = w * 2.2, rw = Math.max(8, w * .9); if (wound) abrasion(p[0], p[1], rx, rw, wound); coils(p[0], p[1], rx, 3, rw, 'front', { knot: 1 }); }
function figure(x, y, h, P, o = {}) { return person2(x, y, h, P, { ...o, shirt: o.body, pants: o.leg, shorts: h < 700, headK: h < 700 ? .095 : .085, hairStyle: h < 700 ? 'tousled' : 'parted' }); }
