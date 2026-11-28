// anatomy reference sheet, 2400x1600, on the dark paper; each part labelled in Caveat
window.thumbDraw = () => { const t = 0, BW = 2400, BH = 1600;
  const B = paint(mk(BW, BH), (w, h) => { g.fillStyle = lg(0, 0, 0, h, ['#1e1a16', '#141210']); g.fillRect(0, 0, w, h); for (let i = 0; i < 20000; i++) circ(hash(i * 1.7) * w, hash(i * 3.1) * h, .8, `rgba(255,240,220,${.04 * hash(i * 5)})`);
    const lab_ = (s, x, y) => { g.font = '600 40px Caveat'; g.textAlign = 'center'; g.fillStyle = 'rgba(236,226,206,.85)'; g.fillText(s, x, y); };
    anEye(210, 140, .8, t); anEye(470, 140, .8, t, { flip: true }); lab_('mata', 340, 250);
    anNose(140, 430, .8, t); lab_('ilong', 140, 560);
    anEar(380, 440, .75, t); lab_('tainga', 380, 590);
    anLips(200, 700, .8, t); lab_('labi', 200, 790);
    anMouthOpen(190, 1000, .62, t); lab_('bibig', 190, 1200);
    anNeck(520, 860, .62, t); lab_('leeg', 520, 980);
    
    anHair(900, 170, .7, t); lab_('buhok', 900, 290);
    anTorso(900, 640, .78, t); lab_('dibdib at tiyan', 900, 950);
    anLegs(900, 1200, .6, t); lab_('binti at paa', 1160, 1460);
    anHand(1380, 330, 380, t, { palm: true }); lab_('palad', 1380, 560);
    anHand(1650, 330, 380, t); lab_('likod ng kamay', 1650, 560);
    anArmFlex(2100, 480, .55, t); lab_('braso', 2100, 560);
    
    anBack(1980, 860, .62, t); lab_('likod', 1980, 1040);
    anKnee(1430, 1000, .55, t); lab_('tuhod', 1430, 1180);
    anFootSide(1820, 1340, .62, t); lab_('paa (gilid)', 1820, 1450);
    anSole(2230, 1300, .6, t); lab_('talampakan', 2230, 1520);
    g.font = '64px Anton'; g.textAlign = 'center'; g.fillStyle = '#ffd040'; g.fillText('DARK PSYCHE · ANATOMY KIT', 1560, 1580); });
  const c = document.getElementById('c'); c.width = BW; c.height = BH; c.getContext('2d').drawImage(B, 0, 0); };
