
// ---- snatch reel additions (appended to toon_base.js by mk.sh) ----
// office polo: collar, button placket, chest pocket, a company ID on a lanyard (Paolo)
OUTFIT.polo = (g, b, o) => { const c = o.top ?? "#8fb8de"; g.fillStyle = c; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  line(g, [[b.cx, b.y0 + 10], [b.cx, b.y1 - 50]], 2.4, mulc(c, 0.7)); for (const q of [34, 74, 114, 154]) ell(g, b.cx + 5, b.y0 + q, 4, 4, "#f4f6fa", 1.4);
  P(g, [[b.cx - 70, b.y0 + 66], [b.cx - 30, b.y0 + 66], [b.cx - 30, b.y0 + 110], [b.cx - 70, b.y0 + 110]]); fillLine(g, mulc(c, 0.94), 2.4, FC);
  for (const s of [-1, 1]) { P(g, [[b.cx, b.y0 + 6], [b.cx + s * 44, b.y0 - 8], [b.cx + s * 34, b.y0 + 30]]); fillLine(g, mulc(c, 1.08), 2.8, FC); }
  if (o.lace) { for (const s of [-1, 1]) line(g, qc([b.cx + s * 30, b.y0 - 4], [b.cx + s * 22, b.y0 + 80], [b.cx + s * 6, b.y0 + 132]), 4, o.lace);
    P(g, [[b.cx - 24, b.y0 + 130], [b.cx + 24, b.y0 + 130], [b.cx + 24, b.y0 + 196], [b.cx - 24, b.y0 + 196]]); fillLine(g, "#f6f5f0", 2.6, FC);
    P(g, [[b.cx - 15, b.y0 + 140], [b.cx + 15, b.y0 + 140], [b.cx + 15, b.y0 + 168], [b.cx - 15, b.y0 + 168]]); fillLine(g, "#9aa6b8", 0); line(g, [[b.cx - 15, b.y0 + 180], [b.cx + 15, b.y0 + 180]], 3, o.lace); }
  g.fillStyle = o.pants ?? "#2c2f3a"; g.fillRect(b.x0 - 20, b.y1 - 46, b.w + 40, 80); line(g, [[b.x0 - 20, b.y1 - 46], [b.x1 + 20, b.y1 - 46]], 3);
  if (o.belt) { g.fillStyle = o.belt; g.fillRect(b.x0 - 20, b.y1 - 46, b.w + 40, 14); line(g, [[b.x0 - 20, b.y1 - 32], [b.x1 + 20, b.y1 - 32]], 2); P(g, [[b.cx - 12, b.y1 - 48], [b.cx + 12, b.y1 - 48], [b.cx + 12, b.y1 - 30], [b.cx - 12, b.y1 - 30]]); fillLine(g, "#c9ccd4", 2.4, FC); } };
// sando with a bimpo (small towel) over one shoulder (Mang Ben, the jeepney driver)
OUTFIT.sando = (g, b, o) => { const c = o.top ?? "#ecebe4"; g.fillStyle = o.skinBack ?? "#c08a62"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40);
  P(g, [[b.x0 + 18, b.y0 - 2], ...qc([b.cx - 34, b.y0 - 2], [b.cx, b.y0 + 46], [b.cx + 34, b.y0 - 2]), [b.x1 - 18, b.y0 - 2], [b.x1 + 6, b.y0 + 60], [b.x1 + 20, b.y1], [b.x0 - 20, b.y1], [b.x0 - 6, b.y0 + 60]]); fillLine(g, c, 3, FC);
  for (let x = b.x0; x < b.x1; x += 10) line(g, [[x, b.y0 + 70], [x + 2, b.y1 - 50]], 1.2, mulc(c, 0.9));
  const t = [[b.x1 - 40, b.y0 - 14], [b.x1 + 4, b.y0 - 10], [b.x1 + 10, b.y0 + 120], [b.x1 - 22, b.y0 + 124], [b.x1 - 30, b.y0 + 30]]; P(g, t); fillLine(g, o.bimpo ?? "#e0b84a", 3, FC); clip(g, t, () => { for (let y = b.y0; y < b.y0 + 130; y += 12) line(g, [[b.x1 - 44, y], [b.x1 + 14, y + 4]], 2, mulc(o.bimpo ?? "#e0b84a", 0.8)); });
  g.fillStyle = o.pants ?? "#3a3a30"; g.fillRect(b.x0 - 20, b.y1 - 46, b.w + 40, 80); line(g, [[b.x0 - 20, b.y1 - 46], [b.x1 + 20, b.y1 - 46]], 3); };
// snatcher's dark hoodie, hood down on the shoulders, kangaroo pocket
OUTFIT.hood = (g, b, o) => { const c = o.top ?? "#2b2d36"; OUTFIT.hoodie(g, b, { ...o, top: c });
  P(g, [[b.x0 - 6, b.y0 - 12], ...qc([b.x0 - 6, b.y0 - 12], [b.cx, b.y0 + 40], [b.x1 + 6, b.y0 - 12]), [b.x1 + 12, b.y0 + 8], ...qc([b.x1 + 12, b.y0 + 8], [b.cx, b.y0 + 66], [b.x0 - 12, b.y0 + 8])]); fillLine(g, mulc(c, 0.75), 3, FC);
  g.fillStyle = o.pants ?? "#1f2028"; g.fillRect(b.x0 - 20, b.y1 - 46, b.w + 40, 80); line(g, [[b.x0 - 20, b.y1 - 46], [b.x1 + 20, b.y1 - 46]], 3); };
// a bigger phone with a lit e-wallet screen (blue header, a balance line)
PROPS.cpw = (g, x, y) => { P(g, [[x - 16, y - 66], [x + 16, y - 66], [x + 16, y + 6], [x - 16, y + 6]]); fillLine(g, "#1f2230", 3.5, FC);
  P(g, [[x - 12, y - 60], [x + 12, y - 60], [x + 12, y], [x - 12, y]]); fillLine(g, "#f4f8ff", 0); g.fillStyle = "#2f7de1"; g.fillRect(x - 12, y - 60, 24, 18); g.fillStyle = "#2f7de1"; g.fillRect(x - 8, y - 34, 16, 4); g.fillRect(x - 8, y - 26, 10, 3); };
// a police blotter notebook
PROPS.blotter = (g, x, y) => { P(g, [[x - 30, y - 44], [x + 30, y - 44], [x + 30, y + 30], [x - 30, y + 30]]); fillLine(g, "#2a4f9c", 3.5, FC); P(g, [[x - 22, y - 34], [x + 22, y - 34], [x + 22, y - 16], [x - 22, y - 16]]); fillLine(g, "#f4f1ea", 2, FC); line(g, [[x - 30, y - 44], [x - 30, y + 30]], 7, "#1a2f5c"); };
