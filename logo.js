// Logo "dotty": the dot sits exactly on the ink box of an invisible "o" glyph, whatever the font.
// Markup: <span class="wm">d<span class="o">o</span><span class="t1">t</span>t<span class="y">y</span></span>
// Measures glyphs with canvas and sets:
//  --od/--ol/--ob  size and position of the dot (.o::after)
//  margins on .o   equal clearance d|dot and dot|t, so the hopping dot never touches the t
//  .t1 spacing     the two t crossbars join into one bar (no hairline gap)
function fitLogos() {
  const ctx = document.createElement('canvas').getContext('2d');
  document.querySelectorAll('.wm .o').forEach((o) => {
    const wm = o.closest('.wm');
    const cs = getComputedStyle(wm);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} 100px ${cs.fontFamily}`;
    const ls = (parseFloat(cs.letterSpacing) || 0) / parseFloat(cs.fontSize) * 100; // in 1/100 em
    const M = (c) => ctx.measureText(c);
    const mo = M('o'), md = M('d'), mt = M('t');

    const w = mo.actualBoundingBoxLeft + mo.actualBoundingBoxRight;
    const h = mo.actualBoundingBoxAscent + mo.actualBoundingBoxDescent;
    const d = (w + h) / 2;
    const cx = (mo.actualBoundingBoxRight - mo.actualBoundingBoxLeft) / 2;
    const cy = (mo.actualBoundingBoxAscent - mo.actualBoundingBoxDescent) / 2;
    const left = cx - d / 2, right = cx + d / 2;

    // white space from d's ink to the dot, and from the dot to t's ink (crossbar)
    const gapL = md.width - md.actualBoundingBoxRight + ls + left;
    const gapR = mo.width - right + ls - mt.actualBoundingBoxLeft;
    const want = Math.max(gapL, gapR, 6); // at least 0.06em clear
    o.style.marginLeft = (want - gapL) / 100 + 'em';
    o.style.marginRight = (want - gapR) / 100 + 'em';
    o.style.setProperty('--od', d / 100 + 'em');
    o.style.setProperty('--ol', left / 100 + 'em'); // relative to the o's own box, margins move both
    o.style.setProperty('--ob', (mo.fontBoundingBoxDescent + cy - d / 2) / 100 + 'em');

    // join the two t's: crossbar of t1 overlaps crossbar of t2 by 0.03em (less leaves an anti-aliasing seam at some sizes)
    const t1 = wm.querySelector('.t1');
    if (t1) {
      const tGap = mt.width - mt.actualBoundingBoxRight + ls - mt.actualBoundingBoxLeft;
      t1.style.letterSpacing = (ls - tGap - 3) / 100 + 'em';
    }

    // keep the y's left arm off the second t's crossbar (y may be scaled down via font-size)
    const y = wm.querySelector('.y');
    if (y) {
      const k = parseFloat(getComputedStyle(y).fontSize) / parseFloat(cs.fontSize);
      const tyGap = mt.width - mt.actualBoundingBoxRight + ls - M('y').actualBoundingBoxLeft * k;
      y.style.marginLeft = Math.max(0, 4 - tyGap) / 100 / k + 'em';
    }
  });
}
document.fonts.ready.then(fitLogos);
