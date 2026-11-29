/* portfolio.js — tab kategori, kartu, dan modal Details (dua kolom + galeri).
   Data dari js/data.js → portfolio.
   Gambar/data yang belum ada tampil sebagai PLACEHOLDER berlabel.

   Kolom opsional pada setiap item (semuanya boleh dikosongkan):
     image    : gambar sampul kartu, ikut tampil sebagai slide pertama di galeri
     images   : daftar gambar tambahan untuk galeri. Tiap isi boleh berupa teks path
                'assets/projects/a.png' atau objek { src, alt, caption }
     summary  : ringkasan singkat yang ditampilkan di modal Details
     description : deskripsi yang ditampilkan pada kartu
     features : daftar poin "Fitur utama" di modal
     tags     : chip "Teknologi"
     demo, repo : tautan tombol
*/
(function () {
  'use strict';
  var tabsEl = U.$('[data-tabs]');
  var panelsEl = U.$('[data-panels]');
  if (!tabsEl || !panelsEl || !window.SITE || !SITE.portfolio) return;
  var cats = SITE.portfolio;

  /* ---------- potongan kecil ---------- */
  var NS = 'http://www.w3.org/2000/svg';

  function svgIcon(d) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'icon');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');

    var p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '2');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke-linejoin', 'round');

    s.appendChild(p);
    return s;
  }

  var ICON_PREV = 'M15 6l-6 6 6 6';
  var ICON_NEXT = 'M9 6l6 6-6 6';
  var ICON_EXPAND = 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5';

  function placeholder(text, path) {
    return U.el('div', { class: 'ph' }, [U.el('span', { class: 'ph__badge', text: 'PLACEHOLDER' }), U.el('span', { class: 'ph__text', text: text }), path ? U.el('code', { text: path }) : null]);
  }

  /* daftar slide galeri: image (sampul) + images, tanpa duplikat */
  function slidesOf(item) {
    var list = [];

    function add(x) {
      var o = typeof x === 'string' ? { src: x } : x;
      if (!o || !o.src) return;

      if (
        list.some(function (s) {
          return s.src === o.src;
        })
      )
        return;

      list.push({
        src: o.src,
        alt: o.alt || '',
        caption: o.caption || '',
      });
    }

    add(item.image);
    (item.images || []).forEach(add);

    list.forEach(function (s, i) {
      if (!s.alt) {
        s.alt = (item.imageAlt || 'Tampilan ' + item.title) + (list.length > 1 ? ' (' + (i + 1) + ' dari ' + list.length + ')' : '');
      }
    });

    return list;
  }

  function mediaFor(item, cls) {
    var m = U.el('div', { class: cls || 'pcard__media' });
    var first = slidesOf(item)[0];

    if (!first) {
      m.appendChild(placeholder('Gambar belum ditambahkan'));
      return m;
    }

    var img = U.el('img', {
      src: first.src,
      alt: item.imageAlt || 'Tampilan ' + item.title,
      loading: 'lazy',
      decoding: 'async',
    });

    img.addEventListener('error', function () {
      m.textContent = '';
      m.appendChild(placeholder('Letakkan gambar di file ini:', first.src));
    });

    m.appendChild(img);
    return m;
  }

  function linkBtn(href, label, primary) {
    if (!U.isSafeUrl(href)) return null;

    return U.el(
      'a',
      {
        class: 'btn btn--sm ' + (primary ? 'btn--primary' : 'btn--ghost'),
        href: href,
        target: '_blank',
        rel: 'noopener noreferrer',
      },
      [label, U.icon('i-external'), U.srOnly('(buka di tab baru)')],
    );
  }

  /* ---------- modal Details ---------- */
  var dlg = null,
    box = null,
    P = {},
    slides = [],
    idx = 0;

  function buildModal() {
    dlg = U.el('dialog', {
      class: 'modal',
      'aria-labelledby': 'modal-title',
    });

    var close = U.el(
      'button',
      {
        class: 'modal__close',
        type: 'button',
        'aria-label': 'Tutup detail',
      },
      [U.icon('i-close')],
    );

    /* galeri */
    P.img = U.el('img', {
      class: 'gallery__img',
      alt: '',
      decoding: 'async',
      draggable: 'false',
    });

    P.missing = U.el('div', { class: 'gallery__missing' });

    P.prev = U.el(
      'button',
      {
        class: 'gallery__nav gallery__nav--prev',
        type: 'button',
        'aria-label': 'Gambar sebelumnya',
      },
      [svgIcon(ICON_PREV)],
    );

    P.next = U.el(
      'button',
      {
        class: 'gallery__nav gallery__nav--next',
        type: 'button',
        'aria-label': 'Gambar berikutnya',
      },
      [svgIcon(ICON_NEXT)],
    );

    P.count = U.el('p', {
      class: 'gallery__count',
      role: 'status',
    });

    P.full = U.el('button', { class: 'gallery__full', type: 'button' }, [svgIcon(ICON_EXPAND), U.el('span', { text: 'Layar penuh' })]);

    P.stage = U.el('div', { class: 'gallery__stage' }, [P.img, P.missing, P.prev, P.next, P.count, P.full]);

    P.caption = U.el('p', { class: 'gallery__caption' });

    P.thumbs = U.el('ul', {
      class: 'gallery__thumbs',
      'aria-label': 'Daftar gambar',
    });

    P.gallery = U.el('div', { class: 'gallery' }, [P.stage, P.caption, P.thumbs]);

    /* info */
    P.title = U.el('h3', {
      class: 'modal__title',
      id: 'modal-title',
    });

    P.links = U.el('div', { class: 'modal__links' });

    /* modal hanya menampilkan summary */

    P.summary = U.el('p', {
      class: 'modal__summary',
    });

    P.featH = U.el('h4', {
      class: 'modal__h',
      text: 'Fitur utama',
    });

    P.feat = U.el('ul', {
      class: 'modal__features',
    });

    P.tagH = U.el('h4', {
      class: 'modal__h',
      text: 'Teknologi',
    });

    P.tags = U.el('ul', {
      class: 'pcard__tags',
      'aria-label': 'Teknologi',
    });

    P.note = U.el('p', {
      class: 'modal__note',
    });

    P.info = U.el('div', { class: 'modal__info' }, [P.title, P.links, P.summary, P.featH, P.feat, P.tagH, P.tags, P.note]);

    box = U.el('div', { class: 'modal__box' }, [close, P.gallery, P.info]);

    dlg.appendChild(box);
    document.body.appendChild(dlg);

    close.addEventListener('click', closeModal);

    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) closeModal();
    });

    dlg.addEventListener('close', function () {
      exitFull();
      document.documentElement.classList.remove('modal-open');
    });

    dlg.addEventListener('cancel', function () {
      document.documentElement.classList.remove('modal-open');
    });

    /* kontrol galeri */
    P.prev.addEventListener('click', function () {
      show(idx - 1);
    });

    P.next.addEventListener('click', function () {
      show(idx + 1);
    });

    dlg.addEventListener('keydown', function (e) {
      if (slides.length < 2) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        show(idx - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        show(idx + 1);
      }
    });

    P.img.addEventListener('error', function () {
      var s = slides[idx];
      P.stage.classList.add('is-missing');
      P.missing.textContent = '';
      P.missing.appendChild(placeholder('Letakkan gambar di file ini:', s ? s.src : ''));
    });

    P.img.addEventListener('load', function () {
      P.stage.classList.remove('is-missing');
    });

    /* geser di layar sentuh */
    var x0 = null;

    P.stage.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') x0 = e.clientX;
    });

    P.stage.addEventListener('pointerup', function (e) {
      if (x0 === null || slides.length < 2) return;

      var dx = e.clientX - x0;
      x0 = null;

      if (Math.abs(dx) > 40) {
        show(idx + (dx < 0 ? 1 : -1));
      }
    });

    P.stage.addEventListener('pointercancel', function () {
      x0 = null;
    });

    /* layar penuh */
    if (!P.stage.requestFullscreen) P.full.hidden = true;

    P.full.addEventListener('click', function () {
      if (document.fullscreenElement) exitFull();
      else P.stage.requestFullscreen().catch(function () {});
    });

    document.addEventListener('fullscreenchange', function () {
      var on = document.fullscreenElement === P.stage;
      P.full.querySelector('span').textContent = on ? 'Keluar layar penuh' : 'Layar penuh';
    });
  }

  function exitFull() {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }

  function closeModal() {
    if (dlg && dlg.open) dlg.close();
  }

  function show(n) {
    var len = slides.length;
    if (!len) return;

    idx = (n + len) % len;
    var s = slides[idx];

    P.stage.classList.remove('is-missing');
    P.img.alt = s.alt;
    P.img.src = s.src;
    P.count.textContent = idx + 1 + ' / ' + len;
    P.caption.textContent = s.caption;
    P.caption.hidden = !s.caption;

    Array.prototype.forEach.call(P.thumbs.children, function (li, i) {
      var b = li.firstChild;

      if (i === idx) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');

      if (i === idx) {
        var box0 = P.thumbs;
        box0.scrollLeft = li.offsetLeft - (box0.clientWidth - li.offsetWidth) / 2;
      }
    });

    [idx - 1, idx + 1].forEach(function (j) {
      var t = slides[(j + len) % len];
      if (t && t !== s) new Image().src = t.src;
    });
  }

  function openModal(item, cat) {
    if (!dlg) buildModal();

    slides = slidesOf(item);

    var hasGallery = slides.length > 0;
    var multi = slides.length > 1;

    dlg.classList.toggle('modal--text', !hasGallery);
    box.classList.toggle('has-gallery', hasGallery);

    P.gallery.hidden = !hasGallery;
    P.prev.hidden = P.next.hidden = P.count.hidden = !multi;
    P.thumbs.hidden = !multi;
    P.thumbs.textContent = '';

    slides.forEach(function (s, i) {
      var th = U.el('img', {
        src: s.src,
        alt: '',
        loading: 'lazy',
        decoding: 'async',
      });

      var b = U.el(
        'button',
        {
          class: 'gallery__thumb',
          type: 'button',
          'aria-label': 'Tampilkan gambar ' + (i + 1) + ' dari ' + slides.length,
        },
        [th],
      );

      b.addEventListener('click', function () {
        show(i);
      });

      th.addEventListener('error', function () {
        b.classList.add('is-missing');
        th.remove();
      });

      P.thumbs.appendChild(U.el('li', {}, [b]));
    });

    if (hasGallery) show(0);

    P.title.textContent = item.title;

    P.links.textContent = '';

    [linkBtn(item.demo, 'Demo', true), linkBtn(item.repo, 'Kode', false)].forEach(function (l) {
      if (l) P.links.appendChild(l);
    });

    P.links.hidden = !P.links.children.length;

    /* modal hanya menampilkan summary, bukan description */
    var summary = item.summary || '';

    P.summary.textContent = summary;
    P.summary.hidden = !summary;

    var feats = (item.features || []).filter(Boolean);

    P.feat.textContent = '';

    feats.forEach(function (f) {
      P.feat.appendChild(U.el('li', { text: f }));
    });

    P.feat.hidden = P.featH.hidden = !feats.length;

    P.tags.textContent = '';

    (item.tags || []).forEach(function (t) {
      P.tags.appendChild(
        U.el('li', {
          class: 'tag',
          text: t,
        }),
      );
    });

    P.tags.hidden = P.tagH.hidden = !(item.tags && item.tags.length);

    /* catatan tautan hanya untuk kategori Proyek */
    var isProject = cat && cat.id === 'projects';

    P.tagH.textContent = isProject ? 'Teknologi' : 'Kata kunci';

    P.note.textContent = isProject && !P.links.children.length ? 'Tautan demo / repositori untuk proyek ini belum ditambahkan.' : '';

    P.note.hidden = !P.note.textContent;

    P.info.scrollTop = 0;

    document.documentElement.classList.add('modal-open');

    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
  }

  /* ---------- kartu & panel ---------- */
  var MAX_TAGS = 4;

  function cardTags(tags) {
    var shown = tags.slice(0, MAX_TAGS).map(function (t) {
      return U.el('li', {
        class: 'tag',
        text: t,
      });
    });

    if (tags.length > MAX_TAGS) {
      shown.push(
        U.el('li', {
          class: 'tag tag--more',
          text: '+' + (tags.length - MAX_TAGS),
        }),
      );
    }

    return shown;
  }

  function card(item, i, cat) {
    var title = U.el('h3', {
      class: 'pcard__title',
      text: item.title,
    });

    var btn = U.el(
      'button',
      {
        class: 'pcard__btn',
        type: 'button',
        'aria-haspopup': 'dialog',
      },
      ['Details', U.icon('i-arrow'), U.srOnly(': ' + item.title)],
    );

    btn.addEventListener('click', function () {
      openModal(item, cat);
    });

    /* kartu menampilkan description */
    var blurb = item.description || '';

    return U.el(
      'article',
      {
        class: 'pcard',
        style: '--i:' + i,
      },
      [
        mediaFor(item),
        title,
        blurb
          ? U.el('p', {
              class: 'pcard__desc',
              text: blurb,
            })
          : null,
        item.tags && item.tags.length
          ? U.el(
              'ul',
              {
                class: 'pcard__tags',
                'aria-label': 'Teknologi',
              },
              cardTags(item.tags),
            )
          : null,
        U.el('span', { class: 'pcard__spacer' }),
        btn,
      ],
    );
  }

  function tile(item, i, logos) {
    var kids = [];
    var src = item.image || item.icon;

    if (src) {
      var img = U.el('img', {
        src: src,
        alt: '',
        loading: 'lazy',
        decoding: 'async',
      });

      img.addEventListener('error', function () {
        img.remove();
      });

      kids.push(img);
    }

    kids.push(
      U.el('span', { class: 'tile__text' }, [
        U.el('strong', {
          class: 'tile__title',
          text: item.title,
        }),
        !logos && item.description
          ? U.el('span', {
              class: 'tile__desc',
              text: item.description,
            })
          : null,
      ]),
    );

    return U.el(
      'li',
      {
        class: 'tile',
        style: '--i:' + i,
      },
      kids,
    );
  }

  function empty(cat) {
    return U.el(
      'div',
      {
        class: 'empty',
        style: '--i:0',
      },
      [
        U.el('span', {
          class: 'ph__badge',
          text: 'PLACEHOLDER',
        }),
        U.el('p', {
          class: 'empty__title',
          text: 'Belum ada data untuk ' + cat.label,
        }),
        U.el('p', { class: 'empty__text' }, [
          'Isi daftar ini di ',
          U.el('code', {
            text: 'js/data.js → portfolio → ' + cat.id + ' → items',
          }),
          '. Bagian ini sengaja dibiarkan kosong agar tidak menampilkan data palsu.',
        ]),
      ],
    );
  }

  function panelBody(cat) {
    var items = (cat.items || []).filter(function (it) {
      return it && it.title;
    });

    if (!items.length) return empty(cat);

    /* Kategori Keahlian: tampilkan dalam bentuk tiles */
    if (cat.display === 'tiles' || cat.display === 'logos') {
      var logos = cat.display === 'logos';

      return U.el(
        'ul',
        { class: 'tiles' + (logos ? ' tiles--logos' : '') },
        items.map(function (it, i) {
          return tile(it, i, logos);
        }),
      );
    }

    /* Kategori lainnya: tampilkan dalam bentuk kartu portofolio */
    return U.el(
      'div',
      { class: 'pgrid' },
      items.map(function (it, i) {
        return card(it, i, cat);
      }),
    );
  }

  /* ---------- tab (pola WAI-ARIA: panah, Home, End) ---------- */
  var tabs = [],
    panels = [];

  function select(n, focus) {
    tabs.forEach(function (t, i) {
      var on = i === n;

      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });

    var p = panels[n];
    p.classList.remove('is-anim');
    void p.offsetWidth;
    p.classList.add('is-anim');

    if (focus) tabs[n].focus();
  }

  cats.forEach(function (cat, i) {
    var tab = U.el(
      'button',
      {
        class: 'tab',
        type: 'button',
        role: 'tab',
        id: 'tab-' + cat.id,
        'aria-controls': 'panel-' + cat.id,
        'aria-selected': i === 0 ? 'true' : 'false',
        tabindex: i === 0 ? '0' : '-1',
      },
      [U.icon(cat.icon), cat.label],
    );

    var panel = U.el(
      'div',
      {
        class: 'tabpanel' + (i === 0 ? ' is-anim' : ''),
        role: 'tabpanel',
        id: 'panel-' + cat.id,
        'aria-labelledby': 'tab-' + cat.id,
        hidden: i !== 0,
      },
      [panelBody(cat)],
    );

    tab.addEventListener('click', function () {
      select(i, false);
    });

    tab.addEventListener('keydown', function (e) {
      var n = null,
        len = cats.length;

      if (e.key === 'ArrowRight') n = (i + 1) % len;
      else if (e.key === 'ArrowLeft') n = (i - 1 + len) % len;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = len - 1;

      if (n !== null) {
        e.preventDefault();
        select(n, true);
      }
    });

    tabs.push(tab);
    panels.push(panel);

    tabsEl.appendChild(tab);
    panelsEl.appendChild(panel);
  });
})();
