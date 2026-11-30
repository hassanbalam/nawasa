(function () {
  'use strict';
  var TAG = 'nawasa-culture-tools';
  if (window.customElements && customElements.get(TAG)) return;

  var ICONS = {
    tools: '<path d="M3 8h18v12H3z"/><path d="M8 8V5h8v3M3 12h18M10 12v2h4v-2"/><path d="M6.5 10h.01M17.5 10h.01"/>' ,
    toolbox: '<path d="M3 8h18v12H3z"/><path d="M8 8V5h8v3M3 12h18M10 12v2h4v-2"/><path d="M6.5 10h.01M17.5 10h.01"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>' ,
    rss: '<path d="M5 19h.01M4 11a9 9 0 0 1 9 9M4 5a15 15 0 0 1 15 15"/><circle cx="5" cy="19" r="1"/>' ,
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
    weather: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9Z"/><path d="M8 3v2M3 8h2M17 4l-1.5 1.5M4.5 14.5 3 16M20 14h1"/>',
    prayer: '<path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6M3 9h18"/><path d="M12 4V2"/>',
    health: '<path d="M20.8 8.6c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.8 2.6Z"/><path d="M3.5 12h4l2-4 3.1 8 2.1-4h5.8"/>',
    calculator: '<rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M8 6h8v3H8zM8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/>',
    fortune: '<path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16ZM5 2l.7 2.3L8 5l-2.3.7L5 8l-.7-2.3L2 5l2.3-.7L5 2Z"/>',
    zodiac: '<path d="m12 2 2.6 5.3L20 8l-4 3.9.9 5.6L12 14.8l-4.9 2.7.9-5.6L4 8l5.4-.7L12 2Z"/><path d="M19 16v5M16.5 18.5h5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a16.5 16.5 0 0 1-3.2 4.1M6.2 6.2C3.5 8.1 2 12 2 12s3.6 7 10 7c1.2 0 2.3-.2 3.3-.6"/>',
    location: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.5-3"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 6h8M8 9h8"/>'
  };

  var CSS = `
  :host{all:initial;position:fixed;left:0;top:0;z-index:2147483000;display:block;width:0;height:0;contain:style;direction:rtl;color:#163c2b;font-family:Tahoma,Arial,sans-serif;}
  *,*::before,*::after{box-sizing:border-box}
  button,input{font:inherit}
  button{cursor:pointer}
  .launcher{position:fixed;left:78px;top:112px;width:68px;height:68px;border:1px solid rgba(255,255,255,.86);border-radius:22px;background:linear-gradient(145deg,#fff 0%,#e6f5e9 48%,#b8e2c3 100%);color:#116b3d;box-shadow:0 9px 0 #79b58d,0 15px 30px rgba(17,84,49,.24),inset 0 2px 5px rgba(255,255,255,.95);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transform:perspective(500px) rotateX(7deg);transition:transform .25s,box-shadow .25s,filter .25s;pointer-events:auto;z-index:5}
  .launcher:hover{transform:perspective(500px) translateY(-4px) rotateX(0);box-shadow:0 5px 0 #79b58d,0 20px 34px rgba(17,84,49,.3)}
  .launcher:active{transform:translateY(4px);box-shadow:0 3px 0 #79b58d,0 8px 16px rgba(17,84,49,.2)}
  .launcher-glyph{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(145deg,#32ad68,#0d713e);color:#fff;box-shadow:0 3px 0 #07552e,0 6px 12px rgba(10,91,47,.18),inset 0 1px rgba(255,255,255,.35)}
  .launcher-glyph svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 1px rgba(0,0,0,.12))}
  .launcher span{font-size:11px;font-weight:900;letter-spacing:.1px}
  .launcher::before{content:'';position:absolute;inset:-7px;border:1px solid rgba(34,145,83,.35);border-radius:26px;transform:rotate(28deg);animation:ntw-ring 9s linear infinite;pointer-events:none}
  .launcher::after{content:'';position:absolute;right:2px;top:2px;width:7px;height:7px;background:#f6c85f;border-radius:50%;box-shadow:0 0 10px #f6c85f}
  .activity-phone{position:fixed;left:15px;top:190px;width:194px;height:302px;padding:7px;border:2px solid #2b9a5c;border-radius:27px;background:linear-gradient(145deg,#ffffff 0%,#e8f6eb 52%,#bce3c7 100%);box-shadow:0 8px 0 #9dceb0,0 16px 34px rgba(12,85,43,.2),inset 0 1px 3px #fff;z-index:3;pointer-events:auto;transform:perspective(700px) rotateY(-4deg) rotateX(2deg);transition:opacity .25s,transform .25s}
  .activity-phone::before{content:'';position:absolute;top:4px;left:50%;transform:translateX(-50%);width:38px;height:4px;border-radius:99px;background:#7db894;z-index:3}
  .phone-screen{height:100%;overflow:hidden;border:1px solid #d1ead8;border-radius:20px;background:linear-gradient(180deg,#fff 0%,#f4fbf5 100%);display:flex;flex-direction:column;color:#194d30}
  .phone-head{display:flex;align-items:center;gap:7px;padding:10px 9px 8px;border-bottom:1px solid #e0efe4;background:linear-gradient(120deg,#fff,#eaf7ed)}
  .phone-brand{width:27px;height:27px;border-radius:9px;background:linear-gradient(145deg,#2aaa64,#11733f);display:grid;place-items:center;color:#fff;box-shadow:0 3px 0 #0d6237;flex:0 0 27px}
  .phone-brand svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
  .phone-head strong{display:block;color:#17673b;font-size:10px;font-weight:900;line-height:1.3}.phone-head small{display:block;color:#83a58c;font-size:8px;margin-top:2px}
  .phone-live{margin-right:auto;display:flex;align-items:center;gap:4px;color:#23864a;font-size:8px;font-weight:900}.phone-live i{width:6px;height:6px;border-radius:50%;background:#27b663;box-shadow:0 0 0 3px #dff4e5}
  .phone-content{flex:1;min-height:0;padding:9px;display:flex;flex-direction:column;gap:6px;overflow:hidden}.phone-content.slide-in{animation:ntw-slide-in .36s ease}@keyframes ntw-slide-in{from{opacity:.25;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
  .phone-kicker{display:flex;align-items:center;justify-content:space-between;color:#78a187;font-size:8px;font-weight:800}
  .phone-chip{display:inline-flex;align-items:center;gap:4px;padding:3px 6px;border-radius:99px;background:#e7f5ea;color:#26834a;font-size:8px;font-weight:900}
  .phone-activity-title{display:block;color:#155f35;font-size:11px;font-weight:900;line-height:1.65;text-decoration:none;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
  .phone-activity-title:hover{color:#0b8d4a;text-decoration:underline}
  .phone-summary{color:#63846d;font-size:9px;line-height:1.6;min-height:26px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .phone-meta{margin-top:auto;padding-top:6px;border-top:1px dashed #d8ebdd;color:#82a08a;font-size:8px;display:flex;flex-wrap:wrap;gap:4px 8px}
  .phone-meta strong{color:#2c7950;font-weight:900}
  .phone-controls{direction:rtl;display:flex;align-items:center;justify-content:space-between;padding:7px 8px;border-top:1px solid #e0efe4;background:#f8fcf9}
  .phone-control{width:24px;height:24px;border:1px solid #d5eadb;border-radius:8px;background:#fff;color:#287b49;display:grid;place-items:center;box-shadow:0 2px 0 #e2f0e5}
  .phone-control svg{width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .phone-dots{display:flex;align-items:center;gap:4px;max-width:90px;overflow:hidden}.phone-dot{width:5px;height:5px;flex:0 0 5px;border-radius:99px;background:#c5dfcc;border:0;padding:0}.phone-dot.active{width:13px;background:#219653}
  :host([expanded]) .activity-phone{opacity:.28;transform:perspective(700px) rotateY(-4deg) scale(.96);pointer-events:none}
  @keyframes ntw-ring{to{transform:rotate(388deg)}}
  .orbit{position:fixed;left:112px;top:146px;width:0;height:0;transform-style:preserve-3d;perspective:900px;z-index:4;pointer-events:none}
  :host([expanded]) .orbit{pointer-events:auto;animation:ntw-orbit-spin 26s linear infinite}
  @keyframes ntw-orbit-spin{from{transform:rotateX(12deg) rotateZ(0)}to{transform:rotateX(12deg) rotateZ(360deg)}}
  .satellite{--angle:0deg;position:absolute;left:-22px;top:-22px;width:44px;height:44px;border:1px solid #b8dec4;border-radius:15px;background:linear-gradient(145deg,#fff,#e1f3e6);color:#167746;display:grid;place-items:center;box-shadow:0 5px 0 #a6d0b3,0 10px 20px rgba(11,89,48,.18),inset 0 1px #fff;opacity:0;transform:rotate(var(--angle)) translateX(0) rotate(calc(var(--angle)*-1)) scale(.12);transition:transform .65s cubic-bezier(.18,.9,.2,1.2),opacity .22s;pointer-events:none;backface-visibility:hidden}
  :host([expanded]) .satellite{opacity:1;pointer-events:auto;transform:rotate(var(--angle)) translateX(84px) rotate(calc(var(--angle)*-1)) scale(1)}
  .satellite:hover{background:linear-gradient(145deg,#dff5e5,#8fd4a4);color:#07552d;box-shadow:0 3px 0 #78bd8f,0 14px 24px rgba(11,89,48,.25);z-index:8}
  .satellite svg{width:21px;height:21px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .satellite:focus-visible,.launcher:focus-visible,.close:focus-visible,.tool-card:focus-visible{outline:3px solid #e1a92f;outline-offset:3px}
  .satellite[data-tip]::after{content:attr(data-tip);position:absolute;top:calc(100% + 7px);right:50%;transform:translateX(50%);padding:4px 8px;border-radius:7px;background:#145b38;color:#fff;font-size:10px;font-weight:800;white-space:nowrap;opacity:0;pointer-events:none;box-shadow:0 4px 12px #163c2b33}
  .satellite:hover::after{opacity:1}
  .scrim{position:fixed;inset:0;z-index:20;display:none;align-items:center;justify-content:center;padding:14px;background:radial-gradient(circle at 18% 18%,rgba(255,255,255,.82),rgba(224,245,230,.72) 42%,rgba(185,224,197,.62));backdrop-filter:blur(10px) saturate(1.15);pointer-events:auto}
  .scrim.show{display:flex;animation:ntw-fade .2s ease}
  @keyframes ntw-fade{from{opacity:0}to{opacity:1}}
  .panel{width:min(930px,calc(100vw - 28px));max-height:min(88vh,850px);overflow:auto;border:1px solid #b8ddc3;border-radius:24px;background:linear-gradient(150deg,#fff 0%,#f5fbf6 58%,#e7f5ea 100%);box-shadow:0 25px 80px rgba(3,52,25,.32),inset 0 1px #fff;color:#183f2c;scrollbar-color:#80bd91 #e7f3e9;}
  .panel-head{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:12px;padding:14px 18px;background:rgba(255,255,255,.94);border-bottom:1px solid #d5eadd;backdrop-filter:blur(12px)}
  .head-icon{width:43px;height:43px;flex:0 0 43px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(145deg,#1c9a58,#0c6739);color:#fff;box-shadow:0 5px 0 #07552e,0 9px 18px rgba(12,103,57,.18)}
  .head-icon svg{width:23px;height:23px;display:block;stroke:currentColor!important;fill:none!important;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
  .panel svg{stroke:currentColor;fill:none}
  .heading{min-width:0}.heading h2{margin:0;color:#145c35;font-size:16px;font-weight:900}.heading p{margin:4px 0 0;color:#6b9278;font-size:10px;line-height:1.6}
  .close{margin-right:auto;width:37px;height:37px;border-radius:12px;border:1px solid #cfe5d5;background:#f3faf5;color:#287447;display:grid;place-items:center;box-shadow:0 3px 0 #d7eadc}
  .close svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}
  .panel-body{padding:17px}
  .intro{position:relative;display:flex;align-items:center;gap:7px;overflow:hidden;padding:10px 12px;border-radius:18px;border:1px solid #c9e8d1;background:radial-gradient(circle at 88% 30%,rgba(90,190,119,.18),transparent 28%),linear-gradient(120deg,#fff 0%,#f1fbf3 52%,#dff3e4 100%);margin-bottom:14px;box-shadow:inset 0 1px #fff,0 8px 24px rgba(28,112,57,.07)}
  .intro-mark{width:38px;height:38px;flex:0 0 38px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(145deg,#36b36e,#117241);color:#fff;box-shadow:0 4px 0 #0b6237,0 7px 14px rgba(28,112,57,.16),inset 0 1px rgba(255,255,255,.4)}
  .intro-mark svg{width:19px;height:19px;display:block;stroke:currentColor!important;fill:none!important;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
  .intro-copy{flex:1;min-width:0}.intro strong{display:block;color:#17633a;font-size:13px;margin-bottom:4px}.intro p{max-width:100%;margin:0;color:#64816d;font-size:10px;line-height:1.8}
  .intro-return{flex:0 0 auto;padding:8px 11px;border:1px solid #c7e3ce;border-radius:11px;background:linear-gradient(145deg,#fff,#e7f5ea);color:#216b40;font-size:10px;font-weight:900;box-shadow:0 3px 0 #d1e8d7}.intro-return:hover{background:#e0f3e5}
  .quick-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:11px}
  .tool-card{min-height:112px;padding:14px 10px;border:1px solid #d0e7d6;border-radius:17px;background:linear-gradient(145deg,#fff,#eff8f1);color:#28563a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-shadow:0 5px 0 #d7eadb,0 9px 17px rgba(23,93,49,.07);transition:transform .22s,border-color .22s,box-shadow .22s}
  .tool-card:hover{transform:translateY(-4px) rotateX(3deg);border-color:#80c394;box-shadow:0 7px 0 #c2e1ca,0 14px 22px rgba(23,93,49,.12)}
  .card-icon{width:43px;height:43px;border-radius:14px;display:grid;place-items:center;color:#fff;box-shadow:0 4px 0 rgba(7,73,34,.14)}
  .card-icon svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .tool-card strong{font-size:11px;font-weight:900}.tool-card small{font-size:9px;color:#7c9b84;line-height:1.5;text-align:center}
  .content{margin-top:14px}.pane{padding:17px;border:1px solid #d8eadc;border-radius:17px;background:rgba(255,255,255,.8)}
  .pane h3{margin:0 0 10px;color:#17663b;font-size:15px;font-weight:900}.pane p{margin:7px 0;color:#587663;font-size:11px;line-height:1.9}
  .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:11px 0}.input{min-width:0;flex:1;padding:10px 12px;border:1px solid #c8e1cf;border-radius:11px;background:#fff;color:#244b32;outline:none;font-size:12px;box-shadow:inset 0 1px 3px rgba(9,78,36,.04)}
  .input:focus{border-color:#4ba96c;box-shadow:0 0 0 3px rgba(53,158,87,.12)}
  .action{padding:9px 13px;border:1px solid #17804a;border-radius:11px;background:linear-gradient(145deg,#31a965,#16804a);color:#fff;font-size:11px;font-weight:900;box-shadow:0 4px 0 #0d6639;transition:transform .18s,filter .18s}
  .action:hover{filter:brightness(1.05);transform:translateY(-2px)}.action:active{transform:translateY(2px);box-shadow:0 2px 0 #0d6639}
  .action.soft{background:linear-gradient(145deg,#f6fcf7,#e2f2e6);border-color:#c9e3d0;color:#216641;box-shadow:0 4px 0 #c9e3d0}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:9px;margin-top:12px}
  .stat{min-width:0;padding:12px;border:1px solid #d7eade;border-radius:13px;background:linear-gradient(145deg,#fff,#f1f9f3)}
  .stat span{display:block;color:#70927a;font-size:10px}.stat strong{display:block;margin-top:5px;color:#17653a;font-size:16px;line-height:1.45;overflow-wrap:anywhere}.stat p{margin:5px 0 0;color:#70927a;font-size:10px}
  .note{margin-top:11px;padding:10px 12px;border-right:3px solid #39a565;border-radius:8px;background:#eff8f1;color:#577361;font-size:10px;line-height:1.85}
  .error{margin-top:10px;padding:11px;border:1px solid #efcaca;border-radius:10px;background:#fff2f1;color:#9e3636;font-size:11px;line-height:1.8}
  .loading{padding:17px;color:#36794e;font-size:11px;text-align:center}.loading::before{content:'◌';display:block;margin:0 auto 7px;font-size:25px;animation:ntw-spin 1.2s linear infinite}@keyframes ntw-spin{to{transform:rotate(360deg)}}
  .calendar-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0 10px}.calendar-head strong{color:#17663b;font-size:14px}
  .calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}.calendar-grid span,.calendar-grid button{min-height:36px;display:grid;place-items:center;border-radius:9px;font-size:10px}.calendar-grid span{color:#6b9276;font-weight:900}.calendar-grid button{border:1px solid #e0eee3;background:#fff;color:#41694d}.calendar-grid button.today{background:linear-gradient(145deg,#31a965,#147d47);border-color:#16804a;color:#fff;font-weight:900;box-shadow:0 3px 0 #0d6639}
  .zodiac-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:8px}.zodiac-btn{padding:10px 6px;border:1px solid #d7eade;border-radius:12px;background:#f8fcf9;color:#315c3c;font-size:11px;font-weight:900}.zodiac-btn b{display:block;margin-bottom:4px;font-size:21px;color:#26945a}.zodiac-btn.active{background:#e1f4e6;border-color:#69bb82;color:#145c35}
  .zodiac-detail,.result{margin-top:12px;padding:14px;border:1px solid #d2e8d8;border-radius:13px;background:#f1f9f3;color:#41644c;font-size:12px;line-height:1.9}
  .calc-display{width:100%;padding:14px;border:1px solid #cfe4d4;border-radius:13px;background:#f8fcf9;color:#175d35;text-align:left;direction:ltr;font:700 22px Tahoma,Arial,sans-serif;margin-bottom:10px}
  .calc-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}.calc-grid button{min-height:42px;border:1px solid #d4e8d9;border-radius:10px;background:linear-gradient(145deg,#fff,#ecf7ef);color:#245d39;font-weight:800;font-size:12px;box-shadow:0 3px 0 #d5e9db}.calc-grid button.op{background:#e7f5ea;color:#117442}.calc-grid button.eq{background:linear-gradient(145deg,#2eaa63,#117943);border-color:#18844b;color:#fff;box-shadow:0 3px 0 #0a6335}.calc-grid button:active{transform:translateY(2px);box-shadow:0 1px 0 #d5e9db}
  .engine-row{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}.engine-chip{padding:8px 11px;border:1px solid #d0e6d6;border-radius:999px;background:linear-gradient(145deg,#fff,#edf8f0);color:#36714a;font-size:10px;font-weight:900;box-shadow:0 3px 0 #dceee1}.engine-chip.active{background:linear-gradient(145deg,#2eaa63,#147744);border-color:#16804a;color:#fff;box-shadow:0 4px 0 #0d6639}.search-hero{padding:15px;border:1px solid #cfe8d5;border-radius:16px;background:radial-gradient(circle at 90% 20%,rgba(81,177,107,.17),transparent 30%),linear-gradient(130deg,#fff,#eff9f1)}.feed-list{display:grid;gap:9px;margin-top:11px}.feed-card{display:block;padding:12px 14px;border:1px solid #d6eadb;border-radius:13px;background:linear-gradient(145deg,#fff,#f3faf5);color:#245e3a;text-decoration:none;box-shadow:0 3px 0 #e2f0e5;transition:transform .18s,border-color .18s}.feed-card:hover{transform:translateY(-2px);border-color:#8ac69a}.feed-card strong{display:block;color:#17663b;font-size:12px;line-height:1.7}.feed-card p{margin:5px 0;color:#678372;font-size:10px;line-height:1.8}.feed-card small{display:block;color:#89a894;font-size:9px;margin-top:5px}.health-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:12px}.health-calc{padding:13px;border:1px solid #d7eadd;border-radius:15px;background:linear-gradient(145deg,#fff,#f0f9f2);box-shadow:0 4px 0 #e1efe4}.health-calc h4{margin:0 0 7px;color:#207344;font-size:12px}.health-calc .input{width:100%;margin:4px 0}.health-calc .result{font-size:11px}.horoscope-card{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:88px}.horoscope-card b{width:42px;height:42px;display:grid;place-items:center;border:1px solid #a9d9b6;border-radius:50%;font-size:25px;color:#24834a;background:radial-gradient(circle at 35% 25%,#fff,#e3f5e7 66%,#c7e9cf);box-shadow:inset 0 1px #fff,0 3px 0 #c6e3cd,0 6px 12px rgba(28,112,57,.09)}.horoscope-card small{font-size:9px;color:#769783}.horoscope-section{margin-top:12px}.horoscope-detail-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:9px}.horoscope-detail-grid .stat{padding:10px}.health-search-note{font-size:9px;color:#75917d;line-height:1.7;margin-top:7px}
  .footer-note{margin-top:13px;text-align:center;color:#83a28a;font-size:9px;line-height:1.7}
  .search-results-wrap{margin-top:12px;padding:10px;border:1px solid #d1e7d7;border-radius:15px;background:linear-gradient(145deg,#f7fcf8,#eaf6ed);box-shadow:inset 0 1px #fff}
  .search-results-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 2px 9px;color:#37724a;font-size:10px;font-weight:900}
  .search-results{display:grid;gap:9px;max-height:52vh;overflow:auto;padding:2px}
  .search-result-card{display:block;min-width:0;padding:12px 13px;border:1px solid #d6eadb;border-radius:13px;background:linear-gradient(145deg,#fff,#f3faf5);color:#315f3d;text-decoration:none;box-shadow:0 3px 0 #e2f0e5;transition:transform .18s,border-color .18s}
  .search-result-card:hover{transform:translateY(-2px);border-color:#8ac69a}
  .search-result-card strong{display:block;color:#17663b;font-size:12px;line-height:1.8;overflow-wrap:anywhere}
  .search-result-card p{margin:5px 0 0;color:#678372;font-size:10px;line-height:1.85;overflow-wrap:anywhere}
  .search-result-card small{display:flex;gap:7px;flex-wrap:wrap;color:#89a894;font-size:9px;margin-top:6px}
  .search-result-empty{padding:16px 12px;text-align:center;border:1px dashed #bdddc5;border-radius:12px;background:#fff;color:#6b8d75;font-size:10px;line-height:1.9}
  .search-result-error{padding:12px;border:1px solid #efcaca;border-radius:11px;background:#fff4f2;color:#9e4545;font-size:10px;line-height:1.9}
  .search-result-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}
  .calc-tabs{display:flex;gap:7px;flex-wrap:wrap;margin:0 0 12px}
  .calc-tab{padding:8px 12px;border:1px solid #cfe5d5;border-radius:999px;background:#f5fbf6;color:#39744d;font-size:10px;font-weight:900;box-shadow:0 3px 0 #deeee2}
  .calc-tab.active{background:linear-gradient(145deg,#2faa63,#137842);color:#fff;border-color:#16844a;box-shadow:0 4px 0 #0c6337}
  .calc-tab-pane[hidden]{display:none!important}
  .calc-display{font-size:20px}
  .calc-grid{grid-template-columns:repeat(6,minmax(0,1fr))}
  .calc-grid button{min-height:39px}
  .calc-workspace{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(220px,.85fr);gap:12px;align-items:start}
  .calc-key-area,.calc-info{min-width:0}
  .calc-key-area .calc-grid{margin-top:8px}
  .graph-panel{margin-top:12px;padding:12px;border:1px solid #d4e9d9;border-radius:15px;background:#fff}
  .graph-canvas{display:block;width:100%;height:300px;border:1px solid #e0eee3;border-radius:11px;background:linear-gradient(180deg,#fff,#fbfefb)}
  .graph-controls{display:grid;grid-template-columns:minmax(0,1fr) 100px 100px;gap:7px;align-items:end}
  .field-label{display:block;color:#62836b;font-size:9px;font-weight:900;margin:5px 2px}
  .graph-result{margin-top:9px;padding:10px 12px;border-radius:11px;background:#eef8f0;border:1px solid #d3ead9;color:#286743;font-size:10px;line-height:1.8}
  .perimeter-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:9px;margin-top:10px}
  .perimeter-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:9px}
  .perimeter-fields .input{width:100%}
  .activity-empty{padding:15px;text-align:center;border:1px dashed #bcdcc5;border-radius:12px;background:#f5fbf6;color:#73927b;font-size:9px;line-height:1.8}
  @media(max-width:600px){.launcher{left:64px;top:94px;width:60px;height:60px;border-radius:19px}.launcher svg{width:24px;height:24px}.orbit{left:94px;top:124px}:host([expanded]) .satellite{transform:rotate(var(--angle)) translateX(65px) rotate(calc(var(--angle)*-1)) scale(1)}.satellite{width:40px;height:40px;left:-20px;top:-20px}.activity-phone{left:5px;top:162px;width:178px;height:265px;border-radius:24px;padding:6px}.phone-screen{border-radius:18px}.phone-head{padding:8px 7px 6px}.phone-content{padding:7px}.phone-activity-title{font-size:10px}.phone-summary{font-size:8px}.phone-controls{padding:5px 6px}.panel{width:calc(100vw - 16px);max-height:92vh;border-radius:18px}.panel-body{padding:11px}.panel-head{padding:11px 13px}.quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.tool-card{min-height:100px}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.health-grid{grid-template-columns:1fr}.intro p{max-width:100%}.intro{gap:9px;padding:12px}.intro-mark{width:34px;height:34px;flex-basis:34px}.intro-mark svg{width:19px;height:19px}.intro-return{padding:7px 8px;font-size:9px}.engine-chip{font-size:9px;padding:7px 9px}.calendar-grid{gap:3px}.calendar-grid span,.calendar-grid button{min-height:32px;font-size:9px}.calc-workspace{grid-template-columns:1fr}.graph-controls{grid-template-columns:1fr 1fr}.graph-controls .expr-field{grid-column:1/-1}.graph-canvas{height:240px}.calc-grid{grid-template-columns:repeat(5,minmax(0,1fr))}.search-results{max-height:50vh}.perimeter-fields{grid-template-columns:1fr 1fr}}
  @media(max-width:600px){.launcher{left:64px;top:94px;width:60px;height:60px;border-radius:19px}.launcher svg{width:24px;height:24px}.orbit{left:94px;top:124px}:host([expanded]) .satellite{transform:rotate(var(--angle)) translateX(65px) rotate(calc(var(--angle)*-1)) scale(1)}.satellite{width:40px;height:40px;left:-20px;top:-20px}.panel{width:calc(100vw - 16px);max-height:92vh;border-radius:18px}.panel-body{padding:11px}.panel-head{padding:11px 13px}.quick-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.tool-card{min-height:100px}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.health-grid{grid-template-columns:1fr}.intro p{max-width:100%}.intro{gap:9px;padding:12px}.intro-mark{width:34px;height:34px;flex-basis:34px}.intro-mark svg{width:19px;height:19px}.intro-return{padding:7px 8px;font-size:9px}.engine-chip{font-size:9px;padding:7px 9px}.calendar-grid{gap:3px}.calendar-grid span,.calendar-grid button{min-height:32px;font-size:9px}}
  @media(max-width:380px){.activity-phone{left:13px;top:162px;width:162px;height:250px}.phone-activity-title{font-size:9px}.phone-head strong{font-size:9px}.phone-meta{font-size:7px}}
  .phone-visibility{position:fixed;left:188px;top:181px;width:27px;height:27px;border:1px solid #c7e4cf;border-radius:9px;background:linear-gradient(145deg,#fff,#e8f6ec);color:#187442;display:grid;place-items:center;box-shadow:0 3px 0 #add5b8,0 6px 12px rgba(16,89,47,.16);z-index:8;transition:transform .2s,background .2s}
  .phone-visibility:hover{transform:translateY(-2px) rotate(-5deg);background:#fff}
  .phone-visibility svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  :host([phone-hidden]) .activity-phone{opacity:0;visibility:hidden;pointer-events:none;transform:translateX(-16px) scale(.86)}
  :host([phone-hidden]) .phone-visibility{background:linear-gradient(145deg,#16864b,#0b6338);color:#fff;border-color:#0b6338;box-shadow:0 3px 0 #084b2b,0 6px 12px rgba(16,89,47,.2)}
  .phone-activity-title{width:100%;padding:0;border:0;background:transparent;text-align:right;cursor:pointer;font-family:inherit;font-size:11px;font-weight:900;line-height:1.65}
  .activity-detail-scrim{position:fixed;inset:0;z-index:2147483646;display:none;align-items:center;justify-content:center;padding:clamp(10px,2.5vw,28px);background:radial-gradient(circle at 50% 15%,rgba(36,142,82,.25),transparent 42%),rgba(7,35,20,.76);backdrop-filter:blur(11px);-webkit-backdrop-filter:blur(11px)}
  .activity-detail-scrim.show{display:flex;animation:ntw-detail-fade .22s ease both}
  @keyframes ntw-detail-fade{from{opacity:0}to{opacity:1}}
  .activity-detail-device{position:relative;width:min(100%,1050px);height:min(92vh,900px);min-height:360px;padding:10px;border:3px solid #21834d;border-radius:34px;background:linear-gradient(145deg,#fff 0%,#f0faf3 55%,#d7efde 100%);box-shadow:0 12px 0 #17663b,0 28px 80px rgba(0,0,0,.38),inset 0 1px 0 #fff;display:flex;flex-direction:column;overflow:hidden;transform:perspective(1400px) rotateX(1deg);}
  .activity-device-notch{height:10px;flex:0 0 10px;display:flex;justify-content:center;align-items:flex-start}
  .activity-device-notch i{display:block;width:66px;height:5px;border-radius:0 0 8px 8px;background:#8dbf9a;box-shadow:inset 0 1px 2px rgba(0,0,0,.12)}
  .activity-detail-head{display:flex;align-items:center;gap:10px;padding:9px 10px 12px;border-bottom:1px solid #dceee1;min-width:0}
  .activity-detail-brand{width:38px;height:38px;flex:0 0 38px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(145deg,#2eaa63,#0b6f3c);color:#fff;box-shadow:0 4px 0 #0a5b33,0 8px 17px rgba(14,100,52,.18)}
  .activity-detail-brand svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
  .activity-detail-heading{min-width:0;flex:1}.activity-detail-heading strong{display:block;color:#155f36;font-size:14px;font-weight:900;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.activity-detail-heading small{display:block;color:#76947e;font-size:10px;margin-top:2px}
  .activity-detail-external,.activity-detail-close{width:36px;height:36px;flex:0 0 36px;border:1px solid #cde5d3;border-radius:12px;display:grid;place-items:center;background:linear-gradient(145deg,#fff,#e7f5eb);color:#197442;box-shadow:0 3px 0 #c4dfcb}
  .activity-detail-external svg,.activity-detail-close svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .activity-detail-close{background:linear-gradient(145deg,#fff,#fff0f0);color:#b74646;border-color:#efd2d2;box-shadow:0 3px 0 #e6bebe}
  .activity-detail-caption{display:flex;align-items:center;gap:7px;padding:8px 11px;color:#568365;font-size:10px;font-weight:800}
  .activity-live-dot{width:7px;height:7px;border-radius:50%;background:#24a95b;box-shadow:0 0 0 4px #e1f4e6}
  .activity-detail-frame{display:block;width:100%;flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;border:1px solid #cfe5d5;border-radius:22px;background:linear-gradient(180deg,#fff 0%,#fbfefb 100%);box-shadow:inset 0 2px 8px rgba(18,75,38,.06);padding:clamp(12px,2.2vw,24px);direction:rtl;color:#263b2d;font-family:Tahoma,Arial,sans-serif;line-height:1.9;text-align:right}
  .activity-content-loading,.activity-content-empty{min-height:180px;display:grid;place-items:center;text-align:center;padding:25px;color:#64836c;font-size:13px;font-weight:800;line-height:1.9}
  .activity-topic-page{max-width:900px;margin:0 auto}
  .activity-topic-title{margin:0 0 18px;padding:12px 15px;border:1px solid #d8ecdd;border-radius:15px;background:linear-gradient(135deg,#f3fbf5,#fff);color:#145d34;font-size:clamp(17px,2.1vw,23px);font-weight:900;line-height:1.7;box-shadow:0 4px 14px rgba(17,91,47,.06)}
  .activity-topic-posts{display:grid;gap:15px}
  .activity-topic-post{overflow:hidden;border:1px solid #dceee1;border-radius:16px;background:#fff;box-shadow:0 5px 18px rgba(18,75,38,.06)}
  .activity-topic-post-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:9px 13px;background:linear-gradient(120deg,#f4fbf6,#eaf7ed);border-bottom:1px solid #e0efe4;color:#5b8065;font-size:11px}
  .activity-topic-post-author{font-weight:900;color:#17683b}
  .activity-topic-post-time{font-size:10px;color:#809a86}
  .activity-topic-post-body{padding:clamp(13px,2vw,22px);font-family:Tahoma,Arial,sans-serif;font-size:14px;line-height:2.05;color:#263b2d;overflow-wrap:anywhere;word-break:normal}
  .activity-topic-post-body p{margin:0 0 12px}
  .activity-topic-post-body h1,.activity-topic-post-body h2,.activity-topic-post-body h3,.activity-topic-post-body h4{color:#175f37;line-height:1.7;margin:15px 0 9px}
  .activity-topic-post-body a{color:#137747;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
  .activity-topic-post-body img{display:block;max-width:100%;height:auto;margin:12px auto;border-radius:10px;object-fit:contain}
  .activity-topic-post-body iframe,.activity-topic-post-body video,.activity-topic-post-body object,.activity-topic-post-body embed{max-width:100%;border:0;border-radius:10px}
  .activity-topic-post-body table{display:block;max-width:100%;overflow-x:auto;border-collapse:collapse}
  .activity-topic-post-body td,.activity-topic-post-body th{border:1px solid #dceee1;padding:6px 9px}
  .activity-topic-post-body blockquote{margin:12px 0;padding:10px 14px;border-right:3px solid #2b9a59;border-radius:8px;background:#f2faf4;color:#54745c}
  .activity-topic-post-body pre{max-width:100%;overflow:auto;padding:10px;border-radius:9px;background:#f2f7f3;color:#28533a;direction:ltr;text-align:left}
  .activity-topic-post-body :not(pre)>code{padding:2px 5px;border-radius:5px;background:#edf7ef;color:#28603b}
  .activity-topic-post-body hr{border:0;border-top:1px solid #dceee1;margin:16px 0}
  .activity-topic-post-body .sig-content,.activity-topic-post-body .signature{display:none!important}
  @media(max-width:600px){.activity-detail-frame{border-radius:15px;padding:10px}.activity-topic-title{font-size:16px;padding:10px 12px;margin-bottom:12px}.activity-topic-post-head{padding:8px 10px}.activity-topic-post-body{font-size:13px;line-height:1.95;padding:12px}}
  @media(max-width:380px){.activity-topic-post-body{font-size:12px}}
  .activity-device-footer{display:flex;justify-content:space-between;gap:12px;padding:8px 8px 1px;color:#7a9a83;font-size:9px;font-weight:800}
  @media(max-width:600px){.phone-visibility{left:160px;top:153px;width:25px;height:25px}.phone-visibility svg{width:13px;height:13px}.activity-detail-scrim{padding:7px}.activity-detail-device{width:100%;height:calc(100dvh - 14px);min-height:300px;padding:6px;border-radius:25px;border-width:2px}.activity-detail-head{gap:7px;padding:7px 6px 9px}.activity-detail-brand{width:32px;height:32px;flex-basis:32px;border-radius:10px}.activity-detail-heading strong{font-size:11px}.activity-detail-heading small{font-size:8px}.activity-detail-external,.activity-detail-close{width:31px;height:31px;flex-basis:31px;border-radius:10px}.activity-detail-frame{border-radius:15px}.activity-detail-caption{font-size:9px;padding:6px 8px}}
  @media(max-width:380px){.phone-visibility{left:149px;top:153px}.activity-detail-device{height:calc(100dvh - 10px);padding:5px}.activity-detail-heading strong{font-size:10px}}
  @media(max-width:600px){.phone-activity-title{font-size:10px}}
  @media(max-width:380px){.phone-activity-title{font-size:9px}}
  @media(prefers-reduced-motion:reduce){:host([expanded]) .orbit,.launcher::before{animation:none!important}.satellite,.launcher,.tool-card,.activity-phone,.phone-visibility{transition:none!important}.activity-detail-scrim.show{animation:none!important}}
  `;

  var TOOLS = [
    {id:'calendar',name:'التاريخ والتقويم',desc:'الساعة والتاريخ الميلادي والهجري',icon:'calendar',color:'linear-gradient(145deg,#28a663,#147744)'},
    {id:'forumSearch',name:'بحث المنتدى',desc:'اعرض نتائج البحث الداخلي داخل نافذة الأدوات',icon:'search',color:'linear-gradient(145deg,#42b88a,#16804a)'},
    {id:'weather',name:'الطقس',desc:'الحرارة والرطوبة والرياح والتوقعات',icon:'weather',color:'linear-gradient(145deg,#38a9a0,#197c75)'},
    {id:'prayer',name:'مواقيت الصلاة',desc:'مواقيت اليوم بحسب المدينة أو الموقع',icon:'prayer',color:'linear-gradient(145deg,#5caa65,#287c3c)'},
    {id:'health',name:'معلومات صحية',desc:'مؤشر كتلة الجسم وإرشادات عامة',icon:'health',color:'linear-gradient(145deg,#db8290,#bb5267)'},
    {id:'calculator',name:'الحاسبة العلمية',desc:'عمليات حسابية ودوال علمية',icon:'calculator',color:'linear-gradient(145deg,#5e9ed2,#3274ae)'},
    {id:'fortune',name:'حظك اليوم',desc:'رسالة يومية إيجابية وترفيهية',icon:'fortune',color:'linear-gradient(145deg,#d8a84b,#ae7a20)'},
    {id:'zodiac',name:'الأبراج الاثنا عشر',desc:'الفترات والرموز والصفات المتداولة',icon:'zodiac',color:'linear-gradient(145deg,#9277c9,#654ba0)'}
  ];
  var ZODIAC = [
    {name:'الحمل',symbol:'♈',from:'21 مارس',to:'19 أبريل',element:'ناري',traits:'المبادرة والحماس والجرأة وحب البدايات.'},
    {name:'الثور',symbol:'♉',from:'20 أبريل',to:'20 مايو',element:'ترابي',traits:'الصبر والثبات والذوق العملي وتقدير الجمال.'},
    {name:'الجوزاء',symbol:'♊',from:'21 مايو',to:'20 يونيو',element:'هوائي',traits:'الفضول وسرعة التعلم والقدرة على التواصل.'},
    {name:'السرطان',symbol:'♋',from:'21 يونيو',to:'22 يوليو',element:'مائي',traits:'الاهتمام بالعائلة والخيال والوفاء للمقربين.'},
    {name:'الأسد',symbol:'♌',from:'23 يوليو',to:'22 أغسطس',element:'ناري',traits:'الثقة والكرم والإبداع وحب القيادة.'},
    {name:'العذراء',symbol:'♍',from:'23 أغسطس',to:'22 سبتمبر',element:'ترابي',traits:'الدقة والتنظيم والانتباه للتفاصيل.'},
    {name:'الميزان',symbol:'♎',from:'23 سبتمبر',to:'22 أكتوبر',element:'هوائي',traits:'التوازن واللباقة وتقدير الجمال والعدل.'},
    {name:'العقرب',symbol:'♏',from:'23 أكتوبر',to:'21 نوفمبر',element:'مائي',traits:'التركيز والعمق والإصرار والخصوصية.'},
    {name:'القوس',symbol:'♐',from:'22 نوفمبر',to:'21 ديسمبر',element:'ناري',traits:'التفاؤل وحب الاستكشاف والانفتاح.'},
    {name:'الجدي',symbol:'♑',from:'22 ديسمبر',to:'19 يناير',element:'ترابي',traits:'الطموح والانضباط والمسؤولية.'},
    {name:'الدلو',symbol:'♒',from:'20 يناير',to:'18 فبراير',element:'هوائي',traits:'الاستقلال والابتكار والاهتمام بالأفكار الجديدة.'},
    {name:'الحوت',symbol:'♓',from:'19 فبراير',to:'20 مارس',element:'مائي',traits:'الخيال والتعاطف والحس الفني.'}
  ];
  var DAILY = [
    'اجعل أولويتك اليوم إتمام خطوة صغيرة كنت تؤجلها؛ فالتقدم الهادئ يصنع فرقاً.',
    'امنح الحوار وقتاً كافياً؛ فقد تحمل وجهة نظر مختلفة فكرة تستحق الانتباه.',
    'رتّب مهامك على مهل، ولا تجعل كثرة الخيارات تسرق منك بداية بسيطة.',
    'خصص مساحة للراحة والقراءة؛ صفاء الذهن يساعدك على رؤية التفاصيل.',
    'تواصل مع شخص تقدّر حضوره؛ فالكلمة الطيبة تفتح باباً جميلاً.',
    'تعامل مع المفاجآت بمرونة، وراجع المعلومات قبل اتخاذ قرار مهم.',
    'اليوم مناسب للتعلم والتجربة، بشرط أن توازن بين الحماس والتخطيط.'
  ];

  var HOROSCOPES = {
    'الحمل':{general:'قد يكون اليوم مناسباً لتقسيم فكرة كبيرة إلى خطوات قصيرة وواضحة.',work:'في العمل، جرّب إنهاء المهمة الأصعب أولاً ثم راجع التفاصيل قبل الإرسال.',relationships:'في العلاقات، الإصغاء الهادئ قد يفتح مساحة لتفاهم أفضل.',advice:'خفّف الاندفاع وخذ استراحة قبل أي قرار مهم.',color:'الأخضر الفاتح',number:'3'},
    'الثور':{general:'امنح يومك إيقاعاً ثابتاً ولا تستعجل النتائج التي تحتاج وقتاً.',work:'رتّب الأولويات وركز على الجودة بدلاً من تعدد المهام.',relationships:'لفتة بسيطة أو رسالة لطيفة قد تجعل التواصل أكثر دفئاً.',advice:'اترك مساحة لتجربة طريقة جديدة دون التخلي عن توازنك.',color:'النعناعي',number:'6'},
    'الجوزاء':{general:'قد يفيدك اليوم جمع المعلومات من مصدرين قبل تكوين رأي نهائي.',work:'التواصل الواضح وتدوين النقاط الأساسية يساعدان على إنجاز أفضل.',relationships:'اختر كلمات مباشرة ولطيفة وتجنب افتراض ما يفكر فيه الآخرون.',advice:'قلّل التشتت وأكمل محادثة أو مهمة قبل الانتقال لغيرها.',color:'الأزرق السماوي',number:'5'},
    'السرطان':{general:'خصص وقتاً لمساحة هادئة تعيد ترتيب أفكارك.',work:'أنجز ما تستطيع ضمن وقتك ولا تحمل نفسك مسؤولية كل التفاصيل.',relationships:'الحديث الصريح عن الاحتياجات بلطف أفضل من الصمت الطويل.',advice:'وازن بين مساندة الآخرين والاهتمام براحتك.',color:'الأبيض اللؤلؤي',number:'2'},
    'الأسد':{general:'استثمر حماسك في عمل إبداعي مع ترك مساحة لآراء الفريق.',work:'اعرض فكرتك بثقة، ثم استمع للملاحظات التي قد تحسنها.',relationships:'التقدير المتبادل يصنع حواراً أجمل من محاولة كسب النقاش.',advice:'اجعل حضورك داعماً ومشجعاً لمن حولك.',color:'الذهبي الهادئ',number:'1'},
    'العذراء':{general:'ترتيب التفاصيل قد يمنحك شعوراً بالوضوح والسيطرة على جدولك.',work:'راجع خطوة واحدة بدقة، لكن لا تؤجل التسليم بحثاً عن الكمال.',relationships:'تجنب تحويل النصيحة إلى نقد؛ اسأل أولاً عما يحتاجه الطرف الآخر.',advice:'الكفاية الجيدة أفضل من السعي المرهق إلى المثالية.',color:'الزيتي',number:'4'},
    'الميزان':{general:'وازن بين الخيارات بكتابة الإيجابيات والسلبيات بدلاً من الدوران في التفكير.',work:'التعاون وتقسيم الأدوار قد يختصران وقتاً وجهداً.',relationships:'الوضوح في المواعيد والتوقعات يقلل سوء الفهم.',advice:'لا تؤجل قراراً بسيطاً لمجرد إرضاء الجميع.',color:'الوردي الهادئ',number:'7'},
    'العقرب':{general:'وجّه تركيزك إلى هدف واحد قابل للقياس خلال اليوم.',work:'المراجعة الهادئة للبيانات أفضل من الاستنتاج السريع.',relationships:'احفظ الخصوصية وامنح الثقة وقتها الطبيعي.',advice:'عندما يزداد الضغط، توقف قليلاً ثم عد بخطة أبسط.',color:'العنابي',number:'8'},
    'القوس':{general:'قد تجد متعة في تعلم شيء جديد أو استكشاف فكرة مختلفة.',work:'ضع إطاراً عملياً للفكرة حتى تتحول من حماس إلى نتيجة.',relationships:'شارك الآخرين ما يلهمك مع احترام اختلاف اهتماماتهم.',advice:'خطط للتفاصيل الأساسية قبل الانطلاق.',color:'التركواز',number:'9'},
    'الجدي':{general:'التقدم المتدرج يستحق التقدير حتى لو لم تكتمل الصورة كلها.',work:'حدد موعداً واقعياً لكل مهمة وابتعد عن تحميل الجدول أكثر من طاقته.',relationships:'أظهر التقدير بالكلمة والفعل، لا بالاعتماد على أن الآخرين يعرفون ذلك.',advice:'خصص وقتاً للراحة مثلما تخصص وقتاً للإنجاز.',color:'الرمادي الفضي',number:'10'},
    'الدلو':{general:'فكرة غير مألوفة قد تصبح مفيدة عندما تختبرها بخطوة صغيرة.',work:'شارك اقتراحك مع شخص تثق برأيه واطلب ملاحظات محددة.',relationships:'احترم حاجتك للمساحة مع الحفاظ على التواصل الواضح.',advice:'حوّل الإلهام إلى تجربة بسيطة قابلة للتقييم.',color:'الفيروزي',number:'11'},
    'الحوت':{general:'الإبداع والخيال قد يساعدانك على رؤية حل مختلف لمسألة قديمة.',work:'اكتب ما يدور في ذهنك ثم اختر منه خطوة عملية واحدة.',relationships:'التعاطف جميل، لكن ضع حدوداً واضحة تحفظ راحتك.',advice:'استند إلى المعلومات حين يتعلق الأمر بقرار مهم.',color:'البنفسجي الفاتح',number:'12'}
  };

  function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[name]||ICONS.tools)+'</svg>';}
  function esc(value){return String(value==null?'':value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function dateParts(d){return ('0'+d.getDate()).slice(-2)+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+d.getFullYear();}

  class NawasaTools extends HTMLElement {
    constructor(){super();this.attachShadow({mode:'open'});this.month=new Date().getMonth();this.year=new Date().getFullYear();this.angle='DEG';this.clockTimer=null;this.activityTimer=null;this.activityRefreshTimer=null;this.activities=[];this.activityIndex=0;this.lastTool='';this.searchEngine='forum';this.healthSource='all';}
    connectedCallback(){if(this.ready){if(!this.clockTimer)this.clockTimer=setInterval(()=>this.updateClock(),1000);if(!this.activityTimer)this.activityTimer=setInterval(()=>this.nextActivity(),6200);return;}this.ready=true;this.render();this.bind();this.updateClock();this.clockTimer=setInterval(()=>this.updateClock(),1000);this.loadActivities();this.activityTimer=setInterval(()=>this.nextActivity(),6200);this.activityRefreshTimer=setInterval(()=>this.loadActivities(),300000);}
    disconnectedCallback(){if(this.clockTimer)clearInterval(this.clockTimer);if(this.activityTimer)clearInterval(this.activityTimer);if(this.activityRefreshTimer)clearInterval(this.activityRefreshTimer);}

    $(sel){return this.shadowRoot.querySelector(sel);}
    render(){
      var satellites=TOOLS.map((t,i)=>'<button class="satellite" type="button" data-tool="'+t.id+'" data-tip="'+t.name+'" aria-label="فتح '+t.name+'" style="--angle:'+(i*360/TOOLS.length)+'deg">'+icon(t.icon)+'</button>').join('');
      this.shadowRoot.innerHTML='<style>'+CSS+'</style>'+ 
        '<button class="launcher" type="button" aria-label="فتح مركز الأدوات" aria-expanded="false"><span class="launcher-glyph">'+icon('toolbox')+'</span><span>الأدوات</span></button>'+ 
        '<div class="orbit" aria-label="أدوات دائرية">'+satellites+'</div>'+ 
        '<button class="phone-visibility" type="button" data-action="activity-toggle" aria-label="إخفاء شاشة النشاطات" aria-pressed="false" title="إخفاء شاشة النشاطات">'+icon('eye')+'</button>'+
        '<aside class="activity-phone" aria-label="آخر نشاطات منتدى نوسا البحر"><div class="phone-screen"><header class="phone-head"><span class="phone-brand">'+icon('rss')+'</span><span><strong>نوسا البحر</strong><small>نبض المنتدى اليومي</small></span><span class="phone-live"><i></i> مباشر</span></header><div class="phone-content" id="ntwActivitySlide"><div class="activity-empty">جارٍ تحميل آخر نشاطات المنتدى…</div></div><footer class="phone-controls"><button class="phone-control" type="button" data-action="activity-prev" aria-label="النشاط السابق">'+icon('right')+'</button><span class="phone-dots" id="ntwActivityDots"></span><button class="phone-control" type="button" data-action="activity-next" aria-label="النشاط التالي">'+icon('left')+'</button><button class="phone-control" type="button" data-action="activity-refresh" aria-label="تحديث النشاطات">'+icon('refresh')+'</button></footer></div></aside>'+ 
        '<div class="scrim" role="dialog" aria-modal="true" aria-labelledby="ntwTitle" aria-hidden="true">'+
          '<section class="panel"><header class="panel-head"><div class="head-icon">'+icon('toolbox')+'</div><div class="heading"><h2 id="ntwTitle">مركز أدوات نوسا البحر</h2><p id="ntwSub">أدوات يومية في نافذة مستقلة لا تؤثر على المنتدى</p></div><button type="button" class="close" aria-label="إغلاق النافذة">'+icon('close')+'</button></header><div class="panel-body"><div class="intro"><strong>✦ مركز أدوات نوسا البحر</strong><p>مساحة معرفية تفاعلية بتصميم أخضر وأبيض، تجمع البحث والصحة والمعرفة اليومية في مكان واحد.</p></div><div class="quick-grid"></div><div class="content"></div><div class="footer-note">منتدى نوسا البحر · ملتقى الفكر والإبداع</div></div></section></div>'+
        '<div class="activity-detail-scrim" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="ntwActivityDetailTitle">'+
          '<section class="activity-detail-device"><div class="activity-device-notch"><i></i></div>'+
            '<header class="activity-detail-head"><span class="activity-detail-brand">'+icon('rss')+'</span><div class="activity-detail-heading"><strong id="ntwActivityDetailTitle">نشاط منتدى نوسا البحر</strong><small id="ntwActivityDetailMeta">عرض داخل نافذة مستقلة</small></div>'+
              '<a class="activity-detail-external" id="ntwActivityDetailExternal" href="https://nawasa-elbahr.yoo7.com/discover" target="_blank" rel="noopener" title="فتح الرابط الأصلي">'+icon('arrow')+'</a>'+
              '<button class="activity-detail-close" type="button" data-action="activity-close" aria-label="إغلاق العرض">'+icon('close')+'</button></header>'+
            '<div class="activity-detail-caption"><span class="activity-live-dot"></span> عرض محتوى الموضوع فقط داخل شاشة نوسا البحر</div>'+
            '<div class="activity-detail-frame" id="ntwActivityDetailFrame" role="region" aria-label="محتوى الموضوع فقط" tabindex="0"><div class="activity-content-loading">جارٍ استخراج محتوى الموضوع فقط…</div></div>'+
            '<footer class="activity-device-footer"><span>منتدى نوسا البحر</span><span>ملتقى الفكر والإبداع</span></footer>'+
          '</section></div>';
      this.renderHub();
    }
    bind(){
      this.shadowRoot.addEventListener('click',(event)=>{
        var btn=event.target.closest('button');if(!btn)return;
        if(btn.classList.contains('launcher')){var open=!this.hasAttribute('expanded');this.toggleAttribute('expanded',open);btn.setAttribute('aria-expanded',open?'true':'false');return;}
        if(btn.classList.contains('close')){this.closeModal();return;}
        if(btn.classList.contains('satellite')||btn.hasAttribute('data-tool')){this.openTool(btn.getAttribute('data-tool'));return;}
        var act=btn.getAttribute('data-action');if(!act)return;
        if(act==='open-tool')this.openTool(btn.getAttribute('data-tool'));
        else if(act==='cal-prev')this.moveMonth(-1);
        else if(act==='cal-next')this.moveMonth(1);
        else if(act==='weather')this.loadWeather();
        else if(act==='prayer')this.loadPrayer();
        else if(act==='device-weather')this.useLocation('weather');
        else if(act==='device-prayer')this.useLocation('prayer');
        else if(act==='bmi')this.calcBMI();
        else if(act==='cal-bmr')this.calcBMR();
        else if(act==='cal-waist')this.calcWaistRatio();
        else if(act==='cal-range')this.calcWeightRange();
        else if(act==='health-search')this.searchHealth();
        else if(act==='health-source')this.setHealthSource(btn.getAttribute('data-source'));
        else if(act==='health-refresh')this.loadHealthFeed();
        else if(act==='forum-search')this.runForumSearch();
        else if(act==='forum-engine')this.setSearchEngine(btn.getAttribute('data-engine'));
        else if(act==='forum-search-open')this.openForumSearchNewTab();
        else if(act==='horoscope'||act==='zodiac')this.showHoroscope(btn.getAttribute('data-zodiac'));
        else if(act==='calc')this.calcKey(btn.getAttribute('data-key'));
        else if(act==='angle'){this.angle=this.angle==='DEG'?'RAD':'DEG';var mode=this.$('[data-angle-label]');if(mode)mode.textContent='الوضع: '+this.angle;}
        else if(act==='calc-tab')this.showCalcTab(btn.getAttribute('data-tab'));
        else if(act==='calc-graph')this.drawCalcGraph();
        else if(act==='calc-solve')this.solveCalcEquation();
        else if(act==='perimeter-calc')this.calcPerimeter();
        else if(act==='activity-toggle')this.toggleActivityPhone();
        else if(act==='activity-open'){var activityIdx=Number(btn.getAttribute('data-index'));if(Number.isInteger(activityIdx))this.openActivityDetail(activityIdx);}
        else if(act==='activity-close')this.closeActivityDetail();
        else if(act==='activity-prev')this.prevActivity();
        else if(act==='activity-next')this.nextActivity();
        else if(act==='activity-refresh')this.loadActivities();
        else if(act==='activity-goto'){var idx=Number(btn.getAttribute('data-index'));if(isFinite(idx)&&idx>=0&&idx<this.activities.length){this.activityIndex=idx;this.renderActivity();}}
        else if(act==='hijri')this.convertHijri();
        else if(act==='hub')this.renderHub();
      });
      this.$('.scrim').addEventListener('click',(event)=>{if(event.target===this.$('.scrim'))this.closeModal();});
      this.$('.activity-detail-scrim').addEventListener('click',(event)=>{if(event.target===this.$('.activity-detail-scrim'))this.closeActivityDetail();});
      this.shadowRoot.addEventListener('change',(event)=>{if(event.target&&event.target.id==='ntwShape')this.renderPerimeterFields(event.target.value);});
      this.shadowRoot.addEventListener('keydown',(event)=>{
        if(event.key==='Escape'&&this.$('.activity-detail-scrim').classList.contains('show'))this.closeActivityDetail();
        else if(event.key==='Escape'&&this.$('.scrim').classList.contains('show'))this.closeModal();
        if(event.key==='Enter'&&event.target&&event.target.id==='ntwForumQuery'){event.preventDefault();this.runForumSearch();}
        if(event.key==='Enter'&&event.target&&event.target.id==='ntwHealthQuery'){event.preventDefault();this.searchHealth();}
        if(event.key==='Enter'&&event.target&&event.target.id==='ntwGraphExpr'){event.preventDefault();this.drawCalcGraph();}
        if(event.key==='Enter'&&event.target&&event.target.id==='ntwCalcDisplay'){event.preventDefault();this.calcKey('=');}
      });
    }
    renderHub(){
      this.$('#ntwTitle').textContent='مركز أدوات نوسا البحر';this.$('#ntwSub').textContent='ثماني أدوات تفاعلية — معرفة وتنظيم وحساب';this.$('.content').innerHTML='';
      this.$('.head-icon').innerHTML=icon('toolbox');
      this.$('.quick-grid').style.display='grid';
      this.$('.intro').innerHTML='<span class="intro-mark">'+icon('toolbox')+'</span><div class="intro-copy"><strong>مرحباً بك في مركز الأدوات</strong><p>اختر الأداة التي تحتاج إليها. جميع الأدوات تعمل داخل هذه النافذة المستقلة دون تغيير تصميم المنتدى.</p></div>';
      this.$('.quick-grid').innerHTML=TOOLS.map(t=>'<button class="tool-card" type="button" data-action="open-tool" data-tool="'+t.id+'"><span class="card-icon" style="background:'+t.color+'">'+icon(t.icon)+'</span><strong>'+t.name+'</strong><small>'+t.desc+'</small></button>').join('');
    }
    openModal(){var s=this.$('.scrim');s.classList.add('show');s.setAttribute('aria-hidden','false');this.removeAttribute('expanded');var b=this.$('.launcher');b.setAttribute('aria-expanded','false');}
    closeModal(){var s=this.$('.scrim');s.classList.remove('show');s.setAttribute('aria-hidden','true');}
    openTool(id){var t=TOOLS.find(x=>x.id===id);if(!t)return;this.openModal();this.lastTool=id;this.$('#ntwTitle').textContent=t.name;this.$('#ntwSub').textContent=t.desc;this.$('.head-icon').innerHTML=icon(t.icon);this.$('.quick-grid').style.display='none';this.$('.intro').innerHTML='<span class="intro-mark">'+icon(t.icon)+'</span><div class="intro-copy"><strong>'+t.name+'</strong><p>'+t.desc+'</p></div><button class="intro-return" type="button" data-action="hub">'+icon('left')+' الأدوات</button>';this.$('.content').innerHTML=this.toolMarkup(id);this.$('.panel').scrollTop=0;
      if(id==='calendar')this.renderCalendar();if(id==='weather'){var c=this.$('#ntwCity');if(c)c.value='نوسا البحر';}if(id==='prayer'){var c2=this.$('#ntwPrayerCity');if(c2)c2.value='نوسا البحر';}if(id==='zodiac'||id==='fortune')this.renderFortune();if(id==='health')this.loadHealthFeed();if(id==='calculator'){this.initCalc();this.renderPerimeterFields('circle');}if(id==='calendar')this.updateClock();if(id==='forumSearch'){this.setSearchEngine(this.searchEngine);var q=this.$('#ntwForumQuery');if(q)q.focus();}
    }
    toolMarkup(id){
      if(id==='calendar')return '<div class="pane"><h3>'+icon('calendar')+' التاريخ والتقويم الميلادي والهجري</h3><div class="stats"><div class="stat"><span>الوقت المحلي</span><strong id="ntwClock">--:--:--</strong></div><div class="stat"><span>التاريخ الميلادي</span><strong id="ntwGregorian">--</strong></div><div class="stat"><span>التاريخ الهجري</span><strong id="ntwHijri">--</strong></div></div><div class="calendar-head"><button class="action soft" data-action="cal-prev" type="button">'+icon('right')+'</button><strong id="ntwMonth"></strong><button class="action soft" data-action="cal-next" type="button">'+icon('left')+'</button></div><div class="calendar-grid" id="ntwCalendar"></div><div class="row" style="margin-top:15px"><input class="input" type="date" id="ntwDateInput" aria-label="التاريخ الميلادي"/><button class="action" data-action="hijri" type="button">تحويل إلى هجري</button></div><div class="note" id="ntwHijriResult">اختر تاريخاً لعرض ما يقابله بالتقويم الهجري.</div><div class="note">يعرض التقويم الشهري الميلادي، ويحوّل التاريخ باستخدام تقويم أم القرى/التقويم الهجري الذي يوفره المتصفح عند دعمه. قد يختلف التاريخ الهجري يوماً بحسب الرؤية المحلية.</div></div>';
      if(id==='weather')return '<div class="pane"><h3>'+icon('weather')+' حالة الطقس والتوقعات</h3><p>اكتب اسم المدينة لعرض الطقس الحالي وتوقعات الأيام القادمة، أو اسمح باستخدام موقع الجهاز للحصول على نتيجة أدق.</p><div class="row"><input class="input" id="ntwCity" value="نوسا البحر" placeholder="اسم المدينة"/><button class="action" data-action="weather" type="button">عرض الطقس</button><button class="action soft" data-action="device-weather" type="button">'+icon('location')+' موقعي</button></div><div id="ntwWeatherResult" class="content"><div class="note">اضغط «عرض الطقس» لطلب بيانات حديثة.</div></div><div class="note">المصدر: Open-Meteo. قد تختلف النتائج حسب دقة اسم المدينة وتوفر بيانات محطة الطقس الأقرب.</div></div>';
      if(id==='prayer')return '<div class="pane"><h3>'+icon('prayer')+' مواقيت الصلاة اليومية</h3><p>تُحسب المواقيت بحسب المدينة أو إحداثيات الجهاز، مع عرض الفجر والشروق والظهر والعصر والمغرب والعشاء.</p><div class="row"><input class="input" id="ntwPrayerCity" value="نوسا البحر" placeholder="المدينة"/><button class="action" data-action="prayer" type="button">عرض المواقيت</button><button class="action soft" data-action="device-prayer" type="button">'+icon('location')+' موقعي</button></div><div id="ntwPrayerResult" class="content"><div class="note">حدد المدينة أو استخدم موقعك لعرض مواقيت اليوم.</div></div><div class="note">المصدر: AlAdhan API — الهيئة المصرية العامة للمساحة (الطريقة 5). تُجرّب الواجهة أكثر من صيغة لطلب البيانات، ويمكن استخدام الموقع الحالي عند اختلاف المدينة.</div></div>';
      if(id==='forumSearch')return '<div class="pane"><div class="search-hero"><h3>'+icon('search')+' بحث مباشر في منتدى نوسا البحر</h3><p>تظهر نتائج البحث الداخلي هنا كبطاقات مستقلة، دون تحميل واجهة المنتدى أو الهيدر أو القوائم الجانبية أو أزرار التنقل.</p><div class="row"><input class="input" id="ntwForumQuery" type="search" placeholder="ابحث عن موضوع أو مشاركة داخل المنتدى" autocomplete="off"/><button class="action" data-action="forum-search" type="button">عرض النتائج</button></div><div class="engine-row" aria-label="اختر موقع البحث"><button class="engine-chip active" type="button" data-action="forum-engine" data-engine="forum">بحث المنتدى الداخلي</button><button class="engine-chip" type="button" data-action="forum-engine" data-engine="google">Google</button><button class="engine-chip" type="button" data-action="forum-engine" data-engine="bing">Bing</button><button class="engine-chip" type="button" data-action="forum-engine" data-engine="duck">DuckDuckGo</button></div></div><div class="search-results-wrap"><div class="search-results-head"><span id="ntwSearchStatus">نتائج البحث ستظهر هنا داخل نافذة الأدوات.</span><span id="ntwSearchCount"></span></div><div class="search-results" id="ntwSearchResults" aria-live="polite"><div class="search-result-empty">اكتب عبارة البحث ثم اضغط «عرض النتائج» لعرض النتائج داخل هذه النافذة.</div></div><div class="search-result-actions"><button class="action soft" type="button" data-action="forum-search-open">فتح البحث الأصلي في تبويب مستقل</button></div></div><div class="note">يتم استخراج عناوين النتائج ومقتطفاتها من صفحة بحث المنتدى ثم عرضها داخل هذه النافذة فقط. محركات البحث الخارجية لا تسمح عادةً بقراءة نتائجها من موقع المنتدى بسبب قيود المتصفح، لذلك يتوفر لها رابط فتح مستقل دون عرض صفحة كاملة داخل النافذة.</div></div>';
      if(id==='calculator')return '<div class="pane"><h3>'+icon('calculator')+' الحاسبة العلمية والبيانية</h3><p>عمليات علمية، رسم الدوال، إيجاد جذور المعادلات أحادية المتغير عددياً، وحساب محيطات الأشكال الهندسية الشائعة.</p><div class="calc-tabs"><button class="calc-tab active" type="button" data-action="calc-tab" data-tab="scientific">حاسبة علمية</button><button class="calc-tab" type="button" data-action="calc-tab" data-tab="graph">رسم وحل المعادلات</button><button class="calc-tab" type="button" data-action="calc-tab" data-tab="perimeter">محيطات الأشكال</button></div><section class="calc-tab-pane" data-calc-pane="scientific"><div class="calc-workspace"><div class="calc-key-area"><label class="field-label" for="ntwCalcDisplay">التعبير الرياضي</label><input class="calc-display" id="ntwCalcDisplay" type="text" value="0" inputmode="decimal" autocomplete="off"/><div class="row"><button class="action soft" data-action="angle" type="button" data-angle-label>الوضع: DEG</button><button class="action soft" data-action="calc" data-key="AC" type="button">مسح الكل</button></div><div class="calc-grid" id="ntwCalcKeys"></div></div><div class="calc-info"><div class="stat"><span>الدوال المدعومة</span><strong style="font-size:12px">sin · cos · tan · log · ln · √ · |x| · exp</strong><p>يدعم الأقواس والأسس والنسبة المئوية والعامل ! والثوابت π و e.</p></div><div class="stat"><span>أمثلة</span><strong style="font-size:12px;direction:ltr;text-align:left">sin(30)+sqrt(16)</strong><strong style="font-size:12px;direction:ltr;text-align:left">log(100)+2^3</strong></div><div class="note">الوضع DEG يفسّر الزوايا بالدرجات، والوضع RAD بالراديان. أدخل الضرب صراحةً باستخدام × أو *.</div></div></div></section><section class="calc-tab-pane" data-calc-pane="graph" hidden><div class="graph-panel"><h3>الرسم البياني وحل المعادلات</h3><div class="graph-controls"><div class="expr-field"><label class="field-label" for="ntwGraphExpr">الدالة أو المعادلة في المتغير x</label><input class="input" id="ntwGraphExpr" type="text" value="x^2-4" placeholder="مثال: sin(x) أو x^2-4=0" dir="ltr"/></div><div><label class="field-label" for="ntwXMin">من x</label><input class="input" id="ntwXMin" type="number" value="-10" step="any"/></div><div><label class="field-label" for="ntwXMax">إلى x</label><input class="input" id="ntwXMax" type="number" value="10" step="any"/></div></div><div class="row"><button class="action" type="button" data-action="calc-graph">ارسم الدالة</button><button class="action soft" type="button" data-action="calc-solve">حل المعادلة وإيجاد الجذور</button></div><canvas class="graph-canvas" id="ntwGraph" aria-label="الرسم البياني للدالة"></canvas><div class="graph-result" id="ntwGraphResult">اكتب دالة مثل x^2-4 أو معادلة مثل x^2=4، ثم اختر الرسم أو الحل.</div><div class="note">الحل عددي تقريبي للمعادلات الحقيقية ذات متغير واحد x ضمن المجال المحدد. قد لا يلتقط الحل العددي الجذور المركبة أو الجذور المزدوجة غير الواقعة مباشرة على عينات المجال.</div></div></section><section class="calc-tab-pane" data-calc-pane="perimeter" hidden><div class="graph-panel"><h3>حاسبة محيطات الأشكال الهندسية</h3><p>اختر الشكل ثم أدخل أبعاده. تُعرض النتيجة بوحدة القياس نفسها التي أدخلتها.</p><label class="field-label" for="ntwShape">الشكل الهندسي</label><select class="input" id="ntwShape"><option value="circle">الدائرة</option><option value="square">المربع</option><option value="rectangle">المستطيل</option><option value="triangle">المثلث</option><option value="rhombus">المعين</option><option value="parallelogram">متوازي الأضلاع</option><option value="trapezoid">شبه المنحرف</option><option value="regular">مضلع منتظم</option><option value="polygon">مضلع بأطوال أضلاع معلومة</option><option value="ellipse">القطع الناقص (تقريبي)</option></select><div class="perimeter-fields" id="ntwShapeFields"></div><div class="row"><button class="action" type="button" data-action="perimeter-calc">احسب المحيط</button></div><div class="graph-result" id="ntwPerimeterResult">اختر شكلاً وأدخل الأبعاد لعرض قانون المحيط والنتيجة.</div></div></section><div class="note">هذه حاسبة تعليمية؛ نتائج الرسم والحلول تقريبية بحسب الدقة العددية والمجال والمدخلات.</div></div>';
      if(id==='health')return '<div class="pane"><h3>'+icon('health')+' الشاشة الصحية التثقيفية</h3><div class="search-hero"><strong style="color:#17663b">ابحث عن معلومة صحية</strong><div class="row"><input class="input" id="ntwHealthQuery" type="search" placeholder="مثال: ضغط الدم، النوم، التغذية..."/><button class="action" data-action="health-search" type="button">بحث صحي</button></div><div class="engine-row"><button class="engine-chip active" type="button" data-action="health-source" data-source="all">مصادر طبية موثوقة</button><button class="engine-chip" type="button" data-action="health-source" data-source="who">منظمة الصحة العالمية</button><button class="engine-chip" type="button" data-action="health-source" data-source="medline">MedlinePlus</button><button class="engine-chip" type="button" data-action="health-source" data-source="nhs">NHS</button></div><div class="health-search-note">يفتح البحث في تبويب جديد، وتُحصر خيارات المصادر حسب الزر المختار.</div></div><div class="row" style="justify-content:space-between"><h3 style="margin:8px 0">آخر منشورات قسم الصحة بالمنتدى</h3><button class="action soft" data-action="health-refresh" type="button">'+icon('refresh')+' تحديث RSS</button></div><div id="ntwHealthFeed" class="feed-list"><div class="loading">جارٍ تحميل خلاصة القسم...</div></div><div class="note">المصدر: خلاصة منتدى نوسا البحر للقسم <a href="https://nawasa-elbahr.yoo7.com/f22" target="_blank" rel="noopener" style="color:#167746;text-decoration:underline">قسم المعلومات الصحية</a>. إن كانت الخلاصة غير مفعلة أو كانت صلاحيات القسم تمنع عرضها، افتح القسم مباشرة من الرابط.</div><h3 style="margin-top:18px">الحاسبات الصحية التثقيفية</h3><div class="health-grid"><section class="health-calc"><h4>١. مؤشر كتلة الجسم BMI</h4><input class="input" id="ntwHeight" type="number" min="50" max="250" placeholder="الطول بالسنتيمتر"/><input class="input" id="ntwWeight" type="number" min="10" max="350" placeholder="الوزن بالكيلوجرام"/><button class="action" data-action="bmi" type="button">احسب BMI</button><div id="ntwBMIResult"></div></section><section class="health-calc"><h4>٢. معدل الأيض والطاقة اليومية</h4><div class="row"><select class="input" id="ntwSex"><option value="male">ذكر</option><option value="female">أنثى</option></select><input class="input" id="ntwAge" type="number" min="18" max="100" placeholder="العمر"/></div><input class="input" id="ntwBmrHeight" type="number" min="100" max="230" placeholder="الطول بالسنتيمتر"/><input class="input" id="ntwBmrWeight" type="number" min="25" max="300" placeholder="الوزن بالكيلوجرام"/><select class="input" id="ntwActivity"><option value="1.2">نشاط قليل</option><option value="1.375">نشاط خفيف (1–3 أيام)</option><option value="1.55">نشاط متوسط (3–5 أيام)</option><option value="1.725">نشاط مرتفع (6–7 أيام)</option><option value="1.9">نشاط شديد جداً</option></select><button class="action" data-action="cal-bmr" type="button">احسب الطاقة التقديرية</button><div id="ntwBmrResult"></div></section><section class="health-calc"><h4>٣. نسبة محيط الخصر إلى الطول</h4><input class="input" id="ntwWaist" type="number" min="30" max="200" placeholder="محيط الخصر بالسنتيمتر"/><input class="input" id="ntwWaistHeight" type="number" min="100" max="230" placeholder="الطول بالسنتيمتر"/><button class="action" data-action="cal-waist" type="button">احسب النسبة</button><div id="ntwWaistResult"></div></section><section class="health-calc"><h4>٤. نطاق الوزن المرجعي التقريبي للبالغين</h4><input class="input" id="ntwRangeHeight" type="number" min="100" max="230" placeholder="الطول بالسنتيمتر"/><button class="action" data-action="cal-range" type="button">احسب النطاق</button><div id="ntwRangeResult"></div></section></div><div class="note">تنبيه صحي: هذه الحاسبات أدوات تقديرية للتثقيف وليست تشخيصاً أو وصفة علاجية. تصنيفات BMI ونطاقات الوزن لا تناسب الأطفال والحوامل، ولا تكفي لتقييم الحالة الفردية. تقدير السعرات لا يحدد احتياجاً علاجياً. استشر طبيباً أو اختصاصي تغذية مؤهلاً قبل تغيير غذائك أو نشاطك، واطلب الرعاية العاجلة عند الأعراض الشديدة.</div></div>';
      if(id==='fortune')return '<div class="pane"><h3>'+icon('fortune')+' حظك اليوم لجميع الأبراج</h3><p>اختر بطاقة البرج أو رمزه لعرض قراءة اليوم في العمل والعلاقات والطاقة والنصيحة العامة.</p><div class="stats"><div class="stat"><span>تاريخ القراءة</span><strong id="ntwFortuneDate">--</strong></div><div class="stat"><span>طبيعة المحتوى</span><strong>ترفيهي وثقافي</strong></div></div><div class="zodiac-grid horoscope-grid" id="ntwHoroscopeGrid"></div><div class="zodiac-detail" id="ntwHoroscopeDetail">اختر أحد الأبراج لعرض تفاصيله اليومية.</div><div class="note">الأبراج والحظ محتوى ترفيهي لا يستند إلى دليل علمي للتنبؤ بالمستقبل أو تحديد الشخصية، ولا ينبغي استخدامه لاتخاذ قرارات صحية أو مالية أو مصيرية.</div></div>';
      if(id==='zodiac')return '<div class="pane"><h3>'+icon('zodiac')+' دليل الأبراج والقراءة اليومية</h3><p>اختر أحد الأبراج الاثني عشر لعرض رمزه وفترته وعناصر القراءة اليومية الترفيهية.</p><div class="zodiac-grid horoscope-grid" id="ntwHoroscopeGrid"></div><div class="zodiac-detail" id="ntwHoroscopeDetail">اختر برجاً لعرض التفاصيل.</div><div class="note">الأبراج تصنيف ثقافي وترفيهي، ولا توجد أدلة علمية تثبت قدرتها على التنبؤ بالأحداث.</div></div>';
      return '';
    }
    setSearchEngine(engine){this.searchEngine=engine||'forum';this.shadowRoot.querySelectorAll('.engine-chip[data-engine]').forEach(b=>b.classList.toggle('active',b.getAttribute('data-engine')===this.searchEngine));}
    forumSearchUrl(){var input=this.$('#ntwForumQuery'),q=input?String(input.value||'').trim():'';if(!q)return '';if(this.searchEngine==='forum')return 'https://nawasa-elbahr.yoo7.com/search?search_keywords='+encodeURIComponent(q);var scoped='site:nawasa-elbahr.yoo7.com '+q;if(this.searchEngine==='bing')return 'https://www.bing.com/search?q='+encodeURIComponent(scoped);if(this.searchEngine==='duck')return 'https://duckduckgo.com/?q='+encodeURIComponent(scoped);return 'https://www.google.com/search?q='+encodeURIComponent(scoped);}
    extractForumSearchResults(html,baseUrl){
      var doc=new DOMParser().parseFromString(html,'text/html'),host='nawasa-elbahr.yoo7.com',seen=new Set(),results=[];
      var anchors=Array.from(doc.querySelectorAll('a[href]'));
      anchors.forEach(function(a){
        var raw=a.getAttribute('href')||'',u;
        try{u=new URL(raw,baseUrl);}catch(e){return;}
        if(u.hostname!==host||!/^https?:$/.test(u.protocol)||!/^\/t\d+(?:[-/?#]|$)/i.test(u.pathname))return;
        if(a.closest('header,nav,footer,aside,.sidebar,#sidebar,.breadcrumb,.pagination,.pagination_ajax,.navbar,.navlinks,.module,.modulebox,.latest-topics,.recent-topics'))return;
        var title=String(a.textContent||'').replace(/\s+/g,' ').trim();
        if(!title||title.length<2||/^(?:عرض الموضوع|اذهب إلى|انتقل|رد|اقتباس)$/i.test(title))return;
        var key=u.pathname+'|'+title;if(seen.has(key))return;
        var chosen=null,node=a;
        for(var depth=0;depth<9&&node&&node!==doc.body;depth++,node=node.parentElement){
          var tag=(node.tagName||'').toLowerCase(),cl=String(node.className||'')+' '+String(node.id||'');
          if(/header|footer|sidebar|breadcrumb|pagination|navbar|menu|recent|latest|profile|userinfo/i.test(cl))continue;
          var topicLinks=Array.from(node.querySelectorAll('a[href]')).filter(function(link){try{var z=new URL(link.getAttribute('href'),baseUrl);return z.hostname===host&&/^\/t\d+/i.test(z.pathname);}catch(e){return false;}});
          var text=String(node.innerText||node.textContent||'').replace(/\s+/g,' ').trim();
          if(topicLinks.length===1&&text.length>=title.length&&text.length<=1800&&['li','article','tr','dl'].includes(tag)){chosen=node;break;}
          if(!chosen&&topicLinks.length===1&&text.length>title.length+10&&text.length<=900&&['div','section'].includes(tag))chosen=node;
          if(topicLinks.length>1)break;
        }
        var context=chosen||a.parentElement||a;
        var contextText=String(context.innerText||context.textContent||'').replace(/\s+/g,' ').trim();
        var snippet=contextText.replace(title,'').replace(/\s+/g,' ').trim();
        if(snippet.length>260)snippet=snippet.slice(0,257)+'…';
        var authorNode=context.querySelector('a[href*="/u"],.username,.author,.post-author');
        var author=authorNode?String(authorNode.textContent||'').replace(/\s+/g,' ').trim():'';
        var timeNode=context.querySelector('time,.date,.post-date,.post-time');
        var date=timeNode?String(timeNode.getAttribute('datetime')||timeNode.textContent||'').replace(/\s+/g,' ').trim():'';
        seen.add(key);results.push({title:title,url:u.href,snippet:snippet,author:author,date:date});
      });
      return results.slice(0,40);
    }
    renderForumSearchResults(items,query){
      var box=this.$('#ntwSearchResults'),status=this.$('#ntwSearchStatus'),count=this.$('#ntwSearchCount');if(!box)return;
      if(count)count.textContent=items.length?'('+items.length+' نتيجة)':'';
      if(status)status.textContent='نتائج البحث عن: '+query;
      if(!items.length){box.innerHTML='<div class="search-result-empty">لم يتم العثور على نتائج قابلة للعرض لهذه العبارة. جرّب كلمات أخرى أو افتح صفحة البحث الأصلية.</div>';return;}
      box.innerHTML=items.map(function(item){return '<a class="search-result-card" href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer"><strong>'+esc(item.title)+'</strong>'+(item.snippet?'<p>'+esc(item.snippet)+'</p>':'')+'<small>'+(item.author?'<span>الكاتب: '+esc(item.author)+'</span>':'')+(item.date?'<span>'+esc(item.date)+'</span>':'')+'<span>منتدى نوسا البحر</span></small></a>';}).join('');
    }
    async runForumSearch(){
      var input=this.$('#ntwForumQuery'),q=input?String(input.value||'').trim():'',box=this.$('#ntwSearchResults'),status=this.$('#ntwSearchStatus'),count=this.$('#ntwSearchCount');
      if(!q){if(input)input.focus();return;}
      if(count)count.textContent='';
      if(this.searchEngine!=='forum'){
        if(status)status.textContent='المحرك الخارجي المحدد لا يسمح عادةً بعرض نتائجه داخل موقع آخر.';
        if(box)box.innerHTML='<div class="search-result-empty">للحفاظ على عرض النتائج داخل هذه النافذة دون هيدر أو قوائم خارجية، استخدم «بحث المنتدى الداخلي». يمكن فتح المحرك الخارجي المحدد في تبويب مستقل من الزر أدناه.</div>';
        return;
      }
      var url=this.forumSearchUrl();
      if(status)status.textContent='جارٍ البحث في منتدى نوسا البحر…';
      if(box)box.innerHTML='<div class="loading">جارٍ استخراج نتائج البحث وعرضها هنا فقط…</div>';
      try{
        var response=await fetch(url,{method:'GET',credentials:'include',cache:'no-store',headers:{'Accept':'text/html'}});
        if(!response.ok)throw new Error('خادم المنتدى أعاد الحالة '+response.status);
        var html=await response.text(),items=this.extractForumSearchResults(html,response.url||url);
        this.renderForumSearchResults(items,q);
      }catch(error){
        if(status)status.textContent='تعذر جلب النتائج داخل نافذة الأدوات.';
        if(box)box.innerHTML='<div class="search-result-error">تعذر قراءة صفحة البحث من المتصفح. يجب وضع عنصر الأدوات على نطاق المنتدى نفسه حتى يعمل البحث مع جلسة المنتدى. '+esc(error&&error.message||'تحقق من الاتصال')+'</div>';
      }
    }
    openForumSearchNewTab(){var url=this.forumSearchUrl();if(url)window.open(url,'_blank','noopener,noreferrer');}
    setHealthSource(source){this.healthSource=source||'all';this.shadowRoot.querySelectorAll('.engine-chip[data-source]').forEach(b=>b.classList.toggle('active',b.getAttribute('data-source')===this.healthSource));}
    searchHealth(){var input=this.$('#ntwHealthQuery'),q=input?String(input.value||'').trim():'';if(!q){if(input)input.focus();return;}var scope={all:'(site:who.int OR site:medlineplus.gov OR site:nhs.uk)',who:'site:who.int',medline:'site:medlineplus.gov',nhs:'site:nhs.uk'}[this.healthSource]||'site:who.int';window.open('https://www.google.com/search?q='+encodeURIComponent(q+' '+scope),'_blank','noopener,noreferrer');}
    async loadHealthFeed(){var box=this.$('#ntwHealthFeed');if(!box)return;box.innerHTML='<div class="loading">جارٍ تحميل منشورات القسم الصحي...</div>';var feeds=['https://nawasa-elbahr.yoo7.com/feed/?f=22','https://nawasa-elbahr.yoo7.com/feed/?f=22&type=atom','https://nawasa-elbahr.yoo7.com/rss?f=22'];var parsed=null,lastError='';for(var i=0;i<feeds.length;i++){try{var response=await fetch(feeds[i],{credentials:'include',cache:'no-store',headers:{'Accept':'application/atom+xml,application/rss+xml,application/xml,text/xml,*/*'}});if(!response.ok)throw new Error('HTTP '+response.status);var raw=await response.text(),xml=new DOMParser().parseFromString(raw,'application/xml');if(xml.querySelector('parsererror'))throw new Error('صيغة الخلاصة غير مفهومة');var entries=Array.from(xml.getElementsByTagName('item'));if(!entries.length)entries=Array.from(xml.getElementsByTagName('entry'));if(!entries.length)throw new Error('لا توجد منشورات في الخلاصة');parsed={entries:entries,url:feeds[i],atom:entries[0].tagName.toLowerCase()==='entry'};break;}catch(e){lastError=e.message||'تعذر تحميل الخلاصة';}}
      if(!parsed){box.innerHTML='<div class="error">تعذر جلب RSS الخاص بالقسم حالياً ('+esc(lastError)+'). افتح <a href="https://nawasa-elbahr.yoo7.com/f22" target="_blank" rel="noopener" style="color:#167746;text-decoration:underline">قسم المعلومات الصحية</a> مباشرة، أو تحقق من إتاحة الخلاصة وصلاحيات القسم.</div>';return;}
      var html='';parsed.entries.slice(0,12).forEach((entry)=>{var get=(names)=>{for(var n of names){var els=entry.getElementsByTagName(n);if(els&&els.length)return els[0];}return null;};var titleEl=get(['title']),linkEl=get(['link']),descEl=get(['description','summary','content:encoded','content']),dateEl=get(['pubDate','published','updated']),authorEl=get(['dc:creator','creator','author','name']);var href=linkEl?(linkEl.getAttribute('href')||linkEl.textContent.trim()):'';if(!href){var idEl=get(['id']);href=idEl?idEl.textContent.trim():'';}try{var safeHref=new URL(href,'https://nawasa-elbahr.yoo7.com');if(safeHref.protocol!=='http:'&&safeHref.protocol!=='https:')throw new Error('رابط غير مسموح');href=safeHref.href;}catch(e){href='https://nawasa-elbahr.yoo7.com/f22';}var rawDesc=descEl?descEl.textContent:'';var desc=String(rawDesc||'').replace(/<!\[CDATA\[|\]\]>/g,'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();if(desc.length>230)desc=desc.slice(0,227)+'…';var date=dateEl?dateEl.textContent.trim():'';if(date){var parsedDate=new Date(date);if(!isNaN(parsedDate.getTime()))date=parsedDate.toLocaleDateString('ar-EG',{day:'numeric',month:'short',year:'numeric'});}html+='<a class="feed-card" href="'+esc(href)+'" target="_blank" rel="noopener"><strong>'+esc(titleEl?titleEl.textContent.trim():'موضوع صحي في المنتدى')+'</strong>'+(desc?'<p>'+esc(desc)+'</p>':'')+'<small>'+(authorEl?('بواسطة '+esc(authorEl.textContent.trim())+' · '):'')+esc(date||'عرض الموضوع')+'</small></a>';});box.innerHTML=html+'<div class="note">تم جلب '+parsed.entries.length+' مدخلاً من خلاصة القسم الصحي.</div>';}
    calcBMR(){var sex=this.$('#ntwSex').value,age=Number(this.$('#ntwAge').value),h=Number(this.$('#ntwBmrHeight').value),w=Number(this.$('#ntwBmrWeight').value),activity=Number(this.$('#ntwActivity').value),box=this.$('#ntwBmrResult');if(!(age>=18&&age<=100&&h>=100&&h<=230&&w>=25&&w<=300&&activity>=1.2&&activity<=1.9)){box.innerHTML='<div class="error">أدخل بيانات صحيحة للبالغين: العمر 18–100، والطول 100–230 سم، والوزن 25–300 كجم.</div>';return;}var bmr=10*w+6.25*h-5*age+(sex==='male'?5:-161),tdee=bmr*activity;box.innerHTML='<div class="result"><strong>معدل الأيض الأساسي التقديري: '+Math.round(bmr)+' سعرة/يوم</strong><br>الاحتياج اليومي التقريبي مع النشاط: '+Math.round(tdee)+' سعرة/يوم.<p>تقدير رياضي تقريبي بمعادلة Mifflin–St Jeor؛ لا يُعد خطة غذائية أو توصية علاجية.</p></div>';}
    calcWaistRatio(){var waist=Number(this.$('#ntwWaist').value),height=Number(this.$('#ntwWaistHeight').value),box=this.$('#ntwWaistResult');if(!(waist>=30&&waist<=200&&height>=100&&height<=230)){box.innerHTML='<div class="error">أدخل محيط خصر 30–200 سم وطولاً 100–230 سم.</div>';return;}var ratio=waist/height;box.innerHTML='<div class="result"><strong>النسبة: '+ratio.toFixed(2)+'</strong><p>أداة فرز عامة للنسبة بين محيط الخصر والطول وليست تشخيصاً؛ تفسيرها يعتمد على العمر والجنس والسياق الصحي.</p></div>';}
    calcWeightRange(){var h=Number(this.$('#ntwRangeHeight').value),box=this.$('#ntwRangeResult');if(!(h>=100&&h<=230)){box.innerHTML='<div class="error">أدخل طولاً بين 100 و230 سم.</div>';return;}var m=h/100,min=18.5*m*m,max=24.9*m*m;box.innerHTML='<div class="result"><strong>نطاق BMI المرجعي للبالغين لهذا الطول: '+min.toFixed(1)+' إلى '+max.toFixed(1)+' كجم</strong><p>هذا نطاق حسابي مرجعي فقط، وليس هدفاً شخصياً للوزن أو حكماً على الصحة.</p></div>';}
    renderFortune(){var date=this.$('#ntwFortuneDate');if(date)date.textContent=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});this.showHoroscope(this.zodiacForDate(new Date()).name);}
    zodiacForDate(d){var m=d.getMonth()+1,day=d.getDate();var ranges=[[[3,21],[4,19]],[[4,20],[5,20]],[[5,21],[6,20]],[[6,21],[7,22]],[[7,23],[8,22]],[[8,23],[9,22]],[[9,23],[10,22]],[[10,23],[11,21]],[[11,22],[12,21]],[[12,22],[1,19]],[[1,20],[2,18]],[[2,19],[3,20]]];for(var i=0;i<ZODIAC.length;i++){var a=ranges[i][0],b=ranges[i][1];var ok=i===9?((m===12&&day>=22)||(m===1&&day<=19)):((m===a[0]&&day>=a[1])||(m===b[0]&&day<=b[1]));if(ok)return ZODIAC[i];}return ZODIAC[0];}
    showHoroscope(name){var grid=this.$('#ntwHoroscopeGrid'),detail=this.$('#ntwHoroscopeDetail');if(!grid||!detail)return;var selected=ZODIAC.find(z=>z.name===name)||this.zodiacForDate(new Date()),data=HOROSCOPES[selected.name];grid.innerHTML=ZODIAC.map(z=>'<button type="button" class="zodiac-btn horoscope-card '+(selected.name===z.name?'active':'')+'" data-action="horoscope" data-zodiac="'+z.name+'"><b>'+z.symbol+'</b>'+z.name+'<small>'+z.element+'</small></button>').join('');var daySeed=Math.floor(Date.now()/86400000),lucky=(Number(data.number)+daySeed%9),dailyLine=DAILY[daySeed%DAILY.length];detail.innerHTML='<strong style="font-size:17px;color:#16673b">'+selected.symbol+' برج '+selected.name+'</strong><br><span style="color:#78917e">'+selected.from+' – '+selected.to+' · '+selected.element+'</span><div class="horoscope-detail-grid"><div class="stat"><span>الصورة العامة</span><strong style="font-size:12px">'+esc(data.general)+'</strong><p>'+esc(dailyLine)+'</p></div><div class="stat"><span>العمل والدراسة</span><strong style="font-size:12px">'+esc(data.work)+'</strong></div><div class="stat"><span>العلاقات والتواصل</span><strong style="font-size:12px">'+esc(data.relationships)+'</strong></div><div class="stat"><span>الطاقة والنصيحة</span><strong style="font-size:12px">'+esc(data.advice)+'</strong></div><div class="stat"><span>لون رمزي لليوم</span><strong>'+esc(data.color)+'</strong></div><div class="stat"><span>رقم رمزي للتسلية</span><strong>'+lucky+'</strong></div></div><small style="display:block;margin-top:9px;color:#8aa18f">قراءة اليوم · '+esc(new Date().toLocaleDateString('ar-EG'))+'</small>';}
    showZodiac(name){this.showHoroscope(name);}
    hijriText(date){try{return new Intl.DateTimeFormat('ar-EG-u-ca-islamic',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(date);}catch(e){try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(date);}catch(x){return 'غير متاح في هذا المتصفح';}}}
    updateClock(){var d=new Date(),c=this.$('#ntwClock'),g=this.$('#ntwGregorian'),h=this.$('#ntwHijri');if(c)c.textContent=d.toLocaleTimeString('ar-EG',{hour12:true});if(g)g.textContent=d.toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'});if(h)h.textContent=this.hijriText(d);}
    convertHijri(){var v=this.$('#ntwDateInput').value,out=this.$('#ntwHijriResult');if(!v){out.textContent='اختر التاريخ أولاً.';return;}var d=new Date(v+'T12:00:00');if(isNaN(d.getTime())){out.textContent='التاريخ المدخل غير صحيح.';return;}out.innerHTML='<strong>الميلادي:</strong> '+esc(d.toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'}))+'<br><strong>الهجري:</strong> '+esc(this.hijriText(d));}
    renderCalendar(){var grid=this.$('#ntwCalendar'),label=this.$('#ntwMonth');if(!grid||!label)return;var first=new Date(this.year,this.month,1),days=new Date(this.year,this.month+1,0).getDate();label.textContent=first.toLocaleDateString('ar-EG',{month:'long',year:'numeric'});var names=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];var html=names.map(n=>'<span>'+n+'</span>').join('');for(var i=0;i<first.getDay();i++)html+='<span></span>';var now=new Date();for(var day=1;day<=days;day++){var today=now.getFullYear()===this.year&&now.getMonth()===this.month&&now.getDate()===day;html+='<button type="button" class="'+(today?'today':'')+'" tabindex="0">'+day+'</button>';}grid.innerHTML=html;}
    moveMonth(n){this.month+=n;if(this.month<0){this.month=11;this.year--;}if(this.month>11){this.month=0;this.year++;}this.renderCalendar();}
    async loadActivities(){var box=this.$('#ntwActivitySlide');if(!box)return;try{var response=await fetch('https://nawasa-elbahr.yoo7.com/discover',{credentials:'include',cache:'no-store',headers:{'Accept':'text/html'}});if(!response.ok)throw new Error('HTTP '+response.status);var html=await response.text(),doc=new DOMParser().parseFromString(html,'text/html'),listItems=Array.from(doc.querySelectorAll('li')),items=[],seen={};listItems.forEach(li=>{var links=Array.from(li.querySelectorAll('a[href]'));var topic=links.find(a=>/\/t\d+(?:[-/?#]|$)/i.test(new URL(a.getAttribute('href'), 'https://nawasa-elbahr.yoo7.com').pathname));var member=links.find(a=>/\/u\d+(?:[-/?#]|$)/i.test(new URL(a.getAttribute('href'), 'https://nawasa-elbahr.yoo7.com').pathname));if(!topic&&!member)return;var target=topic||member;var href=new URL(target.getAttribute('href'),'https://nawasa-elbahr.yoo7.com');if(href.hostname!=='nawasa-elbahr.yoo7.com'||!/^https?:$/.test(href.protocol))return;var title=topic?String(topic.textContent||'').trim():'انضم عضو جديد إلى المنتدى';if(!title)title='نشاط جديد في المنتدى';var key=(topic?href.pathname:'member:'+href.pathname)+'|'+title;if(seen[key])return;seen[key]=true;var author=member?String(member.textContent||'').trim():'';if(topic&&member&&topic===member)author='';var text=String(li.textContent||'').replace(/\s+/g,' ').trim();var time=(text.match(/(?:^|\s)(\d{1,2}:\d{2})(?:\s|$)/)||[])[1]||'';var action=/انضم إلى المجتمع|انضم للمجتمع/.test(text)?'عضو جديد':/نشر الموضوع الجديد|موضوع جديد/.test(text)?'موضوع جديد':/ردّ في الموضوع|رد في الموضوع|رد جديد/.test(text)?'رد جديد':'نشاط المنتدى';var summary=text.replace(title,'').replace(author,'').replace(time,'').replace(/ردّ في الموضوع|رد في الموضوع|نشر الموضوع الجديد|انضم إلى المجتمع/g,'').replace(/\s+/g,' ').trim();if(summary.length>120)summary=summary.slice(0,117)+'…';items.push({title:title,href:href.href,author:author,action:action,time:time,summary:summary||'تابع آخر ما يكتبه أعضاء المنتدى ويشاركونه.'});});if(!items.length){var anchors=Array.from(doc.querySelectorAll('a[href*="/t"]'));anchors.forEach(a=>{var href=new URL(a.getAttribute('href'),'https://nawasa-elbahr.yoo7.com');if(!/^\/t\d+/.test(href.pathname)||seen[href.pathname])return;var title=String(a.textContent||'').trim();if(title.length<3)return;seen[href.pathname]=true;items.push({title:title,href:href.href,author:'',action:'مشاركة جديدة',time:'',summary:'آخر موضوع منشور في مجتمع نوسا البحر.'});});}if(!items.length)throw new Error('لم نعثر على عناصر نشاط قابلة للعرض.');this.activities=items.slice(0,36);this.activityIndex=0;this.renderActivity();}catch(e){box.innerHTML='<div class="activity-empty">تعذر جلب الأنشطة تلقائياً.<br><a href="https://nawasa-elbahr.yoo7.com/discover" target="_blank" rel="noopener" style="color:#167642;font-weight:900;text-decoration:underline">افتح صفحة جميع الأنشطة</a><br><small>'+esc(e.message||'تحقق من الاتصال')+'</small></div>';var dots=this.$('#ntwActivityDots');if(dots)dots.innerHTML='';}}
    toggleActivityPhone(){var hidden=this.hasAttribute('phone-hidden');this.toggleAttribute('phone-hidden',!hidden);var button=this.$('.phone-visibility');if(button){button.innerHTML=icon(hidden?'eye':'eyeOff');button.setAttribute('aria-pressed',hidden?'false':'true');button.setAttribute('aria-label',hidden?'إخفاء شاشة النشاطات':'إظهار شاشة النشاطات');button.title=hidden?'إخفاء شاشة النشاطات':'إظهار شاشة النشاطات';}}
    async loadActivityContent(url,item,reader,requestToken){
      if(!reader)return;
      try{
        var response=await fetch(url,{credentials:'include',cache:'no-store',headers:{'Accept':'text/html'}});
        if(!response.ok)throw new Error('تعذر تحميل الموضوع (HTTP '+response.status+')');
        var html=await response.text();
        var doc=new DOMParser().parseFromString(html,'text/html');
        if(this._activityDetailToken!==requestToken)return;
        var finalUrl=response.url||url;
        var topicHeading=doc.querySelector('.page-title,.main-head h1,h1#topic-title,h1')||null;
        var topicTitle=(topicHeading&&topicHeading.textContent||item.title||'موضوع من منتدى نوسا البحر').replace(/\s+/g,' ').trim();
        var bodies=[];
        ['.postbody','.nf-inner','.post-entry','.postmsg','.post-content'].some(function(selector){
          var found=Array.from(doc.querySelectorAll(selector));
          if(found.length){bodies=found;return true;}
          return false;
        });
        var cards=[];
        bodies.forEach(function(body,index){
          var wrapper=body.closest('.post,.nf-card,article,.post-container')||body.parentElement||body;
          var clone=body.cloneNode(true);
          clone.querySelectorAll('.signature,.sig-content,.post-signature,.nf-foot,.nf-side-actions,.nf-card-top,.nf-options,.rep-button,.i_icon_pm,.i_icon_email,.i_icon_quote,.i_icon_edit,.i_icon_delete,.i_icon_ip,.post-actions,.post-buttons,.post-tools,.quote-box,.nf-topic-user,.user-info,.user,.fa_like_div,.attachbox,.post-options,.blog_cal-border,.quickmod,.report,.share,.vote,.like,.edit,script,style,link,meta,form,input,button,select,textarea,canvas,svg,object,embed,iframe').forEach(function(node){node.remove();});
          clone.querySelectorAll('*').forEach(function(node){
            Array.from(node.attributes||[]).forEach(function(attr){
              var name=attr.name.toLowerCase(),value=attr.value||'';
              if(name.indexOf('on')===0||name==='srcdoc'||name==='formaction')node.removeAttribute(attr.name);
              else if(name==='style'&&/(?:position\s*:\s*fixed|z-index\s*:\s*\d{4,}|expression\s*\(|javascript\s*:)/i.test(value))node.removeAttribute('style');
            });
            if(node.tagName==='A'){
              var href=node.getAttribute('href')||'';
              try{var parsedLink=new URL(href,finalUrl);if(parsedLink.protocol==='http:'||parsedLink.protocol==='https:'){node.href=parsedLink.href;node.target='_blank';node.rel='noopener noreferrer';}else node.removeAttribute('href');}catch(e){node.removeAttribute('href');}
            }
            if(node.tagName==='IMG'){
              var imageSrc=node.getAttribute('src')||node.getAttribute('data-src')||node.getAttribute('data-original')||'';
              try{if(imageSrc&&!/^data:image\//i.test(imageSrc)){var parsedImage=new URL(imageSrc,finalUrl);if(parsedImage.protocol==='http:'||parsedImage.protocol==='https:')node.src=parsedImage.href;else node.removeAttribute('src');}else if(imageSrc)node.src=imageSrc;else node.removeAttribute('src');}catch(e){node.removeAttribute('src');}
              node.removeAttribute('srcset');node.loading='lazy';node.style.maxWidth='100%';node.style.height='auto';
            }
          });
          var textContent=(clone.textContent||'').replace(/\s+/g,' ').trim();
          if(!textContent&&!clone.querySelector('img'))return;
          var authorNode=null;
          ['.username','.nf-topic-user a','.postprofile .username','.post-author','h4.username','.author a[href*="/u"]','a[href*="/u"]'].some(function(selector){var candidate=wrapper.querySelector(selector);if(candidate&&candidate.textContent.trim()){authorNode=candidate;return true;}return false;});
          var dateNode=null;
          ['.post-date','time','.date','.post-time'].some(function(selector){var candidate=wrapper.querySelector(selector);if(candidate&&candidate.textContent.trim()){dateNode=candidate;return true;}return false;});
          var author=authorNode?(authorNode.textContent||'').replace(/\s+/g,' ').trim():'';
          var date=dateNode?(dateNode.getAttribute('datetime')||dateNode.textContent||'').replace(/\s+/g,' ').trim():'';
          cards.push('<article class="activity-topic-post"><header class="activity-topic-post-head"><span class="activity-topic-post-author">'+(author?esc(author):'مشاركة من المنتدى')+'</span>'+(date?'<time class="activity-topic-post-time">'+esc(date)+'</time>':'')+'</header><div class="activity-topic-post-body">'+clone.innerHTML+'</div></article>');
        });
        if(this._activityDetailToken!==requestToken)return;
        if(!cards.length){
          reader.innerHTML='<div class="activity-content-empty">تم فتح رابط النشاط، لكن لم يتم العثور على منطقة محتوى المشاركة في قالب الموضوع.<br>يمكنك فتح الموضوع الأصلي من زر الرابط أعلى النافذة.</div>';
          return;
        }
        reader.innerHTML='<div class="activity-topic-page"><h2 class="activity-topic-title">'+esc(topicTitle)+'</h2><div class="activity-topic-posts">'+cards.join('')+'</div></div>';
      }catch(error){
        if(this._activityDetailToken!==requestToken)return;
        reader.innerHTML='<div class="activity-content-empty">تعذر استخراج محتوى الموضوع الآن.<br><small>'+esc(error&&error.message||'تحقق من الاتصال أو صلاحية الجلسة')+'</small><br>يمكنك فتح الموضوع الأصلي من زر الرابط أعلى النافذة.</div>';
      }
    }
    openActivityDetail(index){
      var item=this.activities[index];if(!item)return;
      var url;try{url=new URL(item.href,'https://nawasa-elbahr.yoo7.com/');}catch(e){return;}
      if((url.protocol!=='https:'&&url.protocol!=='http:')||url.hostname!=='nawasa-elbahr.yoo7.com')return;
      var title=this.$('#ntwActivityDetailTitle'),meta=this.$('#ntwActivityDetailMeta'),external=this.$('#ntwActivityDetailExternal'),reader=this.$('#ntwActivityDetailFrame'),overlay=this.$('.activity-detail-scrim');
      if(title)title.textContent=item.title||'نشاط منتدى نوسا البحر';
      if(meta)meta.textContent=[item.action,item.author,item.time].filter(Boolean).join(' · ')||'محتوى الموضوع فقط';
      if(external)external.href=url.href;
      var token=this._activityDetailToken=(this._activityDetailToken||0)+1;
      if(reader)reader.innerHTML='<div class="activity-content-loading">جارٍ استخراج نص الموضوع وصوره وتنسيقه…</div>';
      overlay.classList.add('show');overlay.setAttribute('aria-hidden','false');
      this.lastActivityUrl=url.href;
      this.loadActivityContent(url.href,item,reader,token);
    }
    closeActivityDetail(){
      var overlay=this.$('.activity-detail-scrim'),reader=this.$('#ntwActivityDetailFrame');
      this._activityDetailToken=(this._activityDetailToken||0)+1;
      if(overlay){overlay.classList.remove('show');overlay.setAttribute('aria-hidden','true');}
      if(reader)reader.innerHTML='';
    }
    renderActivity(){var box=this.$('#ntwActivitySlide'),dots=this.$('#ntwActivityDots');if(!box||!this.activities.length)return;var item=this.activities[this.activityIndex%this.activities.length];box.classList.remove('slide-in');void box.offsetWidth;box.classList.add('slide-in');box.innerHTML='<div class="phone-kicker"><span class="phone-chip">'+esc(item.action)+'</span><span>'+(this.activityIndex+1)+' / '+this.activities.length+'</span></div><button class="phone-activity-title" type="button" data-action="activity-open" data-index="'+this.activityIndex+'">'+esc(item.title)+'</button><div class="phone-summary">'+esc(item.summary)+'</div><div class="phone-meta">'+(item.author?'<span>العضو: <strong>'+esc(item.author)+'</strong></span>':'')+(item.time?'<span><strong>'+esc(item.time)+'</strong></span>':'')+'<span>من منتدى نوسا البحر</span></div>';if(dots){var total=Math.min(this.activities.length,8),start=Math.max(0,Math.min(this.activityIndex-3,this.activities.length-total));dots.innerHTML=Array.from({length:total},(_,i)=>{var idx=start+i;return '<button class="phone-dot '+(idx===this.activityIndex?'active':'')+'" type="button" data-action="activity-goto" data-index="'+idx+'" aria-label="النشاط '+(idx+1)+'"></button>';}).join('');}}
    nextActivity(){if(!this.activities.length)return;this.activityIndex=(this.activityIndex+1)%this.activities.length;this.renderActivity();}
    prevActivity(){if(!this.activities.length)return;this.activityIndex=(this.activityIndex-1+this.activities.length)%this.activities.length;this.renderActivity();}
    async geocode(city){var q=String(city||'').trim();if(!q||q==='نوسا البحر')return {name:'نوسا البحر، الدقهلية، مصر',latitude:30.8417,longitude:31.2889,country:'مصر'};var r=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(q)+'&count=1&language=ar&format=json');if(!r.ok)throw new Error('تعذر الاتصال بخدمة تحديد المدينة.');var j=await r.json();if(!j.results||!j.results.length)throw new Error('لم نعثر على المدينة. جرّب كتابة اسم أقرب مدينة.');return j.results[0];}
    weatherText(code){var m={0:'سماء صافية',1:'صحو غالباً',2:'غائم جزئياً',3:'غائم',45:'ضباب',48:'ضباب متجمد',51:'رذاذ خفيف',53:'رذاذ متوسط',55:'رذاذ كثيف',61:'مطر خفيف',63:'مطر متوسط',65:'مطر غزير',71:'ثلوج خفيفة',73:'ثلوج متوسطة',75:'ثلوج غزيرة',80:'زخات مطر خفيفة',81:'زخات مطر',82:'زخات مطر قوية',95:'عواصف رعدية',96:'عاصفة مع برد',99:'عاصفة قوية'};return m[code]||'حالة جوية متغيرة';}
    async loadWeatherAt(lat,lon,place){var box=this.$('#ntwWeatherResult');if(!box)return;box.innerHTML='<div class="loading">جارٍ جلب بيانات الطقس...</div>';try{var url='https://api.open-meteo.com/v1/forecast?latitude='+lat+'&longitude='+lon+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&forecast_days=5&timezone=auto';var r=await fetch(url);if(!r.ok)throw new Error('خدمة الطقس غير متاحة حالياً.');var j=await r.json(),c=j.current||{},d=j.daily||{};var stats=[['الموقع',place],['درجة الحرارة',c.temperature_2m+'°'],['المحسوسة',c.apparent_temperature+'°'],['الحالة',this.weatherText(c.weather_code)],['الرطوبة',c.relative_humidity_2m+'%'],['سرعة الرياح',c.wind_speed_10m+' كم/س'],['الأمطار',c.precipitation+' مم'],['الشروق',d.sunrise&&d.sunrise[0]?d.sunrise[0].slice(11,16):'—'],['الغروب',d.sunset&&d.sunset[0]?d.sunset[0].slice(11,16):'—']];var html='<div class="stats">'+stats.map(x=>'<div class="stat"><span>'+esc(x[0])+'</span><strong>'+esc(x[1])+'</strong></div>').join('')+'</div><h3 style="margin-top:16px">توقعات الأيام الخمسة</h3><div class="stats">';(d.time||[]).forEach((day,i)=>{html+='<div class="stat"><span>'+esc(new Date(day+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'short'}))+'</span><strong>'+esc(this.weatherText(d.weather_code[i]))+'</strong><p>العظمى '+esc(d.temperature_2m_max[i])+'° · الصغرى '+esc(d.temperature_2m_min[i])+'°</p></div>';});html+='</div><div class="note">آخر تحديث: '+esc(new Date(c.time||Date.now()).toLocaleString('ar-EG'))+' · المصدر: Open-Meteo</div>';box.innerHTML=html;}catch(e){box.innerHTML='<div class="error">'+esc(e.message)+'</div>';}}
    async loadWeather(){var c=this.$('#ntwCity');try{var p=await this.geocode(c?c.value:'');this.loadWeatherAt(p.latitude,p.longitude,[p.name,p.admin1,p.country].filter(Boolean).join('، '));}catch(e){this.$('#ntwWeatherResult').innerHTML='<div class="error">'+esc(e.message)+'</div>';}}
    async prayerAt(lat,lon,place,city,country){
      var box=this.$('#ntwPrayerResult');if(!box)return;
      box.innerHTML='<div class="loading">جارٍ جلب مواقيت الصلاة حسب توقيت المكان...</div>';
      try{
        lat=Number(lat);lon=Number(lon);
        if(!isFinite(lat)||!isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)throw new Error('إحداثيات الموقع غير صحيحة. أدخل اسم مدينة صالحاً أو اسمح بتحديد موقعك.');
        var today=dateParts(new Date()),stamp=Math.floor(Date.now()/1000),base='https://api.aladhan.com/v1',query='latitude='+encodeURIComponent(lat)+'&longitude='+encodeURIComponent(lon)+'&method=5&school=0';
        var endpoints=[base+'/timings/'+today+'?'+query,base+'/timings/'+stamp+'?'+query];
        if(city&&String(city).trim()&&String(city).trim()!=='نوسا البحر'){
          endpoints.push(base+'/timingsByCity/'+today+'?city='+encodeURIComponent(city)+'&country='+encodeURIComponent(country||'Egypt')+'&method=5&school=0');
        }
        var data=null,lastError=null;
        for(var i=0;i<endpoints.length;i++){
          var controller=new AbortController(),timer=setTimeout(function(c){return function(){c.abort();};}(controller),12000);
          try{
            var response=await fetch(endpoints[i],{method:'GET',mode:'cors',cache:'no-store',headers:{'Accept':'application/json'},signal:controller.signal});
            if(!response.ok)throw new Error('خادم المواقيت أعاد HTTP '+response.status);
            var payload=await response.json();
            if(Number(payload.code)!==200||!payload.data||!payload.data.timings)throw new Error(payload.status||'استجابة مواقيت الصلاة غير مكتملة.');
            var t=payload.data.timings,keys=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];
            if(!keys.every(function(k){return t[k]&&String(t[k]).match(/^\d{1,2}:\d{2}/);}))throw new Error('لم تصل جميع مواقيت الصلاة المطلوبة.');
            data=payload.data;break;
          }catch(err){lastError=err;}
          finally{clearTimeout(timer);}
        }
        if(!data)throw new Error('تعذّر جلب المواقيت من خدمة الحساب حالياً. تحقق من الاتصال أو جرّب تحديد موقعك، ثم أعد المحاولة. '+(lastError&&lastError.name==='AbortError'?'انتهت مهلة الاتصال.':lastError&&lastError.message?lastError.message:''));
        var x=data.timings,items=[['الفجر',x.Fajr],['الشروق',x.Sunrise],['الظهر',x.Dhuhr],['العصر',x.Asr],['المغرب',x.Maghrib],['العشاء',x.Isha]],meta=data.meta||{},date=data.date||{};
        box.innerHTML='<p>'+esc(place||meta.timezone||'الموقع المحدد')+' · '+esc(date.readable||today)+'</p><div class="stats">'+items.map(function(v){return '<div class="stat"><span>'+v[0]+'</span><strong>'+esc(String(v[1]).slice(0,5))+'</strong></div>';}).join('')+'</div><div class="note">طريقة الحساب: الهيئة المصرية العامة للمساحة (AlAdhan، الطريقة 5). المنطقة الزمنية: '+esc(meta.timezone||'حسب الموقع').replace(/[<>]/g,'')+'. قد تختلف الأوقات دقائق قليلة عن التقويم الرسمي المحلي. <a href="https://aladhan.com/prayer-times-api" target="_blank" rel="noopener" style="color:#167642;font-weight:900;text-decoration:underline">تفاصيل مصدر المواقيت</a></div>';
      }catch(e){box.innerHTML='<div class="error">'+esc(e.message||'حدث خطأ أثناء جلب المواقيت.')+'</div>'+(place?'<p class="note">الموقع المحدد: '+esc(place)+'</p>':'');}
    }
    async loadPrayer(){
      var c=this.$('#ntwPrayerCity'),box=this.$('#ntwPrayerResult');
      try{
        var p=await this.geocode(c?c.value:'');
        if(!p||!isFinite(Number(p.latitude))||!isFinite(Number(p.longitude)))throw new Error('لم يتم تحديد إحداثيات المدينة. اكتب اسم مدينة أوضح.');
        this.prayerAt(p.latitude,p.longitude,[p.name,p.admin1,p.country].filter(Boolean).join('، '),p.name,p.country);
      }catch(e){if(box)box.innerHTML='<div class="error">'+esc(e.message)+'</div>'+(c&&c.value?'<p class="note">جرّب اسم المدينة باللغة العربية أو الإنجليزية، أو استخدم زر «موقعي».</p>':'');}
    }
    useLocation(kind){var box=this.$(kind==='weather'?'#ntwWeatherResult':'#ntwPrayerResult');if(!navigator.geolocation){box.innerHTML='<div class="error">المتصفح لا يدعم تحديد الموقع. أدخل المدينة يدوياً.</div>';return;}box.innerHTML='<div class="loading">بانتظار إذن تحديد الموقع...</div>';navigator.geolocation.getCurrentPosition(pos=>{var a=pos.coords.latitude,b=pos.coords.longitude;if(kind==='weather')this.loadWeatherAt(a,b,'موقع الجهاز');else this.prayerAt(a,b,'موقع الجهاز');},err=>{box.innerHTML='<div class="error">تعذر تحديد الموقع أو لم يُسمح بالوصول إليه. أدخل المدينة يدوياً. ('+esc(err.message)+')</div>';},{enableHighAccuracy:false,timeout:12000,maximumAge:300000});}
    calcBMI(){var h=Number(this.$('#ntwHeight').value),w=Number(this.$('#ntwWeight').value),box=this.$('#ntwBMIResult');if(!(h>=50&&h<=250&&w>=10&&w<=350)){box.innerHTML='<div class="error">أدخل طولاً بين 50 و250 سم ووزناً بين 10 و350 كجم.</div>';return;}var bmi=w/Math.pow(h/100,2),label=bmi<18.5?'أقل من النطاق المرجعي المعتاد للبالغين':bmi<25?'ضمن النطاق المرجعي المعتاد للبالغين':bmi<30?'أعلى من النطاق المرجعي المعتاد للبالغين':'مرتفع وفق تصنيف BMI للبالغين';box.innerHTML='<div class="result"><strong style="font-size:22px;color:#137642">'+bmi.toFixed(1)+'</strong><br>'+label+'<p>مؤشر كتلة الجسم أداة فرز تقريبية ولا يشخّص حالة صحية بمفرده.</p></div>';}
    zodiacForDate(d){var m=d.getMonth()+1,day=d.getDate();var ranges=[[[3,21],[4,19]],[[4,20],[5,20]],[[5,21],[6,20]],[[6,21],[7,22]],[[7,23],[8,22]],[[8,23],[9,22]],[[9,23],[10,22]],[[10,23],[11,21]],[[11,22],[12,21]],[[12,22],[1,19]],[[1,20],[2,18]],[[2,19],[3,20]]];for(var i=0;i<ZODIAC.length;i++){var a=ranges[i][0],b=ranges[i][1];var ok=i===9?((m===12&&day>=22)||(m===1&&day<=19)):((m===a[0]&&day>=a[1])||(m===b[0]&&day<=b[1]));if(ok)return ZODIAC[i];}return ZODIAC[0];}
    initCalc(){var keys=[['AC','op'],['DEL','op'],['(','op'],[')','op'],['÷','op'],['sin(','op'],['cos(','op'],['tan(','op'],['sqrt(','op'],['^','op'],['7',''],['8',''],['9',''],['×','op'],['!','op'],['4',''],['5',''],['6',''],['−','op'],['%','op'],['1',''],['2',''],['3',''],['+','op'],['pi','op'],['0',''],['.',''],['e','op'],['log(','op'],['ln(','op'],['asin(','op'],['acos(','op'],['atan(','op'],['abs(','op'],['=','eq']];this.$('#ntwCalcKeys').innerHTML=keys.map(k=>'<button type="button" class="'+k[1]+'" data-action="calc" data-key="'+k[0]+'">'+k[0]+'</button>').join('');}
    tokenize(s){s=String(s).replace(/π/g,'pi').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/√/g,'sqrt').replace(/,/g,'.');var re=/\s*([0-9]*\.?[0-9]+(?:e[+-]?[0-9]+)?|pi|[a-zA-Z]+|[()+\-*/^%!])/gy,out=[],i=0;while(i<s.length){re.lastIndex=i;var m=re.exec(s);if(!m)throw new Error('صيغة غير مفهومة قرب: '+s.slice(i,i+8));out.push(m[1]);i=re.lastIndex;}return out;}
    evaluate(s,xValue){var t=this.tokenize(s),p=0,self=this;function peek(){return t[p];}function eat(){return t[p++];}function fact(n){if(n<0||n>170||Math.floor(n)!==n)throw new Error('العامل ! للأعداد الصحيحة من 0 إلى 170');var r=1;for(var i=2;i<=n;i++)r*=i;return r;}function primary(){var token=peek();if(token==='+'||token==='-'){eat();var unary=primary();return token==='-'?-unary:unary;}if(token==='('){eat();var inside=expr();if(eat()!==')')throw new Error('قوس غير مغلق');return inside;}if(!token)throw new Error('أكمل العملية');if(/^\d/.test(token)){eat();return Number(token);}if(/^[a-z]+$/i.test(token)){eat();var n=token.toLowerCase();if(n==='pi')return Math.PI;if(n==='e')return Math.E;if(n==='x')return Number(xValue||0);if(peek()==='('){eat();var a=expr();if(eat()!==')')throw new Error('قوس غير مغلق');var f={sin:v=>Math.sin(self.angle==='DEG'?v*Math.PI/180:v),cos:v=>Math.cos(self.angle==='DEG'?v*Math.PI/180:v),tan:v=>Math.tan(self.angle==='DEG'?v*Math.PI/180:v),asin:v=>self.angle==='DEG'?Math.asin(v)*180/Math.PI:Math.asin(v),acos:v=>self.angle==='DEG'?Math.acos(v)*180/Math.PI:Math.acos(v),atan:v=>self.angle==='DEG'?Math.atan(v)*180/Math.PI:Math.atan(v),sqrt:Math.sqrt,log:Math.log10,ln:Math.log,abs:Math.abs,exp:Math.exp,floor:Math.floor,ceil:Math.ceil,round:Math.round,sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh};if(!f[n])throw new Error('دالة غير مدعومة: '+n);return f[n](a);}throw new Error('استخدم الدالة مع أقواس');}throw new Error('قيمة غير صالحة');}function postfix(){var v=primary();while(peek()==='!'||peek()==='%'){var op=eat();v=op==='!'?fact(v):v/100;}return v;}function power(){var v=postfix();if(peek()==='^'){eat();v=Math.pow(v,power());}return v;}function term(){var v=power();while(peek()==='*'||peek()==='/'){var op=eat(),w=power();v=op==='*'?v*w:v/w;}return v;}function expr(){var v=term();while(peek()==='+'||peek()==='-'){var op=eat(),w=term();v=op==='+'?v+w:v-w;}return v;}var result=expr();if(p<t.length)throw new Error('رمز زائد: '+t[p]);if(!isFinite(result))throw new Error('نتيجة غير معرفة عند هذه القيمة');return result;}
    calcKey(k){var d=this.$('#ntwCalcDisplay');if(!d)return;if(k==='AC'){d.value='0';return;}if(k==='DEL'){d.value=d.value.length>1?d.value.slice(0,-1):'0';return;}if(k==='='){try{d.value=String(Number(this.evaluate(d.value).toPrecision(12)));}catch(e){d.value='خطأ: '+e.message;}return;}if(d.value==='0'||d.value.indexOf('خطأ:')===0)d.value='';d.value+=k;}
    showCalcTab(tab){this.shadowRoot.querySelectorAll('[data-calc-pane]').forEach(p=>p.hidden=p.getAttribute('data-calc-pane')!==tab);this.shadowRoot.querySelectorAll('.calc-tab[data-tab]').forEach(b=>b.classList.toggle('active',b.getAttribute('data-tab')===tab));if(tab==='graph')this.drawCalcGraph();}
    getCalcExpression(){var el=this.$('#ntwGraphExpr');var raw=el?String(el.value||'').trim():'';if(!raw)throw new Error('أدخل الدالة أو المعادلة أولاً.');var parts=raw.split('=');if(parts.length>2)throw new Error('اكتب علامة مساواة واحدة فقط.');raw=raw.replace(/^y\s*=\s*/i,'');parts=raw.split('=');if(parts.length>2)throw new Error('اكتب علامة مساواة واحدة فقط.');if(parts.length===2)return '('+parts[0]+')-('+parts[1]+')';return raw;}
    getGraphRange(){var min=Number(this.$('#ntwXMin').value),max=Number(this.$('#ntwXMax').value);if(!isFinite(min)||!isFinite(max)||min>=max||max-min>100000)throw new Error('تحقق من المجال: يجب أن تكون النهاية الكبرى أكبر من الصغرى وبمدى معقول.');return {min:min,max:max};}
    drawCalcGraph(){var canvas=this.$('#ntwGraph'),result=this.$('#ntwGraphResult');if(!canvas)return;try{var expr=this.getCalcExpression(),range=this.getGraphRange(),rect=canvas.getBoundingClientRect(),width=Math.max(300,Math.round(rect.width)),height=Math.max(210,Math.round(rect.height)),ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);var ctx=canvas.getContext('2d');ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,width,height);var pad={l:42,r:12,t:14,b:28},plotW=width-pad.l-pad.r,plotH=height-pad.t-pad.b,N=700,vals=[],yMin=Infinity,yMax=-Infinity;for(var i=0;i<=N;i++){var x=range.min+(range.max-range.min)*i/N,y;try{y=this.evaluate(expr,x);}catch(e){y=NaN;}if(isFinite(y)&&Math.abs(y)<1e9){vals.push({x:x,y:y});yMin=Math.min(yMin,y);yMax=Math.max(yMax,y);}else vals.push({x:x,y:NaN});}if(!isFinite(yMin)||!isFinite(yMax))throw new Error('لا توجد قيم حقيقية قابلة للرسم في هذا المجال.');if(Math.abs(yMax-yMin)<1e-9){yMin-=1;yMax+=1;}var span=yMax-yMin;yMin-=span*.08;yMax+=span*.08;var X=x=>pad.l+(x-range.min)/(range.max-range.min)*plotW,Y=y=>pad.t+(yMax-y)/(yMax-yMin)*plotH;ctx.lineWidth=1;ctx.strokeStyle='#e4f0e7';ctx.fillStyle='#6b9276';ctx.font='9px Tahoma,Arial';for(var g=0;g<=10;g++){var gx=pad.l+plotW*g/10;ctx.beginPath();ctx.moveTo(gx,pad.t);ctx.lineTo(gx,pad.t+plotH);ctx.stroke();var gy=pad.t+plotH*g/8;ctx.beginPath();ctx.moveTo(pad.l,gy);ctx.lineTo(pad.l+plotW,gy);ctx.stroke();}if(range.min<=0&&range.max>=0){ctx.strokeStyle='#79a989';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(X(0),pad.t);ctx.lineTo(X(0),pad.t+plotH);ctx.stroke();}if(yMin<=0&&yMax>=0){ctx.strokeStyle='#79a989';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(pad.l,Y(0));ctx.lineTo(pad.l+plotW,Y(0));ctx.stroke();}ctx.fillStyle='#6b9276';ctx.fillText(range.min.toFixed(2),pad.l,pad.t+plotH+17);ctx.fillText(range.max.toFixed(2),pad.l+plotW-38,pad.t+plotH+17);ctx.beginPath();ctx.lineWidth=2.6;ctx.strokeStyle='#16834a';var started=false,lastY=null;vals.forEach(v=>{if(!isFinite(v.y)||v.y<yMin-span*3||v.y>yMax+span*3){started=false;lastY=null;return;}var px=X(v.x),py=Y(v.y);if(!started||lastY!==null&&Math.abs(py-lastY)>plotH*.75){ctx.moveTo(px,py);started=true;}else ctx.lineTo(px,py);lastY=py;});ctx.stroke();if(result)result.textContent='تم رسم '+(this.$('#ntwGraphExpr').value||'الدالة')+' ضمن المجال ['+range.min+', '+range.max+']. القيم الرأسية مضبوطة تلقائياً وفق بيانات المنحنى.';}catch(e){if(result)result.textContent=e.message;}}
    solveCalcEquation(){var result=this.$('#ntwGraphResult');try{var expr=this.getCalcExpression(),range=this.getGraphRange(),lo=range.min,hi=range.max,steps=1200,roots=[],lastX=lo,lastY=this.evaluate(expr,lo);function addRoot(x){if(!isFinite(x)||x<lo-1e-7||x>hi+1e-7)return;if(!roots.some(r=>Math.abs(r-x)<1e-5))roots.push(x);}if(Math.abs(lastY)<1e-7)addRoot(lastX);for(var i=1;i<=steps;i++){var x=lo+(hi-lo)*i/steps,y;try{y=this.evaluate(expr,x);}catch(e){y=NaN;}if(isFinite(y)&&Math.abs(y)<1e-7)addRoot(x);if(isFinite(lastY)&&isFinite(y)&&lastY*y<0){var a=lastX,b=x,fa=lastY;for(var k=0;k<70;k++){var m=(a+b)/2,fm=this.evaluate(expr,m);if(Math.abs(fm)<1e-12){a=b=m;break;}if(fa*fm<=0)b=m;else{a=m;fa=fm;}}addRoot((a+b)/2);}lastX=x;lastY=y;}for(var seed=0;seed<=30;seed++){var x0=lo+(hi-lo)*seed/30;for(var it=0;it<35;it++){var f;try{f=this.evaluate(expr,x0);}catch(e){break;}if(Math.abs(f)<1e-8){addRoot(x0);break;}var h=Math.max(1e-6,Math.abs(x0)*1e-6),fp,fm;try{fp=this.evaluate(expr,x0+h);fm=this.evaluate(expr,x0-h);}catch(e){break;}var der=(fp-fm)/(2*h);if(!isFinite(der)||Math.abs(der)<1e-12)break;var next=x0-f/der;if(!isFinite(next)||next<lo-1||next>hi+1)break;if(Math.abs(next-x0)<1e-11){x0=next; if(Math.abs(this.evaluate(expr,x0))<1e-7)addRoot(x0);break;}x0=next;}}roots.sort((a,b)=>a-b);if(!roots.length){result.textContent='لم يُعثر على جذر حقيقي ضمن المجال المحدد. جرّب توسيع المجال أو التحقق من المعادلة.';return;}this.drawCalcGraph();result.innerHTML='<strong>الجذور الحقيقية التقريبية:</strong><br>'+roots.map((r,i)=>'x'+(roots.length>1?'₍'+(i+1)+'₎':'')+' ≈ <b>'+r.toPrecision(10)+'</b>').join('<br>')+'<br><small>تم استخدام البحث عن تغير الإشارة وطريقة نيوتن العددية.</small>';}catch(e){if(result)result.textContent=e.message;}}
    initCalc(){var keys=[['AC','op'],['DEL','op'],['(','op'],[')','op'],['÷','op'],['sin(','op'],['cos(','op'],['tan(','op'],['sqrt(','op'],['^','op'],['7',''],['8',''],['9',''],['×','op'],['!','op'],['4',''],['5',''],['6',''],['−','op'],['%','op'],['1',''],['2',''],['3',''],['+','op'],['pi','op'],['0',''],['.',''],['e','op'],['log(','op'],['ln(','op'],['asin(','op'],['acos(','op'],['atan(','op'],['abs(','op'],['=','eq']];var keysBox=this.$('#ntwCalcKeys');if(keysBox)keysBox.innerHTML=keys.map(k=>'<button type="button" class="'+k[1]+'" data-action="calc" data-key="'+k[0]+'">'+k[0]+'</button>').join('');}
    renderPerimeterFields(shape){var box=this.$('#ntwShapeFields');if(!box)return;var fields={circle:[['r','نصف القطر']],square:[['a','طول الضلع']],rectangle:[['w','الطول'],['h','العرض']],triangle:[['a','الضلع الأول'],['b','الضلع الثاني'],['c','الضلع الثالث']],rhombus:[['a','طول الضلع']],parallelogram:[['a','الضلع الأول'],['b','الضلع الثاني']],trapezoid:[['a','القاعدة الأولى'],['b','القاعدة الثانية'],['c','الضلع الثالث'],['d','الضلع الرابع']],regular:[['n','عدد الأضلاع'],['s','طول الضلع']],polygon:[['sides','أطوال الأضلاع مفصولة بفواصل']],ellipse:[['a','نصف المحور الأكبر'],['b','نصف المحور الأصغر']]};box.innerHTML=(fields[shape]||fields.circle).map(f=>'<div><label class="field-label" for="ntwPer_'+f[0]+'">'+f[1]+'</label><input class="input" id="ntwPer_'+f[0]+'" type="'+(f[0]==='sides'?'text':'number')+'" '+(f[0]==='sides'?'placeholder="مثال: 5, 6, 4, 7"':'min="0" step="any" placeholder="أدخل القيمة"')+'/></div>').join('');var out=this.$('#ntwPerimeterResult');if(out)out.textContent='أدخل الأبعاد ثم اضغط «احسب المحيط».';}
    calcPerimeter(){var shape=this.$('#ntwShape').value,out=this.$('#ntwPerimeterResult'),get=id=>Number((this.$('#ntwPer_'+id)||{}).value),need=ids=>ids.map(get),v=[],per=NaN,formula='';try{if(shape==='circle'){v=need(['r']);if(v[0]<=0)throw new Error('أدخل نصف قطر موجباً.');per=2*Math.PI*v[0];formula='محيط الدائرة = 2 × π × نصف القطر';}else if(shape==='square'){v=need(['a']);per=4*v[0];formula='المحيط = 4 × الضلع';}else if(shape==='rectangle'){v=need(['w','h']);per=2*(v[0]+v[1]);formula='المحيط = 2 × (الطول + العرض)';}else if(shape==='triangle'){v=need(['a','b','c']);if(v.some(x=>x<=0)||v[0]+v[1]<=v[2]||v[0]+v[2]<=v[1]||v[1]+v[2]<=v[0])throw new Error('تحقق من أطوال المثلث؛ يجب أن يساوي مجموع أي ضلعين أكثر من الضلع الثالث.');per=v.reduce((a,b)=>a+b,0);formula='المحيط = مجموع الأضلاع الثلاثة';}else if(shape==='rhombus'){v=need(['a']);per=4*v[0];formula='محيط المعين = 4 × طول الضلع';}else if(shape==='parallelogram'){v=need(['a','b']);per=2*(v[0]+v[1]);formula='المحيط = 2 × (الضلع الأول + الضلع المجاور)';}else if(shape==='trapezoid'){v=need(['a','b','c','d']);per=v.reduce((a,b)=>a+b,0);formula='المحيط = مجموع الأضلاع الأربعة';}else if(shape==='regular'){v=need(['n','s']);if(v[0]<3||Math.floor(v[0])!==v[0]||v[1]<=0)throw new Error('المضلع المنتظم يحتاج 3 أضلاع أو أكثر وطول ضلع موجب.');per=v[0]*v[1];formula='المحيط = عدد الأضلاع × طول الضلع';}else if(shape==='polygon'){var raw=String(this.$('#ntwPer_sides').value||'').trim(),sides=raw.split(/[،,;\s]+/).filter(Boolean).map(Number);if(sides.length<3||sides.some(x=>!isFinite(x)||x<=0))throw new Error('أدخل ثلاثة أطوال موجبة على الأقل، مفصولة بفواصل.');per=sides.reduce((a,b)=>a+b,0);formula='المحيط = مجموع أطوال جميع الأضلاع المدخلة';}else if(shape==='ellipse'){v=need(['a','b']);if(v[0]<=0||v[1]<=0)throw new Error('أدخل نصفَي محور موجبين.');var a=v[0],b=v[1];per=Math.PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b)));formula='تقريب رامانوجان لمحيط القطع الناقص';}if(v.some(x=>!isFinite(x)||x<=0))throw new Error('يجب أن تكون جميع الأبعاد أرقاماً موجبة.');if(!isFinite(per)||per<=0)throw new Error('تأكد من إدخال قيم موجبة وصحيحة.');out.innerHTML='<strong style="font-size:19px;color:#167642">'+per.toFixed(6).replace(/0+$/,'').replace(/\.$/,'')+'</strong><br>'+esc(formula)+'<br><small>وحدة المحيط هي وحدة الأطوال التي أدخلتها.</small>';}catch(e){out.textContent=e.message;}}
  }
  if(window.customElements)customElements.define(TAG,NawasaTools);
})();
