/* ------------------------------------------------------------------
   T FORGE — كل موداتي
   كتالوج لكل إضافات صاحب الموقع (OWN + own-extra.json) مقسّم أقسام.
   بيضيف: لينك في الشريط العلوي، شريط "أحدث إضافاتي" على الرئيسية،
   وصفحة على المسار #/mods. مابيلمسش أي مسار قديم في الموقع.
   ------------------------------------------------------------------ */
(function () {
  'use strict';

  var VIEW_ID = 'oc-view';
  var HOME_TITLE = document.title;
  var CAT_TITLE = 'كل موداتي | T FORGE — كل إضافات بيدروك من صنع タンゴカマド';

  /* التعليقات: giscus (مجاني، بيعتمد على GitHub Discussions في نفس المستودع).
     مفعّل: Discussions مفتوح على المستودع، وتطبيق giscus متثبّت عليه،
     والقيم اللي تحت متسحوبة من صفحة الإعداد في giscus.app. */
  var COMMENTS = {
    enabled: true,
    repo: 'mohamedtyt559-cmd/T-Forge-SZ1',
    repoId: 'R_kgDOWIwh9g',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWIwh9s4DM6Dr'
  };

  var list = [];
  var q = '';

  function $(id) { return document.getElementById(id); }

  function ownArray() {
    try { return Array.isArray(OWN) ? OWN : []; } catch (e) { return []; }
  }

  function mergeAll() {
    var src = ownArray();
    for (var i = 0; i < src.length; i++) {
      var e = src[i];
      if (!e || !e.slug) continue;
      var dup = false;
      for (var j = 0; j < list.length; j++) {
        if (list[j].slug === e.slug) { dup = true; break; }
      }
      if (!dup) list.push(e);
    }
  }

  /* ------------------------------ التنسيق ------------------------------ */
  var CSS = [
    '.oc-navlink{display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:999px;',
    'border:1px solid var(--glow);background:var(--wash);color:var(--accent);font-size:.82rem;font-weight:900;',
    'text-decoration:none;white-space:nowrap;transition:filter .15s ease}',
    '.oc-navlink:hover{filter:brightness(1.15)}',
    '.oc-navlink svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2}',
    '#oc-view{padding-bottom:44px}',
    '.oc-back{display:inline-flex;align-items:center;gap:6px;margin:20px 0 8px;font-size:.82rem;',
    'font-weight:800;color:var(--muted);text-decoration:none}',
    '.oc-back:hover{color:var(--accent)}',
    '.oc-head h1{font-size:1.7rem;font-weight:900;line-height:1.3}',
    '.oc-sub{color:var(--muted);font-size:.9rem;line-height:1.75;margin-top:6px}',
    '.oc-sub b{color:var(--accent)}',
    '.oc-tools{margin:14px 0 10px;display:flex;gap:8px;flex-wrap:wrap}',
    '#oc-q{flex:1 1 240px;min-width:0;padding:12px 15px;border-radius:12px;border:1px solid var(--border);',
    'background:var(--card);color:var(--text);font-family:inherit;font-size:.9rem}',
    '#oc-q:focus{outline:2px solid var(--accent);outline-offset:1px}',
    '.oc-jump{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 20px}',
    '.oc-jump button{font-family:inherit;font-size:.76rem;font-weight:800;color:var(--muted);cursor:pointer;',
    'border:1px solid var(--border);background:var(--card-2);padding:6px 11px;border-radius:999px}',
    '.oc-jump button:hover{color:#fff;border-color:var(--accent)}',
    '.oc-sec{margin-bottom:26px;scroll-margin-top:84px}',
    '.oc-sec-head{display:flex;align-items:center;gap:10px;margin-bottom:10px;border-bottom:1px solid var(--border);padding-bottom:8px}',
    '.oc-sec-head h2{font-size:1.05rem;font-weight:900;display:flex;align-items:center;gap:8px}',
    '.oc-sec-head h2::before{content:"";width:4px;height:16px;border-radius:2px;background:var(--accent);display:inline-block}',
    '.oc-sec-head span{color:var(--dim);font-size:.78rem;font-weight:700}',
    '.oc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(206px,1fr));gap:12px}',
    '.oc-card{display:block;text-decoration:none;color:inherit;background:var(--card);border:1px solid var(--border);',
    'border-radius:14px;overflow:hidden;transition:border-color .15s ease,transform .15s ease,box-shadow .15s ease}',
    '.oc-card:hover{border-color:var(--accent);transform:translateY(-2px);box-shadow:var(--shadow)}',
    '.oc-card:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
    '.oc-shot{display:block;position:relative;overflow:hidden;aspect-ratio:1280/600;background:var(--card-2)}',
    '.oc-shot img{display:block;width:100%;height:100%;object-fit:cover}',
    '.oc-shot.oc-noart::after{content:"T FORGE";position:absolute;inset:0;display:flex;align-items:center;',
    'justify-content:center;font-family:"Orbitron",sans-serif;font-size:.78rem;letter-spacing:.14em;color:var(--dim)}',
    '.oc-meta{display:block;padding:9px 11px 11px}',
    '.oc-ar{display:block;font-weight:800;font-size:.9rem;color:#fff;line-height:1.35}',
    '.oc-en{display:block;font-family:"Orbitron",sans-serif;font-size:.6rem;letter-spacing:.06em;color:var(--dim);margin-top:4px}',
    '.oc-tag{display:inline-block;margin-top:7px;font-size:.68rem;font-weight:800;color:var(--accent);',
    'background:var(--wash);border:1px solid var(--glow);padding:2px 8px;border-radius:999px}',
    '.oc-empty{color:var(--muted);font-size:.9rem;padding:26px 0;text-align:center}',
    '.oc-strip{margin:8px 0 20px}',
    '.oc-strip-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}',
    '.oc-strip-head h2{font-size:1.02rem;font-weight:900;display:flex;align-items:center;gap:8px}',
    '.oc-strip-head h2::before{content:"";width:4px;height:16px;border-radius:2px;background:var(--accent);display:inline-block}',
    '.oc-more{font-size:.78rem;font-weight:900;color:var(--accent);text-decoration:none;border:1px solid var(--glow);',
    'background:var(--wash);padding:6px 13px;border-radius:999px;white-space:nowrap}',
    '.oc-more:hover{filter:brightness(1.15)}',
    '.oc-strip-row{display:grid;grid-auto-flow:column;grid-auto-columns:172px;gap:10px;overflow-x:auto;',
    'padding-bottom:8px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}',
    '.oc-strip-row .oc-card{scroll-snap-align:start}',
    '.oc-strip-row::-webkit-scrollbar{height:6px}',
    '.oc-strip-row::-webkit-scrollbar-track{background:rgba(255,255,255,.04);border-radius:999px}',
    '.oc-strip-row::-webkit-scrollbar-thumb{background:rgba(255,255,255,.16);border-radius:999px}',
    '.oc-shot.oc-iconart{background:radial-gradient(circle at 50% 45%, rgba(255,42,95,.16), rgba(0,0,0,0) 68%), var(--card-2)}',
    '.oc-shot.oc-iconart img{object-fit:contain;padding:6%}',
    '@media (max-width:720px){',
    '.oc-navlink{padding:7px 10px;font-size:.76rem;gap:5px}',
    '.oc-head h1{font-size:1.35rem}',
    '.oc-grid{grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:9px}',
    '.oc-strip-row{grid-auto-columns:146px}',
    '.oc-ar{font-size:.82rem}',
    '.oc-meta{padding:8px 9px 10px}',
    '}',
    '@media (max-width:600px){',
    '.oc-navlink .oc-navlink-t{display:none}',
    '.oc-navlink{padding:8px 9px}',
    '}',
    'body.java #hero-bedrock-pill{display:none}',
    '.oc-alt{display:flex;flex-direction:column;gap:8px}',
    '.oc-altsub{font-size:.85rem;color:var(--muted);font-weight:700;margin-top:2px}',
    '.oc-alt-bullets li{font-size:.82rem;line-height:1.6}',
    '.oc-mod-comments{margin-top:18px}',
    '.oc-mod-comments h2{font-size:1.15rem;margin:0 0 10px}'
  ].join('');

  function injectCss() {
    if (document.getElementById('oc-css')) return;
    var st = document.createElement('style');
    st.id = 'oc-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ------------------------------ الكروت ------------------------------ */
  function card(o, small) {
    var a = document.createElement('a');
    a.className = 'oc-card';
    a.href = '#/own/' + encodeURIComponent(o.slug);
    a.setAttribute('aria-label', (o.ar || o.slug) + ' — ' + (o.en || o.slug));

    var shot = document.createElement('span');
    shot.className = 'oc-shot';
    var iconOnly = !o.cover && !o.illus;
    if (iconOnly) shot.className += ' oc-iconart';
    var first = o.cover || o.illus || o.icon;
    var second = (o.cover && o.illus) ? o.illus : (o.icon || '');
    if (first) {
      var img = document.createElement('img');
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.src = first;
      img.addEventListener('error', function () {
        if (second && img.getAttribute('src') !== second) { img.src = second; return; }
        shot.classList.add('oc-noart');
        if (img.parentNode) img.parentNode.removeChild(img);
      });
      shot.appendChild(img);
    } else {
      shot.classList.add('oc-noart');
    }
    a.appendChild(shot);

    var meta = document.createElement('span');
    meta.className = 'oc-meta';
    var ar = document.createElement('b');
    ar.className = 'oc-ar';
    ar.textContent = o.ar || o.slug;
    meta.appendChild(ar);
    if (o.en) {
      var en = document.createElement('span');
      en.className = 'oc-en';
      en.textContent = o.en;
      meta.appendChild(en);
    }
    if (!small && o.tag) {
      var tg = document.createElement('span');
      tg.className = 'oc-tag';
      tg.textContent = o.tag;
      meta.appendChild(tg);
    }
    a.appendChild(meta);
    return a;
  }

  /* --------------------------- صفحة الكتالوج --------------------------- */
  function buildView() {
    var v = document.createElement('div');
    v.id = VIEW_ID;
    v.className = 'wrap hide';
    var back = document.createElement('a');
    back.className = 'oc-back';
    back.href = '#/';
    back.textContent = '→ الرئيسية';
    v.appendChild(back);

    var head = document.createElement('div');
    head.className = 'oc-head';
    var h1 = document.createElement('h1');
    h1.textContent = 'كل موداتي';
    head.appendChild(h1);
    var sub = document.createElement('p');
    sub.className = 'oc-sub';
    sub.id = 'oc-sub';
    head.appendChild(sub);

    var tools = document.createElement('div');
    tools.className = 'oc-tools';
    var input = document.createElement('input');
    input.id = 'oc-q';
    input.type = 'search';
    input.placeholder = 'دوّر على مود بالاسم أو القسم…';
    input.setAttribute('aria-label', 'بحث في موداتي');
    input.addEventListener('input', function () {
      q = input.value || '';
      renderBody();
    });
    tools.appendChild(input);
    head.appendChild(tools);

    var jump = document.createElement('div');
    jump.className = 'oc-jump';
    jump.id = 'oc-jump';
    head.appendChild(jump);

    var comments = document.createElement('div');
    comments.id = 'oc-comments';
    head.appendChild(comments);

    v.appendChild(head);
    var body = document.createElement('div');
    body.id = 'oc-body';
    v.appendChild(body);

    var foot = document.querySelector('footer.site-foot');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(v, foot);
    else document.body.appendChild(v);
    return v;
  }

  function groupOf(items) {
    var order = [];
    var map = {};
    for (var i = 0; i < items.length; i++) {
      var o = items[i];
      var t = o.tag || 'من غير قسم';
      if (!map[t]) { map[t] = []; order.push(t); }
      map[t].push(o);
    }
    order.sort(function (a, b) { return map[b].length - map[a].length; });
    return order.map(function (t) { return { tag: t, items: map[t] }; });
  }

  function renderBody() {
    var body = $('oc-body');
    if (!body) return;
    mergeAll();

    var needle = q.trim().toLowerCase();
    var items = list.filter(function (o) {
      if (!needle) return true;
      return ((o.ar || '') + ' ' + (o.en || '') + ' ' + (o.tag || '') + ' ' + (o.line || ''))
        .toLowerCase().indexOf(needle) >= 0;
    });
    var groups = groupOf(items);

    var sub = $('oc-sub');
    if (sub) {
      sub.textContent = '';
      var b = document.createElement('b');
      b.textContent = items.length + ' مود';
      sub.appendChild(b);
      sub.appendChild(document.createTextNode(
        needle ? ' مطابق للبحث.' : ' بيدروك، كلهم من صنعي — بالصور والاسم. اضغط على أي مود تشوف تفاصيله.'
      ));
    }

    var jump = $('oc-jump');
    if (jump) {
      jump.textContent = '';
      if (groups.length > 1) {
        groups.forEach(function (g, i) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.textContent = g.tag + ' (' + g.items.length + ')';
          btn.addEventListener('click', function () {
            var sec = document.getElementById('oc-sec-' + i);
            if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
          jump.appendChild(btn);
        });
      }
    }

    var frag = document.createDocumentFragment();
    if (!groups.length) {
      var empty = document.createElement('p');
      empty.className = 'oc-empty';
      empty.textContent = 'مفيش مود بالاسم ده. جرّب كلمة تانية.';
      frag.appendChild(empty);
    }
    groups.forEach(function (g, i) {
      var sec = document.createElement('section');
      sec.className = 'oc-sec';
      sec.id = 'oc-sec-' + i;
      var h = document.createElement('div');
      h.className = 'oc-sec-head';
      var h2 = document.createElement('h2');
      h2.textContent = g.tag;
      var n = document.createElement('span');
      n.textContent = g.items.length + ' مود';
      h.appendChild(h2);
      h.appendChild(n);
      sec.appendChild(h);
      var grid = document.createElement('div');
      grid.className = 'oc-grid';
      g.items.forEach(function (o) { grid.appendChild(card(o, false)); });
      sec.appendChild(grid);
      frag.appendChild(sec);
    });
    body.textContent = '';
    body.appendChild(frag);
  }

  /* ---------------------------- شريط الرئيسية ---------------------------- */
  function buildStrip() {
    if (document.querySelector('.oc-strip')) return;
    var host = $('bedrock-main') || $('view-home');
    if (!host) return;
    mergeAll();
    var sec = document.createElement('section');
    sec.className = 'oc-strip';
    var head = document.createElement('div');
    head.className = 'oc-strip-head';
    var h2 = document.createElement('h2');
    h2.textContent = 'أحدث إضافاتي';
    var more = document.createElement('a');
    more.className = 'oc-more';
    more.href = '#/mods';
    more.textContent = 'كل المودات (' + list.length + ')';
    head.appendChild(h2);
    head.appendChild(more);
    sec.appendChild(head);
    var row = document.createElement('div');
    row.className = 'oc-strip-row';
    row.id = 'oc-strip-row';
    sec.appendChild(row);
    host.insertBefore(sec, host.firstChild);
    fillStrip();
  }

  function fillStrip() {
    var row = $('oc-strip-row');
    if (!row) return;
    mergeAll();
    row.textContent = '';
    var newest = list.slice(-8).reverse();
    newest.forEach(function (o) { row.appendChild(card(o, true)); });
    var more = document.querySelector('.oc-more');
    if (more) more.textContent = 'كل المودات (' + list.length + ')';
  }

  /* ------------------------------ التعليقات ------------------------------ */
  function giscusScript(term) {
    var s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    s.setAttribute('data-repo', COMMENTS.repo);
    s.setAttribute('data-repo-id', COMMENTS.repoId);
    s.setAttribute('data-category', COMMENTS.category);
    s.setAttribute('data-category-id', COMMENTS.categoryId);
    s.setAttribute('data-mapping', 'specific');
    s.setAttribute('data-term', term);
    s.setAttribute('data-strict', '0');
    s.setAttribute('data-reactions-enabled', '1');
    s.setAttribute('data-emit-metadata', '0');
    s.setAttribute('data-input-position', 'bottom');
    s.setAttribute('data-theme', 'dark');
    s.setAttribute('data-lang', 'ar');
    s.crossOrigin = 'anonymous';
    s.async = true;
    return s;
  }

  /* تعليق لكل مود على حدة: giscus بياخد term ثابت لكل مود (own/<slug>)
     فكل إضافة ليها نقاشها الخاص، مش نقاش واحد للكتالوج كله. */
  function mountModComments(slug, host) {
    var prev = document.getElementById('oc-mod-comments');
    if (prev && prev.parentNode) prev.parentNode.removeChild(prev);
    if (!COMMENTS.enabled || !COMMENTS.repoId || !host) return;
    var box = document.createElement('div');
    box.id = 'oc-mod-comments';
    box.className = 'panel oc-mod-comments';
    var h = document.createElement('h2');
    h.textContent = 'تعليقات';
    box.appendChild(h);
    var inner = document.createElement('div');
    inner.className = 'giscus';
    inner.appendChild(giscusScript('own/' + slug));
    box.appendChild(inner);
    host.appendChild(box);
  }

  /* لو المود ليه نسخة قديمة مسجّلة في own-extra.json بنحط لينك ليها تحت زرار التحميل */
  function decorateDetail(slug) {
    var body = $('bdetail-body');
    if (!body) return;
    var o = null;
    for (var i = 0; i < list.length; i++) if (list[i].slug === slug) { o = list[i]; break; }
    var acts = body.querySelector('.actions');
    if (o && o.altUrl && acts && !acts.querySelector('.oc-altlink')) {
      /* النسخة التانية (المحتوى الكامل) — بنسمّيها بمحتواها مش برقم إصدارها */
      var wrap = document.createElement('div');
      wrap.className = 'oc-alt';
      var a2 = document.createElement('a');
      a2.className = 'btn-ghost oc-altlink';
      a2.href = o.altUrl;
      a2.rel = 'noopener';
      a2.textContent = '⬇️ ' + (o.altLabel || 'النسخة الكاملة') + (o.altKb ? ' · ' + o.altKb + ' كيلوبايت' : '');
      wrap.appendChild(a2);
      if (o.altNote) {
        var nn = document.createElement('div');
        nn.className = 'note';
        nn.textContent = o.altNote;
        wrap.appendChild(nn);
      }
      if (o.altBullets && o.altBullets.length) {
        var sub = document.createElement('div');
        sub.className = 'oc-altsub';
        sub.textContent = 'النسخة الكاملة فيها:';
        wrap.appendChild(sub);
        var aul = document.createElement('ul');
        aul.className = 'own-bullets oc-alt-bullets';
        o.altBullets.forEach(function (b) {
          var li = document.createElement('li');
          li.textContent = b;
          aul.appendChild(li);
        });
        wrap.appendChild(aul);
      }
      acts.appendChild(wrap);
    }
    if (o && o.old && acts && !acts.querySelector('.oc-oldlink')) {
      var a = document.createElement('a');
      a.className = 'btn-ghost oc-oldlink';
      a.href = o.old;
      a.rel = 'noopener';
      a.textContent = 'النسخة القديمة ' + (o.oldLabel || '');
      acts.appendChild(a);
    }
    mountModComments(slug, body);
  }

  /* ------------------------------- التنقل ------------------------------- */
  function isCat() {
    var h = (location.hash || '').replace(/^#/, '');
    return h === '/mods' || h === '/own';
  }

  function hideOthers() {
    ['view-home', 'view-detail', 'view-bdetail', 'view-submit', 'view-thanks'].forEach(function (id) {
      var e = $(id);
      if (e) e.classList.add('hide');
    });
  }

  function hideView() {
    var v = $(VIEW_ID);
    if (v) v.classList.add('hide');
    if (document.title === CAT_TITLE) document.title = HOME_TITLE;
  }

  function sync() {
    var v = $(VIEW_ID);
    if (!v) return;
    if (isCat()) {
      /* الكتالوج كله إضافات بيدروك — فلو اللاعب جاي من تاب جافا، التاب يتحول
         لبيدروك قبل ما الصفحة تتعرض، عشان مفيش مودات بيدروك تتحسب على قسم جافا. */
      try { if (typeof setMode === 'function') setMode('bedrock'); } catch (e) {}
      hideOthers();
      v.classList.remove('hide');
      renderBody();
      document.title = CAT_TITLE;
      window.scrollTo(0, 0);
    } else {
      hideView();
    }
  }

  function addNav() {
    var bar = document.querySelector('.topbar-in');
    if (!bar || document.querySelector('.oc-navlink')) return;
    var a = document.createElement('a');
    a.className = 'oc-navlink';
    a.href = '#/mods';
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect>' +
      '<rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect>' +
      '<rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg><span class="oc-navlink-t">كل موداتي</span>';
    a.setAttribute('aria-label', 'كل موداتي — كتالوج كل الإضافات');
    bar.appendChild(a);
  }

  /* ------------------------------- التشغيل ------------------------------- */
  injectCss();
  mergeAll();
  addNav();
  buildView();
  buildStrip();

  /* بيل بيدروك في الهيرو بياخد id عشان يتخفي في قسم جافا بالـ CSS */
  (function tagBedrockPill() {
    var hc = $('hero-count');
    var pill = hc ? hc.parentNode : null;
    if (pill && pill.className && String(pill.className).indexOf('pill') > -1) pill.id = 'hero-bedrock-pill';
  })();

  /* نلفّ رسم صفحة المود عشان نضيف تعليقات المود ولينك النسخة القديمة بعد الرسم */
  (function hookDetail() {
    if (typeof renderOwnDetail !== 'function') return;
    var base = renderOwnDetail;
    renderOwnDetail = function (slug) {
      var r = base(slug);
      try { decorateDetail(slug); } catch (e) {}
      return r;
    };
    var m = /^#\/own\/(.+)$/.exec(location.hash || '');
    if (m) {
      var slug = decodeURIComponent(m[1]);
      setTimeout(function () { try { decorateDetail(slug); } catch (e) {} }, 80);
    }
  })();

  /* التابات فوق: لو إحنا في الكتالوج واللاعب داس بيدروك/جافا، نرجع للرئيسية */
  ['tab-bedrock', 'tab-java'].forEach(function (id) {
    var b = $(id);
    if (b) b.addEventListener('click', function () {
      if (isCat()) { hideView(); location.hash = '#/'; }
    });
  });

  window.addEventListener('hashchange', sync);
  sync();

  /* إضافات الدفعات الجديدة بتيجي من own-extra.json — نعيد الرسم لما توصل */
  fetch('own-extra.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (arr) {
      if (!Array.isArray(arr) || !arr.length) return;
      var before = list.length;
      for (var i = 0; i < arr.length; i++) {
        var e = arr[i];
        if (!e || !e.slug) continue;
        var dup = false;
        for (var j = 0; j < list.length; j++) if (list[j].slug === e.slug) { dup = true; break; }
        if (!dup) list.push(e);
      }
      if (list.length !== before) {
        fillStrip();
        if (isCat()) renderBody();
      }
    })
    .catch(function () {});
})();
