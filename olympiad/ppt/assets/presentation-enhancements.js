/* Shared progressive enhancements for every course presentation. */
(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const pager = document.getElementById('pager');
  const previous = document.getElementById('prev');
  const next = document.getElementById('next');

  if (!slides.length || !pager || !previous || !next) return;

  document.documentElement.classList.add('presentation-enhanced');
  pager.setAttribute('role', 'status');
  pager.setAttribute('aria-live', 'polite');
  pager.setAttribute('aria-atomic', 'true');
  previous.type = 'button';
  next.type = 'button';
  previous.setAttribute('aria-label', '上一页');
  next.setAttribute('aria-label', '下一页');

  slides.forEach((slide, index) => {
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', '幻灯片');
    slide.setAttribute('aria-label', `第 ${index + 1} 页，共 ${slides.length} 页`);
  });

  const updateAccessibility = () => {
    const activeIndex = slides.findIndex(slide => slide.classList.contains('active'));
    slides.forEach((slide, index) => slide.setAttribute('aria-hidden', String(index !== activeIndex)));
    previous.disabled = activeIndex <= 0;
    next.disabled = activeIndex >= slides.length - 1;
  };
  new MutationObserver(updateAccessibility).observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });
  updateAccessibility();

  /* ------------------------------------------------------------------
     逐条出现：一页里的要点按点击/按键一条一条显示，讲完再进下一页。
     封面与尾页保持整页出现；只有一条内容的页不拆分。
     ------------------------------------------------------------------ */
  const HEADER = '.kicker, h1, h2, h3, .week, .rule, .sub';

  const fragments = new Map();
  const revealed = new Map();

  slides.forEach(slide => {
    if (slide.classList.contains('cover') || slide.classList.contains('end')) return;
    const items = [];
    [...slide.children].forEach(child => {
      if (child.matches(HEADER)) return;
      if (child.matches('.toc, .grid, ul.points, ol.points')) {
        items.push(...child.children);
        return;
      }
      items.push(child);
    });
    if (items.length < 2) return;
    const steps = items.filter(item => !item.closest('[data-no-frag]'));
    if (steps.length < 2) return;
    steps.forEach(item => item.classList.add('frag'));
    fragments.set(slide, steps);
    revealed.set(slide, 0);
  });

  const paint = (slide, count) => {
    const items = fragments.get(slide);
    if (!items) return;
    const total = items.length;
    const shown = Math.max(0, Math.min(total, count));
    const previous = revealed.get(slide) ?? 0;
    // 只有「新揭示一条」时才点亮当前条；整页呈现或收回时不点亮。
    const newest = shown === previous + 1 ? shown - 1 : -1;
    revealed.set(slide, shown);
    items.forEach((item, i) => {
      const on = i < shown;
      item.classList.toggle('is-in', on);
      item.classList.toggle('is-latest', i === newest);
      item.setAttribute('aria-hidden', String(!on));
    });
    slide.dataset.step = `${shown}/${total}`;
  };

  // 进页时决定初始状态：往后翻从头逐条出现，往回翻则整页已呈现。
  const activeIndex = () => slides.findIndex(slide => slide.classList.contains('active'));
  let lastIndex = activeIndex();
  let jumpAll = false;   // 从目录跳页时，整页一次呈现
  const syncSlide = () => {
    const index = activeIndex();
    if (index < 0 || index === lastIndex) return;
    const slide = slides[index];
    const items = fragments.get(slide);
    const distance = index - lastIndex;
    // 进页先亮第一条，避免出现只有标题的空页；一次跳多页则整页呈现。
    if (items) paint(slide, jumpAll ? items.length : (distance === 1 ? Math.min(1, items.length) : items.length));
    jumpAll = false;
    lastIndex = index;
  };
  new MutationObserver(syncSlide).observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });
  if (lastIndex >= 0 && fragments.has(slides[lastIndex])) paint(slides[lastIndex], Math.min(1, fragments.get(slides[lastIndex]).length));

  // 返回 true 表示这次操作被「揭示一条」消费掉，不应再翻页。
  const step = direction => {
    const index = activeIndex();
    if (index < 0) return false;
    const slide = slides[index];
    const items = fragments.get(slide);
    if (!items) return false;
    const shown = revealed.get(slide) ?? 0;
    if (direction > 0 && shown < items.length) {
      paint(slide, shown + 1);
      return true;
    }
    if (direction < 0 && shown > 0) {
      paint(slide, shown - 1);
      return true;
    }
    return false;
  };

  const hasSelection = () => {
    const selection = window.getSelection();
    return Boolean(selection && selection.toString().trim());
  };

  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest('input, textarea, select')) return;
    const key = event.key;
    let direction = 0;
    if (key === 'ArrowRight' || key === 'ArrowDown' || key === 'PageDown' || key === ' ') direction = 1;
    else if (key === 'ArrowLeft' || key === 'ArrowUp' || key === 'PageUp') direction = -1;
    if (!direction) return;
    if (!step(direction)) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  document.addEventListener('click', event => {
    if (event.button !== 0) return;
    if (event.target.closest('a, input, textarea, select, label, .ask, #toc-panel, #toc-btn, #pager, #note-btn, #note-panel')) return;
    // 左右箭头各走各的方向：先收/放要点，收放完了再翻页。
    const navButton = event.target.closest('#nav button');
    if (navButton) {
      if (step(navButton.id === 'prev' ? -1 : 1)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      return;
    }
    if (event.target.closest('#nav')) return;
    if (hasSelection()) return;
    if (!step(1)) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  let wheelBusy = false;
  document.addEventListener('wheel', event => {
    if (wheelBusy || Math.abs(event.deltaY) < 20) return;
    if (event.target.closest('#toc-panel, #note-panel')) return;
    if (!step(event.deltaY > 0 ? 1 : -1)) return;
    wheelBusy = true;
    setTimeout(() => { wheelBusy = false; }, 380);
    event.stopPropagation();
  }, { capture: true, passive: true });

  // A click used to advance a slide even while the learner selected code to copy.
  document.addEventListener('click', event => {
    if (event.target.closest('pre, code, a, input, textarea, select, label')) {
      event.stopPropagation();
    }
  }, true);

  // Clipboard access is unavailable on some local-file and school-lab browsers.
  // Handle copy buttons in capture phase so the original optimistic handler cannot
  // leave learners without feedback when navigator.clipboard is blocked.
  document.addEventListener('click', async event => {
    const button = event.target.closest('.copybtn');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const preEl = button.parentElement?.querySelector('pre');
    const code = preEl ? (preEl.dataset.raw ?? preEl.textContent) : '';
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement('textarea');
      area.value = code;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.append(area);
      area.select();
      const copied = document.execCommand('copy');
      area.remove();
      if (!copied) {
        button.textContent = '请手动复制';
        return;
      }
    }
    button.textContent = '已复制';
    setTimeout(() => { button.textContent = '复制'; }, 1500);
  }, true);

  // Swipe only when the gesture is horizontal and deliberate.
  let touchStart;
  document.addEventListener('touchstart', event => {
    const touch = event.changedTouches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  document.addEventListener('touchend', event => {
    if (!touchStart || event.target.closest('pre, code, button, input, textarea, select')) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;
    (dx < 0 ? next : previous).click();
  }, { passive: true });

  /* ------------------------------------------------------------------
     代码行号：把每段代码按行包成块，左侧显示行号。
     data-num="off" 的 pre 不编号（用于算式对照表、清单这类非代码内容）。
     ------------------------------------------------------------------ */
  const addLineNumbers = pre => {
    if (pre.dataset.numbered === '1' || pre.dataset.num === 'off') return;
    if (pre.querySelector('.cl')) return;
    const raw = pre.textContent.replace(/\s+$/, '');
    if (!raw.trim()) return;
    pre.dataset.raw = pre.textContent;
    const lines = raw.split('\n');
    pre.textContent = '';
    lines.forEach((line, i) => {
      const span = document.createElement('span');
      span.className = 'cl';
      span.dataset.n = String(i + 1);
      span.textContent = line === '' ? '\u00a0' : line;
      pre.appendChild(span);
    });
    pre.classList.add('cl-num');
    pre.dataset.numbered = '1';
  };
  document.querySelectorAll('pre').forEach(addLineNumbers);

  /* ------------------------------------------------------------------
     目录：一进页面就能跳到任意一页，地址栏记住页码，刷新不清零。
     ------------------------------------------------------------------ */
  const deckKey = 'ppt-deck:' + location.pathname;
  const titles = slides.map((slide, index) => {
    const head = slide.querySelector('h1, h2, h3');
    const kicker = slide.querySelector('.kicker');
    const text = (head && head.textContent.trim()) || (kicker && kicker.textContent.trim()) || ('第 ' + (index + 1) + ' 页');
    const clean = text.replace(/\s+/g, ' ').trim();
    const limit = slide.classList.contains('cover') ? 14 : 26;
    return clean.length > limit ? clean.slice(0, limit) + '…' : clean;
  });

  const tocBtn = document.createElement('button');
  tocBtn.id = 'toc-btn';
  tocBtn.type = 'button';
  tocBtn.title = '跳到任意一页（快捷键 M）';
  tocBtn.innerHTML = '<span class="dot"></span>目录';
  document.body.append(tocBtn);

  const panel = document.createElement('div');
  panel.id = 'toc-panel';
  panel.innerHTML = '<div class="toc-head"><span>本课目录 · 共 ' + slides.length + ' 页</span><span class="hint">M / Esc 收起</span></div>'
    + '<input id="toc-search" type="search" placeholder="输入关键词，找那一页…" autocomplete="off">'
    + '<div id="toc-list"></div>';
  document.body.append(panel);
  panel.addEventListener('click', event => event.stopPropagation());

  const tocList = panel.querySelector('#toc-list');
  const tocItems = titles.map((title, index) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.dataset.page = String(index + 1);
    const no = document.createElement('span');
    no.className = 'no';
    no.textContent = String(index + 1);
    const ti = document.createElement('span');
    ti.className = 'ti';
    ti.textContent = title;
    item.append(no, ti);
    tocList.append(item);
    return item;
  });

  let savedIndex = -1;
  const remember = index => {
    if (index === savedIndex) return;
    savedIndex = index;
    try { localStorage.setItem(deckKey, String(index)); } catch (error) { /* 隐私模式下不可用 */ }
    const hash = '#p' + (index + 1);
    if (location.hash !== hash) {
      try { history.replaceState(null, '', hash); } catch (error) { /* file:// 下可能受限 */ }
    }
  };

  const refreshToc = () => {
    const index = activeIndex();
    tocItems.forEach((item, i) => item.classList.toggle('cur', i === index));
    if (index >= 0) remember(index);
  };

  const jumpTo = index => {
    jumpAll = true;
    if (typeof window.show === 'function') window.show(index);
    else {
      slides.forEach((slide, k) => slide.classList.toggle('active', k === index));
      pager.textContent = (index + 1) + ' / ' + slides.length;
    }
    refreshToc();
  };

  const openToc = () => {
    panel.classList.add('open');
    const search = panel.querySelector('#toc-search');
    search.value = '';
    filterToc('');
    setTimeout(() => search.focus(), 30);
  };
  const closeToc = () => panel.classList.remove('open');

  tocItems.forEach((item, index) => {
    item.addEventListener('click', () => { jumpTo(index); closeToc(); });
  });

  const filterToc = query => {
    const key = query.trim().toLowerCase();
    tocItems.forEach((item, i) => {
      const hit = !key || titles[i].toLowerCase().includes(key) || String(i + 1) === key;
      item.style.display = hit ? '' : 'none';
    });
  };
  const search = panel.querySelector('#toc-search');
  search.addEventListener('input', () => filterToc(search.value));
  search.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeToc(); return; }
    if (event.key === 'Enter') {
      const first = tocItems.find(item => item.style.display !== 'none');
      if (first) first.click();
    }
  });

  tocBtn.addEventListener('click', event => {
    event.stopPropagation();
    if (panel.classList.contains('open')) closeToc(); else openToc();
  });
  pager.title = '点击查看目录（快捷键 M）';
  pager.addEventListener('click', event => { event.stopPropagation(); openToc(); });
  document.addEventListener('click', event => {
    if (!panel.classList.contains('open')) return;
    if (event.target.closest('#toc-panel, #toc-btn, #pager')) return;
    closeToc();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeToc(); return; }
    if (event.target instanceof Element && event.target.closest('input, textarea, select')) return;
    if (event.key === 'm' || event.key === 'M') {
      event.preventDefault();
      if (panel.classList.contains('open')) closeToc(); else openToc();
    }
  }, true);

  new MutationObserver(refreshToc).observe(document.body, {
    subtree: true, attributes: true, attributeFilter: ['class']
  });

  const tip = document.createElement('div');
  tip.id = 'toc-tip';
  tip.innerHTML = '<span id="toc-tip-text"></span><button type="button" id="toc-tip-reset">从第 1 页开始</button>';
  document.body.append(tip);
  const hideTip = () => tip.classList.remove('show');
  tip.querySelector('#toc-tip-reset').addEventListener('click', event => {
    event.stopPropagation();
    jumpTo(0);
    hideTip();
  });

  const fromHash = () => {
    const found = /^#p(\d+)$/.exec(location.hash || '');
    if (!found) return -1;
    const index = Number(found[1]) - 1;
    return index >= 0 && index < slides.length ? index : -1;
  };
  let stored = -1;
  try { stored = Number(localStorage.getItem(deckKey)); } catch (error) { /* 忽略 */ }
  if (!Number.isInteger(stored) || stored < 0 || stored >= slides.length) stored = -1;

  const startIndex = fromHash();
  if (startIndex >= 0) jumpTo(startIndex);
  else if (stored > 0) {
    jumpTo(stored);
    tip.querySelector('#toc-tip-text').textContent = '已回到上次停下的第 ' + (stored + 1) + ' 页';
    tip.classList.add('show');
    setTimeout(hideTip, 9000);
  }

  /* ---------- 点开揭晓：先让学生想，再给答案 ---------- */
  document.addEventListener('click', event => {
    const btn = event.target.closest('.ask .reveal-btn');
    if (!btn) return;
    const box = btn.closest('.ask');
    const answer = box && box.querySelector('.answer');
    if (!answer) return;
    answer.hidden = false;
    answer.classList.add('show');
    btn.style.display = 'none';
    event.preventDefault();
    event.stopPropagation();
  }, true);

  /* ---------- 教师备注：按 N 或点左下角按钮 ---------- */
  const noteBtn = document.createElement('button');
  noteBtn.type = 'button';
  noteBtn.id = 'note-btn';
  noteBtn.innerHTML = '<span>备注</span>';
  const notePanel = document.createElement('div');
  notePanel.id = 'note-panel';
  notePanel.innerHTML = '<div class="nh"><span>教师备注</span><span class="who" id="note-who"></span>' +
    '<button type="button" id="note-close">收起（N / Esc）</button></div><div id="note-body"></div>';
  document.body.append(noteBtn, notePanel);
  const noteBody = notePanel.querySelector('#note-body');
  const noteWho = notePanel.querySelector('#note-who');
  let noteManual = false;

  const paintNote = () => {
    const index = activeIndex();
    const slide = index >= 0 ? slides[index] : null;
    const html = slide && slide.dataset.note ? slide.dataset.note.trim() : '';
    noteWho.textContent = index >= 0 ? '第 ' + (index + 1) + ' / ' + slides.length + ' 页' : '';
    noteBody.innerHTML = html || '<p>这一页没有写备注。</p>';
  };
  const openNote = () => { paintNote(); notePanel.classList.add('open'); noteBtn.classList.add('on'); noteManual = true; };
  const closeNote = () => { notePanel.classList.remove('open'); noteBtn.classList.remove('on'); noteManual = false; };
  noteBtn.addEventListener('click', event => {
    event.stopPropagation();
    if (notePanel.classList.contains('open')) closeNote(); else openNote();
  });
  notePanel.querySelector('#note-close').addEventListener('click', event => {
    event.stopPropagation(); closeNote();
  });
  notePanel.addEventListener('click', event => event.stopPropagation());
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest('input, textarea, select')) return;
    const key = event.key;
    if (key === 'n' || key === 'N') {
      event.preventDefault();
      if (notePanel.classList.contains('open')) closeNote(); else openNote();
    } else if (key === 'Escape' && notePanel.classList.contains('open')) {
      event.preventDefault(); closeNote();
    }
  }, true);
  new MutationObserver(() => { if (noteManual) paintNote(); }).observe(document.body, {
    subtree: true, attributes: true, attributeFilter: ['class']
  });

  refreshToc();
  window.addEventListener('hashchange', () => {
    const index = fromHash();
    if (index >= 0 && index !== activeIndex()) jumpTo(index);
  });
})();
