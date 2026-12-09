function coverText(s, y, size, col, o = {}) { reset(); g.save(); g.font = `${size}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = '#050405'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 30; g.strokeText(s, CX, y); g.shadowBlur = 0;
  if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 40; } g.fillStyle = col; g.fillText(s, CX, y); g.restore(); }
window.thumbDraw = () => { const t = 3.0; reset(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); LIGHTS = []; ZK = 1;
  cam(560, 1180, 1.3, 0, 0, 0); ofAirport(t); ofA('bea', 850, FY, .98, t, { expr: 'lungkot', L: 'hang', R: 'hold', look: -1.4, headTilt: -8 }); ofA('liza', 760, FY, 1.05, t, { expr: 'lungkot', L: 'hang', R: 'hip', look: -1 });
  ofA('ramO', 330, FY, 1.12, t, { expr: 'lungkot', L: 'reach', R: 'reach', look: 1 }, { o: { hairStyle: 'shorttear' } }); ofTrolley(390, FY + 40, .85); lit('#7888b0');
  bloom(); vignette(.6); reset(); g.globalAlpha = .15; g.drawImage(HATCHTEX, 0, 0); reset();
  reset(); const gr = g.createLinearGradient(0, 1150, 0, 1920); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.35, 'rgba(6,6,12,.82)'); gr.addColorStop(1, 'rgba(6,6,12,.96)'); g.fillStyle = gr; g.fillRect(0, 1150, W, 770);
  coverText('12 YEARS SA ABROAD', 1330, 118, '#f4ecdc'); coverText('HINDI NA SIYA KILALA', 1480, 124, '#ffd8a0', { glow: 'rgba(255,200,140,.5)' });
  coverText('NG SARILI NIYANG ANAK', 1620, 84, '#f4ecdc');
  watermark(0); };
