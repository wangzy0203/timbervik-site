/**
 * TIMBERVIK Phase 2.5 Motion & Interaction Controller
 * Native CSS + lean local TypeScript (zero external CDN scripts).
 * Full Astro <ClientRouter /> lifecycle discipline:
 *   - Initializes cleanly on `astro:page-load`
 *   - Tears down all listeners, Observers, rAFs & locks on `astro:before-swap`
 */

const cleanups: Array<() => void> = [];
let toastTimer: number | null = null;

function registerCleanup(fn: () => void) {
  cleanups.push(fn);
}

function runCleanups() {
  while (cleanups.length > 0) {
    const fn = cleanups.pop();
    try {
      fn?.();
    } catch {
      // Ignore teardown errors on detached nodes
    }
  }
  document.documentElement.classList.remove('tv-scroll-lock');
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/* ============================================================================
   1. Engineering Status Notice Engine (Visible Feedback for Invisible Actions)
   Pure CSS visibility timeline (zero abrupt DOM removal) + Esc dismissible.
   ============================================================================ */
let activeNoticeEl: HTMLElement | null = null;
let noticeEnterHandler: ((ev: TransitionEvent) => void) | null = null;

function clearNoticeTimers() {
  if (toastTimer !== null) {
    window.clearTimeout(toastTimer);
    toastTimer = null;
  }
  if (activeNoticeEl && noticeEnterHandler) {
    activeNoticeEl.removeEventListener('transitionend', noticeEnterHandler);
    noticeEnterHandler = null;
  }
}

function dismissNotice() {
  clearNoticeTimers();
  if (activeNoticeEl) {
    activeNoticeEl.classList.remove('is-visible');
  }
}

export function showToast(message: string, badge = 'TIMBERVIK') {
  let notice = document.getElementById('tvNoticeRegion');
  if (!notice) {
    notice = document.createElement('div');
    notice.id = 'tvNoticeRegion';
    notice.className = 'tv-notice';
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-live', 'polite');
    notice.setAttribute('aria-atomic', 'true');
    document.body.appendChild(notice);
  }

  clearNoticeTimers();

  let badgeEl = notice.querySelector<HTMLElement>('.tv-notice-badge');
  let msgEl = notice.querySelector<HTMLElement>('.tv-notice-msg');
  if (!badgeEl || !msgEl) {
    notice.textContent = '';
    badgeEl = document.createElement('span');
    badgeEl.className = 'tv-notice-badge';
    msgEl = document.createElement('span');
    msgEl.className = 'tv-notice-msg';
    notice.appendChild(badgeEl);
    notice.appendChild(msgEl);
  }

  badgeEl.textContent = `[${badge}]`;
  msgEl.textContent = message;

  activeNoticeEl = notice;
  const wasVisible = notice.classList.contains('is-visible');
  void notice.offsetWidth;
  notice.classList.add('is-visible');

  const armAutoDismiss = () => {
    clearNoticeTimers();
    toastTimer = window.setTimeout(() => {
      dismissNotice();
    }, 6500);
  };

  if (wasVisible || prefersReducedMotion()) {
    armAutoDismiss();
  } else {
    noticeEnterHandler = (ev: TransitionEvent) => {
      if (ev.target === notice && ev.propertyName === 'opacity') {
        armAutoDismiss();
      }
    };
    notice.addEventListener('transitionend', noticeEnterHandler);
    toastTimer = window.setTimeout(armAutoDismiss, 8500);
  }
}

function initNoticeDismiss() {
  const onKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && activeNoticeEl?.classList.contains('is-visible')) {
      dismissNotice();
    }
  };
  document.addEventListener('keydown', onKeyDown);
  registerCleanup(() => {
    document.removeEventListener('keydown', onKeyDown);
    dismissNotice();
  });
}

/* ============================================================================
   2. One-Click Copy to Clipboard (Email & WhatsApp)
   ============================================================================ */
function initCopyButtons() {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy-text]'));
  if (buttons.length === 0) return;

  const copyFallback = (text: string): boolean => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  };

  buttons.forEach((btn) => {
    const origText = btn.textContent || 'Copy';
    let resetTimer: number | null = null;

    const onClick = async (ev: MouseEvent) => {
      ev.preventDefault();
      ev.stopPropagation();
      const text = btn.getAttribute('data-copy-text') || '';
      if (!text) return;

      let ok = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch {
          ok = copyFallback(text);
        }
      } else {
        ok = copyFallback(text);
      }

      if (ok) {
        btn.classList.add('is-copied');
        btn.textContent = 'Copied';
        showToast(`Copied: ${text}`, 'COPIED');
        if (resetTimer !== null) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          btn.classList.remove('is-copied');
          btn.textContent = origText;
          resetTimer = null;
        }, 1600);
      }
    };

    btn.addEventListener('click', onClick);
    registerCleanup(() => {
      btn.removeEventListener('click', onClick);
      if (resetTimer !== null) window.clearTimeout(resetTimer);
    });
  });
}

/* ============================================================================
   3. Accessible Interruptible Mobile Drawer (Recipes 3 & 4)
   Pure CSS visibility timeline (zero setTimeout hide), Esc, scroll lock,
   focus move & reliable focus return to lastTrigger.
   ============================================================================ */
function initMobileDrawer() {
  const toggle = document.getElementById('menuToggle') as HTMLButtonElement | null;
  const drawer = document.getElementById('mobileDrawer') as HTMLElement | null;
  if (!toggle || !drawer) return;

  const closeBtn = document.getElementById('mobileDrawerClose') as HTMLButtonElement | null;
  const backdrop = drawer.querySelector<HTMLElement>('.mobile-drawer-backdrop');
  const navLinks = Array.from(drawer.querySelectorAll<HTMLAnchorElement>('a'));

  let isOpen = false;
  let lastTrigger: HTMLElement | null = null;

  const setClosedAttrs = () => {
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    toggle.setAttribute('aria-expanded', 'false');
  };

  // Ensure initial closed state is strictly inert
  setClosedAttrs();

  const openDrawer = () => {
    if (isOpen) return;
    isOpen = true;
    lastTrigger =
      document.activeElement instanceof HTMLElement ? document.activeElement : toggle;

    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('tv-scroll-lock');

    const focusTarget = closeBtn || navLinks[0];
    if (focusTarget) {
      focusTarget.focus({ preventScroll: true });
    }
  };

  const closeDrawer = (restoreFocus = true) => {
    if (!isOpen) return;
    isOpen = false;
    drawer.classList.remove('is-open');
    setClosedAttrs();
    document.documentElement.classList.remove('tv-scroll-lock');

    if (restoreFocus) {
      const target = lastTrigger && document.contains(lastTrigger) ? lastTrigger : toggle;
      target.focus({ preventScroll: true });
    }
    lastTrigger = null;
  };

  const onToggleClick = () => {
    if (isOpen) {
      closeDrawer(true);
    } else {
      openDrawer();
    }
  };

  const onCloseClick = () => closeDrawer(true);
  const onBackdropClick = () => closeDrawer(true);

  const onKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && isOpen) {
      ev.preventDefault();
      closeDrawer(true);
    }
  };

  const onLinkClick = () => closeDrawer(false);

  toggle.addEventListener('click', onToggleClick);
  closeBtn?.addEventListener('click', onCloseClick);
  backdrop?.addEventListener('click', onBackdropClick);
  document.addEventListener('keydown', onKeyDown);
  navLinks.forEach((link) => link.addEventListener('click', onLinkClick));

  registerCleanup(() => {
    toggle.removeEventListener('click', onToggleClick);
    closeBtn?.removeEventListener('click', onCloseClick);
    backdrop?.removeEventListener('click', onBackdropClick);
    document.removeEventListener('keydown', onKeyDown);
    navLinks.forEach((link) => link.removeEventListener('click', onLinkClick));
    document.documentElement.classList.remove('tv-scroll-lock');
  });
}

/* ============================================================================
   4. Reusable True Sliding Pill Indicator (3 Tab Groups)
   Positions immediately without 0-width grow; glides via translate3d + width.
   ============================================================================ */
interface SlidingPillController {
  sync: (animate: boolean) => void;
}

function attachSlidingPill(
  container: HTMLElement,
  getActiveTab: () => HTMLElement | null
): SlidingPillController {
  container.classList.add('has-sliding-pill');
  let pill = container.querySelector<HTMLElement>(':scope > .tab-sliding-pill');
  if (!pill) {
    pill = document.createElement('span');
    pill.className = 'tab-sliding-pill';
    pill.setAttribute('aria-hidden', 'true');
    container.insertBefore(pill, container.firstChild);
  }

  let slideTimer: number | null = null;

  const endSlide = () => {
    container.classList.remove('is-sliding');
    if (slideTimer !== null) {
      window.clearTimeout(slideTimer);
      slideTimer = null;
    }
  };

  const sync = (animate: boolean) => {
    const active = getActiveTab();
    if (!active || !pill) return;

    const x = active.offsetLeft;
    const y = active.offsetTop;
    const w = active.offsetWidth;
    const h = active.offsetHeight;
    if (w <= 0 || h <= 0) return;

    const reduced = prefersReducedMotion();
    if (!animate || reduced) {
      endSlide();
      pill.style.transition = reduced ? 'opacity 140ms linear' : 'none';
    } else {
      container.classList.add('is-sliding');
      pill.style.transition =
        'transform 240ms cubic-bezier(0.32, 0, 0.2, 1), width 240ms cubic-bezier(0.32, 0, 0.2, 1), height 240ms cubic-bezier(0.32, 0, 0.2, 1), opacity 160ms cubic-bezier(0.22, 1, 0.36, 1)';
      if (slideTimer !== null) window.clearTimeout(slideTimer);
      slideTimer = window.setTimeout(endSlide, 270);
    }

    pill.style.width = `${w}px`;
    pill.style.height = `${h}px`;
    pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    pill.classList.add('is-ready');

    if (!animate) {
      void pill.offsetWidth;
    }
  };

  const onPillEnd = (ev: TransitionEvent) => {
    if (ev.target === pill && ev.propertyName === 'transform') {
      endSlide();
    }
  };
  pill.addEventListener('transitionend', onPillEnd);

  // Immediate placement on first frame without growing from 0
  sync(false);

  const onResize = () => sync(false);
  window.addEventListener('resize', onResize, { passive: true });
  registerCleanup(() => {
    endSlide();
    pill?.removeEventListener('transitionend', onPillEnd);
    window.removeEventListener('resize', onResize);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => sync(false)).catch(() => {});
  }

  return { sync };
}

/* ============================================================================
   5. Home 4-Point Inspection Tabs + Product Detail Studio/Cutout View Tabs
   ============================================================================ */
function initInspectTabs() {
  const tablist = document.querySelector<HTMLElement>('.inspect-tabs');
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[data-inspect-tab]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-inspect-panel]'));
  if (!tabs.length || !panels.length) return;

  const pillCtrl = attachSlidingPill(tablist, () =>
    tabs.find((t) => t.classList.contains('active')) || tabs[0]
  );

  tabs.forEach((tab) => {
    const onClick = () => {
      const target = tab.getAttribute('data-inspect-tab');
      tabs.forEach((btn) => {
        const isCurrent = btn.getAttribute('data-inspect-tab') === target;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });
      pillCtrl.sync(true);

      panels.forEach((panel) => {
        const match = panel.getAttribute('data-inspect-panel') === target;
        panel.hidden = !match;
        panel.classList.remove('inspect-panel-anim');
        if (match && !prefersReducedMotion()) {
          void panel.offsetWidth;
          panel.classList.add('inspect-panel-anim');
        }
      });
    };

    tab.addEventListener('click', onClick);
    registerCleanup(() => tab.removeEventListener('click', onClick));
  });
}

function initProductStageTabs() {
  const tablist = document.querySelector<HTMLElement>('.stage-view-tabs');
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[data-stage-view]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-stage-panel]'));
  if (!tabs.length || !panels.length) return;

  const pillCtrl = attachSlidingPill(tablist, () =>
    tabs.find((t) => t.classList.contains('active')) || tabs[0]
  );

  tabs.forEach((tab) => {
    const onClick = () => {
      const mode = tab.getAttribute('data-stage-view');
      tabs.forEach((btn) => {
        const active = btn.getAttribute('data-stage-view') === mode;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      pillCtrl.sync(true);

      panels.forEach((panel) => {
        const match = panel.getAttribute('data-stage-panel') === mode;
        panel.hidden = !match;
        panel.classList.remove('inspect-panel-anim');
        if (match && !prefersReducedMotion()) {
          void panel.offsetWidth;
          panel.classList.add('inspect-panel-anim');
        }
      });
    };

    tab.addEventListener('click', onClick);
    registerCleanup(() => tab.removeEventListener('click', onClick));
  });
}

/* ============================================================================
   6. /cases/ 9-Series Sliding Pill + Zero-Collapse FLIP Filter (Recipe 6)
   Order strictly enforced:
     1) Capture firstRects + oldHeight
     2) Toggle visibility & capture lastRects + newHeight
     3) Lock old min-height -> transition to newHeight -> FLIP only moved cards
   ============================================================================ */
function initGuideFilter() {
  const filters = document.querySelector<HTMLElement>('[data-guide-filters]');
  if (!filters) return;
  const buttons = filters.querySelectorAll<HTMLButtonElement>('button');
  const cards = document.querySelectorAll<HTMLElement>('[data-guide-category]');
  for (const button of buttons) {
    const select = () => {
      const category = button.dataset.category;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      cards.forEach(card => {
        card.hidden = !!category && card.dataset.guideCategory !== category;
      });
      const count = document.querySelector('[data-guide-count]');
      if (count) count.textContent = String(Array.from(cards).filter(card => !card.hidden).length);
    };
    button.addEventListener('click', select);
    registerCleanup(() => button.removeEventListener('click', select));
  }
}

function initCasesFilter() {
  const tablist = document.querySelector<HTMLElement>('.filter-tabs');
  const grid = document.getElementById('casesLibraryGrid') as HTMLElement | null;
  if (!tablist || !grid) return;

  const buttons = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[data-filter-series]'));
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('.case-cell'));
  const countEl = document.getElementById('casesFilterCount');
  if (!buttons.length || !cards.length) return;

  const total = cards.length;
  let heightResetTimer: number | null = null;

  const pillCtrl = attachSlidingPill(tablist, () =>
    buttons.find((b) => b.classList.contains('active')) || buttons[0]
  );

  function applyFilter(series: string, animate: boolean) {
    const target = series || 'all';
    const reduced = prefersReducedMotion();
    const shouldAnimate = animate && !reduced;

    // 1. Capture firstRects of currently visible cards and old grid height
    const firstRects = new Map<HTMLElement, DOMRect>();
    const wasHidden = new Set<HTMLElement>();
    if (shouldAnimate) {
      cards.forEach((card) => {
        if (card.hidden) {
          wasHidden.add(card);
        } else {
          firstRects.set(card, card.getBoundingClientRect());
        }
      });
    }
    const oldHeight = shouldAnimate ? grid!.getBoundingClientRect().height : 0;

    // Update buttons & sliding pill
    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter-series') === target;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
    pillCtrl.sync(animate);

    // 2. Clear any prior minHeight lock, toggle card visibility, measure lastRects FIRST
    grid!.style.minHeight = '';
    let visible = 0;
    const newlyShown: HTMLElement[] = [];

    cards.forEach((card) => {
      const cardSeries = card.getAttribute('data-series');
      const show = target === 'all' || cardSeries === target;
      card.hidden = !show;
      card.classList.remove('is-entering');
      if (show) {
        visible += 1;
        if (shouldAnimate && wasHidden.has(card)) {
          newlyShown.push(card);
        }
      }
    });

    if (countEl) {
      countEl.textContent =
        target === 'all'
          ? `Showing ${visible} of ${total} Real Cases`
          : `Showing ${visible} of ${total} Real Cases · ${target.toUpperCase()}`;
    }

    if (!shouldAnimate) return;

    // Measure lastRects & newHeight BEFORE locking old min-height (Recipe 6!)
    const lastRects = new Map<HTMLElement, DOMRect>();
    cards.forEach((card) => {
      if (!card.hidden && firstRects.has(card)) {
        lastRects.set(card, card.getBoundingClientRect());
      }
    });
    const newHeight = grid!.getBoundingClientRect().height;

    // 3. Smooth container min-height transition without distorting row heights
    if (Math.abs(newHeight - oldHeight) > 2) {
      grid!.style.minHeight = `${oldHeight}px`;
      void grid!.offsetHeight;
      grid!.style.minHeight = `${newHeight}px`;
      if (heightResetTimer !== null) window.clearTimeout(heightResetTimer);
      heightResetTimer = window.setTimeout(() => {
        grid!.style.minHeight = '';
        heightResetTimer = null;
      }, 320);
    }

    // Animate ONLY staying cards that genuinely moved (zero flying!)
    const movedCards: HTMLElement[] = [];
    lastRects.forEach((last, card) => {
      const first = firstRects.get(card);
      if (!first) return;
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        card.style.transition = 'none';
        card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        movedCards.push(card);
      }
    });

    if (movedCards.length > 0) {
      void grid!.offsetHeight;
      movedCards.forEach((card) => {
        card.style.transition = 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)';
        card.style.transform = '';
      });
      window.setTimeout(() => {
        movedCards.forEach((card) => {
          card.style.transition = '';
        });
      }, 340);
    }

    // Crisp entrance for newly appearing cards
    newlyShown.forEach((card) => {
      void card.offsetWidth;
      card.classList.add('is-entering');
    });
  }

  buttons.forEach((btn) => {
    const onClick = () => {
      const nextSeries = btn.getAttribute('data-filter-series') || 'all';
      applyFilter(nextSeries, true);
    };
    btn.addEventListener('click', onClick);
    registerCleanup(() => btn.removeEventListener('click', onClick));
  });

  registerCleanup(() => {
    if (heightResetTimer !== null) window.clearTimeout(heightResetTimer);
  });

  const params = new URLSearchParams(window.location.search);
  const initialSeries = (params.get('series') || '').trim().toLowerCase();
  if (
    initialSeries &&
    buttons.some((btn) => btn.getAttribute('data-filter-series') === initialSeries)
  ) {
    applyFilter(initialSeries, false);
  }
}

/* ============================================================================
   7. Smooth GEO FAQ Accordion (grid-template-rows: 0fr -> 1fr + rotating +)
   ============================================================================ */
function initFaqAccordions() {
  const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-faq-trigger]'));
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    const item = trigger.closest<HTMLElement>('.faq-item');
    const panelId = trigger.getAttribute('aria-controls');
    const body = panelId ? document.getElementById(panelId) : null;
    if (!item || !body) return;

    const syncState = (open: boolean) => {
      item.setAttribute('data-open', String(open));
      trigger.setAttribute('aria-expanded', String(open));
      if (open) {
        body.removeAttribute('inert');
      } else {
        body.setAttribute('inert', '');
      }
    };

    syncState(item.getAttribute('data-open') === 'true');

    const onClick = () => {
      const next = item.getAttribute('data-open') !== 'true';
      syncState(next);
    };

    trigger.addEventListener('click', onClick);
    registerCleanup(() => trigger.removeEventListener('click', onClick));
  });
}

/* ============================================================================
   8. 1:1 Scroll-Driven Orange Engineering Rail, Flow Tracks & RFQ Funnel
   Strictly scrub-mapped to scrollY; reverses cleanly when scrolling up.
   ============================================================================ */
function initScrollDrivenNarratives() {
  const headerProgress = document.querySelector<HTMLElement>('.tv-header-progress-fill');
  const rail = document.querySelector<HTMLElement>('[data-eng-rail]');
  const railFill = rail?.querySelector<HTMLElement>('.tv-eng-rail-fill') || null;
  const railNodes = rail
    ? Array.from(rail.querySelectorAll<HTMLButtonElement>('[data-rail-target]'))
    : [];

  const flowBlocks = Array.from(document.querySelectorAll<HTMLElement>('[data-flow-track]'));
  const funnelBlock = document.querySelector<HTMLElement>('[data-rfq-funnel]');

  // Click navigation on engineering rail nodes
  railNodes.forEach((node) => {
    const onClick = () => {
      const targetId = node.getAttribute('data-rail-target') || '';
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
      if (targetId === 'rfq') {
        pulseRfqForm();
      }
    };
    node.addEventListener('click', onClick);
    registerCleanup(() => node.removeEventListener('click', onClick));
  });

  if (!headerProgress && !rail && !flowBlocks.length && !funnelBlock) return;

  let rafId: number | null = null;

  const updateScroll = () => {
    rafId = null;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const pageProgress = Math.max(0, Math.min(1, scrollY / docHeight));

    if (headerProgress) {
      headerProgress.style.setProperty('--scroll-progress', pageProgress.toFixed(4));
    }

    // 1:1 Scrub Engineering Scale Rail
    if (rail && railNodes.length > 0) {
      const probeY = scrollY + window.innerHeight * 0.36;
      const sectionTops = railNodes.map((node) => {
        const id = node.getAttribute('data-rail-target') || '';
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + scrollY : 0;
      });

      let activeIdx = 0;
      for (let i = 0; i < sectionTops.length; i++) {
        if (probeY >= sectionTops[i] - 24) {
          activeIdx = i;
        }
      }

      // Compute smooth segmented 0..1 progress between node 0 and last node
      let railProgress = 0;
      const lastIdx = sectionTops.length - 1;
      if (lastIdx > 0) {
        if (probeY <= sectionTops[0]) {
          railProgress = 0;
        } else if (probeY >= sectionTops[lastIdx]) {
          railProgress = 1;
        } else {
          const segStart = sectionTops[activeIdx];
          const segEnd = sectionTops[Math.min(lastIdx, activeIdx + 1)];
          const segSpan = Math.max(1, segEnd - segStart);
          const localFrac = Math.max(0, Math.min(1, (probeY - segStart) / segSpan));
          railProgress = (activeIdx + localFrac) / lastIdx;
        }
      }

      if (railFill) {
        railFill.style.setProperty('--rail-progress', railProgress.toFixed(4));
      }

      railNodes.forEach((node, idx) => {
        node.classList.toggle('is-active', idx === activeIdx);
        node.classList.toggle('is-passed', idx <= activeIdx);
        if (idx === activeIdx) {
          node.setAttribute('aria-current', 'location');
        } else {
          node.removeAttribute('aria-current');
        }
      });
    }

    // 1:1 Scrub In-Section Flow Tracks (QC-01..QC-04 & Solution 4-Step Flow)
    const vh = window.innerHeight || 900;
    flowBlocks.forEach((block) => {
      const rect = block.getBoundingClientRect();
      // Maps smoothly from entering bottom (88% vh) to centered-upper viewport (28% vh)
      const startY = vh * 0.88;
      const endY = vh * 0.28;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const progress = Math.max(0, Math.min(1, raw));

      const fill = block.querySelector<HTMLElement>('.flow-track-fill');
      if (fill) {
        fill.style.setProperty('--flow-progress', progress.toFixed(4));
      }

      const nodes = Array.from(block.querySelectorAll<HTMLElement>('.flow-node'));
      const cells = Array.from(block.querySelectorAll<HTMLElement>('.qc-cell, .solution-step'));
      const thresholds = [0.08, 0.36, 0.64, 0.9];

      nodes.forEach((node, idx) => {
        node.classList.toggle('is-lit', progress >= (thresholds[idx] ?? 0.9));
      });
      cells.forEach((cell, idx) => {
        cell.classList.toggle('is-lit', progress >= (thresholds[idx] ?? 0.9));
      });
    });

    // 1:1 Scrub RFQ Funnel Stem
    if (funnelBlock) {
      const rect = funnelBlock.getBoundingClientRect();
      const raw = (vh * 0.92 - rect.top) / Math.max(1, vh * 0.42);
      const progress = Math.max(0, Math.min(1, raw));
      const fill = funnelBlock.querySelector<HTMLElement>('.rfq-funnel-stem-fill');
      if (fill) {
        fill.style.setProperty('--funnel-progress', progress.toFixed(4));
      }
    }
  };

  const scheduleUpdate = () => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(updateScroll);
  };

  updateScroll();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });

  registerCleanup(() => {
    window.removeEventListener('scroll', scheduleUpdate);
    window.removeEventListener('resize', scheduleUpdate);
    if (rafId !== null) window.cancelAnimationFrame(rafId);
  });
}

/* ============================================================================
   9. RFQ Form Pulse, Viewport Caliper Arrival, Select-for-RFQ & Submission
   ============================================================================ */
function pulseRfqForm(highlightSeries = false) {
  const form = document.querySelector<HTMLFormElement>('[data-rfq-form]');
  if (!form) return;

  form.classList.add('is-inview');
  form.classList.remove('is-pulsing');
  void form.offsetWidth;
  form.classList.add('is-pulsing');

  const seriesEl = form.querySelector<HTMLElement>('[name="series"]');
  if (highlightSeries && seriesEl) {
    seriesEl.classList.remove('rfq-field-pulse');
    void seriesEl.offsetWidth;
    seriesEl.classList.add('rfq-field-pulse');
    window.setTimeout(() => seriesEl.classList.remove('rfq-field-pulse'), 1800);
  }

  window.setTimeout(() => form.classList.remove('is-pulsing'), 1500);
}

function initSelectForRfqButtons() {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-select-series]'));
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    const origHtml = btn.innerHTML;
    let resetTimer: number | null = null;

    const onClick = () => {
      const series = btn.getAttribute('data-select-series') || '';
      const seriesLabel = btn.getAttribute('data-select-label') || series;
      const role = btn.getAttribute('data-select-role') || '';
      const output = btn.getAttribute('data-select-output') || '';

      btn.classList.add('is-selected');
      btn.textContent = 'Selected ✓';
      if (resetTimer !== null) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        btn.classList.remove('is-selected');
        btn.innerHTML = origHtml;
        resetTimer = null;
      }, 1800);

      window.dispatchEvent(
        new CustomEvent('timbervik:prefill-rfq', {
          detail: { series, role, output, fromUserAction: true },
        })
      );

      showToast(`Loaded ${seriesLabel} into Quote Form`, 'RFQ PREFILL');

      const rfqSection = document.getElementById('rfq');
      if (rfqSection) {
        rfqSection.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      pulseRfqForm(true);
    };

    btn.addEventListener('click', onClick);
    registerCleanup(() => {
      btn.removeEventListener('click', onClick);
      if (resetTimer !== null) window.clearTimeout(resetTimer);
    });
  });
}

function initRfqForms() {
  const forms = Array.from(document.querySelectorAll<HTMLFormElement>('[data-rfq-form]'));
  if (!forms.length) return;

  const SERIES_MAP: Record<string, string> = {
    'tv-ps': 'TV-PS',
    'tv-dc': 'TV-DC',
    'tv-pc': 'TV-PC',
    'tv-sr': 'TV-SR',
    'tv-ds': 'TV-SR',
    'tv-bc': 'TV-BC',
    'tv-wc': 'TV-WC',
    'tv-ws': 'TV-WS',
    'tv-pto': 'TV-PTO',
    'tv-mc': 'TV-MC',
    auxiliaries: 'Auxiliaries / Full Line',
    'full-line': 'Auxiliaries / Full Line',
    parts: 'Spare Parts & Wear Parts',
    'wear-parts': 'Spare Parts & Wear Parts',
    'spare-parts': 'Spare Parts & Wear Parts',
  };

  const ROLE_MAP: Record<string, string> = {
    'end-user': 'End User / Plant Operator',
    enduser: 'End User / Plant Operator',
    plant: 'End User / Plant Operator',
    contractor: 'Forestry / Municipal Contractor',
    municipal: 'Forestry / Municipal Contractor',
    forestry: 'Forestry / Municipal Contractor',
    dealer: 'Equipment Dealer / Importer',
    distributor: 'Equipment Dealer / Importer',
    wholesaler: 'Equipment Dealer / Importer',
    importer: 'Equipment Dealer / Importer',
    epc: 'EPC / Project Integrator',
    integrator: 'EPC / Project Integrator',
  };

  const SOLUTION_META: Record<string, { label: string; series: string }> = {
    'biomass-power-pellet-plants': {
      label: 'Biomass Power & Wood Pellet Pre-Processing Line',
      series: 'TV-DC',
    },
    'pallet-sawmill-recycling': {
      label: 'Pallet, Formwork & Sawmill Waste Recycling Line',
      series: 'TV-PS',
    },
    'municipal-land-clearing': {
      label: 'Municipal Arborist, Forestry & Tropical Plantation Clearing',
      series: 'TV-BC',
    },
    'bedding-dealer-distribution': {
      label: 'Equine/Poultry Bedding Production & Dealer 20GP/40HQ Distribution',
      series: 'TV-WS',
    },
  };

  function resolveMapped(
    raw: string,
    map: Record<string, string>,
    selectEl: HTMLSelectElement
  ): string {
    if (!raw) return '';
    const trimmed = raw.trim();
    const lower = trimmed.toLowerCase();
    if (map[lower]) return map[lower];
    for (const opt of Array.from(selectEl.options)) {
      if (opt.value.toLowerCase() === lower) return opt.value;
    }
    return '';
  }

  forms.forEach((form) => {
    const seriesEl = form.querySelector<HTMLSelectElement>('[name="series"]');
    const roleEl = form.querySelector<HTMLSelectElement>('[name="role"]');
    const powerEl = form.querySelector<HTMLSelectElement>('[name="power"]');
    const materialEl = form.querySelector<HTMLInputElement>('[name="material"]');
    const outputEl = form.querySelector<HTMLInputElement>('[name="output"]');
    const notesEl = form.querySelector<HTMLTextAreaElement>('[name="notes"]');
    const waLink = form.querySelector<HTMLAnchorElement>('[data-rfq-whatsapp]');
    const mailLink = form.querySelector<HTMLAnchorElement>('[data-rfq-mailto]');
    const statusBox = form.querySelector<HTMLElement>('[data-rfq-status]');

    const whatsappDigits = form.dataset.whatsappDigits || '8617503996333';
    const salesEmail = form.dataset.email || 'sales@timbervik.com';
    const thankYouUrl = form.dataset.thankYouUrl || '/thank-you/';

    // Viewport arrival caliper illumination
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              form.classList.add('is-inview');
              io.unobserve(form);
            }
          });
        },
        { threshold: 0.12 }
      );
      io.observe(form);
      registerCleanup(() => io.disconnect());
    } else {
      form.classList.add('is-inview');
    }

    function collectPayload() {
      const fd = new FormData(form);
      return {
        name: String(fd.get('name') || '').trim(),
        company: String(fd.get('company') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        country: String(fd.get('country') || '').trim(),
        role: String(fd.get('role') || '').trim(),
        series: String(fd.get('series') || '').trim(),
        power: String(fd.get('power') || '').trim(),
        material: String(fd.get('material') || '').trim(),
        output: String(fd.get('output') || '').trim(),
        notes: String(fd.get('notes') || '').trim(),
      };
    }

    function buildDispatchLinks(data: ReturnType<typeof collectPayload>, refId?: string) {
      const lines = [
        refId ? `TIMBERVIK Engineering RFQ (${refId})` : 'TIMBERVIK Engineering RFQ',
        `Series: ${data.series || 'Not Sure — Recommend Model'}`,
        data.role ? `Customer Role: ${data.role}` : '',
        data.country ? `Country / Port: ${data.country}` : '',
        data.material ? `Raw Material & Max Dia.: ${data.material}` : '',
        data.output ? `Target Output & Capacity: ${data.output}` : '',
        data.power ? `Power & Emission: ${data.power}` : '',
        data.name ? `Contact: ${data.name}${data.company ? ` (${data.company})` : ''}` : '',
        data.email ? `Email: ${data.email}` : '',
        data.phone ? `WhatsApp/Phone: ${data.phone}` : '',
        data.notes ? `Notes: ${data.notes}` : '',
      ].filter(Boolean);

      const bodyText = lines.join('\n');
      const subject = `TIMBERVIK RFQ: ${data.series || 'Machinery Inquiry'}${data.country ? ` — ${data.country}` : ''}`;

      return {
        whatsappUrl: `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(bodyText)}`,
        mailtoUrl: `mailto:${salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`,
      };
    }

    function syncFallbackLinks() {
      const links = buildDispatchLinks(collectPayload());
      if (waLink) waLink.href = links.whatsappUrl;
      if (mailLink) mailLink.href = links.mailtoUrl;
    }

    function applyPrefill(detail: {
      series?: string;
      role?: string;
      solution?: string;
      type?: string;
      power?: string;
      material?: string;
      output?: string;
      notes?: string;
    }) {
      if (detail.type && detail.type.toLowerCase() === 'parts' && seriesEl) {
        seriesEl.value = 'Spare Parts & Wear Parts';
      }
      if (detail.series && seriesEl) {
        const matchedSeries = resolveMapped(detail.series, SERIES_MAP, seriesEl);
        if (matchedSeries) seriesEl.value = matchedSeries;
      }
      if (detail.role && roleEl) {
        const matchedRole = resolveMapped(detail.role, ROLE_MAP, roleEl);
        if (matchedRole) roleEl.value = matchedRole;
      }
      if (detail.power && powerEl) {
        const matchedPower = resolveMapped(detail.power, {}, powerEl);
        if (matchedPower) powerEl.value = matchedPower;
      }
      if (detail.solution) {
        const solKey = detail.solution.trim().toLowerCase();
        const solInfo = SOLUTION_META[solKey];
        if (solInfo && !detail.series && !detail.type && seriesEl) {
          seriesEl.value = solInfo.series;
        }
        if (notesEl && !notesEl.value.trim()) {
          const label = solInfo ? solInfo.label : detail.solution.trim();
          notesEl.value = `Solution focus: ${label}.`;
        }
      }
      if (detail.material && materialEl && !materialEl.value.trim()) {
        materialEl.value = detail.material;
      }
      if (detail.output && outputEl) {
        outputEl.value = detail.output;
      }
      if (detail.notes && notesEl) {
        notesEl.value = detail.notes;
      }
      syncFallbackLinks();
    }

    const params = new URLSearchParams(window.location.search);
    const urlSeries = params.get('series') || '';
    const urlRole = params.get('role') || '';
    const urlSolution = params.get('solution') || '';
    const urlType = params.get('type') || '';
    const urlPower = params.get('power') || '';

    applyPrefill({
      series: urlSeries || form.dataset.defaultSeries || '',
      role: urlRole || form.dataset.defaultRole || '',
      solution: urlSolution || form.dataset.defaultSolution || '',
      type: urlType,
      power: urlPower,
    });

    // Cross-page arrival feedback when landing via ?series= / ?role= / ?solution= / ?type=
    if (urlSeries || urlRole || urlSolution || urlType) {
      form.classList.add('is-inview');
      pulseRfqForm(Boolean(urlSeries || urlType));
      const label =
        (urlSeries && seriesEl?.value) ||
        (urlType === 'parts' && 'Spare Parts & Wear Parts') ||
        (urlRole && roleEl?.value) ||
        urlSolution;
      if (label) {
        showToast(`Pre-loaded ${label} into Specification Sheet`, 'RFQ READY');
      }
    }

    const onInput = () => syncFallbackLinks();
    form.addEventListener('input', onInput);
    form.addEventListener('change', onInput);

    const onPrefillEvent = (ev: Event) => {
      const custom = ev as CustomEvent;
      applyPrefill(custom.detail || {});
    };
    window.addEventListener('timbervik:prefill-rfq', onPrefillEvent);

    const onSubmit = async (ev: SubmitEvent) => {
      ev.preventDefault();
      const data = collectPayload();
      const missing: string[] = [];
      if (!data.name) missing.push('Name');
      if (!data.email) missing.push('Email');
      if (!data.country) missing.push('Country & Destination Port');
      if (!data.role) missing.push('Customer Role');
      if (!data.material) missing.push('Raw Material & Max Feed Diameter');
      if (!data.output) missing.push('Target Output Size & Capacity');
      if (!data.power) missing.push('Power & Emission Preference');

      if (missing.length > 0) {
        if (statusBox) {
          statusBox.textContent = `Please complete required fields: ${missing.join(', ')}.`;
          statusBox.className = 'rfq-status show error';
        }
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        if (statusBox) {
          statusBox.textContent = 'Please enter a valid business email address.';
          statusBox.className = 'rfq-status show error';
        }
        return;
      }

      const refId = `TV-RFQ-${String(Date.now()).slice(-6)}`;
      const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (submitBtn) submitBtn.setAttribute('disabled', 'true');

      if (statusBox) {
        statusBox.textContent = 'Submitting engineering specification sheet...';
        statusBox.className = 'rfq-status show';
      }

      const payload = {
        ...data,
        refId,
        sourceUrl: window.location.href,
        submittedAt: new Date().toISOString(),
      };

      let mode = 'static-preview';
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        if (response.ok) mode = 'api';
      } catch {
        mode = 'static-preview';
      }

      const links = buildDispatchLinks(data, refId);
      try {
        window.sessionStorage.setItem(
          'timbervik_last_rfq',
          JSON.stringify({
            ...payload,
            mode,
            whatsappUrl: links.whatsappUrl,
            mailtoUrl: links.mailtoUrl,
          })
        );
      } catch {
        // Ignore storage quota / privacy errors
      }

      window.location.href = thankYouUrl;
    };

    form.addEventListener('submit', onSubmit);

    registerCleanup(() => {
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onInput);
      form.removeEventListener('submit', onSubmit);
      window.removeEventListener('timbervik:prefill-rfq', onPrefillEvent);
    });
  });
}

/* ============================================================================
   10. Thank-You Page Session Renderer (ClientRouter-safe)
   ============================================================================ */
function initThankYouSummary() {
  const refEl = document.getElementById('tyRefId');
  const summaryBody = document.getElementById('tySummaryBody');
  if (!refEl || !summaryBody) return;

  const STORAGE_KEY = 'timbervik_last_rfq';
  let payload: Record<string, string> | null = null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) payload = JSON.parse(raw);
  } catch {
    payload = null;
  }

  if (!payload || typeof payload !== 'object') return;

  const modeNoteEl = document.getElementById('tyModeNote');
  const summaryWrap = document.getElementById('tySummaryWrap');
  const emptyBox = document.getElementById('tyEmptyBox');
  const waBtn = document.getElementById('tyWhatsappBtn');
  const emailBtn = document.getElementById('tyEmailBtn');

  if (payload.refId) refEl.textContent = String(payload.refId);
  if (modeNoteEl) {
    modeNoteEl.textContent =
      payload.mode === 'api'
        ? 'Your engineering specification sheet was received by the TIMBERVIK export desk (24–48h response SLA). You may also forward it via WhatsApp or Email for immediate review.'
        : 'Your engineering specification sheet is formatted below. Click Send via WhatsApp or Send via Email on the right to deliver your parameters directly to our export engineers.';
  }
  if (waBtn && payload.whatsappUrl) waBtn.setAttribute('href', String(payload.whatsappUrl));
  if (emailBtn && payload.mailtoUrl) emailBtn.setAttribute('href', String(payload.mailtoUrl));

  const rows = [
    ['Series / Focus', payload.series],
    ['Customer Role', payload.role],
    ['Country & Port', payload.country],
    ['Power & Emission', payload.power],
    ['Raw Material & Max Dia.', payload.material],
    ['Target Output & Capacity', payload.output],
    ['Contact Name', payload.name],
    ['Company', payload.company],
    ['Email', payload.email],
    ['WhatsApp / Phone', payload.phone],
    ['Project Notes', payload.notes],
  ].filter((pair) => pair[1] && String(pair[1]).trim().length > 0);

  if (rows.length > 0) {
    summaryBody.textContent = '';
    rows.forEach(([label, value]) => {
      const tr = document.createElement('tr');
      const tdKey = document.createElement('td');
      tdKey.className = 'mono-col';
      tdKey.textContent = String(label);

      const tdVal = document.createElement('td');
      tdVal.textContent = String(value);

      tr.appendChild(tdKey);
      tr.appendChild(tdVal);
      summaryBody.appendChild(tr);
    });
    if (summaryWrap) summaryWrap.hidden = false;
    if (emptyBox) emptyBox.hidden = true;
  }
}

/* ============================================================================
   11. Directional Scroll Reveals (Zero scroll-flash-replay) & Tabular Counters
   ============================================================================ */
function initScrollReveals() {
  const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!revealEls.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const vh = window.innerHeight || 900;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.94) {
      el.classList.add('is-revealed');
    } else {
      io.observe(el);
    }
  });

  registerCleanup(() => io.disconnect());
}

function initMetricCounters() {
  const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count-to]'));
  if (!counters.length) return;
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;

  const activeRafs = new Set<number>();

  const animateCounter = (el: HTMLElement) => {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = Number(el.getAttribute('data-count-to') || '0');
    if (!Number.isFinite(target) || target <= 0) return;

    const prefix = el.getAttribute('data-count-prefix') || '';
    const suffix = el.getAttribute('data-count-suffix') || '';
    const useComma = el.getAttribute('data-count-comma') === 'true';
    const startVal = Math.round(target * 0.15);
    const duration = 680;
    const startTime = performance.now();

    const format = (n: number) => {
      const rounded = Math.round(n);
      return `${prefix}${useComma ? rounded.toLocaleString('en-US') : String(rounded)}${suffix}`;
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Quartic ease-out: fast lift, crisp landing
      const eased = 1 - Math.pow(1 - t, 4);
      const current = startVal + (target - startVal) * eased;
      el.textContent = format(t >= 1 ? target : current);
      if (t < 1) {
        const id = window.requestAnimationFrame(tick);
        activeRafs.add(id);
      }
    };

    const id = window.requestAnimationFrame(tick);
    activeRafs.add(id);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target as HTMLElement);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  counters.forEach((el) => io.observe(el));

  registerCleanup(() => {
    io.disconnect();
    activeRafs.forEach((id) => window.cancelAnimationFrame(id));
    activeRafs.clear();
  });
}

/* ============================================================================
   Master Boot & Astro <ClientRouter /> Lifecycle Binding
   ============================================================================ */
function bootPage() {
  runCleanups();

  if (!prefersReducedMotion()) {
    document.documentElement.classList.add('tv-anim');
  } else {
    document.documentElement.classList.remove('tv-anim');
  }

  initNoticeDismiss();
  initMobileDrawer();
  initCopyButtons();
  initInspectTabs();
  initProductStageTabs();
  initCasesFilter();
  initGuideFilter();
  initFaqAccordions();
  initScrollDrivenNarratives();
  initSelectForRfqButtons();
  initRfqForms();
  initThankYouSummary();
  initScrollReveals();
  initMetricCounters();
}

document.addEventListener('astro:before-swap', (ev: Event) => {
  runCleanups();
  const swapEv = ev as Event & { newDocument?: Document };
  if (swapEv.newDocument?.documentElement && !prefersReducedMotion()) {
    swapEv.newDocument.documentElement.classList.add('tv-anim');
  }
});

document.addEventListener('astro:page-load', bootPage);
