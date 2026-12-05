(function () {
  'use strict';

  var GROUPS = [
    {
      id: 'fundamentos',
      label: 'Fundamentos',
      items: [
        { n: '01', title: 'Historia de la IA', desc: 'Línea de tiempo y 25 hitos clave', href: 'historia.html' },
        { n: '02', title: 'Aprende IA', desc: 'Tipos de IA, neurona y simuladores', href: 'aprende.html' },
        { n: '03', title: 'Gestión universitaria', desc: 'Predicción, alucinaciones y riesgo', href: 'gestion.html' },
        { n: '04', title: 'Directorio de herramientas', desc: '75 herramientas filtrables por tarea', href: 'directorio.html' }
      ]
    },
    {
      id: 'documentos',
      label: 'Prompts y Docs',
      items: [
        { n: '05', title: 'Arte del Prompt', desc: 'Marco R-C-T-F-R, técnicas y rúbrica', href: 'prompts.html' },
        { n: '07', title: 'Markdown & Pandoc', desc: 'Del borrador IA a Word, PDF y HTML', href: 'markdown.html' },
        { n: '10', title: 'Word con Copilot', desc: 'Marco R·D·O·C·T·F y estilos nativos', href: 'word-copilot.html' },
        { n: '11', title: 'Prompt Engineering UNI', desc: 'Plantillas oficiales .docx y constructor', href: 'prompt-uni.html' },
        { n: '12', title: 'Taller de Documentos', desc: 'Resumen, estilo Antes/Después y taller', href: 'documentos-uni.html' }
      ]
    },
    {
      id: 'visual',
      label: 'Visual y Agentes',
      items: [
        { n: '06', title: 'Agentes de Código IA', desc: 'Antigravity, Claude Code, Codex, Cursor', href: 'agentes.html' },
        { n: '08', title: 'Códigos de Imagen IA', desc: '200+ atajos visuales y marco S-C-A-L-S', href: 'codigos-imagen.html' },
        { n: '09', title: 'Diagramas con IA', desc: 'Mermaid, PlantUML, Draw.io y H·T·E·F', href: 'diagramas.html' },
        { n: '16', title: 'Tutorial de QwenWork', desc: 'Guía Windows, 182 prompts y 5 plantillas', href: 'qwenwork.html' },
        { n: '17', title: 'Animaciones con Claude', desc: 'HTML/SVG 16:9, Design Thinking y 5 prompts', href: 'animaciones-claude.html' },
        { n: '18', title: 'Tareas Programadas', desc: 'Automatizar trabajos por horario en QwenWork', href: 'tutorial-scheduled-tasks.html' },
        { n: '19', title: 'Control Remoto', desc: 'Usar QwenWork del PC desde el celular', href: 'ejemplo-remote-control.html' }
      ]
    },
    {
      id: 'datos',
      label: 'Datos e IA',
      items: [
        { n: '13', title: 'Sesión 4: Datos con IA', desc: 'Excel local, Gemini, Colab y jamovi', href: 'sesion4-analisis.html' },
        { n: '14', title: 'Google Colab con IA', desc: 'Python, pandas, KPIs y proyecciones', href: 'colab-datos.html' },
        { n: '15', title: 'Posit Cloud (RStudio)', desc: 'Scripts en R, gráficos y forecast', href: 'posit-cloud.html' },
        { n: '20', title: 'Google Sheets + Gemini', desc: 'Clasificar solicitudes y borradores con Apps Script', href: 'gemini-sheets.html' },
        { n: '21', title: 'Automatización Admin', desc: 'Catálogo de herramientas y 4 flujos reales', href: 'automatizacion-admin.html' },
        { n: '22', title: 'Mesa de Partes + Gemini', desc: 'Forms, Sheets, PDF, diagrama y ejemplo TUPA', href: 'mesa-partes-gemini.html' }
      ]
    }
  ];

  var TEMPLATES = [
    {
      tag: 'DOCX',
      title: 'Plantilla de Oficio Oficial',
      desc: 'Plantilla_Oficio_Adaptada.docx · Prácticas 11 y 12',
      href: 'plantillas/Plantilla_Oficio_Adaptada.docx'
    },
    {
      tag: 'XLSX',
      title: 'Análisis Administrativo UNI',
      desc: 'Sesion4_Analisis_Administrativo_UNI_IA.xlsx · Práctica 13',
      href: 'plantillas/Sesion4_Analisis_Administrativo_UNI_IA.xlsx'
    },
    {
      tag: 'XLSX',
      title: 'Base de Datos de Ventas',
      desc: 'practica_ventas.xlsx · Prácticas 14 y 15',
      href: 'plantillas/practica_ventas.xlsx'
    }
  ];

  var path = (window.location.pathname || '').split('/').pop() || 'index.html';
  if (!path || path.indexOf('.') === -1) path = 'index.html';

  var currentItem = null;
  var currentGroupId = null;
  GROUPS.forEach(function (g) {
    g.items.forEach(function (it) {
      if (it.href === path) {
        currentItem = it;
        currentGroupId = g.id;
      }
    });
  });

  var host = document.getElementById('site-nav-root');
  if (!host) {
    host = document.createElement('div');
    host.id = 'site-nav-root';
    document.body.insertBefore(host, document.body.firstChild);
  }

  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

  var css = [
    ':host{display:block;position:relative;z-index:9999;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;line-height:1.35;-webkit-font-smoothing:antialiased}',
    '*{box-sizing:border-box;margin:0;padding:0}',
    'a{color:inherit;text-decoration:none}',
    'button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}',
    '.bar{background:linear-gradient(180deg,#0b171b 0%,#0e1d22 100%);border-bottom:1px solid rgba(79,209,161,.22);color:#e6f2ec;box-shadow:0 4px 18px rgba(0,0,0,.22)}',
    '.inner{max-width:1240px;margin:0 auto;padding:0 16px;height:54px;display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '.brand{display:flex;align-items:center;gap:10px;min-width:0;flex-shrink:0}',
    '.badge{width:32px;height:32px;border-radius:9px;background:linear-gradient(135deg,#0f6b4f,#1d8f6b);border:1px solid rgba(124,232,200,.45);display:grid;place-items:center;font-weight:800;font-size:12px;letter-spacing:.04em;color:#fff;box-shadow:0 2px 8px rgba(15,107,79,.35)}',
    '.brand-text{display:flex;flex-direction:column;min-width:0}',
    '.brand-title{font-size:13.5px;font-weight:800;color:#fff;letter-spacing:-.01em;white-space:nowrap}',
    '.brand-sub{font-size:10.5px;color:#8bb4a4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:260px}',
    '.menus{display:flex;align-items:center;gap:4px}',
    '.nav-link,.drop-btn{display:inline-flex;align-items:center;gap:6px;padding:7px 11px;border-radius:9px;font-size:12.5px;font-weight:600;color:#cfe2da;white-space:nowrap;transition:background .15s,color .15s,border-color .15s;border:1px solid transparent}',
    '.nav-link:hover,.drop-btn:hover,.drop-btn[aria-expanded="true"]{background:rgba(79,209,161,.12);color:#fff;border-color:rgba(79,209,161,.25)}',
    '.nav-link.active,.drop-btn.active{background:rgba(15,107,79,.32);color:#fff;border-color:rgba(79,209,161,.45)}',
    '.dot{width:6px;height:6px;border-radius:50%;background:#4fd1a1;flex-shrink:0}',
    '.chev{width:13px;height:13px;opacity:.7;transition:transform .16s}',
    '.drop-btn[aria-expanded="true"] .chev{transform:rotate(180deg);opacity:1}',
    '.drop-wrap{position:relative}',
    '.dropdown{position:absolute;top:calc(100% + 8px);left:0;min-width:300px;background:#0d1c22;border:1px solid rgba(79,209,161,.28);border-radius:14px;padding:8px;box-shadow:0 18px 44px rgba(0,0,0,.48);display:none;z-index:10001}',
    '.dropdown.right{left:auto;right:0;min-width:320px}',
    '.dropdown.open{display:block;animation:fadeIn .14s ease-out}',
    '@keyframes fadeIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}',
    '.dd-head{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:#74a895;padding:6px 10px 4px}',
    '.dd-item{display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:10px;transition:background .13s;border:1px solid transparent;min-width:0}',
    '.dd-item:hover{background:rgba(79,209,161,.12)}',
    '.dd-item.current{background:rgba(15,107,79,.28);border-color:rgba(79,209,161,.4)}',
    '.dd-num{flex-shrink:0;min-width:26px;height:22px;padding:0 5px;border-radius:6px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);color:#7ce8c8;font-size:11px;font-weight:800;display:grid;place-items:center;margin-top:1px}',
    '.dd-item.current .dd-num{background:#0f6b4f;color:#fff;border-color:#4fd1a1}',
    '.dd-num.dl{background:rgba(197,160,89,.16);border-color:rgba(197,160,89,.4);color:#f6d58b;font-size:10px}',
    '.dd-body{min-width:0;flex:1}',
    '.dd-title{font-size:13px;font-weight:700;color:#f1f8f5;display:flex;align-items:center;flex-wrap:wrap;gap:6px;overflow-wrap:anywhere}',
    '.dd-pill{font-size:9.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;padding:1px 6px;border-radius:99px;background:#0f6b4f;color:#fff}',
    '.dd-desc{font-size:11.5px;color:#93b3a6;margin-top:1px;overflow-wrap:anywhere}',
    '.actions{display:flex;align-items:center;gap:6px;flex-shrink:0}',
    '.search-btn{display:inline-flex;align-items:center;gap:7px;padding:6px 11px;border-radius:9px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);color:#d7e8e1;font-size:12px;font-weight:600;transition:background .15s,border-color .15s}',
    '.search-btn:hover{background:rgba(79,209,161,.16);border-color:rgba(79,209,161,.4);color:#fff}',
    '.kbd{font-size:10px;padding:1px 5px;border-radius:5px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.14);color:#8bb4a4;font-family:ui-monospace,Consolas,monospace}',
    '.menu-btn{display:none;align-items:center;gap:6px;padding:7px 12px;border-radius:9px;background:#0f6b4f;color:#fff;font-size:12.5px;font-weight:700;border:1px solid rgba(124,232,200,.4)}',
    '.menu-btn:hover{background:#0a4d38}',
    '.cur-chip{display:none;font-size:11.5px;font-weight:700;color:#7ce8c8;background:rgba(15,107,79,.28);border:1px solid rgba(79,209,161,.35);padding:4px 9px;border-radius:99px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px}',
    /* Modal / Drawer completo para Buscar y Móvil */
    '.overlay{position:fixed;inset:0;background:rgba(4,12,15,.72);backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:center;padding:56px 14px 20px;z-index:10002;overflow-y:auto}',
    '.overlay.open{display:flex}',
    '.modal{width:100%;max-width:760px;background:#0c191f;border:1px solid rgba(79,209,161,.32);border-radius:16px;box-shadow:0 24px 64px rgba(0,0,0,.6);overflow:hidden;color:#e6f2ec}',
    '.m-top{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.1);background:#091318}',
    '.m-input{flex:1;background:transparent;border:0;outline:0;color:#fff;font-size:14.5px;font-family:inherit}',
    '.m-input::placeholder{color:#789b8e}',
    '.m-close{padding:5px 10px;border-radius:8px;background:rgba(255,255,255,.08);color:#cfe2da;font-size:12px;font-weight:700}',
    '.m-close:hover{background:rgba(255,255,255,.16);color:#fff}',
    '.m-body{padding:14px;max-height:74vh;overflow-y:auto;display:grid;gap:14px}',
    '.m-quick{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,.08)}',
    '.m-home{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:9px;background:#0f6b4f;color:#fff;font-size:12.5px;font-weight:700}',
    '.m-home:hover{background:#0a4d38}',
    '.m-count{font-size:11.5px;color:#8bb4a4}',
    '.m-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}',
    '.m-group{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:8px}',
    '.m-gtitle{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;color:#4fd1a1;padding:4px 8px 6px}',
    '.m-dl{background:rgba(197,160,89,.07);border:1px solid rgba(197,160,89,.24);border-radius:12px;padding:10px}',
    '.m-dl .m-gtitle{color:#f6d58b}',
    '.m-dl-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:4px}',
    '.m-empty{text-align:center;padding:24px;color:#8bb4a4;font-size:13.5px}',
    '@media(max-width:1040px){.menus,.search-btn,.drop-wrap.tpl-wrap{display:none}.menu-btn{display:inline-flex}.cur-chip{display:inline-block}}',
    '@media(max-width:680px){.m-grid,.m-dl-grid{grid-template-columns:1fr}.brand-sub{display:none}.overlay{padding:16px 10px}}'
  ].join('');

  var chevSvg = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>';
  var searchSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="m20 20-4-4"/></svg>';
  var dlSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"/></svg>';

  function renderItemHtml(it) {
    var isCur = it.href === path;
    return (
      '<a class="dd-item' + (isCur ? ' current' : '') + '" href="' + it.href + '">' +
        '<span class="dd-num">' + it.n + '</span>' +
        '<span class="dd-body">' +
          '<span class="dd-title">' + it.title + (isCur ? '<span class="dd-pill">Actual</span>' : '') + '</span>' +
          '<span class="dd-desc">' + it.desc + '</span>' +
        '</span>' +
      '</a>'
    );
  }

  function renderTplHtml(t) {
    return (
      '<a class="dd-item" href="' + t.href + '" download>' +
        '<span class="dd-num dl">' + t.tag + '</span>' +
        '<span class="dd-body">' +
          '<span class="dd-title">' + t.title + '</span>' +
          '<span class="dd-desc">' + t.desc + '</span>' +
        '</span>' +
      '</a>'
    );
  }

  var menusHtml = '<a class="nav-link' + (path === 'index.html' ? ' active' : '') + '" href="index.html">Inicio</a>';
  GROUPS.forEach(function (g) {
    var isAct = g.id === currentGroupId;
    menusHtml +=
      '<div class="drop-wrap">' +
        '<button type="button" class="drop-btn' + (isAct ? ' active' : '') + '" data-drop="' + g.id + '" aria-expanded="false">' +
          (isAct ? '<span class="dot" aria-hidden="true"></span>' : '') +
          '<span>' + g.label + '</span>' + chevSvg +
        '</button>' +
        '<div class="dropdown" id="dd-' + g.id + '">' +
          '<div class="dd-head">' + g.label + ' (' + g.items.length + ')</div>' +
          g.items.map(renderItemHtml).join('') +
        '</div>' +
      '</div>';
  });

  var tplDropHtml =
    '<div class="drop-wrap tpl-wrap">' +
      '<button type="button" class="drop-btn" data-drop="plantillas" aria-expanded="false">' +
        dlSvg + '<span>Plantillas</span>' + chevSvg +
      '</button>' +
      '<div class="dropdown right" id="dd-plantillas">' +
        '<div class="dd-head">Archivos descargables (' + TEMPLATES.length + ')</div>' +
        TEMPLATES.map(renderTplHtml).join('') +
      '</div>' +
    '</div>';

  var curLabel = currentItem ? ('P' + currentItem.n + ' · ' + currentItem.title) : 'Inicio';

  root.innerHTML =
    '<style>' + css + '</style>' +
    '<div class="bar" role="navigation" aria-label="Navegación principal del curso">' +
      '<div class="inner">' +
        '<a class="brand" href="index.html" title="Ir al inicio del curso">' +
          '<span class="badge">DG</span>' +
          '<span class="brand-text">' +
            '<span class="brand-title">IA · Gestión Administrativa</span>' +
            '<span class="brand-sub">Desarrollo Global · Escuela de Gestión Pública</span>' +
          '</span>' +
        '</a>' +
        '<div class="menus">' + menusHtml + '</div>' +
        '<div class="actions">' +
          tplDropHtml +
          '<button type="button" class="search-btn" id="open-all-btn" title="Buscar entre todas las prácticas (Ctrl+K)">' +
            searchSvg + '<span>Explorar</span><span class="kbd">Ctrl K</span>' +
          '</button>' +
          '<span class="cur-chip">' + curLabel + '</span>' +
          '<button type="button" class="menu-btn" id="open-mob-btn" aria-label="Abrir menú completo">☰ Menú</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="overlay" id="nav-overlay" aria-hidden="true">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-label="Explorar prácticas y plantillas">' +
        '<div class="m-top">' +
          searchSvg +
          '<input type="search" class="m-input" id="nav-search" placeholder="Buscar práctica, herramienta o tema (ej. Colab, R, Word, Prompt)..." autocomplete="off" />' +
          '<button type="button" class="m-close" id="close-modal">Esc</button>' +
        '</div>' +
        '<div class="m-body" id="modal-body"></div>' +
      '</div>' +
    '</div>';

  var openDropId = null;
  function closeDrops() {
    openDropId = null;
    root.querySelectorAll('.dropdown.open').forEach(function (d) { d.classList.remove('open'); });
    root.querySelectorAll('.drop-btn[aria-expanded="true"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  }

  root.querySelectorAll('.drop-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var id = btn.getAttribute('data-drop');
      var wasOpen = openDropId === id;
      closeDrops();
      if (!wasOpen) {
        var dd = root.getElementById('dd-' + id);
        if (dd) {
          dd.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          openDropId = id;
        }
      }
    });
  });

  document.addEventListener('click', function () { closeDrops(); });
  root.addEventListener('click', function (e) {
    if (!e.target.closest('.drop-wrap')) closeDrops();
  });

  var overlay = root.getElementById('nav-overlay');
  var searchInput = root.getElementById('nav-search');
  var modalBody = root.getElementById('modal-body');

  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function renderModal(query) {
    var q = norm(query).trim();
    var totalShown = 0;
    var groupsHtml = '';

    GROUPS.forEach(function (g) {
      var list = g.items.filter(function (it) {
        if (!q) return true;
        return norm(it.n + ' ' + it.title + ' ' + it.desc + ' ' + g.label).indexOf(q) !== -1;
      });
      if (list.length) {
        totalShown += list.length;
        groupsHtml +=
          '<div class="m-group">' +
            '<div class="m-gtitle">' + g.label + '</div>' +
            list.map(renderItemHtml).join('') +
          '</div>';
      }
    });

    var tpls = TEMPLATES.filter(function (t) {
      if (!q) return true;
      return norm(t.title + ' ' + t.desc + ' ' + t.tag + ' plantilla descargar').indexOf(q) !== -1;
    });

    var html =
      '<div class="m-quick">' +
        '<a class="m-home" href="index.html">← Ir a la portada (Inicio)</a>' +
        '<span class="m-count">' + totalShown + ' prácticas · ' + tpls.length + ' plantillas</span>' +
      '</div>';

    if (groupsHtml) {
      html += '<div class="m-grid">' + groupsHtml + '</div>';
    } else if (!tpls.length) {
      html += '<div class="m-empty">No se encontraron prácticas ni plantillas para «' + query.replace(/</g, '&lt;') + '».</div>';
    }

    if (tpls.length) {
      html +=
        '<div class="m-dl">' +
          '<div class="m-gtitle">Plantillas descargables</div>' +
          '<div class="m-dl-grid">' + tpls.map(renderTplHtml).join('') + '</div>' +
        '</div>';
    }

    modalBody.innerHTML = html;
  }

  function openModal() {
    closeDrops();
    renderModal('');
    searchInput.value = '';
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    setTimeout(function () { searchInput.focus(); }, 30);
  }

  function closeModal() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  root.getElementById('open-all-btn').addEventListener('click', openModal);
  root.getElementById('open-mob-btn').addEventListener('click', openModal);
  root.getElementById('close-modal').addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
  searchInput.addEventListener('input', function () { renderModal(searchInput.value); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDrops();
      closeModal();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay.classList.contains('open')) closeModal(); else openModal();
    }
  });
})();
