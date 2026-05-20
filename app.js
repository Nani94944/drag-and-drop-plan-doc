// ─── App.js — Renders the full UI ───────────────────────────────────
(function() {
  'use strict';

  var weeks = window.weeks || [];
  var monthTitles = window.monthTitles || {};
  var weekFolders = window.weekFolders || {};

  if (!weeks.length) {
    document.getElementById('content-wrap').innerHTML = '<p style="padding:40px;color:#f87171;">Error: data.js not loaded.</p>';
    return;
  }

  // Color helper
  function hex(c) { return c && !c.startsWith('#') ? '#' + c : (c || '#3b82f6'); }

  // Phase color map
  var phaseAccent = { 1: '#3b82f6', 2: '#14b8a6' };

  // SVG icons
  var checkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';
  var folderSvg = '<span style="color:#93c5fd">📁</span>';
  var fileSvg = '<span style="color:#d1d5db">📄</span>';

  // Group weeks by month
  var byMonth = {};
  weeks.forEach(function(w) {
    if (!byMonth[w.month]) byMonth[w.month] = [];
    byMonth[w.month].push(w);
  });
  var monthNums = Object.keys(byMonth).sort(function(a,b){ return +a - +b; });

  // ─── Sidebar Nav ──────────────────────────────────────────────
  var navHtml = '';
  var prevPhase = 0;
  monthNums.forEach(function(m) {
    var mWeeks = byMonth[m];
    var phase = +m <= 6 ? 1 : 2;
    if (phase !== prevPhase) {
      prevPhase = phase;
      navHtml += '<div class="nav-phase-label">Phase ' + phase + (phase===1?' — Foundation':' — Advanced') + '</div>';
    }
    var title = monthTitles[m] || 'Month ' + m;
    var short = title.split('—')[1] ? title.split('—')[1].trim() : title;
    navHtml += '<div class="nav-month-group' + (+m===1?' open':'') + '" data-month="' + m + '">';
    navHtml += '<div class="nav-month-header" onclick="toggleMonth(this)">';
    navHtml += '<span>M' + m + ' — ' + short + '</span>';
    navHtml += '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>';
    navHtml += '</div>';
    navHtml += '<div class="nav-month-weeks">';
    mWeeks.forEach(function(w) {
      navHtml += '<div class="nav-week-item" data-week="' + w.w + '" onclick="scrollToWeek(' + w.w + ')">';
      navHtml += '<div class="week-dot"></div>';
      navHtml += '<span class="week-label">W' + w.w + ' ' + w.title.substring(0,22) + (w.title.length>22?'…':'') + '</span>';
      navHtml += '</div>';
    });
    navHtml += '</div></div>';
  });
  document.getElementById('sidebar-nav').innerHTML = navHtml;

  // ─── Render tree row ──────────────────────────────────────────
  function renderTreeRow(item) {
    var indent = '';
    for (var i = 0; i < item.depth; i++) indent += '  ';
    var icon = item.type === 'folder' ? '📁' : '📄';
    var cls = 'file-name';
    if (item.type === 'folder') cls = 'folder-name';
    else if (item.tag === 'new') cls = 'file-new';
    else if (item.tag === 'config') cls = 'file-config';
    else if (item.tag === 'test') cls = 'file-test';

    var note = item.note ? ' <span class="file-note">← ' + item.note + '</span>' : '';
    var tag = '';
    if (item.tag === 'new') tag = ' <span style="color:#22c55e;font-size:9px">[NEW]</span>';
    else if (item.tag === 'config') tag = ' <span style="color:#f59e0b;font-size:9px">[CONFIG]</span>';
    else if (item.tag === 'test') tag = ' <span style="color:#8b5cf6;font-size:9px">[TEST]</span>';

    return '<div class="tree-row"><span class="indent">' + indent + '</span><span class="icon">' + icon + '</span> <span class="' + cls + '">' + item.name + '</span>' + tag + note + '</div>';
  }

  // ─── Main Content ─────────────────────────────────────────────
  var contentHtml = '';
  monthNums.forEach(function(m) {
    var mWeeks = byMonth[m];
    var phase = +m <= 6 ? 1 : 2;
    var title = monthTitles[m] || 'Month ' + m;
    var accent = phaseAccent[phase];

    contentHtml += '<div class="month-section" id="month-' + m + '" data-month="' + m + '" data-phase="' + phase + '">';
    contentHtml += '<div class="month-header">';
    contentHtml += '<span class="month-badge" style="background:' + accent + '22;color:' + accent + ';border:1px solid ' + accent + '44">Phase ' + phase + '</span>';
    contentHtml += '<span class="month-title-text">' + title + '</span>';
    contentHtml += '<span class="month-week-count">' + mWeeks.length + ' weeks</span>';
    contentHtml += '</div>';
    contentHtml += '<div class="weeks-grid">';

    mWeeks.forEach(function(w) {
      var ac = hex(w.accent);
      var folderData = weekFolders[w.w];
      var treeHtml = '';
      if (folderData && folderData.tree) {
        folderData.tree.forEach(function(item) {
          treeHtml += renderTreeRow(item);
        });
      }

      contentHtml += '<div class="week-card" id="week-' + w.w + '" data-phase="' + w.phase + '">';
      // Accent strip
      contentHtml += '<div class="week-accent" style="background:' + ac + '"></div>';
      // Header
      contentHtml += '<div class="week-card-header">';
      contentHtml += '<span class="week-num-badge" style="background:' + ac + '22;color:' + ac + '">W' + w.w + '</span>';
      contentHtml += '<div class="week-title-block">';
      contentHtml += '<h3>' + w.title + '</h3>';
      contentHtml += '<div class="week-title-meta">';
      contentHtml += '<span class="meta-pill">Month ' + w.month + '</span>';
      contentHtml += '<span class="meta-pill" style="border-color:' + ac + '44">Phase ' + w.phase + '</span>';
      contentHtml += '<span class="meta-pill">' + w.tasks.length + ' tasks</span>';
      contentHtml += '</div></div>';
      contentHtml += '<button class="week-check-all" onclick="toggleWeekDone(this,' + w.w + ')" title="Mark week complete">' + checkSvg + '</button>';
      contentHtml += '</div>';

      // Body — 3 columns
      contentHtml += '<div class="week-card-body">';

      // Tasks
      contentHtml += '<div class="card-col">';
      contentHtml += '<div class="col-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> Tasks</div>';
      contentHtml += '<ol class="task-list">';
      w.tasks.forEach(function(t, i) {
        contentHtml += '<li class="task-item"><span class="ti">' + (i+1) + '.</span><span>' + t + '</span></li>';
      });
      contentHtml += '</ol></div>';

      // Dev Focus
      contentHtml += '<div class="card-col">';
      contentHtml += '<div class="col-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Dev Focus</div>';
      contentHtml += '<div class="focus-list">';
      w.devFocus.forEach(function(f) {
        var fc = hex(f.color);
        contentHtml += '<div class="focus-item" style="border-left-color:' + fc + ';' + (f.bold?'font-weight:600;':'') + 'color:' + fc + '">' + f.text + '</div>';
      });
      contentHtml += '</div></div>';

      // Checklist
      contentHtml += '<div class="card-col">';
      contentHtml += '<div class="col-label" style="color:#14b8a6"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Checklist</div>';
      contentHtml += '<ul class="check-list">';
      w.checks.forEach(function(c) {
        contentHtml += '<li class="check-item" onclick="toggleCheck(this)"><div class="check-box">' + checkSvg + '</div><span>' + c + '</span></li>';
      });
      contentHtml += '</ul></div>';
      contentHtml += '</div>'; // end body

      // Folder tree footer
      if (treeHtml) {
        contentHtml += '<div class="week-card-footer">';
        contentHtml += '<div class="footer-label" onclick="toggleTree(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg> Files & Folders to Create <svg class="toggle-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></div>';
        contentHtml += '<div class="folder-tree">' + treeHtml + '</div>';
        contentHtml += '</div>';
      }

      contentHtml += '</div>'; // end card
    });

    contentHtml += '</div></div>'; // end grid + section
  });

  document.getElementById('content-wrap').innerHTML = contentHtml;

  // ─── Interactions ─────────────────────────────────────────────
  window.toggleMonth = function(el) {
    el.parentElement.classList.toggle('open');
  };

  window.scrollToWeek = function(wNum) {
    var el = document.getElementById('week-' + wNum);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.style.boxShadow = '0 0 0 2px #3b82f6';
      setTimeout(function() { el.style.boxShadow = ''; }, 2000);
    }
  };

  window.toggleCheck = function(li) {
    var box = li.querySelector('.check-box');
    box.classList.toggle('checked');
  };

  window.toggleWeekDone = function(btn, wNum) {
    btn.classList.toggle('done');
    var card = document.getElementById('week-' + wNum);
    if (card) card.classList.toggle('done-week');
  };

  window.toggleTree = function(label) {
    label.classList.toggle('open');
    var tree = label.nextElementSibling;
    tree.classList.toggle('visible');
  };

  window.setView = function(view, btn) {
    document.querySelectorAll('.view-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    // For now both views show same content
  };

  window.filterPhase = function(phase, btn) {
    document.querySelectorAll('.phase-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    document.querySelectorAll('.month-section').forEach(function(sec) {
      if (phase === 0) {
        sec.style.display = '';
      } else {
        sec.style.display = sec.dataset.phase == phase ? '' : 'none';
      }
    });
  };

  window.closeModal = function() {
    document.getElementById('modal-overlay').classList.remove('open');
  };

  // Search
  var searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      var q = this.value.toLowerCase().trim();
      document.querySelectorAll('.week-card').forEach(function(card) {
        if (!q) { card.style.display = ''; return; }
        var text = card.textContent.toLowerCase();
        card.style.display = text.indexOf(q) !== -1 ? '' : 'none';
      });
    });
  }

  // Scroll observer for breadcrumb
  var scrollEl = document.getElementById('content-scroll');
  if (scrollEl) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var m = entry.target.dataset.month;
          var title = monthTitles[m] || 'Month ' + m;
          document.getElementById('breadcrumb').innerHTML =
            '<span>' + title.split('—')[0].trim() + '</span>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>' +
            '<span>' + (title.split('—')[1] || '').trim() + '</span>';

          // Update sidebar active
          document.querySelectorAll('.nav-month-group').forEach(function(g) {
            if (g.dataset.month === m) { g.classList.add('open'); }
          });
        }
      });
    }, { root: scrollEl, rootMargin: '-20% 0px -70% 0px' });

    document.querySelectorAll('.month-section').forEach(function(sec) {
      observer.observe(sec);
    });
  }

  console.log('WebCraft Pro Developer Plan UI loaded — ' + weeks.length + ' weeks, ' + Object.keys(weekFolders).length + ' folder structures.');
})();
