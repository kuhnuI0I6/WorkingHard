'use strict';
const DATA = window.PROJECT_DATA, $= id=>document.getElementById(id), regions = ['Hong Kong', 'Taiwan', 'Japan'], years = [2021, 2022, 2023, 2024, 2025], ages = ['25–34', '25–29', '25–29'], wageNames = ['median monthly employment earnings', 'median monthly regular earnings', 'mean scheduled monthly earnings'], essentials = ['Utilities', 'Food', 'Food'];
const f = v=>v.toFixed(1), idx =arr=>arr.map(v=>v / arr[0] * 100), gain = arr=>arr.at(-1) - 100, wages= i=>idx(DATA.pay[regions[i]][ages[i]]['Both sexes']), prices = (i, cat)=>idx(DATA.annual[regions[i]][cat]), real = i=>100 * (wages(i).at(-1)/ prices(i, 'All items').at(-1) - 1);
const wrapSvg = (body, label, w = 560, h = 286)=>`<svg class="chart-svg" role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><title>${label}</title>${body}</svg>`;
const spending = regions.map((r, i)=>{const p = DATA.spending[r][i === 0?'Overall':'All households'], [housing, food] = p.shares;return {r, period:p.period, vals:[housing, food, 100 - housing - food]}});
function spend(stage){let root= $('spend-chart');if(!root.children.length){root.innerHTML = '<div class="scale"><span>0%</span><span>50%</span><span>100%</span></div>' + spending.map(({r, period, vals})=>`<div class="spend-row" data-region="${r}"><div class="spend-label"><span>${r}</span><small>${period}</small></div><div class="stack" aria-label="${r}: housing ${f(vals[0])}%, food ${f(vals[1])}%, other ${f(vals[2])}%">${vals.map((v, j)=>`<span class="${['housing', 'food', 'other'][j]}" style="flex:0 0 ${v}%" title="${f(v)}%">${f(v)}%</span>`).join('')}</div></div>`).join('');}root.querySelectorAll('.spend-row').forEach((el, i)=>el.classList.toggle('dim', stage < 3 && i !== stage));}
function payPlot(i, mini = false){const w= mini?175:560, h = mini?164:263, l = mini?28:44, r = mini?166:539, t = mini?12:16, b = mini?139:228;const x = j=>l + (r -l) * j / 4, y = v=>b - (v -95) / 35 * (b - t);let content = [100, 110, 120, 130].map(v=>`<line class="${v === 100?'baseline':'grid'}" x1="${l}" x2="${r}" y1="${y(v)}" y2="${y(v)}"/><text x="${l - 5}" y="${y(v) + 4}" text-anchor="end" style="font-size:${mini?9:12}px">${v}</text>`).join('');let sets = [{a:prices(i, 'All items'), c:'cpi-line', label:'Overall CPI'}, {a:prices(i, essentials[i]), c:'cost-line', label:essentials[i]}, {a:wages(i), c:'wage-line', label:'Wages'}];sets.forEach(({a, c, label})=>{let pts =a.map((v, j)=>[x(j), y(v)]), len = pts.slice(1).reduce((s, p, j)=>s + Math.hypot(p[0] -pts[j][0], p[1] - pts[j][1]), 0);content +=`<polyline class="${c} ${c === 'cpi-line'?'':'draw'}" ${c === 'cpi-line'?'stroke-dasharray="4 4"':`style="--length:${len +1}"`} points="${pts.map(p=>p.join(',')).join(' ')}" stroke-width="${mini?2:3}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;if(!mini)content += pts.map(([px, py], j)=>`<circle cx="${px}" cy="${py}" r="3" fill="var(--${c === 'wage-line'?'teal':c === 'cost-line'?'rust':'muted'})"><title>${label} ${years[j]}: ${f(a[j])}</title></circle>`).join('');});content += years.map((v, j)=>mini && j !== 0 && j !== 4?'':`<text x="${x(j)}" y="${b + 20}" text-anchor="${mini?(j=== 0?'start':'end'):'middle'}" style="font-size:${mini?9:12}px">${v}</text>`).join('');return wrapSvg(content,`${regions[i]}, 2021 to 2025: wages +${f(gain(wages(i)))}%, overall CPI +${f(gain(prices(i, 'All items')))}%, ${essentials[i]} +${f(gain(prices(i, essentials[i])))}%`, w, h);}
const paySourceLinks = ["<a href=\"https://www.censtatd.gov.hk/en/web_table.html?id=210-06314\" target=\"_blank\" rel=\"noopener noreferrer\">C&amp;SD Employment Earnings, Table 210-06314</a>; <a href=\"https://www.censtatd.gov.hk/en/web_table.html?id=510-60001A\" target=\"_blank\" rel=\"noopener noreferrer\">C&amp;SD Consumer Price Indices, Table 510-60001A</a>.", "<a href=\"https://earnings.dgbas.gov.tw/query_payroll.aspx\" target=\"_blank\" rel=\"noopener noreferrer\">DGBAS Earnings Exploration &amp; Information System</a>; <a href=\"https://data.gov.tw/en/datasets/6019\" target=\"_blank\" rel=\"noopener noreferrer\">DGBAS Consumer Price Index</a>.", "<a href=\"https://www.mhlw.go.jp/toukei/list/chinginkouzou.html\" target=\"_blank\" rel=\"noopener noreferrer\">MHLW Basic Survey on Wage Structure, Table 2 (2021–2025)</a>; <a href=\"https://www.stat.go.jp/english/data/cpi/index.html\" target=\"_blank\" rel=\"noopener noreferrer\">Statistics Bureau of Japan, Consumer Price Index</a>.", "<a href=\"https://www.censtatd.gov.hk/en/web_table.html?id=210-06314\" target=\"_blank\" rel=\"noopener noreferrer\">Hong Kong earnings</a>, <a href=\"https://www.censtatd.gov.hk/en/web_table.html?id=510-60001A\" target=\"_blank\" rel=\"noopener noreferrer\">CPI</a>; <a href=\"https://earnings.dgbas.gov.tw/query_payroll.aspx\" target=\"_blank\" rel=\"noopener noreferrer\">Taiwan earnings</a>, <a href=\"https://data.gov.tw/en/datasets/6019\" target=\"_blank\" rel=\"noopener noreferrer\">CPI</a>; <a href=\"https://www.mhlw.go.jp/toukei/list/chinginkouzou.html\" target=\"_blank\" rel=\"noopener noreferrer\">Japan wages (Table 2)</a>, <a href=\"https://www.stat.go.jp/english/data/cpi/index.html\" target=\"_blank\" rel=\"noopener noreferrer\">CPI</a>."];
function pay(stage){$('pay-source').innerHTML= 'Source: ' + paySourceLinks[stage];const final = stage === 3;$('pay-title').textContent = final?'The three paths to 2025':`Pay and prices in ${regions[stage]}`;$('pay-sub').textContent =final?'Hong Kong 25–34 · Taiwan & Japan 25–29':`Ages ${ages[stage]} · ${wageNames[stage]}`;$('pay-chart').innerHTML = final?`<div class="small-multiples">${regions.map((r, i)=>`<div><p class="mini-title">${r}</p>${payPlot(i, true)}</div>`).join('')}</div>`:payPlot(stage);$('pay-key').innerHTML =`<span><i class="income"></i>Wages</span><span><i class="cpi"></i>Overall CPI</span><span><i class="housing"></i>${final?'Selected essential (HK utilities; TW & JP food)':essentials[stage] + ' CPI'}</span>`;$('pay-summary').innerHTML = regions.map((r, i)=>`<div class="${stage=== i?'current':''}">${r}<b>+${f(real(i))}%</b> CPI-adjusted pay</div>`).join('');}
const income = [[10000, 14999], [15000, 19999], [20000, 24999], [25000, 29999], [30000, 39999], [40000, 59999]], rent = [[2000, 3999], [4000, 5999], [6000, 7999], [8000, 9999], [10000, 14999], [15000, 19999]], counts = [[60551, 55977, 54593, 41319, 66751, 67351], [19260, 16330, 12401, 9043, 14804, 15782], [8787, 8655, 7067, 4370, 5115, 4395], [4464, 4585, 4564, 3850, 6212, 5713], [6432, 8522, 10784, 8857, 16244, 25391], [2234, 2812, 3289, 2535, 6812, 12942]], mid = a=>(a[0] + a[1]) / 2;
function housing(stage){const l = 52, r= 535, t = 19, b = 246, x = v=>l+ (v - 10000) / 50000 * (r - l), y= v=>b - v / 20000 * (b - t);let c =[0, 5000, 10000, 15000, 20000].map(v=>`<line class="grid" x1="${l}" x2="${r}" y1="${y(v)}" y2="${y(v)}"/><text x="${l - 7}" y="${y(v) + 4}" text-anchor="end">${v / 1000}k</text>`).join('');c+= [10000, 20000, 30000, 40000, 50000, 60000].map(v=>`<text x="${x(v)}" y="${b + 19}" text-anchor="middle">${v / 1000}k</text>`).join('');c+=`<text x="${l}" y="12">Monthly rent (HK$)</text><text x="${(l + r) / 2}" y="284" text-anchor="middle">Monthly household income (HK$)</text>`;if(stage >= 1)[.3, .5].forEach(ratio=>{const max = Math.min(60000, 20000/ ratio), endX = x(max), endY = y(max * ratio);c +=`<path class="guide enter" d="M${x(10000)},${y(10000* ratio)} L${endX},${endY}"/><text class="guide-label" x="${endX - 4}" y="${endY + 13}" text-anchor="end">${ratio * 100}%</text>`;});counts.forEach((row, a)=>row.forEach((n, j)=>{const ratio =mid(rent[a]) / mid(income[j]), highlight = stage > 0 && ratio >=(stage === 1?.3:.5), colour = n < 5000?'#a6c5b9':n < 15000?'#699e90':n <30000?'#3d8075':'#205b55', detail =`Income HK$${income[j].map(v=>v.toLocaleString('en-HK')).join('–')}; rent HK$${rent[a].map(v=>v.toLocaleString('en-HK')).join('–')}; ${n.toLocaleString('en-HK')} households`;c +=`<circle class="scatter-dot" tabindex="0" role="img" aria-label="${detail}" data-detail="${detail}" cx="${x(mid(income[j]))}" cy="${y(mid(rent[a]))}" r="5.3" style="fill:${colour}" ${highlight?'data-highlight="true"':''}><title>${detail}</title></circle>`;}));$('housing-chart').innerHTML = wrapSvg(c,`Grouped Hong Kong household income and monthly rent, 2021. Darker equal-size dots represent more households. ${stage > 0?'Illustrative 30% and 50% income guides are visible.':''}`, 560, 292);$('point-detail').textContent ='Hover over or focus a dot to see the household count.';$('housing-chart').querySelectorAll('.scatter-dot').forEach(dot=>{const show = ()=>$('point-detail').textContent = dot.dataset.detail;dot.addEventListener('pointerenter', show);dot.addEventListener('focus', show);dot.addEventListener('click', show);});}
const diaryData = window.PHOTO_DIARY;
function imagePlaceholder(label, detail){const ph= document.createElement('div');ph.className = 'price-photo-placeholder';ph.innerHTML = '<svg viewBox="0 0 48 38" width="34" height="27" aria-hidden="true"><rect x="2" y="2" width="44" height="34" rx="1" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="32" cy="11" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M3 29L15 17L26 27L33 21L45 31" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';const text = document.createElement('span');text.textContent = label;ph.append(text);if(detail){const note =document.createElement('small');note.textContent = detail;ph.append(note);}return ph;}
const photoViewer = $('photo-viewer');
const viewerScroll = $('viewer-scroll');
const viewerImage = $('photo-viewer-image');
const zoomButton = $('photo-viewer-zoom');
let photoTrigger;

function setPhotoZoom(zoomed) {
  viewerScroll.toggleAttribute('data-zoomed', zoomed);
  if (zoomButton) {
    zoomButton.setAttribute('aria-pressed', String(zoomed));
    zoomButton.textContent = zoomed ? 'Fit photo' : 'Zoom in';
  }
  viewerScroll.scrollLeft = zoomed ? (viewerScroll.scrollWidth - viewerScroll.clientWidth) / 2 : 0;
  viewerScroll.scrollTop =zoomed ? (viewerScroll.scrollHeight - viewerScroll.clientHeight) / 2 : 0;
}

function openPhoto(item, trigger) {
  photoTrigger = trigger;
  $('photo-viewer-title').textContent = item.name;
  $('photo-viewer-price').textContent =item.price;
  $('photo-viewer-note').textContent = item.detail || '';
  viewerImage.alt = item.alt || item.name;
  viewerImage.src = item.image;
  setPhotoZoom(false);
  photoViewer.showModal();
}

if (zoomButton) zoomButton.addEventListener('click', () => setPhotoZoom(!viewerScroll.hasAttribute('data-zoomed')));
photoViewer.addEventListener('close', () => {
  const target = photoTrigger?.isConnected ? photoTrigger : $('diary-title');
  target.focus({preventScroll: true});
});
photoViewer.addEventListener('click', event => {
  if (event.target !== photoViewer) return;
  const {left, right, top, bottom} =photoViewer.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top|| event.clientY > bottom) photoViewer.close();
});

function diary(stage) {
  const scene = diaryData[stage];
  $('diary-title').textContent = scene.title;
  $('diary-sub').textContent = scene.subtitle;
  const list =$('diary-items');
  list.replaceChildren();
  scene.items.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    const box = document.createElement('div');
    box.className = 'product-photo';
    const placeholder =() => box.replaceChildren(imagePlaceholder('Photo ' + (index + 1), 'Product + price tag'));
    if (item.image) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className ='photo-open';
      button.setAttribute('aria-label', 'Enlarge photo of ' + item.name);
      button.setAttribute('aria-haspopup', 'dialog');
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.alt|| item.name;
      img.addEventListener('error', placeholder, {once: true});
      const badge = document.createElement('span');
      badge.className = 'photo-open-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      button.append(img, badge);
      button.addEventListener('click', () => openPhoto(item, button));
      box.append(button);
    } else placeholder();

    const line = document.createElement('div');
    line.className = 'product-line';
    const title = document.createElement('span');
    title.textContent = item.name;
    const price= document.createElement('b');
    price.textContent = item.price || 'HK$ —';
    line.append(title, price);
    card.append(box, line);
    if (item.detail) {
      const note = document.createElement('small');
      note.className ='product-note';
      note.textContent = item.detail;
      card.append(note);
    }
    list.append(card);
  });
  $('diary-caption').textContent = scene.caption || '';
}

let roomResizeObservers = [];
function renderRoomScene(scene, frame, list, readout, captionEl) {
  frame.replaceChildren();
  list.replaceChildren();
  list.hidden = true;
  readout.hidden = true;
  captionEl.textContent = scene.caption || 'Room photo and costs pending.';

  const placeholder =() => {
    frame.replaceChildren(imagePlaceholder('Room photo pending'));
    frame.classList.add('awaiting-photo');
    readout.hidden = true;
  };

  const entries = (scene.items || []).filter(item => item.price);
  const markers = [];
  const rows = [];
  if (entries.length) list.hidden= false;

  entries.forEach(item => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'diary-item room-cost-row';
    row.setAttribute('aria-label', item.name + ', '+ item.price);
    const label = document.createElement('span');
    label.textContent = item.name;
    const amount = document.createElement('b');
    amount.textContent = item.price;
    row.append(label, amount);
    const note= document.createElement('small');
    note.textContent = [item.timing, item.detail].filter(Boolean).join(' · ');
    if (note.textContent) row.append(note);
    row.addEventListener('click', () => {
      rows.forEach(other => other.classList.toggle('room-cost-active', other === row));
      markers.forEach(other => other.setAttribute('aria-pressed', String(other.dataset.item ===item.name)));
      readout.textContent = [item.name + ' · ' + item.price, item.timing, item.detail].filter(Boolean).join(' · ');
      readout.hidden = false;
      if (item.image) openPhoto(item, row);
    });
    list.append(row);
    rows.push(row);

    if (!scene.image || ![item.x, item.y].every(value => Number.isFinite(value) && value >= 0 && value <=100)) return;
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'photo-marker';
    marker.dataset.item = item.name;
    marker.setAttribute('aria-label', 'Open ' +item.name + ' photo and price');
    marker.setAttribute('aria-pressed', 'false');
    marker.addEventListener('click', () => {
      rows.forEach(other => other.classList.toggle('room-cost-active', other === row));
      markers.forEach(other => other.setAttribute('aria-pressed', String(other === marker)));
      readout.textContent= [item.name + ' · ' + item.price, item.timing, item.detail].filter(Boolean).join(' · ');
      readout.hidden = false;
      if (item.image) openPhoto(item, marker);
    });
    markers.push(marker);
    marker.dataset.x= item.x;
    marker.dataset.y = item.y;
  });

  if (!scene.image) {
    placeholder();
    return;
  }

  frame.classList.remove('awaiting-photo');
  const img = document.createElement('img');
  img.alt = scene.alt || 'The interviewee’s home';
  frame.append(img);

  const position =() => {
    if (!img.naturalWidth || !img.isConnected) return;
    const w = frame.clientWidth, h = frame.clientHeight;
    const scale = Math.min(w /img.naturalWidth, h / img.naturalHeight);
    const iw = img.naturalWidth * scale, ih = img.naturalHeight* scale;
    markers.forEach(marker => {
      const x = Number(marker.dataset.x), y = Number(marker.dataset.y);
      const left = (w - iw)/ 2 + iw * x / 100;
      const top = (h -ih) / 2 + ih * y / 100;
      marker.style.left = Math.max(14, Math.min(w - 14, left)) + 'px';
      marker.style.top = Math.max(14, Math.min(h - 14, top)) + 'px';
    });
  };

  img.addEventListener('load', () => {
    frame.append(...markers);
    if (markers.length) {
    }
    position();
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(position);
      observer.observe(frame);
      roomResizeObservers.push(observer);
    }
  }, {once: true});
  img.addEventListener('error', placeholder, {once: true});
  img.src = scene.image;
}

function renderInterviewScenes() {
  roomResizeObservers.forEach(observer => observer.disconnect());
  roomResizeObservers= [];
  const mount = $('interview-room-scenes');
  if (!mount) return;
  const scenes = window.INTERVIEW_SCENES || (window.INTERVIEW_ROOM ? [window.INTERVIEW_ROOM] : []);
  mount.replaceChildren();
  scenes.forEach(scene => {
    const block = document.createElement('div');
    block.className ='interview-home';

    const intro = document.createElement('div');
    intro.className = 'home-intro';
    if (scene.eyebrow) {
      const eyebrow = document.createElement('p');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = scene.eyebrow;
      intro.append(eyebrow);
    }
    const title= document.createElement('h3');
    title.textContent = scene.title || 'Inside the room';
    intro.append(title);
    if (scene.intro) {
      const p = document.createElement('p');
      p.textContent = scene.intro;
      intro.append(p);
    }
    if (scene.budgetChoice) {
      const story =document.createElement('p');
      story.className = 'room-story';
      story.textContent = scene.budgetChoice;
      intro.append(story);
    }

    const figure = document.createElement('figure');
    figure.className = 'room-figure';
    const srTitle = document.createElement('h3');
    srTitle.className= 'visually-hidden';
    srTitle.textContent = (scene.eyebrow || scene.title || 'Room') + ' and the costs attached to it';
    const frame =document.createElement('div');
    frame.className = 'photo-frame';
    const list = document.createElement('div');
    list.className = 'diary-items';
    list.hidden = true;
    const readout = document.createElement('p');
    readout.className= 'room-readout';
    readout.setAttribute('aria-live', 'polite');
    readout.hidden = true;
    const caption = document.createElement('figcaption');
    caption.textContent = scene.caption || 'Room photo and costs pending.';
    figure.append(srTitle, frame, list, readout, caption);

    block.append(intro, figure);
    mount.append(block);
    renderRoomScene(scene, frame, list, readout, caption);
  });
}
renderInterviewScenes();
const chapters = [...document.querySelectorAll('.scrolly')].map(el=>({el, steps:[...el.querySelectorAll('.step')], pin:el.querySelector('.pin'), renderer:{spending:spend, pay, housing, diary}[el.dataset.chapter], active:-1}));
function setStage(ch, i){if(ch.active === i)return;ch.active =i;ch.el.dataset.active = String(i);ch.steps.forEach((s, j)=>{s.classList.toggle('active', j === i);if(j === i)s.setAttribute('aria-current', 'step');else s.removeAttribute('aria-current')});ch.el.querySelector('[data-count]').textContent =`${String(i+ 1).padStart(2, '0')} / ${String(ch.steps.length).padStart(2, '0')}`;ch.renderer(i);}
function frame(){const h = innerHeight, mobile = innerWidth <= 760, max = document.documentElement.scrollHeight - h;$('progress').style.width =`${max > 0?100 * scrollY /max:0}%`;chapters.forEach(ch=>{const rect = ch.el.getBoundingClientRect();if(rect.top > h || rect.bottom < 0)return;let trigger = mobile?Math.min(h- 30, Math.max(h * .65, 53 + ch.pin.offsetHeight + 18)):h *.55;let chosen = 0;ch.steps.forEach((s, i)=>{if(s.getBoundingClientRect().top + (mobile?0:s.offsetHeight * .43) <= trigger)chosen =i});setStage(ch, chosen);});}
let pending = false;function schedule(){if(pending)return;pending = true;requestAnimationFrame(()=>{pending = false;frame()})}chapters.forEach(ch=>setStage(ch, 0));addEventListener('scroll', schedule, {passive:true});addEventListener('resize', schedule, {passive:true});addEventListener('load', schedule);frame();
