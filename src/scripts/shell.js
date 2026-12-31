/* Site shell behaviour: theme, navigation, contents rail, copy buttons, search.
   Everything here enhances markup that already works without it. */
const html = document.documentElement;
const $ = (id) => document.getElementById(id);

/* ── Theme ─────────────────────────────────────────────────────────────── */
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const SCHEMES = ['light', 'dark', 'system'];

function applyScheme(scheme) {
  const isDark = scheme === 'dark' || (scheme === 'system' && darkQuery.matches);
  if (isDark) html.setAttribute('data-theme', 'dark');
  else html.removeAttribute('data-theme');
  html.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
  html.setAttribute('data-color-scheme', scheme);
  try {
    localStorage.setItem('voy-theme', scheme);
  } catch {}
  document.dispatchEvent(new CustomEvent('vds:theme-change', { detail: { scheme, isDark } }));
}
window.vdsSetTheme = applyScheme;

darkQuery.addEventListener('change', () => {
  if (html.getAttribute('data-color-scheme') === 'system') applyScheme('system');
});
document.querySelectorAll('.theme-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-color-scheme') || 'system';
    applyScheme(SCHEMES[(SCHEMES.indexOf(current) + 1) % SCHEMES.length]);
  });
});

/* ── Mobile navigation ─────────────────────────────────────────────────── */
const menuBtn = $('menu-toggle');
const sidebar = $('sidebar');
const overlay = $('sidebar-overlay');
const mobileNav = $('vds-mobile-nav');

if (menuBtn && sidebar && overlay) {
  const behind = document.querySelectorAll('.vds-topbar, .vds-doc-column');
  const setDrawer = (open) => {
    sidebar.classList.toggle('open', open);
    overlay.classList.toggle('show', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    behind.forEach((el) => (el.inert = open));
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? $('vds-sidebar-close') : menuBtn)?.focus();
  };
  const isOpen = () => sidebar.classList.contains('open');
  menuBtn.addEventListener('click', () => setDrawer(!isOpen()));
  overlay.addEventListener('click', () => setDrawer(false));
  $('vds-sidebar-close')?.addEventListener('click', () => setDrawer(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) setDrawer(false);
  });
  // Never leave the page inert if the window grows past the drawer breakpoint
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
    if (e.matches && isOpen()) setDrawer(false);
  });
} else if (menuBtn && mobileNav) {
  const setNav = (open) => {
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setNav(mobileNav.hidden));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileNav.hidden) {
      setNav(false);
      menuBtn.focus();
    }
  });
}

/* ── Sidebar tree ──────────────────────────────────────────────────────── */
if (sidebar) {
  const setOpen = (group, open) => {
    group.classList.toggle('is-open', open);
    group.querySelector('[data-group]')?.setAttribute('aria-expanded', String(open));
  };
  sidebar.querySelectorAll('[data-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = $(btn.getAttribute('data-group'));
      if (group) setOpen(group, !group.classList.contains('is-open'));
    });
  });

  const input = $('vds-sb-filter');
  const clearBtn = $('vds-sb-filter-clear');
  const empty = $('vds-sb-empty');
  const links = [...sidebar.querySelectorAll('[data-sb-item]')];
  const groups = [...sidebar.querySelectorAll('[data-sb-group], [data-sb-subgroup]')];
  const topSection = sidebar.querySelector('[data-sb-section]');
  const hasVisible = (el) => [...el.querySelectorAll('[data-sb-item]')].some((a) => !a.hidden);

  const applyFilter = () => {
    const q = input.value.trim().toLowerCase();
    clearBtn.hidden = !q;
    links.forEach((a) => (a.hidden = Boolean(q) && !a.dataset.sbItem.includes(q)));
    topSection.hidden = !hasVisible(topSection);
    groups.forEach((g) => {
      const visible = hasVisible(g);
      g.hidden = !visible;
      setOpen(g, q ? visible : g.dataset.defaultOpen === 'true');
    });
    empty.hidden = links.some((a) => !a.hidden);
  };

  input?.addEventListener('input', applyFilter);
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && input.value) {
      e.stopPropagation();
      input.value = '';
      applyFilter();
    }
  });
  clearBtn?.addEventListener('click', () => {
    input.value = '';
    applyFilter();
    input.focus();
  });

  // Bring the current page into view inside the sidebar only
  const nav = $('vds-sb-nav');
  const current = sidebar.querySelector('[aria-current="page"]');
  if (nav && current) {
    const offset = current.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    if (offset > nav.clientHeight - 60) nav.scrollTop = offset - nav.clientHeight / 2;
  }
}

/* ── Contents rail: highlight the section being read ───────────────────── */
const tocLinks = [...document.querySelectorAll('.vds-toc-link')];
if (tocLinks.length) {
  const setActive = (id) =>
    tocLinks.forEach((l) => {
      if (l.hash === '#' + id) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    });
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
    { rootMargin: '-80px 0px -70% 0px' }
  );
  tocLinks.forEach((l) => {
    const target = $(decodeURIComponent(l.hash.slice(1)));
    if (target) observer.observe(target);
  });
}

/* ── Copy buttons ──────────────────────────────────────────────────────── */
const ICON_COPY =
  '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
const ICON_CHECK =
  '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;left:-9999px';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
}

function addCopyButton(host, modifier, getText) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `vds-copy-btn vds-copy-btn--${modifier}`;
  const label = (icon, text) => (btn.innerHTML = `${icon}<span aria-live="polite">${text}</span>`);
  label(ICON_COPY, 'Copy');
  btn.addEventListener('click', async () => {
    const text = getText();
    if (!text) return;
    try {
      await copyText(text);
    } catch {
      return;
    }
    btn.classList.add('is-copied');
    label(ICON_CHECK, 'Copied');
    setTimeout(() => {
      btn.classList.remove('is-copied');
      label(ICON_COPY, 'Copy');
    }, 1800);
  });
  host.appendChild(btn);
}
const codeOf = (pre) => (pre?.querySelector('code') || pre)?.textContent || '';

document.querySelectorAll('.code-block').forEach((block) => {
  if (block.querySelector('.vds-copy-btn')) return;
  const visibleCode = () => {
    const pres = [...block.querySelectorAll('pre')];
    return codeOf(pres.find((p) => getComputedStyle(p).display !== 'none') || pres[0]);
  };
  const tabs = block.querySelector('.cb-tabs');
  if (tabs) {
    tabs.classList.add('vds-has-copy');
    addCopyButton(tabs, 'inline', visibleCode);
  } else {
    block.classList.add('vds-code-rel');
    addCopyButton(block, 'float', visibleCode);
  }
});
document.querySelectorAll('.vds-pre-wrap').forEach((wrap) => {
  addCopyButton(wrap, 'float', () => codeOf(wrap.querySelector('pre')));
});
document.querySelectorAll('.vds-doc-content pre').forEach((pre) => {
  if (pre.closest('.code-block, .vds-pre-wrap') || !codeOf(pre).trim()) return;
  const head = pre.parentElement.querySelector(':scope > .code-head');
  if (head) {
    addCopyButton(head, 'inline', () => codeOf(pre));
    return;
  }
  const wrap = document.createElement('div');
  wrap.className = 'vds-pre-wrap';
  // Carry the block's own margins over so nothing moves
  const { marginTop, marginBottom } = getComputedStyle(pre);
  wrap.style.margin = `${marginTop} 0 ${marginBottom}`;
  pre.replaceWith(wrap);
  wrap.appendChild(pre);
  addCopyButton(wrap, 'float', () => codeOf(pre));
});

/* ── Keyboard access to sideways-scrolling content ─────────────────────── */
const scrollers = document.querySelectorAll(
  '.vds-doc-content :is(pre, table, .vds-table-wrap, .table-responsive, .demo-preview, [class*="scroll"], .spec-table, .url-example, .bt-head)'
);
if (scrollers.length) {
  const update = (el) => {
    const css = getComputedStyle(el);
    const scrolls =
      (el.scrollWidth > el.clientWidth && /auto|scroll/.test(css.overflowX)) ||
      (el.scrollHeight > el.clientHeight && /auto|scroll/.test(css.overflowY));
    if (scrolls) el.tabIndex = 0;
    else if (el.getAttribute('tabindex') === '0') el.removeAttribute('tabindex');
  };
  const ro = new ResizeObserver((entries) => entries.forEach((e) => update(e.target)));
  scrollers.forEach((el) => ro.observe(el));
}

/* ── Search ────────────────────────────────────────────────────────────── */
const dialog = $('vds-search');
const input = $('vds-search-input');
const list = $('vds-search-results');
const status = $('vds-search-count');
const trigger = $('vds-search-trigger');

if (dialog && input && list && trigger) {
  let index = null;
  let visible = [];
  let active = 0;

  const load = () =>
    (index ??= fetch('/search.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .catch(() => {
        index = null;
        return null;
      }));

  const escapeHtml = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  const score = (item, q) => {
    const label = item.label.toLowerCase();
    const section = `${item.section} ${item.subgroup}`.toLowerCase();
    const desc = item.description.toLowerCase();
    const keys = item.keywords.join(' ').toLowerCase();
    if (label === q) return 100;
    if (label.startsWith(q)) return 80;
    if (label.includes(q)) return 60;
    if (keys.includes(q)) return 40;
    if (section.includes(q)) return 25;
    if (desc.includes(q)) return 15;
    const words = q.split(/\s+/);
    const all = `${label} ${section} ${desc} ${keys}`;
    return words.length > 1 && words.every((w) => all.includes(w)) ? 30 : 0;
  };

  const select = (i, scroll) => {
    if (!visible.length) return;
    active = (i + visible.length) % visible.length;
    [...list.querySelectorAll('[role="option"]')].forEach((row, n) => {
      row.setAttribute('aria-selected', String(n === active));
      if (n === active && scroll) row.scrollIntoView({ block: 'nearest' });
    });
    input.setAttribute('aria-activedescendant', `vds-sr-${active}`);
  };

  const render = async () => {
    const data = await load();
    const query = input.value.trim();
    const q = query.toLowerCase();
    input.removeAttribute('aria-activedescendant');
    if (!data) {
      visible = [];
      list.innerHTML =
        '<p class="vds-sr-empty">Search could not load. Check your connection, then close and reopen search.</p>';
      status.textContent = '';
      return;
    }
    visible = q
      ? data.items
          .map((item) => ({ item, s: score(item, q) }))
          .filter((x) => x.s)
          .sort((a, b) => b.s - a.s || a.item.label.localeCompare(b.item.label))
          .slice(0, 24)
          .map((x) => x.item)
      : data.popular.map((href) => data.items.find((i) => i.href === href)).filter(Boolean);

    status.textContent = q ? `${visible.length} ${visible.length === 1 ? 'result' : 'results'}` : '';
    if (!visible.length) {
      list.innerHTML = `<p class="vds-sr-empty">No pages match “${escapeHtml(query)}”.</p>`;
      return;
    }
    list.innerHTML =
      (q ? '' : '<p class="vds-sr-label" role="presentation">Popular pages</p>') +
      visible
        .map((item, i) => {
          const where =
            item.subgroup && item.subgroup !== item.section
              ? `${item.section} / ${item.subgroup}`
              : item.section;
          return `<a href="${escapeHtml(item.href)}" class="vds-sr-item" role="option" tabindex="-1" id="vds-sr-${i}" aria-selected="false"><span class="vds-sr-top"><span class="vds-sr-title">${escapeHtml(item.label)}</span><span class="vds-sr-where">${escapeHtml(where)}</span></span><span class="vds-sr-desc">${escapeHtml(item.description)}</span></a>`;
        })
        .join('');
    list.querySelectorAll('[role="option"]').forEach((row, i) => {
      row.addEventListener('pointermove', () => active !== i && select(i, false));
    });
    select(0, false);
  };

  const open = () => {
    if (dialog.open) return;
    dialog.showModal();
    input.select();
    render();
  };

  trigger.addEventListener('pointerenter', load, { once: true });
  trigger.addEventListener('click', open);
  document.addEventListener('vds:open-search', open);
  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      select(active + (e.key === 'ArrowDown' ? 1 : -1), true);
    } else if (e.key === 'Enter' && !e.isComposing && visible[active]) {
      e.preventDefault();
      location.href = visible[active].href;
    }
  });
  // closedby="any" fallback for browsers without it
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
    document.querySelectorAll('[data-shortcut]').forEach((k) => (k.textContent = 'Ctrl K'));
  }
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      dialog.open ? dialog.close() : open();
    } else if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !dialog.open) {
      const el = document.activeElement;
      if (!el?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]')) {
        e.preventDefault();
        open();
      }
    }
  });
}
