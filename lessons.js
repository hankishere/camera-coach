// 찍는 법 그림과 문구. 사진은 보정하지 않고, 찍을 때 바꿀 것만 다룬다.
(function () {
  let uid = 0;
  const n = v => Math.round(v * 10) / 10;

  // ---------------------------------------------------------------- 화면 틀
  // 카메라 화면(3:4) 한 장. tilt: 화면 기울기, shade: 어둡기, tap: 터치할 곳
  function shot(inner, o = {}) {
    const id = 's' + (++uid);
    const g = o.grid
      ? `<g stroke="#fff" stroke-opacity=".55" stroke-width=".8"><path d="M50 0V200M100 0V200M0 66.7H150M0 133.3H150"/></g>` : '';
    const tap = o.tap
      ? `<g fill="none" stroke="#ffd400" stroke-width="2.6"><circle cx="${o.tap[0]}" cy="${o.tap[1]}" r="${o.tap[2] || 15}"/></g><circle cx="${o.tap[0]}" cy="${o.tap[1]}" r="2.4" fill="#ffd400"/>` : '';
    const body = o.tilt ? `<g transform="rotate(${o.tilt} 75 100) translate(75 100) scale(1.22) translate(-75 -100)">${inner}</g>` : inner;
    return `<svg viewBox="0 0 150 200" width="100%" role="img" aria-label="${o.alt || ''}"><defs><clipPath id="${id}"><rect width="150" height="200" rx="8"/></clipPath></defs><g clip-path="url(#${id})">${body}${o.shade ? `<rect width="150" height="200" fill="#1b1410" opacity="${o.shade}"/>` : ''}${g}${tap}</g></svg>`;
  }

  // ---------------------------------------------------------------- 배경
  function cafe(o = {}) {
    const wall = o.wall || '#e6dccd';
    let s = `<rect width="150" height="200" fill="${wall}"/>`;
    if (o.window === 'back') s += `<rect x="18" y="-6" width="114" height="130" fill="#fffdf4"/><path d="M75 -6V124M18 58H132" stroke="#d8cfbf" stroke-width="4"/>`;
    if (o.window === 'left') s += `<rect x="-12" y="12" width="36" height="118" fill="#fffbe8"/><path d="M24 12V130M-12 70H24" stroke="#cbbfa9" stroke-width="3.5"/><path d="M24 14L96 60V200H24Z" fill="#fff6cf" opacity=".5"/>`;
    if (o.clutter) s += `<rect x="4" y="20" width="30" height="40" fill="#b5523b"/><rect x="9" y="26" width="20" height="4" fill="#fff"/><rect x="9" y="34" width="14" height="4" fill="#fff"/>
      <rect x="112" y="10" width="34" height="26" fill="#3f6f8c"/><rect x="116" y="60" width="30" height="5" fill="#7a5636"/><rect x="118" y="44" width="7" height="16" fill="#5d8a4c"/><rect x="128" y="40" width="6" height="20" fill="#c9862b"/><rect x="137" y="46" width="7" height="14" fill="#a33f3f"/>
      <circle cx="30" cy="108" r="9" fill="#70503f"/><path d="M14 150C14 124 46 124 46 150Z" fill="#8a8f9a"/>`;
    return s;
  }

  // ---------------------------------------------------------------- 반신 인물
  function person(o) {
    const back = o.lit === 'back';
    const c = back
      ? { hair: '#17110f', skin: '#6b4e40', shade: '#59402f', cloth: '#4b5662', eye: '#1a1210', lip: '#5a3630' }
      : { hair: '#3b2a24', skin: '#f3cdad', shade: '#d9a37f', cloth: o.cloth || '#5f86a3', eye: '#2a1c18', lip: '#c2605a' };
    const id = 'f' + (++uid);
    const dx = o.look === 'side' ? -5 : 0;
    const high = o.high;
    const body = `<g transform="${high ? 'translate(0 8) scale(.72 .5)' : ''}"><path d="M-38 88C-38 56 -20 46 0 46C20 46 38 56 38 88L42 230H-42Z" fill="${c.cloth}"/><path d="M-11 47C-8 60 8 60 11 47Z" fill="${c.shade}"/></g>`;
    const side = o.lit === 'left'
      ? `<clipPath id="${id}"><ellipse cx="0" cy="4" rx="16.5" ry="21"/></clipPath><ellipse cx="17" cy="6" rx="13" ry="26" fill="${c.shade}" opacity=".62" clip-path="url(#${id})"/>` : '';
    const top = o.lit === 'top'
      ? `<path d="M-11 3Q-6.5 8 -2 3M2 3Q6.5 8 11 3" fill="${c.shade}" opacity=".9"/><path d="M-4 12L4 12L0 17Z" fill="${c.shade}"/>` : '';
    return `<g transform="translate(${o.x} ${o.y}) scale(${o.s || 1})">
      ${body}
      <g transform="${high ? 'translate(0 -2) scale(1.22 1.1)' : ''}">
        <path d="M-22 0C-24 -33 24 -33 22 0L25 44C17 52 -17 52 -25 44Z" fill="${c.hair}"/>
        <rect x="-7" y="16" width="14" height="32" rx="6" fill="${c.shade}"/>
        <ellipse cx="0" cy="4" rx="16.5" ry="${high ? 19 : 21}" fill="${c.skin}"/>
        ${side}${top}
        <g transform="translate(${dx} ${high ? 4 : 0})">
          <circle cx="-6.2" cy="2" r="1.9" fill="${c.eye}"/><circle cx="6.2" cy="2" r="1.9" fill="${c.eye}"/>
          <path d="M-9.5 -3Q-6.2 -5 -3.2 -3.2M3.2 -3.2Q6.2 -5 9.5 -3" stroke="${c.hair}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          <path d="M-4.5 13Q0 ${o.look === 'side' ? 15.5 : 17} 4.5 13" stroke="${c.lip}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
          ${back ? '' : '<circle cx="-10" cy="9" r="3" fill="#ec9a86" opacity=".38"/><circle cx="10" cy="9" r="3" fill="#ec9a86" opacity=".38"/>'}
        </g>
        <path d="M-18 4C-19 -24 19 -26 18 4C14 -8 6 -13 -2 -14C-7 -9 -14 -6 -18 4Z" fill="${c.hair}"/>
      </g></g>`;
  }

  // ---------------------------------------------------------------- 전신 인물
  function full(o) {
    const h = o.h, f = o.foot, x = o.x;
    const dark = o.lit === 'back';
    const c = dark ? { hair: '#17110f', skin: '#5f4638', top: '#59616a', leg: '#2b3036', shoe: '#15181b' }
      : { hair: '#3b2a24', skin: '#f3cdad', top: '#f7f3ea', leg: '#4d7192', shoe: '#33383e' };
    const topY = f - h, r = h * (o.head || .062), hip = f - h * o.leg, neck = topY + r * 2.1;
    const w = h * .062, st = o.walk ? h * .085 : h * .028;
    const sh = h * .085;
    return `<g stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="${x}" cy="${f + 1}" rx="${n(h * .13)}" ry="${n(h * .016)}" fill="#000" opacity=".18"/>
      <path d="M${n(x - h * .02)} ${n(hip)}L${n(x - st)} ${n(f - h * .02)}M${n(x + h * .02)} ${n(hip)}L${n(x + st)} ${n(f - h * .02)}" stroke="${c.leg}" stroke-width="${n(w)}"/>
      <path d="M${n(x - st - h * .012)} ${n(f - h * .01)}h${n(h * .03)}M${n(x + st - h * .012)} ${n(f - h * .01)}h${n(h * .03)}" stroke="${c.shoe}" stroke-width="${n(h * .03)}"/>
      <path d="M${n(x - sh)} ${n(neck + h * .05)}L${n(x - sh - h * (o.walk ? .05 : .015))} ${n(hip)}M${n(x + sh)} ${n(neck + h * .05)}L${n(x + sh + h * (o.walk ? .05 : .015))} ${n(hip)}" stroke="${c.skin}" stroke-width="${n(h * .03)}"/>
      <path d="M${n(x - sh)} ${n(neck + h * .03)}Q${x} ${n(neck - h * .015)} ${n(x + sh)} ${n(neck + h * .03)}L${n(x + h * .062)} ${n(hip + h * .03)}H${n(x - h * .062)}Z" fill="${c.top}" stroke="${c.top}" stroke-width="${n(h * .022)}"/>
      <path d="M${x} ${n(neck - h * .02)}v${n(h * .03)}" stroke="${c.skin}" stroke-width="${n(h * .035)}"/>
      <path d="M${n(x - r * 1.15)} ${n(topY + r)}C${n(x - r * 1.2)} ${n(topY - r * .5)} ${n(x + r * 1.2)} ${n(topY - r * .5)} ${n(x + r * 1.15)} ${n(topY + r)}L${n(x + r * 1.2)} ${n(topY + r * 2.6)}H${n(x - r * 1.2)}Z" fill="${c.hair}"/>
      <ellipse cx="${x}" cy="${n(topY + r * 1.15)}" rx="${n(r * .82)}" ry="${n(r)}" fill="${c.skin}"/>
      <path d="M${n(x - r * .9)} ${n(topY + r)}C${n(x - r * .8)} ${n(topY - r * .1)} ${n(x + r * .8)} ${n(topY - r * .1)} ${n(x + r * .9)} ${n(topY + r)}Q${x} ${n(topY + r * .3)} ${n(x - r * .9)} ${n(topY + r)}Z" fill="${c.hair}"/>
    </g>`;
  }

  function street(o = {}) {
    const hz = o.hz || 128;
    return `<rect width="150" height="200" fill="${o.sky || '#cfe3ee'}"/>
      ${o.sun ? `<circle cx="${o.sun[0]}" cy="${o.sun[1]}" r="17" fill="#fff" /><circle cx="${o.sun[0]}" cy="${o.sun[1]}" r="32" fill="#fff" opacity=".45"/>` : ''}
      <rect x="0" y="30" width="46" height="${hz - 30}" fill="${o.b1 || '#d9c5ab'}"/><rect x="108" y="46" width="42" height="${hz - 46}" fill="${o.b2 || '#c8b196'}"/>
      <g fill="#fff" opacity=".6"><rect x="8" y="44" width="12" height="18"/><rect x="27" y="44" width="12" height="18"/><rect x="8" y="76" width="12" height="18"/><rect x="27" y="76" width="12" height="18"/><rect x="118" y="60" width="11" height="17"/><rect x="134" y="60" width="11" height="17"/></g>
      <rect y="${hz}" width="150" height="${200 - hz}" fill="${o.ground || '#b9b4aa'}"/>${o.extra || ''}`;
  }

  // ---------------------------------------------------------------- 음식
  const wood = (hz = 0, c = '#a87850') => `<rect width="150" height="200" fill="#e9e0d2"/><rect y="${hz}" width="150" height="${200 - hz}" fill="${c}"/><g stroke="#000" stroke-opacity=".09" stroke-width="1.4"><path d="M0 ${hz + 32}H150M0 ${hz + 74}H150M0 ${hz + 124}H150"/></g>`;

  // k: 접시가 얼마나 동그랗게 보이는가 (1 = 바로 위, .2 = 거의 옆)
  function dish(x, y, r, k, o = {}) {
    const ry = r * k, lift = r * .3 * (1 - k);
    const col = { pasta: ['#e8a33d', '#d9822b'], soup: ['#c8452e', '#a83222'], salad: ['#6fa04a', '#4f8236'], rice: ['#fbf7ee', '#e8dfcd'], side: ['#d8b24c', '#b98f2f'] }[o.f || 'pasta'];
    const tops = { pasta: `<circle cx="-.2" cy="-.1" r=".17" fill="#b7352b"/><circle cx=".22" cy=".12" r=".15" fill="#b7352b"/><path d="M-.05 -.32L.12 -.18L-.02 -.08Z" fill="#4f8236"/><path d="M-.3 .2L-.12 .18L-.2 .34Z" fill="#4f8236"/>`,
      soup: `<circle cx="0" cy="0" r=".2" fill="#fff"/><circle cx=".02" cy="0" r=".1" fill="#f2b632"/><path d="M-.35 -.1h.18M.2 .24h.18" stroke="#4f8236" stroke-width=".07"/>`,
      salad: `<circle cx="-.2" cy=".05" r=".12" fill="#c8452e"/><circle cx=".2" cy="-.12" r=".12" fill="#c8452e"/>`, rice: '', side: `<circle cx="0" cy="0" r=".16" fill="#c8452e"/>` }[o.f || 'pasta'];
    const sh = o.lit === 'left' ? `<ellipse cx="${n(x + r * .24)}" cy="${n(y + ry * .2 + 3)}" rx="${n(r * 1.04)}" ry="${n(ry * 1.04)}" fill="#000" opacity=".24"/>` : `<ellipse cx="${x}" cy="${n(y + 3)}" rx="${n(r * 1.04)}" ry="${n(ry * 1.06)}" fill="#000" opacity=".16"/>`;
    return `${sh}<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${n(ry)}" fill="#fdfbf6"/><ellipse cx="${x}" cy="${y}" rx="${n(r * .78)}" ry="${n(ry * .78)}" fill="#ece5d8"/>
      <path d="M${n(x - r * .68)} ${y}A${n(r * .68)} ${n(ry * .68)} 0 0 0 ${n(x + r * .68)} ${y}L${n(x + r * .5)} ${n(y - lift)}H${n(x - r * .5)}Z" fill="${col[1]}"/>
      <g transform="translate(${x} ${n(y - lift)}) scale(${n(r * .95)} ${n(r * .95 * Math.max(k, .16))})"><circle r=".64" fill="${col[0]}"/>${tops}</g>
      ${o.lit === 'left' ? `<ellipse cx="${n(x - r * .28)}" cy="${n(y - lift - ry * .22)}" rx="${n(r * .2)}" ry="${n(ry * .12)}" fill="#fff" opacity=".6"/>` : ''}`;
  }
  const cup = (x, y, r, c = '#f3f0ea') => `<ellipse cx="${x + 2}" cy="${y + 3}" rx="${r}" ry="${r}" fill="#000" opacity=".15"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${n(r * .72)}" fill="#6a4029"/>`;
  const hand = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-9" y="10" width="20" height="90" rx="9" fill="#f7f3ea"/><path d="M-7 14C-9 -2 -4 -10 2 -10C9 -10 11 0 9 14Z" fill="#f3cdad"/><path d="M-1 -6L-16 -44M5 -6L-10 -46" stroke="#5a3820" stroke-width="2.6" stroke-linecap="round"/></g>`;

  function cake(x, y, w, o = {}) {
    const h = w * .72, lh = h / 5;
    const cols = ['#e7bd7d', '#fffaf0', '#e7bd7d', '#fffaf0', '#e7bd7d'];
    const lay = cols.map((c, i) => `<rect x="${n(x - w / 2)}" y="${n(y - lh * (i + 1))}" width="${w}" height="${n(lh + .4)}" fill="${c}"/>`).join('');
    const bite = o.bite ? `<circle cx="${n(x - w / 2)}" cy="${n(y - h * .8)}" r="${n(w * .2)}" fill="${o.bg || '#e9e0d2'}"/>` : '';
    return `<ellipse cx="${x}" cy="${n(y + 2)}" rx="${n(w * .86)}" ry="${n(w * .1)}" fill="#000" opacity=".16"/><ellipse cx="${x}" cy="${y}" rx="${n(w * .82)}" ry="${n(w * .09)}" fill="#fdfbf6"/>
      ${lay}<g fill="#d8433d"><circle cx="${n(x - w * .2)}" cy="${n(y - lh * 1.5)}" r="${n(lh * .42)}"/><circle cx="${n(x + w * .16)}" cy="${n(y - lh * 1.5)}" r="${n(lh * .42)}"/><circle cx="${n(x - w * .02)}" cy="${n(y - lh * 3.5)}" r="${n(lh * .42)}"/></g>
      <rect x="${n(x - w / 2 - 1)}" y="${n(y - h - lh * .7)}" width="${w + 2}" height="${n(lh)}" rx="${n(lh * .45)}" fill="#fffdf8"/>${bite}
      <path d="M${n(x + w * .1)} ${n(y - h - lh * .6)}c-${n(w * .13)} -${n(w * .06)} -${n(w * .08)} -${n(w * .26)} ${n(w * .06)} -${n(w * .25)}c${n(w * .15)} 0 ${n(w * .17)} ${n(w * .2)} 0 ${n(w * .25)}Z" fill="#d8332f"/>
      ${o.lit === 'left' ? `<rect x="${n(x + w * .2)}" y="${n(y - h)}" width="${n(w * .3)}" height="${n(h)}" fill="#7a4a1e" opacity=".2"/>` : ''}`;
  }
  const cakeTop = (x, y) => `${`<circle cx="${x}" cy="${y}" r="50" fill="#fdfbf6"/>`}<path d="M${x} ${y - 36}L${x + 26} ${y + 26}Q${x} ${y + 36} ${x - 26} ${y + 26}Z" fill="#fffaf0" stroke="#eadfca" stroke-width="2"/><circle cx="${x}" cy="${y + 12}" r="9" fill="#d8332f"/>`;

  // ---------------------------------------------------------------- 풍경 · 실내
  function sea(o) {
    const h = o.hz, sk = o.sky || ['#8fc3e4', '#d7ebf4'], id = 'g' + (++uid);
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></linearGradient></defs>
      <rect x="-40" y="-40" width="230" height="${h + 40}" fill="url(#${id})"/>
      ${o.sun ? `<circle cx="${o.sun[0]}" cy="${o.sun[1]}" r="${o.sun[2] || 11}" fill="${o.sunC || '#fff8dc'}"/>` : ''}
      ${o.cloud ? `<g fill="#fff" opacity=".85"><ellipse cx="46" cy="42" rx="26" ry="8"/><ellipse cx="60" cy="35" rx="18" ry="9"/><ellipse cx="112" cy="66" rx="22" ry="6"/></g>` : ''}
      <path d="M-40 ${h}L-10 ${h - 20}L22 ${h - 6}L58 ${h - 26}L92 ${h}Z" fill="${o.hill || '#6f93a3'}"/>
      <rect x="-40" y="${h}" width="230" height="${240 - h}" fill="${o.sea || '#3f7f9e'}"/>
      <g stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"><path d="M20 ${h + 14}h30M84 ${h + 22}h36M36 ${h + 36}h26"/></g>
      ${o.beach ? `<path d="M-40 ${o.beach}Q75 ${o.beach - 18} 190 ${o.beach + 4}V240H-40Z" fill="${o.sand || '#ead6ae'}"/>` : ''}`;
  }

  function room(o = {}) {
    const c = o.conv || 0; // 위로 갈수록 모이는 정도
    const wall = o.wall || '#e9e1d3', v = x => `M${x} 150L${n(x + (75 - x) * c)} -10`;
    const win = o.win === false ? '' : `<path d="M${n(18 + 57 * c * .75)} 30L${n(64 + 11 * c * .75)} 30L${n(64 + 11 * c * .2)} 112L${n(18 + 57 * c * .2)} 112Z" fill="${o.winC || '#fffbe6'}" stroke="#a98a68" stroke-width="4"/>`;
    return `<rect x="-40" y="-40" width="230" height="280" fill="${wall}"/><g stroke="#c9bba4" stroke-width="3.5"><path d="${v(6)}${v(144)}"/></g>${win}
      <rect x="-40" y="150" width="230" height="90" fill="${o.floor || '#b98f66'}"/>
      ${o.beam ? `<path d="M22 150L66 150L112 200H38Z" fill="#fff3c4" opacity=".6"/>` : ''}
      ${o.stuff ? `<rect x="92" y="18" width="22" height="28" fill="#b5523b"/><rect x="120" y="24" width="18" height="18" fill="#3f6f8c"/><rect x="88" y="62" width="52" height="5" fill="#7a5636"/><rect x="94" y="46" width="7" height="16" fill="#5d8a4c"/><rect x="106" y="50" width="9" height="12" fill="#c9862b"/><rect x="122" y="44" width="7" height="18" fill="#a33f3f"/><rect x="6" y="162" width="36" height="28" rx="4" fill="#5f6f80"/><rect x="104" y="166" width="40" height="30" rx="4" fill="#a33f3f"/>` : ''}
      ${o.chair ? chair(o.chair[0], o.chair[1], o.chair[2]) : ''}${o.plant ? plant(o.plant[0], o.plant[1], o.plant[2]) : ''}`;
  }
  const chair = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="2" rx="26" ry="4" fill="#000" opacity=".16"/><g stroke="#6b4527" stroke-width="4" stroke-linecap="round" fill="none"><path d="M-16 0L-13 -26M16 0L13 -26M-13 -28L-16 -62M13 -28L16 -62"/></g><rect x="-19" y="-32" width="38" height="8" rx="4" fill="#cf9b5c"/><rect x="-18" y="-66" width="36" height="20" rx="6" fill="#cf9b5c"/></g>`;
  const plant = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0L-13 -20H13L10 0Z" fill="#f4efe6"/><g fill="#5c8a52"><path d="M0 -18C-28 -30 -28 -52 -18 -58C-8 -48 -2 -34 0 -18Z"/><path d="M0 -18C28 -32 26 -56 16 -62C6 -50 2 -36 0 -18Z"/><path d="M0 -18C-9 -40 -4 -66 2 -72C10 -60 8 -36 0 -18Z"/></g></g>`;

  // ---------------------------------------------------------------- 내가 서는 자리 (옆에서 본 그림)
  // 굵은 둥근 선으로 그린 사람. mine = 찍는 사람(파랑)
  function body(x, o) {
    const cls = o.mine ? 'sv-me' : 'sv-you', d = o.flip ? -1 : 1, g = 168;
    const p = (a, b) => `${n(x + a * d)} ${b}`;
    if (o.sit) {
      return `<g class="${cls}"><path class="sv-chair" d="M${p(-17, 92)}L${p(-15, 130)}H${n(x + 14 * d)}M${p(-12, 130)}V${g}M${p(12, 130)}V${g}"/>
        <path class="sv-torso" d="M${p(0, 82)}L${p(-3, 118)}"/><path class="sv-limb" d="M${p(-2, 121)}H${n(x + 27 * d)}V${g - 3}h${6 * d}"/>
        ${o.arm ? `<path class="sv-arm" d="M${p(1, 84)}L${p(...o.arm[0])}L${p(...o.arm[1])}"/>` : `<path class="sv-arm" d="M${p(1, 84)}L${p(10, 104)}L${p(26, 103)}"/>`}
        <circle class="sv-head" cx="${x + 2 * d}" cy="58" r="12"/></g>`;
    }
    return `<g class="${cls}"><path class="sv-limb" d="M${p(0, 104)}L${p(-6, 138)}L${p(-8, g - 3)}h${6 * d}M${p(0, 104)}L${p(6, 138)}L${p(6, g - 3)}h${6 * d}"/>
      <path class="sv-torso" d="M${p(0, 62)}L${p(0, 100)}"/>
      ${o.arm ? `<path class="sv-arm" d="M${p(1, 64)}L${p(...o.arm[0])}L${p(...o.arm[1])}"/>` : `<path class="sv-arm" d="M${p(1, 64)}L${p(5, 84)}L${p(3, 104)}"/>`}
      <circle class="sv-head" cx="${x + 2 * d}" cy="38" r="12"/></g>`;
  }
  // 폰: deg 90 = 벽처럼 세움, 0 = 바닥과 평행
  const phone = (x, y, deg) => `<g transform="translate(${x} ${y}) rotate(${90 - deg})"><rect class="sv-phone" x="-3.5" y="-14" width="7" height="28" rx="2.5"/></g>`;
  const sight = (x1, y1, x2, y2) => `<path class="sv-sight" d="M${x1} ${y1}L${x2} ${y2}"/>`;
  const table = (x, w) => `<path class="sv-table" d="M${x} 108H${x + w}M${x + w / 2} 108V166M${x + w / 2 - 14} 167H${x + w / 2 + 14}"/>`;
  const sv = (inner, alt) => `<svg viewBox="0 0 300 184" width="100%" role="img" aria-label="${alt}"><path class="sv-ground" d="M12 170H288"/>${inner}</svg>`;
  const txt = (x, y, t, a = 'middle') => `<text class="sv-txt" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;

  const SIDE = {
    HALF_PORTRAIT: () => sv(`${table(112, 78)}${body(66, { mine: 1, sit: 1, arm: [[30, 104], [50, 72]] })}${body(236, { sit: 1, flip: 1 })}${phone(119, 60, 90)}${sight(127, 58, 218, 58)}${txt(172, 34, '상대 눈과 같은 높이')}`, '마주 앉아 팔꿈치를 테이블에 대고 상대 눈높이에 폰을 세운 모습'),
    FULL_PORTRAIT: () => sv(`${body(58, { mine: 1, arm: [[12, 84], [30, 78]] })}${body(240, {})}${phone(93, 78, 90)}${sight(101, 78, 226, 78)}${txt(163, 68, '명치~가슴 높이')}`, '서서 폰을 명치에서 가슴 높이에 세우고 상대의 온몸을 찍는 모습'),
    FOOD_SINGLE: () => sv(`${table(112, 100)}${body(76, { mine: 1, sit: 1, arm: [[18, 92], [38, 66]] })}${phone(119, 60, 45)}${sight(126, 68, 160, 100)}<ellipse class="sv-food" cx="166" cy="104" rx="18" ry="4.5"/>${txt(176, 62, '절반만 숙이기', 'start')}`, '앉아서 폰을 절반만 숙여 접시를 비스듬히 내려다보는 모습'),
    FOOD_SPREAD: () => sv(`${table(112, 110)}${body(84, { mine: 1, arm: [[26, 56], [76, 44]] })}${phone(168, 40, 0)}${sight(168, 48, 168, 98)}<ellipse class="sv-food" cx="144" cy="104" rx="14" ry="4"/><ellipse class="sv-food" cx="184" cy="104" rx="16" ry="4"/>${txt(192, 44, '테이블과 나란히', 'start')}`, '서서 팔을 뻗어 테이블 바로 위에서 폰을 평평하게 든 모습'),
    FOOD_LAYER: () => sv(`${table(112, 110)}${body(76, { mine: 1, sit: 1, arm: [[18, 102], [44, 98]] })}${phone(126, 93, 90)}${sight(134, 94, 176, 94)}<rect class="sv-food" x="180" y="84" width="22" height="22" rx="2"/>${txt(214, 92, '케이크와 같은 높이', 'middle').replace('y="92"', 'y="72"')}`, '폰을 테이블 높이까지 내려 케이크 옆면을 찍는 모습'),
    LANDSCAPE: () => sv(`${body(70, { mine: 1, arm: [[20, 74], [34, 58]] })}${phone(108, 50, 90)}${sight(116, 50, 190, 50)}<path class="sv-hill" d="M186 169L222 92L246 134L262 112L288 169Z"/>${txt(168, 40, '똑바로 세우기')}`, '서서 폰을 똑바로 세워 풍경을 찍는 모습'),
    INDOOR: () => sv(`${body(70, { mine: 1, arm: [[14, 86], [32, 78]] })}${phone(107, 74, 90)}${sight(115, 74, 236, 74)}<path class="sv-wall" d="M244 22V169"/><rect class="sv-win" x="240" y="48" width="8" height="54" rx="2"/>${txt(174, 64, '가슴 높이, 똑바로')}`, '서서 폰을 가슴 높이에 똑바로 세워 벽을 정면으로 찍는 모습')
  };

  // 위에서 내려다본 빛 자리. who: 찍히는 대상 이름
  function topView(id) {
    const kind = id === 'INDOOR' ? 'I' : id.startsWith('FOOD') ? 'F' : id === 'HALF_PORTRAIT' ? 'P' : 'O';
    const you = { P: '상대', O: '상대', F: '음식', I: '공간' }[kind];
    return `<svg viewBox="0 0 300 170" width="100%" role="img" aria-label="위에서 본 그림. 빛이 ${you} 옆에서 들어온다">
      <rect class="sv-win" x="14" y="34" width="10" height="92" rx="3"/>${txt(19, 26, kind === 'O' ? '빛' : '창문')}
      <g class="sv-ray"><path d="M36 54H116M36 80H104M36 106H116"/><path d="M110 48l8 6l-8 6M98 74l8 6l-8 6M110 100l8 6l-8 6"/></g>
      ${kind === 'P' ? '<rect class="sv-tablefill" x="134" y="66" width="52" height="34" rx="6"/>' : ''}
      <circle class="sv-youfill" cx="160" cy="42" r="15"/>${txt(184, 47, you, 'start')}
      <circle class="sv-mefill" cx="160" cy="128" r="15"/>${txt(184, 133, '나', 'start')}
      <path class="sv-sight" d="M160 110V${kind === 'P' ? 102 : 62}"/></svg>`;
  }

  // ---------------------------------------------------------------- 배경 고르기용 소품
  const deskHands = `<rect y="168" width="150" height="32" fill="#f4f0e8"/><path d="M0 168H150" stroke="#d8cfbf" stroke-width="2"/>`;
  const hands = (x, y) => `<g fill="#f3cdad" stroke="#d9a37f" stroke-width="1"><ellipse cx="${x - 9}" cy="${y}" rx="11" ry="7" transform="rotate(14 ${x - 9} ${y})"/><ellipse cx="${x + 9}" cy="${y}" rx="11" ry="7" transform="rotate(-14 ${x + 9} ${y})"/></g>`;
  const calmCafe = `<rect width="150" height="200" fill="#ddd5c8"/><rect x="-6" y="0" width="34" height="168" fill="#fffbe8"/><path d="M28 0V168" stroke="#5b5f63" stroke-width="4"/><path d="M36 0Q31 84 38 168H48Q43 84 47 0Z" fill="#f3ede1"/>`;
  const carWindow = `<rect width="150" height="200" fill="#dfe5ea"/><rect x="-10" y="18" width="112" height="72" rx="16" fill="#5f6873"/><rect x="4" y="26" width="84" height="26" rx="8" fill="#8d9aa8"/><rect x="30" y="62" width="40" height="13" rx="2" fill="#fff"/><path d="M36 69H64" stroke="#333" stroke-width="3"/><rect x="2" y="60" width="14" height="8" fill="#c8372e"/><rect x="84" y="60" width="14" height="8" fill="#c8372e"/><path d="M112 0V104" stroke="#2b2f33" stroke-width="6"/><path d="M122 44H146V70H122ZM126 70V104M142 70V104" stroke="#2f6b46" stroke-width="5" fill="none"/>`;
  const vase = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="3" cy="1" rx="18" ry="4" fill="#000" opacity=".16"/><g stroke="#4f7a4c" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M0 -24Q-4 -46 -14 -58M0 -24Q2 -50 2 -68M0 -24Q6 -46 16 -56M-2 -24Q-22 -34 -30 -12M2 -24Q22 -32 28 -14"/></g><path d="M-11 0L-10 -26H10L11 0Z" fill="#f6f1e6"/><g fill="#fffdf6" stroke="#ddd3bd" stroke-width="1"><circle cx="-14" cy="-60" r="9"/><circle cx="3" cy="-71" r="10"/><circle cx="17" cy="-58" r="9"/></g><g fill="#efb52e"><circle cx="-14" cy="-60" r="3"/><circle cx="3" cy="-71" r="3.4"/><circle cx="17" cy="-58" r="3"/></g></g>`;
  const shelf = `<path d="M98 78V200" stroke="#9aa0a5" stroke-width="4"/><rect x="98" y="78" width="60" height="7" fill="#c79a62"/><rect x="98" y="146" width="60" height="7" fill="#c79a62"/><rect x="108" y="40" width="34" height="38" fill="#fff" stroke="#23262a" stroke-width="5"/><rect x="118" y="112" width="40" height="34" rx="3" fill="#23262a"/>`;

  // ---------------------------------------------------------------- 문구 + 그림 쌍
  const T = { bg: '배경', light: '빛', angle: '각도', place: '위치', mood: '감성' };
  const L = {};

  L.HALF_PORTRAIT = {
    bg: { t: '상대 뒤에 빈 벽이나 커튼이 오게 앉아요', how: '앉기 전에 상대 자리 뒤를 먼저 보세요. 메뉴판과 다른 손님이 보이면 방향을 돌리거나 자리를 바꿔요.',
      bad: ['뒤가 먼저 보여요', () => shot(cafe({ clutter: 1 }) + person({ x: 75, y: 92, s: .95 }))], good: ['뒤가 조용해 얼굴이 보여요', () => shot(calmCafe + person({ x: 88, y: 92, s: .95 }))] },
    light: { t: '창문은 등 뒤가 아니라 얼굴 앞이나 옆에', how: '창의 부드러운 빛이 얼굴 앞이나 옆에서 오게 앉으세요. 천장 조명 바로 아래, 강한 옆빛, 노란 등과 창빛이 섞인 자리는 피해요. 못 바꾸면 얼굴을 누르고 ☀️를 오른쪽으로 밀어요.', top: 1,
      bad: ['창문이 뒤라 얼굴이 까매요', () => shot(cafe({ window: 'back', wall: '#8d8478' }) + person({ x: 75, y: 70, s: 1.15, lit: 'back' }))], good: ['부드러운 창빛에 얼굴이 살아나요', () => shot(cafe({ window: 'left' }) + person({ x: 84, y: 70, s: 1.15, lit: 'left' }))] },
    angle: { t: '기본은 상대 눈높이예요', how: '팔꿈치를 테이블에 대고 폰을 벽처럼 세우세요. 살짝 위에서 찍을 때는 상대 몸을 조금 돌려요. 아래에서 올려 찍는 건 피하세요.', side: 1,
      bad: ['너무 위에서 찍어 머리만 커요', () => shot(cafe() + person({ x: 75, y: 74, s: 1.2, high: 1 }))], good: ['같은 높이라 비율이 자연스러워요', () => shot(cafe() + person({ x: 75, y: 66, s: 1.2 }))] },
    place: { taste: 1, t: '밝은 창가에서 얼굴을 크게 담아요', how: '화보처럼 꾸미지 말고 평소처럼 있을 때 찍어요.', also: '찍는 방법: 다가가지 말고 1m 넘게 물러나 2~3배로 당겨요. 카메라를 보면 얼굴을 가운데에 두고, 눈을 한 번 누르고 찍어요.',
      bad: ['얼굴이 작게 보여요', () => shot(cafe({ window: 'left' }) + person({ x: 84, y: 112, s: .62, lit: 'left' }))], good: ['밝은 얼굴이 크게 보여요', () => shot(cafe({ window: 'left' }) + person({ x: 80, y: 84, s: 1.85, lit: 'left' }), { tap: [80, 84, 24] })] },
    mood: { t: '창밖을 보게 하고, 보는 쪽을 비워요', how: '"저기 봐봐" 하고 시선을 돌린 순간에 찍으세요. 얼굴을 한쪽에 두고 보는 쪽을 넓게 남겨요.',
      bad: ['보는 쪽이 막혀 답답해요', () => shot(cafe({ window: 'left', wall: '#e8d9c0' }) + person({ x: 40, y: 78, s: 1.05, lit: 'left', look: 'side', cloth: '#f4ead8' }))], good: ['시선 쪽에 여백이 있어요', () => shot(cafe({ window: 'left', wall: '#e8d9c0' }) + person({ x: 104, y: 78, s: 1.05, lit: 'left', look: 'side', cloth: '#f4ead8' }))] }
  };
  L.FULL_PORTRAIT = {
    bg: { t: '뒤가 단순한 벽이나 길을 골라요', how: '간판과 주차된 차가 없는 쪽을 등지게 하세요. 머리 뒤로 기둥이 지나가면 한 걸음만 옆으로 옮겨요.',
      bad: ['간판과 기둥이 겹쳐요', () => shot(street({ extra: '<path d="M75 0V128" stroke="#5b6066" stroke-width="7"/><rect x="2" y="66" width="42" height="18" fill="#c8372e"/><rect x="106" y="50" width="42" height="18" fill="#2f6fa3"/><rect x="104" y="104" width="50" height="26" rx="8" fill="#5f6873"/>' }) + full({ x: 75, foot: 186, h: 138, leg: .54 }))], good: ['사람만 또렷해요', () => shot('<rect width="150" height="200" fill="#c9b79c"/><rect y="150" width="150" height="50" fill="#a9a59c"/>' + full({ x: 84, foot: 186, h: 138, leg: .54 }))] },
    light: { t: '얼굴에 해가 바로 닿지 않는 밝은 그늘로', how: '실무 팁: 건물 그늘 끝처럼 밝지만 햇빛이 바로 닿지 않는 곳에 세우세요. 얼굴 그림자가 사라져요.', top: 1,
      bad: ['뒤가 밝은 하늘이라 사람이 까매요', () => shot(street({ sky: '#f4ead0', sun: [100, 44] }) + full({ x: 75, foot: 188, h: 146, leg: .54, lit: 'back' }))], good: ['그늘에서 색이 고르게 나와요', () => shot(street({ ground: '#a9a59c' }) + full({ x: 75, foot: 188, h: 146, leg: .54 }))] },
    angle: { t: '폰을 명치에서 가슴 높이에 세워요', how: '2026 트렌드: 폰을 명치에서 가슴 높이에 벽처럼 세우고 두세 걸음 물러나세요. 눈높이에서 내려찍으면 다리가 짧아지고, 폰을 낮춰 올려 찍으면 늘린 티가 나요.', side: 1,
      bad: ['위에서 찍어 다리가 짧아요', () => shot(street({ hz: 92 }) + full({ x: 75, foot: 180, h: 130, leg: .39, head: .098 }))], good: ['다리가 길어 보여요', () => shot(street({ hz: 146 }) + full({ x: 75, foot: 190, h: 156, leg: .57, head: .054 }))] },
    place: { t: '발을 화면 아래쪽에, 끝에서 조금만 띄워요', how: '머리와 발끝이 다 들어왔는지 먼저 보세요. 발 아래 바닥은 조금만 남기고 머리 위를 넉넉히 비우면 키가 커 보여요.',
      bad: ['발 아래 바닥이 너무 넓어요', () => shot(street({ hz: 108 }) + full({ x: 75, foot: 146, h: 108, leg: .52 }), { grid: 1 })], good: ['발 아래가 조금만 남았어요', () => shot(street({ hz: 138 }) + full({ x: 75, foot: 192, h: 146, leg: .55 }), { grid: 1 })] },
    mood: { t: '걷는 순간을, 한쪽을 비워서', how: '"저기까지 걸어가 봐" 하고 걷는 방향 앞쪽을 넓게 남겨요. 촬영 기술: 걷는 동안 여러 장 이어서 찍으세요.',
      bad: ['차렷 자세로 서 있어요', () => shot(street() + full({ x: 75, foot: 184, h: 138, leg: .53 }))], good: ['걷는 쪽에 여백이 있어요', () => shot(street({ sky: '#f3dfc4', b1: '#e2c49c', b2: '#cfa97e', ground: '#cbb193' }) + full({ x: 102, foot: 188, h: 122, leg: .56, walk: 1 }))] }
  };
  L.FOOD_SINGLE = {
    bg: { t: '접시 뒤에 테이블만 남겨요', how: '폰을 천천히 높이 들어 보세요. 창밖과 옆자리가 화면에서 사라지면 멈춰요. 휴지와 반찬 그릇은 옆으로 치워요.',
      bad: ['창밖 차가 먼저 보여요', () => shot(carWindow + '<rect y="100" width="150" height="100" fill="#d9cfc0"/>' + dish(66, 138, 48, .36) + cup(122, 182, 13))], good: ['테이블과 음식만 있어요', () => shot('<rect width="150" height="200" fill="#d9cfc0"/>' + cup(128, 30, 20) + dish(72, 114, 60, .68))] },
    light: { t: '천장 조명 말고 창문 옆자리로', how: '창빛이 접시 옆에서 들어오게 앉으세요. 폰 그림자가 지면 몸을 반 걸음 비켜요.', top: 1,
      bad: ['폰 그림자가 덮었어요', () => shot(wood(0, '#94663d') + dish(75, 108, 60, .66) + '<path d="M40 60H124V200H30Z" fill="#20130a" opacity=".5"/>', { shade: .12 })], good: ['옆빛에 윤기가 살아나요', () => shot(wood(0, '#b98a60') + '<path d="M0 0H60L120 200H0Z" fill="#fff4cc" opacity=".32"/>' + dish(75, 108, 60, .66, { lit: 'left' }))] },
    angle: { t: '책을 내려다보듯 절반만 숙여요', how: '앉은 자리에서 폰을 절반만 숙이세요. 너무 세우면 음식은 납작하고 뒤쪽만 보여요.', side: 1,
      bad: ['너무 세워서 뒤가 다 보여요', () => shot(cafe({ clutter: 1 }) + `<rect y="112" width="150" height="88" fill="#a87850"/>` + dish(75, 146, 56, .2))], good: ['윗면과 높이가 같이 보여요', () => shot(wood(0) + dish(75, 108, 62, .66))] },
    place: { t: '접시는 가운데에, 끝은 잘려도 돼요', how: '테이블만 보이면 조금 다가가 접시를 가운데에 두세요. 접시 끝이 조금 잘리면 더 가까이 느껴져요.',
      bad: ['멀고 테이블만 넓어요', () => shot(wood(0) + dish(75, 100, 32, .66))], good: ['가깝고 가운데에 있어요', () => shot(wood(0) + dish(75, 108, 72, .66))] },
    mood: { taste: 1, t: '가득 채우거나, 흰 배경에 비우거나', how: '둘 중 하나로 정하고, 손이나 먹는 과정보다 음식만 담아요.',
      bad: ['손이 같이 나와요', () => shot(wood(0, '#b98a60') + dish(66, 92, 58, .66, { lit: 'left' }) + hand(112, 146, -14))], good: ['흰 배경에 음식만 있어요', () => shot('<rect width="150" height="200" fill="#f8f6f1"/>' + dish(75, 104, 44, .66))] }
  };
  const spread = (gap, o = {}) => dish(75, 100, 34, 1, { f: 'soup', ...o }) + dish(75 - 44 * gap, 100 - 50 * gap, 25, 1, { f: 'pasta', ...o }) + dish(75 + 46 * gap, 100 - 44 * gap, 22, 1, { f: 'salad', ...o }) + dish(75 - 46 * gap, 100 + 46 * gap, 21, 1, { f: 'rice', ...o }) + dish(75 + 40 * gap, 100 + 52 * gap, 25, 1, { f: 'side', ...o });
  L.FOOD_SPREAD = {
    bg: { t: '휴지와 물병부터 치워요', how: '찍기 전에 휴지, 물병, 휴대폰을 테이블 밖으로 옮기세요. 음식과 그릇만 남으면 절반은 끝난 거예요.',
      bad: ['음식 아닌 것이 섞였어요', () => shot(wood(0) + spread(.95) + '<rect x="4" y="84" width="22" height="38" rx="4" fill="#23262a"/><rect x="118" y="92" width="34" height="26" fill="#fff" transform="rotate(14 135 105)"/><circle cx="76" cy="180" r="13" fill="#5aa0c8"/><circle cx="76" cy="180" r="6" fill="#fff"/><rect x="62" y="6" width="32" height="22" fill="#fff" transform="rotate(-16 78 17)"/>')], good: ['음식만 남았어요', () => shot(wood(0) + spread(1))] },
    light: { t: '조명 바로 아래를 피해 반 걸음 옆으로', how: '폰 그림자가 음식 위에 생기면 반 걸음 옆으로 움직이세요. 그림자가 테이블 밖으로 나가면 찍어요.', top: 1,
      bad: ['내 그림자가 한가운데 있어요', () => shot(wood(0) + spread(1) + '<path d="M52 70H104V200H38Z" fill="#1c120a" opacity=".5"/>')], good: ['그림자 없이 고르게 밝아요', () => shot(wood(0, '#b98a60') + spread(1, { lit: 'left' }))] },
    angle: { t: '폰을 테이블과 나란히 눕혀요', how: '테이블 바로 위에서 폰을 평평하게 드세요. 화면 가운데 십자 표시가 있으면 하나로 겹칠 때 찍어요.', side: 1,
      bad: ['비스듬해서 뒤 그릇이 가려요', () => shot(wood(34) + dish(52, 62, 22, .42, { f: 'rice' }) + dish(104, 62, 22, .42, { f: 'salad' }) + dish(46, 104, 34, .46) + dish(112, 108, 32, .46, { f: 'side' }) + dish(78, 158, 50, .5, { f: 'soup' }))], good: ['모든 그릇이 동그랗게 보여요', () => shot(wood(0) + spread(1))] },
    place: { t: '큰 그릇은 가운데, 접시는 바짝', how: '제일 큰 메뉴를 가운데 놓고 나머지를 손가락 하나 간격으로 모으세요. 가장자리 접시는 조금 잘려도 괜찮아요.',
      bad: ['빈 테이블이 더 많아요', () => shot(wood(0) + dish(75, 100, 22, 1, { f: 'soup' }) + dish(24, 34, 17, 1) + dish(126, 40, 15, 1, { f: 'salad' }) + dish(26, 168, 15, 1, { f: 'rice' }) + dish(124, 166, 17, 1, { f: 'side' }))], good: ['꽉 차서 푸짐해 보여요', () => shot(wood(0) + spread(1.02) + cup(18, 100, 13) + cup(134, 102, 12))] },
    mood: { taste: 1, t: '음식만으로 풍성하게 채워요', how: '손이나 먹는 과정보다 음식만 가득 담아요.',
      bad: ['손이 같이 나와요', () => shot(wood(0, '#b98a60') + spread(1, { lit: 'left' }) + hand(118, 140, -18))], good: ['음식으로 가득 찼어요', () => shot(wood(0, '#b98a60') + spread(1.02, { lit: 'left' }) + cup(18, 100, 13) + cup(134, 102, 12))] }
  };
  const tableLow = (y = 150, wall = '#e9e0d2') => `<rect width="150" height="200" fill="${wall}"/><rect y="${y}" width="150" height="${200 - y}" fill="#a87850"/><path d="M0 ${y}H150" stroke="#8b6040" stroke-width="2"/>`;
  L.FOOD_LAYER = {
    bg: { t: '케이크 뒤를 멀리 비워요', how: '접시를 테이블 앞쪽 끝으로 당기고 뒤의 컵을 치우세요. 뒤가 벽이면 가장 깔끔해요.',
      bad: ['컵이 겹쳐 답답해요', () => shot(tableLow() + '<rect x="92" y="92" width="34" height="60" rx="4" fill="#5a7c93"/><rect x="18" y="100" width="28" height="52" rx="4" fill="#b5523b"/>' + cake(72, 162, 62))], good: ['뒤가 비어 케이크만 보여요', () => shot(tableLow() + cake(84, 164, 76))] },
    light: { t: '창빛이 옆에서 들어오게', how: '접시를 돌려 자른 면에 창빛이 비스듬히 닿게 하세요. 크림 결이 살아나요.', top: 1,
      bad: ['창문이 뒤라 앞면이 어두워요', () => shot(`<rect width="150" height="200" fill="#8d8478"/><rect x="20" y="0" width="110" height="118" fill="#fffdf4"/><rect y="150" width="150" height="50" fill="#6b4a30"/>` + cake(75, 162, 84) + '<rect x="30" y="80" width="92" height="84" fill="#1c120a" opacity=".5"/>')], good: ['옆빛에 결이 보여요', () => shot(tableLow(150, '#efe5d3') + '<path d="M0 0H36L110 150H0Z" fill="#fff6cf" opacity=".6"/>' + cake(80, 162, 84, { lit: 'left' }))] },
    angle: { t: '폰을 케이크 높이까지 내려요', how: '폰 아래쪽을 테이블에 거의 붙이고 벽처럼 세우세요. 위에서 찍으면 층이 안 보여요.', side: 1,
      bad: ['위에서 찍어 층이 안 보여요', () => shot(wood(0) + cakeTop(75, 104))], good: ['층이 또렷하게 보여요', () => shot(tableLow() + cake(75, 162, 84))] },
    place: { t: '케이크는 아래쪽에, 위는 비워요', how: '케이크를 좌우 가운데에 두고 조금 아래로 내리세요. 크림이 보이는 앞면을 한 번 누르고 찍어요.',
      bad: ['멀어서 작게 보여요', () => shot(tableLow(118) + cake(75, 128, 40))], good: ['가깝고 위가 비어 있어요', () => shot(tableLow() + cake(75, 168, 78), { tap: [75, 140, 16] })] },
    mood: { taste: 1, t: '흰 배경에 비우거나, 가득 채우거나', how: '둘 중 하나로 정하고, 먹던 모습보다 디저트만 담아요.',
      bad: ['먹던 자국과 포크가 보여요', () => shot(tableLow(150, '#efe5d3') + cake(92, 162, 80, { lit: 'left', bite: 1, bg: '#efe5d3' }) + '<path d="M6 176L46 168M46 168l12 -5M46 168l13 -2M46 168l12 2" stroke="#d5d9dd" stroke-width="3" stroke-linecap="round"/>')], good: ['흰 배경에 케이크만 있어요', () => shot('<rect width="150" height="200" fill="#f8f6f1"/><rect y="150" width="150" height="50" fill="#ece8df"/>' + cake(75, 164, 72))] }
  };
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0L-2 -34H2L3 0Z" fill="#5b402b"/><g fill="#3f6b45"><circle cx="0" cy="-52" r="20"/><circle cx="-14" cy="-40" r="14"/><circle cx="14" cy="-40" r="14"/></g></g>`;
  L.LANDSCAPE = {
    bg: { t: '주인공 하나를 고르고 뒤를 비워요', how: '나무, 배, 사람 중 하나를 고르세요. 옆으로 몇 걸음 옮겨 그 뒤에 하늘이나 바다만 남겨요.',
      bad: ['간판과 전선이 겹쳐요', () => shot(sea({ hz: 122, beach: 160 }) + '<path d="M0 34L150 48M0 46L150 58" stroke="#33383e" stroke-width="2"/><path d="M84 0V172" stroke="#5b6066" stroke-width="6"/><rect x="112" y="84" width="34" height="26" fill="#c8372e"/><path d="M129 110V170" stroke="#5b6066" stroke-width="4"/>' + tree(98, 172, 1.3))], good: ['나무 뒤가 비어 있어요', () => shot(sea({ hz: 122, beach: 160 }) + tree(100, 172, 1.3))] },
    light: { t: '한낮을 피해 해가 낮을 때', how: '실무 팁: 해 뜬 뒤 한 시간이나 해 지기 전 한 시간에 찍어 보세요. 한낮이면 해를 등지고 찍으세요.',
      bad: ['한낮이라 색이 날아갔어요', () => shot(sea({ hz: 128, sky: ['#f2f6f7', '#ffffff'], sun: [112, 24, 12], sea: '#a9c0c8', hill: '#b9c6ca', beach: 172, sand: '#f7f0de' }))], good: ['해가 낮을 때 찍었어요', () => shot(sea({ hz: 128, sky: ['#6f7fb0', '#f7b47c'], sun: [104, 108, 13], sunC: '#fff0c0', sea: '#4a6387', hill: '#4d5675', beach: 172, sand: '#c99a72' }))] },
    angle: { t: '수평부터 맞추고 찍어요', how: '카메라 설정에서 격자와 수평 안내선을 켜세요. 안내선이 맞았을 때 찍으면 돼요.', side: 1,
      bad: ['바다가 기울었어요', () => shot(sea({ hz: 128, cloud: 1 }), { tilt: 7 })], good: ['수평선이 반듯해요', () => shot(sea({ hz: 128, cloud: 1 }))] },
    place: { t: '하늘과 앞 풍경 중 예쁜 쪽을 넓게', how: '하늘이 예쁘면 하늘을, 앞이 예쁘면 땅을 넓게 담으세요. 격자선에 꼭 맞추거나 좌우를 억지로 똑같게 하지 않아도 돼요.',
      bad: ['예쁜 하늘이 좁게 담겼어요', () => shot(sea({ hz: 62, cloud: 1 }))], good: ['예쁜 하늘이 넓게 담겼어요', () => shot(sea({ hz: 134, cloud: 1 }))] },
    mood: { t: '사람을 작게 넣어요', how: '상대를 멀리 세우고 뒷모습을 찍으세요. 사람이 작을수록 풍경이 커 보여요.',
      bad: ['엽서처럼 풍경만 있어요', () => shot(sea({ hz: 128, beach: 164 }))], good: ['장소에 이야기가 생겨요', () => shot(sea({ hz: 128, sky: ['#8b93bd', '#f5c79c'], sea: '#547396', hill: '#5d6885', beach: 162, sand: '#d6b188' }) + full({ x: 50, foot: 180, h: 48, leg: .54 }))] }
  };
  L.INDOOR = {
    bg: { t: '빈 벽을 먼저 찾고 그 앞에 놓아요', how: '아무것도 없는 벽을 화면에 넓게 담으세요. 꽃병이나 의자를 그 앞에 두고, 옆 가구는 과감히 잘라요.',
      bad: ['다 담아서 어수선해요', () => shot(room({ stuff: 1 }) + vase(72, 178, .8))], good: ['빈 벽 덕에 꽃이 보여요', () => shot('<rect width="150" height="200" fill="#cfc6b7"/>' + shelf + '<rect y="180" width="98" height="20" fill="#2b2e32"/>' + vase(48, 186, 1.15))] },
    light: { t: '창빛이 있으면 천장 조명은 꺼요', how: '불을 끌 수 있으면 끄고 창빛만 쓰세요. 카페라면 창가 쪽 구석을 골라요.', top: 1,
      bad: ['조명이 섞여 누렇게 떠요', () => shot(room({ wall: '#e8c98a', floor: '#b07a3c', winC: '#dfe8ee', chair: [106, 178, 1.15] }) + '<circle cx="104" cy="14" r="9" fill="#fff6c8"/><circle cx="104" cy="14" r="22" fill="#ffe58a" opacity=".5"/>')], good: ['창빛이 바닥에 떨어져요', () => shot(room({ beam: 1, chair: [112, 178, 1.15] }))] },
    angle: { t: '폰을 숙이거나 젖히지 않아요', how: '가슴 높이에서 벽처럼 똑바로 세우세요. 문틀과 기둥이 격자 세로선과 나란하면 맞아요.', side: 1,
      bad: ['벽이 위로 쏠려 보여요', () => shot(room({ conv: .3, chair: [106, 178, 1.15] }))], good: ['벽과 창문이 곧게 섰어요', () => shot(room({ chair: [106, 178, 1.15] }))] },
    place: { t: '벽을 정면으로 마주 보고 서요', how: '벽과 어깨가 나란해지게 서세요. 주인공이 하나면 가운데에 두어도 좋아요.',
      bad: ['물건이 붙어 있어 답답해요', () => shot(room({ win: false, chair: [75, 176, 1], plant: [46, 176, .8] }))], good: ['창문과 의자가 따로 보여요', () => shot(room({ chair: [106, 178, 1.15] }))] },
    mood: { taste: 1, t: '좌우가 같은 모양이나 빛 장식을 담아요', how: '양쪽이 똑같은 공간이나 줄지어 켜진 조명처럼 모양이 뚜렷한 곳을 골라요.',
      bad: ['눈에 띄는 모양이 없어요', () => shot(room({ stuff: 1, chair: [75, 178, 1] }))], good: ['좌우와 조명이 짝을 이뤄요', () => shot(room({ win: false, plant: [32, 178, .9] }) + plant(118, 178, .9) + chair(75, 180, 1) + '<path d="M0 22Q37 50 75 26Q113 50 150 22" fill="none" stroke="#8b7a60" stroke-width="1.6"/><g fill="#ffd978">' + [[14, 32], [37, 37], [58, 33], [75, 26], [92, 33], [113, 37], [136, 32]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="8" opacity=".35"/><circle cx="${p[0]}" cy="${p[1]}" r="3.6"/>`).join('') + '</g>')] }
  };

  // 행크 취향 (2026-12-17, 행크가 사진을 보고 고른 결과). 논문 근거도 트렌드도 아니므로 따로 표시한다.
  const calm = '색은 차분하게. 진하고 선명한 색은 취향이 아니에요.';
  const spot = '한쪽을 비워 둔 배치가 더 좋고, 가운데도 괜찮아요.';
  const face = '밝은 창가에서 평범하고 자연스러운 얼굴을 크게. 화보 같은 연출은 취향이 아니에요.';
  const food = ['풍성하게 가득 채우거나, 흰 배경에 깨끗이 비우거나 둘 중 하나.', '손이나 과정보다 음식만. 찍는 각도는 어느 쪽이든 좋아요.'];
  window.TASTE = {
    HALF_PORTRAIT: [face, spot, calm],
    FULL_PORTRAIT: ['온몸 사진보다 얼굴을 크게 담은 사진이 취향이에요.', spot, calm],
    FOOD_SINGLE: [...food, spot, calm], FOOD_SPREAD: [...food, calm], FOOD_LAYER: [...food, spot, calm],
    LANDSCAPE: [spot, calm],
    INDOOR: ['좌우가 같은 모양이나 빛 장식처럼 모양이 뚜렷한 곳.', spot, calm]
  };

  window.LESSONS = L;
  window.LESSON_TOPICS = T;
  window.lessonSide = id => SIDE[id]();
  window.lessonTop = topView;
})();
