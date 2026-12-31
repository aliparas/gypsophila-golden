// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'Everyone codes roses.\nYou like these.', hookTop: 34, bg: '#050302', split: .64, ready: w => !!w.site,
  music: { root: 55, scale: 'major', chords: [0, 3, 5, 4], bpm: 70, lead: 'piano', seed: 21, pad: .6 }, siteSound: .6,
  async play(r) {
    const s = r.win.site; s.again();
    r.code('bouquet.js', `// baby's breath, one line at a time\nconst stem = vase.grow({ height: 2.2 });\n\nfor (let i = 0; i < 34; i++) {\n  const branch = stem.split(i);\n  branch.end.bloom(170);\n}`, 4.6);
    await r.wait(3); r.hideHook(); await r.wait(4.9);
    r.code('touch.js', `// touch it, and it answers\nbranch.onTouch = (hand) => {\n  branch.bend(hand);\n  petals.fall(130);\n  paper.write(note);\n};`, 2.2);
    await r.tap(150, r.H * .42); await r.wait(3); await r.tap(290, r.H * .36); await r.wait(r.short ? 2.6 : 3);
    r.code('light.js', `// the same flowers, another hour\nsun.color = "moonlight";\nsun.color = "first light";`, 1.8);
    s.setLight(1); await r.wait(r.short ? 1.8 : 2.8); s.setLight(2); await r.wait(r.short ? 1.4 : 2.4);
    if (!r.short) { await r.tap(200, r.H * .4); await r.wait(3); s.setLight(0); await r.wait(1); }
    r.code('word.js', `// 5,780 flowers, one word\nfor (const flower of bouquet) {\n  flower.leave(branch);\n  flower.write("always");\n}`, 2); await r.wait(1.2);
    r.mark('finale'); s.write(); r.full(1.4); await r.wait(r.short ? 6 : 7.5);
    await r.note('Noor,', 'You notice small things.<br>So I made 5,780 of them.', 'Yours, Sam', r.short ? 2.8 : 3.6); await r.fade(.5);
  }
};
