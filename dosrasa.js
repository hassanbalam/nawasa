(function(){
'use strict';

var CFG = {
  origin: 'https://nawasa-elbahr.yoo7.com',
  cacheKey: 'nawasa_cultural_forum_v4',
  pendingKey: 'nawasa_pending_v4',
  pendingTTL: 60 * 60 * 1000,
  ttl: 5 * 60 * 1000,
  timeout: 18000,
  exclude: []
};

var S = { user: null, checked: false };

function $(id){ return document.getElementById(id); }
function esc(s){ if(s==null) return ''; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;'); }
function clean(h){ var d=document.createElement('div'); d.innerHTML=h||''; return (d.textContent||'').replace(/\s+/g,' ').trim(); }
function abs(u){ if(!u) return ''; if(/^https?:/i.test(u)) return u; if(u.indexOf('//')===0) return 'https:'+u; return CFG.origin + (u.charAt(0)==='/' ? u : '/'+u); }
function toast(m,t){ var w=$('toasts'); if(!w) return; var e=document.createElement('div'); e.className='toast '+(t||''); var ic=t==='success'?'fa-circle-check':t==='error'?'fa-circle-xmark':t==='warning'?'fa-triangle-exclamation':'fa-circle-info'; e.innerHTML='<i class="fa-solid '+ic+'"></i><span>'+esc(m)+'</span>'; w.appendChild(e); setTimeout(function(){e.style.opacity=0;setTimeout(function(){e.remove();},250);},4000); }

function showForumSuccessBanner(title, message, kind){
  var old = document.getElementById('forumSuccessBanner'); if(old) old.remove();
  var isWarn = kind === 'warning';
  var bg = isWarn ? 'linear-gradient(135deg,#b85c00,#8a4500)' : 'linear-gradient(135deg,#1b5e20,#0a4f0a)';
  var br = isWarn ? '#ff9800' : '#4caf50';
  var ico = isWarn ? 'fa-triangle-exclamation' : 'fa-check';
  var txt = isWarn ? '#ffe0b2' : '#c8e6c9';
  var b = document.createElement('div');
  b.id = 'forumSuccessBanner';
  b.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%) translateY(-130px);z-index:99999;max-width:560px;width:calc(100% - 28px);padding:14px 18px;background:'+bg+';border:2px solid '+br+';border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.55);color:#fdf6e3;font-family:Cairo,sans-serif;display:flex;gap:12px;align-items:flex-start;transition:transform .35s ease,opacity .35s;opacity:0';
  b.innerHTML = '<div style="flex-shrink:0;width:36px;height:36px;border-radius:50%;background:'+br+';display:grid;place-items:center;color:#fff;font-size:17px"><i class="fa-solid '+ico+'"></i></div><div style="flex:1;min-width:0"><div style="font-weight:900;font-size:14px;margin-bottom:4px;color:#fff">'+title+'</div><div style="font-size:12px;line-height:1.6;color:'+txt+'">'+message+'</div></div><button style="background:rgba(255,255,255,.15);border:0;color:#fff;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:11px;display:grid;place-items:center;flex-shrink:0" onclick="this.parentNode.remove()"><i class="fa-solid fa-xmark"></i></button>';
  document.body.appendChild(b);
  setTimeout(function(){ b.style.transform='translateX(-50%) translateY(0)'; b.style.opacity='1'; }, 50);
  setTimeout(function(){ b.style.transform='translateX(-50%) translateY(-130px)'; b.style.opacity='0'; setTimeout(function(){ try{b.remove();}catch(e){} }, 400); }, 7000);
}

function toPath(href){
  if(!href) return '';
  if(/^https?:/i.test(href)){ try{ var u=new URL(href); return u.pathname+u.search; }catch(e){ return href; } }
  if(href.charAt(0)==='/') return href;
  return '/'+href;
}
function extractTid(p){ var m=String(p||'').match(/\/t(\d+)/); return m?'/t'+m[1]:null; }

function trimAr(s){ if(s==null) return ''; return String(s).replace(/[\u200b-\u200f\u202a-\u202e\ufeff]/g,'').replace(/\s+/g,' ').trim(); }
function normAr(s){ return trimAr(s).replace(/[\u064b-\u065f\u0670]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ة/g,'ه').replace(/[ىي]/g,'ي').toLowerCase(); }
var _normExcl=null;
function getNormExcl(){ if(!_normExcl) _normExcl=CFG.exclude.map(normAr); return _normExcl; }
function isExcl(t){ if(!t) return false; var l=normAr(t), ex=getNormExcl(); for(var i=0;i<ex.length;i++){ if(l.indexOf(ex[i])!==-1) return true; } return false; }

function cacheGet(k){ try{ var a=JSON.parse(localStorage.getItem(CFG.cacheKey)||'{}'); var e=a[k]; if(!e) return null; if(Date.now()-e.ts>CFG.ttl){ delete a[k]; localStorage.setItem(CFG.cacheKey,JSON.stringify(a)); return null; } return e.data; }catch(x){ return null; } }
function cacheSet(k,d){ try{ var a=JSON.parse(localStorage.getItem(CFG.cacheKey)||'{}'); a[k]={ts:Date.now(),data:d}; localStorage.setItem(CFG.cacheKey,JSON.stringify(a)); }catch(x){} }
function clearTopicsCache(){ try{ var a=JSON.parse(localStorage.getItem(CFG.cacheKey)||'{}'); Object.keys(a).forEach(function(k){ if(k.indexOf('topics_')===0||k==='latest'||k==='sections') delete a[k]; }); localStorage.setItem(CFG.cacheKey,JSON.stringify(a)); }catch(e){} }

function getPending(){ try{ var arr=JSON.parse(localStorage.getItem(CFG.pendingKey)||'[]'); var now=Date.now(); return arr.filter(function(p){ return (now-p.ts)<CFG.pendingTTL; }); }catch(e){ return []; } }
function setPending(arr){ try{ localStorage.setItem(CFG.pendingKey,JSON.stringify(arr.slice(0,20))); }catch(e){} }
function addPending(item){ var tid=extractTid(item.path); if(!tid) return; var arr=getPending().filter(function(x){ return extractTid(x.path)!==tid; }); arr.unshift(item); setPending(arr); }
function cleanPending(rssPaths){ var arr=getPending(); var tids=rssPaths.map(extractTid).filter(Boolean); var kept=arr.filter(function(p){ var t=extractTid(p.path); return t&&tids.indexOf(t)===-1; }); if(kept.length!==arr.length) setPending(kept); }

function fetchHtml(url){
  var c=new AbortController(); var t=setTimeout(function(){ c.abort(); }, CFG.timeout);
  return fetch(url,{credentials:'include',signal:c.signal,cache:'no-store'}).then(function(r){ clearTimeout(t); if(!r.ok) throw new Error('HTTP '+r.status); return r.text(); }).catch(function(e){ clearTimeout(t); throw e; });
}

/* ============================================================
   PWA — تثبيت منتدى نوسا البحر على الأجهزة (جميع المنصات)
   ============================================================ */
var deferredPrompt = null;

function isStandalone(){
  try{
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }catch(e){ return false; }
}

function buildManifest(){
  try{
    function makeIcon(size){
      var c=document.createElement('canvas'); c.width=size; c.height=size;
      var x=c.getContext('2d');
      var g=x.createLinearGradient(0,0,size,size);
      g.addColorStop(0,'#0b2638'); g.addColorStop(.55,'#12485a'); g.addColorStop(1,'#071b2b');
      x.fillStyle=g; x.fillRect(0,0,size,size);
      x.beginPath(); x.arc(size/2,size/2,size*0.37,0,Math.PI*2);
      var rg=x.createRadialGradient(size*0.42,size*0.38,size*0.05,size/2,size/2,size*0.38);
      rg.addColorStop(0,'#e9fff8'); rg.addColorStop(.5,'#39c6c0'); rg.addColorStop(1,'#147b83');
      x.fillStyle=rg; x.fill();
      x.font=Math.round(size*0.4)+'px serif';
      x.textAlign='center'; x.textBaseline='middle';
      try{ x.fillText('ن', size/2, size/2 + size*0.03); }catch(e){}
      return c.toDataURL('image/png');
    }
    var mf={
      name:'منتدى نوسا البحر',
      short_name:'نوسا البحر',
      description:'ملتقى الفكر والإبداع والأدب والثقافة وأبناء نوسا البحر',
      lang:'ar',
      dir:'rtl',
      start_url: location.pathname + location.search,
      scope: location.pathname.replace(/[^\/]*$/,''),
      display:'standalone',
      orientation:'portrait-primary',
      background_color:'#071b2b',
      theme_color:'#0b2638',
      categories:['education','social'],
      icons:[
        {src:makeIcon(192),sizes:'192x192',type:'image/png',purpose:'any'},
        {src:makeIcon(512),sizes:'512x512',type:'image/png',purpose:'any'},
        {src:makeIcon(512),sizes:'512x512',type:'image/png',purpose:'maskable'}
      ]
    };
    var blob=new Blob([JSON.stringify(mf)],{type:'application/manifest+json'});
    var url=URL.createObjectURL(blob);
    var l=document.getElementById('pwaManifest');
    if(!l){ l=document.createElement('link'); l.id='pwaManifest'; l.rel='manifest'; document.head.appendChild(l); }
    l.href=url;
  }catch(e){}
}

function registerSW(){
  if(!('serviceWorker' in navigator)) return;
  try{
    var code = "self.addEventListener('install',function(e){self.skipWaiting();});self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});self.addEventListener('fetch',function(e){});";
    var u = URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
    navigator.serviceWorker.register(u).catch(function(){});
  }catch(e){}
}

function showInstallInstructions(){
  var old=document.getElementById('installOverlay'); if(old) old.remove();
  var ua=navigator.userAgent||'';
  var isIOS=/iPad|iPhone|iPod/.test(ua) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  var isAndroid=/Android/i.test(ua);
  var steps='';
  if(isIOS){
    steps='<ol>'+
      '<li>افتح هذه الصفحة في متصفح <b>Safari</b>.</li>'+
      '<li>اضغط زر <b>المشاركة</b> <i class="fa-solid fa-arrow-up-from-bracket"></i> في شريط الأدوات بالأسفل.</li>'+
      '<li>اختر <b>«إضافة إلى الشاشة الرئيسية»</b> <i class="fa-solid fa-square-plus"></i>.</li>'+
      '<li>اضغط <b>«إضافة»</b> — سيظهر التطبيق كأيقونة على جهازك.</li>'+
    '</ol>';
  } else if(isAndroid){
    steps='<ol>'+
      '<li>افتح هذه الصفحة في متصفح <b>Chrome</b>.</li>'+
      '<li>اضغط قائمة النقاط الثلاث <b>⋮</b> أعلى المتصفح.</li>'+
      '<li>اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.</li>'+
      '<li>أكّد التثبيت — سيظهر التطبيق كأيقونة على جهازك.</li>'+
    '</ol>';
  } else {
    steps='<ol>'+
      '<li>افتح هذه الصفحة في متصفح <b>Chrome</b> أو <b>Edge</b>.</li>'+
      '<li>اضغط أيقونة <b>التثبيت</b> <i class="fa-solid fa-download"></i> في شريط العنوان.</li>'+
      '<li>أو من قائمة المتصفح اختر <b>«تثبيت»</b>.</li>'+
      '<li>سيظهر التطبيق كأيقونة على سطح المكتب أو في قائمة التطبيقات.</li>'+
    '</ol>';
  }
  var overlay=document.createElement('div');
  overlay.id='installOverlay';
  overlay.className='install-overlay';
  overlay.innerHTML=
    '<div class="install-card">'+
      '<button class="x-btn" aria-label="إغلاق"><i class="fa-solid fa-xmark"></i></button>'+
      '<h3><span style="font-size:22px">☕︎</span> تثبيت منتدى نوسا البحر على جهازك</h3>'+
      '<p class="sub">استمتع بتجربة تطبيق كامل بدون متصفح</p>'+
      steps+
      '<div class="note">إن لم يظهر خيار التثبيت تلقائياً، فقد لا يدعمه متصفحك الحالي — جرّب Chrome أو Safari للحصول على أفضل تجربة.</div>'+
      '<button class="close-btn">حسناً، فهمت</button>'+
    '</div>';
  document.body.appendChild(overlay);
  function close(){ overlay.remove(); }
  overlay.querySelector('.x-btn').onclick=close;
  overlay.querySelector('.close-btn').onclick=close;
  overlay.onclick=function(ev){ if(ev.target===overlay) close(); };
  var escH=function(ev){ if(ev.key==='Escape'){ close(); document.removeEventListener('keydown',escH); } };
  document.addEventListener('keydown', escH);
}

function installApp(){
  if(isStandalone()){
    toast('التطبيق مثبّت على جهازك بالفعل ✓','success');
    return;
  }
  if(deferredPrompt){
    try{
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function(choice){
        if(choice && choice.outcome==='accepted'){ toast('جارٍ تثبيت التطبيق...','success'); }
        else { toast('تم إلغاء التثبيت','info'); }
        deferredPrompt=null;
      }).catch(function(){ deferredPrompt=null; });
    }catch(e){ showInstallInstructions(); }
  } else {
    showInstallInstructions();
  }
}

function initPWA(){
  buildManifest();
  registerSW();

  var btn=$('pwaInstallBtn');
  if(btn && isStandalone()) btn.style.display='none';

  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault();
    deferredPrompt=e;
    if(btn) btn.style.display='';
  });
  window.addEventListener('appinstalled', function(){
    deferredPrompt=null;
    if(btn) btn.style.display='none';
    toast('تم تثبيت التطبيق على جهازك ✓','success');
  });
}

/* ====== المستخدم ====== */
function decodeForumString(v){
  if(v==null) return '';
  var s=String(v);
  try{ s=JSON.parse('"'+s.replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"'); }catch(e){}
  var d=document.createElement('textarea'); d.innerHTML=s; return d.value;
}
function readForumValue(source,key){
  if(!source) return null;
  var re=new RegExp('(?:_userdata\\s*\\[\\s*["\\\']'+key+'["\\\']\\s*\\]|_userdata\\s*\\.\\s*'+key+')\\s*=\\s*(?:(["\\\'])([\\s\\S]*?)\\1|(-?\\d+)|(true|false))','i');
  var m=String(source).match(re);
  if(!m) return null;
  if(m[3]!=null) return Number(m[3]);
  if(m[4]!=null) return m[4].toLowerCase()==='true';
  return decodeForumString(m[2]||'');
}
function forumUserFromDocument(html){
  var doc=new DOMParser().parseFromString(html||'','text/html');
  var scripts=Array.prototype.map.call(doc.querySelectorAll('script'),function(x){return x.textContent||'';}).join('\n');
  var source=scripts+'\n'+(html||'');
  var live=(typeof window._userdata==='object'&&window._userdata)?window._userdata:null;
  function val(k){
    if(live && live[k]!=null) return live[k];
    return readForumValue(source,k);
  }
  var uid=val('user_id'), logged=val('session_logged_in'), name=val('username');
  if(!(Number(uid)>0) && !(Number(logged)>0 || logged===true)) return null;
  if(!name || name==='Anonymous' || name==='زائر'){
    var nm=doc.querySelector('#fa_welcome a[href^="/u"], #fa_welcome strong, .navbar a[href^="/u"], a[href="/profile?mode=editprofile"]');
    if(nm) name=nm.textContent.trim();
  }
  var avatar=val('avatar_link')||'';
  var avatarMarkup=val('avatar')||'';
  if(!avatar){
    var wrap=document.createElement('div'); wrap.innerHTML=String(avatarMarkup);
    var ai=wrap.querySelector('img'); if(ai) avatar=ai.getAttribute('src')||'';
  }
  if(!avatar){ var av=doc.querySelector('#fa_welcome img, .navbar img.avatar, .user-avatar img'); if(av) avatar=av.getAttribute('src')||''; }
  var posts=val('user_posts');
  return {id:Number(uid)>0?String(uid):'',name:String(name||'عضو المنتدى').trim(),avatar:avatar,posts:(Number(posts)>0?Number(posts):null),profileUrl:Number(uid)>0?('/u'+uid):''};
}
function checkUser(force){
  if(S.checked && !force) return Promise.resolve(S.user);
  S.checked=true;
  if(typeof window._userdata==='object' && window._userdata){
    var direct=forumUserFromDocument('<html><body></body></html>');
    if(direct){ S.user=direct; updateUser(); return Promise.resolve(direct); }
  }
  var url=CFG.origin+'/?_member_check='+Date.now();
  return fetchHtml(url).then(function(h){
    S.user=forumUserFromDocument(h);
    return S.user;
  }).catch(function(){ S.user=null; return null; })
    .then(function(u){ updateUser(); return u; });
}

function updateUser(){
  var s=$('userSlot'); if(!s) return;
  var nb=$('navNewTopicBtn'); if(nb) nb.style.display = S.user?'':'none';
  if(S.user){
    s.innerHTML='<div class="user-pill" onclick="A.go(\'#/profile\')">'+
      (S.user.avatar?'<img src="'+esc(S.user.avatar)+'" alt="" onerror="this.style.display=\'none\'"/>':'<div class="noimg"><i class="fa-solid fa-user"></i></div>')+
      '<span>'+esc(S.user.name)+'</span></div>';
  } else {
    s.innerHTML='<button class="nav-link" onclick="A.go(\'#/login\')"><i class="fa-solid fa-right-to-bracket"></i> دخول</button>';
  }
}

/* ====== أقسام منتدى نوسا البحر: استخراج ديناميكي من صفحة المنتدى الفعلية ====== */
function getForumPath(href){
  if(!href) return '';
  try{
    var u = new URL(href, CFG.origin);
    var base = new URL(CFG.origin);
    if(u.hostname !== base.hostname) return '';
    return /^\/f\d+(?:-|$)/i.test(u.pathname) ? u.pathname : '';
  }catch(e){
    var p = toPath(href);
    return /^\/f\d+(?:-|$)/i.test(p) ? p : '';
  }
}

function sectionIcon(title){
  var t = normAr(title || '');
  if(/ادب|شعر|خواطر|ابداع|كتابه|قصائد|نصوص/.test(t)) return 'fa-solid fa-feather-pointed';
  if(/ثقاف|فكر|سياس|قضايا|عام/.test(t)) return 'fa-solid fa-comments';
  if(/نوسا|اخبار|تاريخ|ذكريات|اعلام/.test(t)) return 'fa-solid fa-landmark';
  if(/صور|فوتوشوب|جراف|تصميم/.test(t)) return 'fa-solid fa-images';
  if(/سينما|افلام|مسرح|دراما|اغان|فيديو/.test(t)) return 'fa-solid fa-clapperboard';
  if(/رياض|كره|مصارع/.test(t)) return 'fa-solid fa-trophy';
  if(/كمبيوتر|برمج|تقن|جوال|انترنت|العاب/.test(t)) return 'fa-solid fa-laptop-code';
  if(/تعليم|مدرس|علم|طب|مكتبه|كتب/.test(t)) return 'fa-solid fa-book-open';
  if(/قهوه|فضفض|تعارف|اهداء|شباب|بنات/.test(t)) return 'fa-solid fa-mug-hot';
  return 'fa-solid fa-layer-group';
}

function readSectionDescription(anchor){
  var row = anchor.closest('li.row, tr, .forum-row, .forum-block, .forum-item, .row, li');
  if(!row) row = anchor.parentElement;
  if(!row) return '';
  var d = row.querySelector('.forum-desc, .forum-description, .genmed, .description, .forum-info, .forum-desc p, .forum-info p');
  if(!d) return '';
  return clean(d.innerHTML).slice(0,190);
}

function getSectionGroup(anchor, headings){
  var cat = anchor.closest('.forum-category, .category-row, .cat-container, .cat_forum, .forabg');
  if(cat){
    var h = cat.querySelector('.cat-title, .cattitle, .category-title, .forum-category-title, h2');
    if(h){ var name = clean(h.textContent); if(name) return name; }
  }
  var nearest = null;
  for(var i=0;i<headings.length;i++){
    var hEl = headings[i];
    try{
      if(hEl.compareDocumentPosition(anchor) & 4) nearest = hEl;
    }catch(e){}
  }
  if(nearest){
    var title = clean(nearest.textContent);
    if(title && title.length < 100) return title;
  }
  return 'أقسام منتدى نوسا البحر';
}

function parseSections(html){
  var doc = new DOMParser().parseFromString(html, 'text/html');
  var groups = [], groupMap = {}, seen = {};
  var headingNodes = Array.prototype.slice.call(doc.querySelectorAll(
    'h2, .cat-title, .cattitle, .secondarytitle, .catHead, .cathead, .category-title, .forum-category-title'
  ));
  var anchors = Array.prototype.slice.call(doc.querySelectorAll('a[href]'));

  anchors.forEach(function(a){
    var path = getForumPath(a.getAttribute('href') || '');
    if(!path || seen[path]) return;
    if(a.closest('header, nav, footer, #header, #footer, #page-footer, .footer, .navbar, .breadcrumb, .pun-crumbs, .post, .postbody, .signature, .profile, #fa_toolbar, .latest-topics, .recent-topics, .module, aside, script, style')) return;
    if(a.closest('[hidden], [aria-hidden="true"]')) return;

    var title = clean(a.textContent || '');
    if(!title && a.querySelector('img')) title = (a.querySelector('img').getAttribute('alt') || '').trim();
    if(!title || title.length < 2 || title.length > 150) return;
    // Exclude only obvious utility labels, never real subject areas such as religion, cinema, or music.
    if(/^(لا مساهمات جديدة|لا توجد مساهمات جديدة|المنتدى مُقفل|المنتدى مغلق)$/i.test(title)) return;

    seen[path] = true;
    var groupTitle = getSectionGroup(a, headingNodes);
    var key = normAr(groupTitle) || 'اقسام المنتدى';
    if(!groupMap[key]){
      groupMap[key] = {title:groupTitle, boards:[]};
      groups.push(groupMap[key]);
    }
    groupMap[key].boards.push({
      path:path,
      title:title,
      desc:readSectionDescription(a),
      icon:sectionIcon(title)
    });
  });

  // If the platform changes its heading markup, retain every valid forum link in one clearly named group.
  groups = groups.filter(function(g){ return g.boards && g.boards.length; });
  if(groups.length === 1 && groups[0].title === 'أقسام منتدى نوسا البحر'){
    groups[0].title = 'أقسام المنتدى';
  }
  return groups;
}

function renderSections(groups){
  var box = $('sectionsBox');
  if(!box) return;
  if(!groups || !groups.length){
    box.innerHTML = '<div class="error-box"><i class="fa-solid fa-triangle-exclamation"></i><h3>لم نتمكن من قراءة الأقسام</h3><p>تعذّر العثور على روابط الأقسام في صفحة المنتدى. يمكنك فتح المنتدى الأصلي أو إعادة المحاولة.</p><a class="btn-auth" style="width:auto;padding:8px 17px;margin:5px" href="'+CFG.origin+'/forum" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> فتح المنتدى الأصلي</a><button class="btn-auth" style="width:auto;padding:8px 17px;margin:5px" onclick="A.reloadSections()"><i class="fa-solid fa-rotate"></i> إعادة تحميل الأقسام</button></div>';
    var count = $('sectionsCount'); if(count) count.textContent = '0 قسم';
    return;
  }

  var total = 0, html = '';
  groups.forEach(function(g, gi){
    total += g.boards.length;
    html += '<section class="sect-group" data-group="'+gi+'"><div class="sect-group-title"><h2><i class="fa-solid fa-compass"></i> '+esc(g.title)+'</h2><span class="sections-search-count">'+g.boards.length+' قسم</span></div><div class="boards-grid">';
    g.boards.forEach(function(b){
      html += '<a class="board-card" href="#'+esc(b.path)+'" data-path="'+esc(b.path)+'" data-title="'+esc(b.title)+'"><div class="board-head"><div class="board-icon"><i class="'+esc(b.icon)+'"></i></div><div class="board-title">'+esc(b.title)+'</div></div>'+(b.desc?'<p class="board-desc">'+esc(b.desc)+'</p>':'')+'</a>';
    });
    html += '</div></section>';
  });
  box.innerHTML = html;
  var count = $('sectionsCount'); if(count) count.textContent = total+' قسم';
  filterSections($('sectionSearch') ? $('sectionSearch').value : '');
}

function filterSections(value){
  var q = normAr(value || '');
  var cards = document.querySelectorAll('#sectionsBox .board-card');
  var visible = 0;
  cards.forEach(function(card){
    var hay = normAr((card.getAttribute('data-title') || '') + ' ' + (card.textContent || ''));
    var show = !q || hay.indexOf(q) !== -1;
    card.style.display = show ? '' : 'none';
    if(show) visible++;
  });
  document.querySelectorAll('#sectionsBox .sect-group').forEach(function(group){
    var hasVisible = !!group.querySelector('.board-card:not([style*="display: none"])');
    group.style.display = hasVisible ? '' : 'none';
  });
  var count = $('sectionsCount');
  if(count) count.textContent = q ? visible+' نتيجة' : cards.length+' قسم';
}

function loadSections(force){
  var cached = !force && cacheGet('sections');
  if(cached && Array.isArray(cached) && cached.some(function(g){ return g && g.boards && g.boards.length; })){
    renderSections(cached);
    return;
  }
  var box = $('sectionsBox');
  if(box) box.innerHTML = '<div class="loading"><i class="fa-solid fa-circle-notch"></i><p>نرتّب لك أقسام منتدى نوسا البحر...</p></div>';
  fetchHtml(CFG.origin + '/forum').then(function(html){
    var parsed = parseSections(html);
    if(!parsed.length) throw new Error('لم يتم العثور على روابط أقسام صالحة في صفحة المنتدى');
    cacheSet('sections', parsed);
    renderSections(parsed);
  }).catch(function(e){
    if(box) box.innerHTML = '<div class="error-box"><i class="fa-solid fa-triangle-exclamation"></i><h3>تعذّر تحميل الأقسام</h3><p>'+esc(e.message || 'حدث خطأ أثناء الاتصال بالمنتدى')+'</p><button class="btn-auth" onclick="A.reloadSections()"><i class="fa-solid fa-rotate"></i> إعادة المحاولة</button></div>';
  });
}

/* ====== آخر المواضيع (يُعرض في الرئيسية وتحت المواضيع) ====== */
function latestSetLoading(){
  ['latestTopicsBox','topicsLatestBox'].forEach(function(id){
    var b=$(id);
    if(b) b.innerHTML='<div class="loading" style="padding:20px;grid-column:1/-1"><i class="fa-solid fa-circle-notch"></i><p>جاري تحميل آخر المواضيع...</p></div>';
  });
}

function renderLatestInto(boxId, topics){
  var box=$(boxId); if(!box) return;
  if(!topics||!topics.length){
    box.innerHTML='<div class="empty" style="padding:20px;grid-column:1/-1"><i class="fa-solid fa-folder-open"></i><p style="font-size:11px">لا توجد مواضيع حديثة</p></div>';
    return;
  }
  var html='';
  topics.forEach(function(t){
    var badge = t.isPending?'<span class="badge-new">جديد</span>':'';
    html+='<div class="latest-item" data-path="'+esc(t.path)+'"><i class="fa-solid fa-message"></i><div class="latest-body"><div class="latest-title">'+esc(t.title)+badge+'</div>'+(t.author?'<div class="latest-meta"><i class="fa-solid fa-user"></i> '+esc(t.author)+'</div>':'')+'</div></div>';
  });
  box.innerHTML=html;
  box.querySelectorAll('.latest-item').forEach(function(el){
    el.onclick=function(){ A.go('#'+el.getAttribute('data-path')); };
  });
}

function renderLatestAll(topics){
  renderLatestInto('latestTopicsBox', topics);
  renderLatestInto('topicsLatestBox', topics);
  var c1=$('latestCount'); if(c1) c1.textContent = topics.length ? '('+topics.length+')' : '';
  var c2=$('topicsLatestCount'); if(c2) c2.textContent = topics.length ? '('+topics.length+')' : '';
}

function loadLatestTopics(){
  var hasBox = $('latestTopicsBox') || $('topicsLatestBox');
  if(!hasBox) return;

  var pending=getPending();
  var cached=cacheGet('latest');

  if(cached && pending.length===0){ renderLatestAll(mergeLatest(cached,[])); return; }

  latestSetLoading();

  fetchHtml(CFG.origin + '/feed').then(function(xml){
    var doc=new DOMParser().parseFromString(xml,'text/xml');
    if(doc.querySelector('parsererror')) throw new Error('RSS invalid');
    var items=doc.querySelectorAll('item'); var topics=[];
    for(var i=0;i<Math.min(8,items.length);i++){
      var it=items[i];
      var titleEl=it.getElementsByTagName('title')[0];
      var linkEl=it.getElementsByTagName('link')[0];
      var authEl=it.getElementsByTagName('dc:creator')[0]||it.getElementsByTagName('author')[0];
      if(!linkEl) continue;
      var path=toPath((linkEl.textContent||'').trim());
      if(!path.match(/^\/t\d+/)) continue;
      topics.push({title:titleEl?titleEl.textContent.trim():'موضوع',path:path,author:authEl?authEl.textContent.trim():''});
    }
    cleanPending(topics.map(function(t){ return t.path; }));
    pending=getPending(); cacheSet('latest',topics);
    renderLatestAll(mergeLatest(topics,pending));
  }).catch(function(){
    if(pending.length){ renderLatestAll(pending); }
    else {
      ['latestTopicsBox','topicsLatestBox'].forEach(function(id){
        var b=$(id);
        if(b) b.innerHTML='<div class="empty" style="padding:20px;grid-column:1/-1"><i class="fa-solid fa-circle-info"></i><p style="font-size:11px">تعذر تحميل آخر المواضيع</p></div>';
      });
    }
  });
}

function mergeLatest(rss,pending){
  var out=[], seen={};
  pending.forEach(function(p){ var tid=extractTid(p.path); if(tid&&!seen[tid]){ seen[tid]=true; out.push(p); } });
  rss.forEach(function(t){ var tid=extractTid(t.path); if(tid&&!seen[tid]){ seen[tid]=true; out.push(t); } });
  return out.slice(0,8);
}

/* ====== المواضيع ====== */
function parseTopics(html){
  var doc=new DOMParser().parseFromString(html,'text/html');
  var tEl=doc.querySelector('.page-title, .main-head h1, h1');
  var secTitle=tEl?tEl.textContent.trim():'القسم';
  var isBlog=!!doc.querySelector('.blog_message, .blog_title, .blog_comments');
  var topics=[], seen={};
  doc.querySelectorAll('tr.topic, li.topic, .topic-row, .topics-list li, tr[class*="topic"]').forEach(function(row){
    var a=row.querySelector('a[href*="/t"]'); if(!a) return;
    var path=toPath(a.getAttribute('href')||''); if(!path.match(/^\/t\d+/)||seen[path]) return;
    seen[path]=true; var title=a.textContent.trim(); if(!title) return;
    var author='';
    ['.topic-author','.author','.username','.gen a','.topic-author a'].some(function(sel){
      if(author) return true;
      var e=row.querySelector(sel); if(e&&e.textContent.trim()){ author=e.textContent.trim(); return true; } return false;
    });
    var replies=0, views=0;
    var rE=row.querySelector('.topic-replies, .replies'); if(rE) replies=parseInt(rE.textContent.replace(/\D+/g,''))||0;
    var vE=row.querySelector('.topic-views, .views'); if(vE) views=parseInt(vE.textContent.replace(/\D+/g,''))||0;
    var excerpt=''; var xE=row.querySelector('.blog_message, .topic-excerpt, .topic-description');
    if(xE) excerpt=clean(xE.innerHTML).substring(0,180);
    topics.push({path:path,title:title,author:author,replies:replies,views:views,excerpt:excerpt});
  });
  if(!topics.length){
    doc.querySelectorAll('a[href*="/t"]').forEach(function(a){
      if(a.closest('.post, .postbody, .signature, .breadcrumb')) return;
      var path=toPath(a.getAttribute('href')||''); if(!path.match(/^\/t\d+-/)||seen[path]) return;
      seen[path]=true; var title=a.textContent.trim(); if(!title||title.length<3) return;
      topics.push({path:path,title:title,author:'',replies:0,views:0,excerpt:''});
    });
  }
  return {title:secTitle,isBlog:isBlog,topics:topics};
}

function renderTopics(data){
  $('topicsTitle').textContent = data.title||'المواضيع';
  $('topicsSub').textContent = data.topics.length+' موضوع'+(data.isBlog?' — وضع مقالات':'');
  var box=$('topicsBox');
  if(!data.topics.length){ box.innerHTML='<div class="empty"><i class="fa-regular fa-folder-open"></i><h3>لا توجد مواضيع</h3></div>'; return; }
  var html='<div class="topics-wrap">';
  data.topics.forEach(function(t){
    html+='<div class="topic-item" data-path="'+esc(t.path)+'"><div class="topic-icon"><i class="fa-solid fa-message"></i></div><div class="topic-body"><div class="topic-title">'+esc(t.title)+'</div>'+(t.excerpt?'<p class="topic-excerpt">'+esc(t.excerpt)+'</p>':'')+'<div class="topic-meta">'+(t.author?'<span><i class="fa-solid fa-user"></i> '+esc(t.author)+'</span>':'')+(t.replies?'<span><i class="fa-solid fa-comment"></i> '+t.replies+' رد</span>':'')+(t.views?'<span><i class="fa-solid fa-eye"></i> '+t.views+'</span>':'')+'</div></div><i class="fa-solid fa-chevron-left topic-arrow"></i></div>';
  });
  html+='</div>';
  box.innerHTML=html;
  box.querySelectorAll('.topic-item').forEach(function(el){ el.onclick=function(){ A.go('#'+el.getAttribute('data-path')); }; });
  var cp=window.location.hash.slice(1);
  var newBtn = S.user
    ? '<div style="text-align:center;padding:18px 0"><button class="btn-auth" style="width:auto;padding:11px 28px;font-size:13px" onclick="A.newTopic(\''+esc(cp)+'\')"><i class="fa-solid fa-plus"></i> موضوع جديد</button></div>'
    : '<div style="text-align:center;padding:18px 0;opacity:.7;font-size:12.5px"><i class="fa-solid fa-lock"></i> سجّل دخولك لإنشاء موضوع — <a onclick="A.go(\'#/login\')" style="color:#ffd700;text-decoration:underline;cursor:pointer">دخول</a></div>';
  box.insertAdjacentHTML('beforeend', newBtn);
}

function loadTopics(path){
  var key='topics_'+path; var c=cacheGet(key);
  if(c){ renderTopicsWithPending(c,path); return; }
  $('topicsBox').innerHTML='<div class="loading"><i class="fa-solid fa-circle-notch"></i><p>جاري تحميل المواضيع...</p></div>';
  $('topicsTitle').textContent='المواضيع'; $('topicsSub').textContent='';
  fetchHtml(CFG.origin + path).then(function(html){
    var d=parseTopics(html); cacheSet(key,d); renderTopicsWithPending(d,path);
  }).catch(function(e){
    var is404=(e.message||'').indexOf('404')!==-1;
    $('topicsBox').innerHTML='<div class="error-box"><i class="fa-solid fa-triangle-exclamation"></i><h3>'+(is404?'هذا القسم خاص أو غير متاح':'تعذر التحميل')+'</h3><p>'+(is404?'يتطلب تسجيل دخول أو صلاحية خاصة':'تحقق من الاتصال')+'</p><button class="btn-auth" onclick="A.go(\'#/\')"><i class="fa-solid fa-arrow-right"></i> رجوع للأقسام</button></div>';
  });
}

function renderTopicsWithPending(d,path){
  var fid=(path.match(/\/f(\d+)/)||[])[1];
  if(fid){
    var pend=getPending().filter(function(p){ return String(p.fid)===fid; });
    if(pend.length){
      var existing=d.topics.map(function(t){ return extractTid(t.path); });
      pend.forEach(function(p){
        var tid=extractTid(p.path);
        if(tid&&existing.indexOf(tid)===-1){
          d.topics.unshift({path:p.path,title:p.title,author:p.author||'',replies:0,views:0,excerpt:'',isPending:true});
        }
      });
    }
  }
  renderTopics(d);
}

/* ====== عرض الموضوع ====== */
function parseTopic(html){
  var doc=new DOMParser().parseFromString(html,'text/html');
  var tEl=doc.querySelector('.page-title, .main-head h1, h1');
  var topicTitle=tEl?tEl.textContent.trim():'الموضوع';
  var posts=[]; var bodies=[];
  ['.postbody','.nf-inner','.post-entry'].some(function(sel){
    var f=doc.querySelectorAll(sel); if(f.length){ bodies=Array.prototype.slice.call(f); return true; } return false;
  });
  bodies.forEach(function(bodyEl,idx){
    var shell=null, profile=null;
    var postRoot=bodyEl.closest?bodyEl.closest('.post, .post_row, .post-row, .post-container, .nf-card, article.post'):null;
    var profileSelectors='.postprofile, .postdetails, .poster-profile, .user-profile, .nf-topic-user, .user-ident';
    if(postRoot){
      var localBodies=postRoot.querySelectorAll('.postbody, .nf-inner, .post-entry');
      if(localBodies.length<=1){ shell=postRoot; profile=postRoot.querySelector(profileSelectors); }
    }
    /* بعض قوالب Forumotion تضع postprofile بجوار postbody داخل حاوية عامة؛
       نبحث عن أقرب حاوية تضم ملفاً شخصياً ومحتوى مشاركة واحداً فقط. */
    if(!profile){
      var scan=bodyEl.parentElement;
      for(var up=0;scan&&up<10;up++,scan=scan.parentElement){
        var found=scan.querySelector?scan.querySelector(profileSelectors):null;
        var bodiesIn=scan.querySelectorAll?scan.querySelectorAll('.postbody, .nf-inner, .post-entry'):[];
        if(found && bodiesIn.length<=1){ shell=scan; profile=found; break; }
      }
    }
    if(!shell) shell=bodyEl.parentElement||doc;
    /* fallback مرتب حسب ظهور المشاركات في HTML، لا نأخذ أول اسم من الصفحة كلها */
    if(!profile){
      var allProfiles=doc.querySelectorAll(profileSelectors);
      if(allProfiles[idx]) profile=allProfiles[idx];
    }
    var author='';
    var authorSelectors=[
      'dt a[href*="/u"]','dt strong a','dt a','a[href*="/u"]',
      'a[href*="mode=viewprofile"]','a[href*="u="]','.username a','.username',
      '.name a','.poster a','.post-author a','.post-author','strong a','strong'
    ];
    if(profile){
      authorSelectors.some(function(sel){
        var a=profile.querySelector(sel);
        if(a){
          var txt=(a.textContent||'').replace(/\s+/g,' ').trim();
          if(txt && txt.length<90 && !/ملف شخصي|profile|اتصل|رسالة|عدد المساهمات|الاٍقامة|الإقامة/i.test(txt)){ author=txt; return true; }
        }
        return false;
      });
      if(!author){
        var firstLine=(profile.querySelector('dt, .poster-name, .user-name, .username')||{}).textContent||'';
        firstLine=firstLine.replace(/\s+/g,' ').trim();
        if(firstLine && firstLine.length<90) author=firstLine;
      }
    }
    if(!author && shell && shell!==profile){
      var fallbackName=shell.querySelector('.post-author, .poster-name, .user-name, .username, .name');
      if(fallbackName){ var ft=fallbackName.textContent.replace(/\s+/g,' ').trim(); if(ft&&ft.length<90) author=ft; }
    }
    var avatar='';
    var avatarScope=profile||shell;
    ['.avatar img','img.avatar','.postprofile img','.user-avatar img','img[alt*="avatar"]','img[alt*="صورة"]'].some(function(sel){
      var im=avatarScope&&avatarScope.querySelector?avatarScope.querySelector(sel):null;
      if(im){ var src=im.getAttribute('src')||im.getAttribute('data-src')||im.getAttribute('data-original')||''; if(src&&!/empty|noavatar|no-avatar|default|picsar/i.test(src)){ avatar=abs(src); return true; } }
      return false;
    });
    var date='';
    ['.post-date','time','.date','.posthead .postinfo','.post-header .date','.postdetails .post-date'].some(function(sel){
      var d=(shell&&shell.querySelector)?shell.querySelector(sel):null;
      if(d){ date=(d.getAttribute('datetime')||d.textContent||'').replace(/\s+/g,' ').trim(); if(date){ return true; } }
      return false;
    });
    var temp=document.createElement('div'); temp.innerHTML=bodyEl.innerHTML||'';
    ['.signature','.post-signature','.nf-foot','.nf-side-actions','.nf-card-top','.nf-options','.rep-button','.i_icon_pm','.i_icon_email','.i_icon_quote','.i_icon_edit','.i_icon_delete','.i_icon_ip','.post-actions','.post-buttons','.post-tools','.quote-box','script','style','ins','.nf-topic-user','.user-info','.user','.fa_like_div','.attachbox','.post-options','.blog_cal-border'].forEach(function(sel){
      try{ temp.querySelectorAll(sel).forEach(function(x){ x.remove(); }); }catch(e){}
    });
    temp.querySelectorAll('img[src]').forEach(function(im){
      var src=im.getAttribute('src'); if(src&&!/^(https?:|data:)/i.test(src)) im.setAttribute('src',abs(src));
      im.removeAttribute('width'); im.removeAttribute('height');
      im.style.maxWidth='100%'; im.style.height='auto';
    });
    temp.querySelectorAll('a[href]').forEach(function(a){
      var h=a.getAttribute('href'); if(h&&!/^(https?:|mailto:|tel:|#)/i.test(h)) a.setAttribute('href',abs(h));
    });

    /* ====== معالجة الفيديو ====== */
    function embedFromUrl(href){
      if(!href) return null;
      var u = String(href).replace(/^https?:\/\//i,'').replace(/^www\./i,'').replace(/^m\./i,'');
      var m;
      if((m=u.match(/youtu\.be\/([\w\-]{6,})/i))) return 'https://www.youtube.com/embed/'+m[1];
      if(/youtube\.com/i.test(u)){
        if((m=u.match(/[?&]v=([\w\-]{6,})/i))) return 'https://www.youtube.com/embed/'+m[1];
        if((m=u.match(/\/embed\/([\w\-]{6,})/i))) return 'https://www.youtube.com/embed/'+m[1];
        if((m=u.match(/\/shorts\/([\w\-]{6,})/i))) return 'https://www.youtube.com/embed/'+m[1];
        if((m=u.match(/\/live\/([\w\-]{6,})/i))) return 'https://www.youtube.com/embed/'+m[1];
      }
      if(/vimeo\.com/i.test(u)){
        if((m=u.match(/vimeo\.com\/(?:video\/)?(\d{6,})/i))) return 'https://player.vimeo.com/video/'+m[1];
      }
      if(/dailymotion\.com|dai\.ly/i.test(u)){
        if((m=u.match(/(?:video|embed\/video)\/([a-z0-9]{5,})/i))) return 'https://www.dailymotion.com/embed/video/'+m[1];
        if((m=u.match(/dai\.ly\/([a-z0-9]{5,})/i))) return 'https://www.dailymotion.com/embed/video/'+m[1];
      }
      return null;
    }

    function makeResponsive(el){
      var w=document.createElement('div');
      w.className='vid';
      el.parentNode.insertBefore(w, el);
      w.appendChild(el);
      return w;
    }

    temp.querySelectorAll('iframe').forEach(function(ifr){
      var s = ifr.getAttribute('src') || ifr.getAttribute('data-src') || ifr.getAttribute('data-lazy-src') || ifr.getAttribute('data-original') || '';
      s = String(s).trim();
      if(!s){ ifr.remove(); return; }
      if(s.indexOf('//')===0) s='https:'+s;
      else if(!/^https?:/i.test(s)) s=abs(s);
      ifr.setAttribute('src', s);
      ['width','height','style','class','frameborder','scrolling'].forEach(function(a){ ifr.removeAttribute(a); });
      ifr.setAttribute('frameborder','0');
      ifr.setAttribute('allowfullscreen','true');
      ifr.setAttribute('webkitallowfullscreen','true');
      ifr.setAttribute('mozallowfullscreen','true');
      ifr.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      ifr.setAttribute('loading','lazy');
      if(!ifr.closest('.vid')) makeResponsive(ifr);
    });

    temp.querySelectorAll('a[href]').forEach(function(a){
      if(a.closest('.vid')) return;
      var href=a.getAttribute('href')||'';
      var emb=embedFromUrl(href);
      if(!emb) return;
      var txt=(a.textContent||'').trim();
      var okText = !txt || /^https?:\/\//i.test(txt) || txt.length<2 || /youtu|vimeo|dailymotion|فيديو|مشاهدة|رابط/i.test(txt);
      if(!okText) return;
      var frame=document.createElement('iframe');
      frame.setAttribute('src', emb);
      frame.setAttribute('frameborder','0');
      frame.setAttribute('allowfullscreen','true');
      frame.setAttribute('webkitallowfullscreen','true');
      frame.setAttribute('mozallowfullscreen','true');
      frame.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      frame.setAttribute('loading','lazy');
      var w=document.createElement('div'); w.className='vid';
      a.parentNode.insertBefore(w, a);
      w.appendChild(frame);
      if(a.parentNode) a.parentNode.removeChild(a);
    });

    temp.querySelectorAll('video').forEach(function(v){
      v.setAttribute('controls','controls');
      v.removeAttribute('width'); v.removeAttribute('height');
      v.style.width='100%'; v.style.height='auto'; v.style.borderRadius='10px';
      if(!v.closest('.vid')){
        var w=document.createElement('div'); w.className='vidwrap';
        v.parentNode.insertBefore(w, v); w.appendChild(v);
      }
    });

    temp.querySelectorAll('embed, object').forEach(function(el){
      var s=el.getAttribute('src')||el.getAttribute('data')||'';
      var emb=embedFromUrl(s);
      if(emb){
        var frame=document.createElement('iframe');
        frame.setAttribute('src',emb);
        frame.setAttribute('frameborder','0');
        frame.setAttribute('allowfullscreen','true');
        frame.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        var w=document.createElement('div'); w.className='vid';
        el.parentNode.insertBefore(w, el); w.appendChild(frame);
        if(el.parentNode) el.parentNode.removeChild(el);
      }
    });

    var c=temp.innerHTML.trim();
    if(c.replace(/<[^>]+>/g,'').trim().length<3 && !temp.querySelector('iframe,video,img')) return;
    posts.push({author:author||'كاتب غير محدد',avatar:avatar,date:date,content:c,first:idx===0});
  });
  return {title:topicTitle,posts:posts};
}

function renderTopic(data){
  $('topicTitle').textContent=data.title||'الموضوع';
  $('topicSub').textContent=data.posts.length+' مشاركة';
  var box=$('topicBox');
  if(!data.posts.length){ box.innerHTML='<div class="error-box"><i class="fa-solid fa-triangle-exclamation"></i><h3>تعذر استخراج المحتوى</h3><button class="btn-auth" onclick="A.back()"><i class="fa-solid fa-arrow-right"></i> رجوع</button></div>'; return; }
  var cp=window.location.hash.slice(1);
  var html='<div class="topic-view">';
  data.posts.forEach(function(p){
    html+='<article class="post-card"><div class="post-header"><div class="post-avatar">'+(p.avatar?'<img src="'+esc(p.avatar)+'" alt="" loading="lazy" onerror="this.parentNode.innerHTML=\'<i class=&quot;fa-solid fa-user&quot;></i>\'"/>':'<i class="fa-solid fa-user"></i>')+'</div><div class="post-info"><div class="post-author">'+esc(p.author)+'</div>'+(p.date?'<div class="post-date"><i class="fa-regular fa-clock"></i> '+esc(p.date)+'</div>':'')+'</div>'+(p.first?'<span class="post-badge">الموضوع</span>':'')+'</div><div class="post-content">'+p.content+'</div></article>';
  });
  html += S.user
    ? '<div style="text-align:center;padding:18px 0"><button class="btn-auth" style="width:auto;padding:11px 28px;font-size:13px" onclick="A.reply(\''+esc(cp)+'\')"><i class="fa-solid fa-reply"></i> أضف رداً</button></div>'
    : '<div style="text-align:center;padding:18px 0;opacity:.7;font-size:12.5px"><i class="fa-solid fa-lock"></i> سجّل دخولك لتتمكن من الرد — <a onclick="A.go(\'#/login\')" style="color:#ffd700;text-decoration:underline;cursor:pointer">دخول</a></div>';
  html+='</div>';
  box.innerHTML=html;
}

function loadTopic(path){
  var key='topic_'+path; var c=cacheGet(key);
  if(c){ renderTopic(c); return; }
  $('topicBox').innerHTML='<div class="loading"><i class="fa-solid fa-circle-notch"></i><p>جاري تحميل الموضوع...</p></div>';
  $('topicTitle').textContent='الموضوع'; $('topicSub').textContent='';
  fetchHtml(CFG.origin + path).then(function(html){
    var d=parseTopic(html); cacheSet(key,d); renderTopic(d);
  }).catch(function(e){
    var is404=(e.message||'').indexOf('404')!==-1;
    $('topicBox').innerHTML='<div class="error-box"><i class="fa-solid fa-triangle-exclamation"></i><h3>'+(is404?'الموضوع غير متاح':'تعذر التحميل')+'</h3><p>'+(is404?'يتطلب تسجيل دخول أو محذوف':'تحقق من الاتصال')+'</p><button class="btn-auth" onclick="A.back()"><i class="fa-solid fa-arrow-right"></i> رجوع</button></div>';
  });
}

/* ====== تسجيل الدخول / التسجيل ====== */
function doLogin(e){
  e.preventDefault();
  var f=e.target, ntf=$('loginNtf'), btn=$('loginBtn');
  var u=(f.elements.username.value||'').trim(), p=f.elements.password.value;
  if(!u||!p){ toast('أدخل اسم المستخدم وكلمة المرور','error'); return; }
  if(!btn||!ntf) return;

  var forumHost='';
  try{ forumHost=new URL(CFG.origin).hostname.toLowerCase(); }catch(err){}
  var sameForum=!!forumHost && location.hostname.toLowerCase()===forumHost;
  var redirectUrl=sameForum
    ? (location.origin+location.pathname+location.search+'#/profile')
    : (CFG.origin+'/forum');

  btn.disabled=true;
  btn.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> جارٍ فتح جلسة الدخول...';
  ntf.innerHTML='<div class="notice info"><i class="fa-solid fa-shield-halved"></i> سيتم إرسال نموذج الدخول مباشرة إلى منتدى نوسا البحر عبر اتصال آمن، ثم العودة إلى الواجهة.</div>';

  /*
    Forumotion يعتمد على إرسال نموذج POST إلى /login مع الحقول الأساسية.
    نستخدم تنقلاً عادياً في النافذة نفسها حتى تُنشأ ملفات جلسة المنتدى
    كملفات ارتباط للطرف الأول، ولا نعتمد على iframe مخفي أو قراءة استجابة
    عابرة للنطاق. لا يتم حفظ كلمة المرور في التخزين المحلي.
  */
  var form=document.createElement('form');
  form.method='POST';
  form.action=CFG.origin+'/login';
  form.target='_self';
  form.acceptCharset='UTF-8';
  form.style.display='none';
  function add(name,value){
    var input=document.createElement('input');
    input.type='hidden'; input.name=name; input.value=value==null?'':String(value);
    form.appendChild(input);
  }
  add('username',u);
  add('password',p);
  add('autologin',f.elements.autologin&&f.elements.autologin.checked?'on':'');
  add('redirect',redirectUrl);
  add('query','');
  add('tt','1');
  add('login','دخول');
  document.body.appendChild(form);
  try{ form.submit(); }
  catch(err){
    form.remove();
    btn.disabled=false;
    btn.innerHTML='<i class="fa-solid fa-right-to-bracket"></i> دخول';
    ntf.innerHTML='<div class="notice error"><i class="fa-solid fa-circle-exclamation"></i> تعذر إرسال نموذج الدخول: '+esc(err.message||'خطأ غير معروف')+'</div>';
  }
}

function doRegister(e){
  e.preventDefault();
  var f=e.target, btn=$('registerBtn'), ntf=$('registerNtf');
  var u=f.username.value.trim(), em=f.email.value.trim();
  var p=f.password.value, p2=f.password_confirm.value;
  if(p!==p2){ ntf.innerHTML='<div class="notice error"><i class="fa-solid fa-circle-xmark"></i> كلمتا المرور غير متطابقتين</div>'; return; }
  if(!f.agreement.checked){ ntf.innerHTML='<div class="notice error"><i class="fa-solid fa-circle-xmark"></i> يجب الموافقة على الشروط</div>'; return; }
  btn.disabled=true; btn.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> جاري التسجيل...';
  ntf.innerHTML='<div class="notice info"><i class="fa-solid fa-circle-info"></i> جاري الاتصال بالمنتدى...</div>';
  fetchHtml(CFG.origin+'/register').then(function(html){
    var doc=new DOMParser().parseFromString(html,'text/html');
    var form=doc.querySelector('form[name="post"], form[id="ucp"], form[action*="register"]');
    if(!form){ var ui=doc.querySelector('input[name="username"]'); if(ui) form=ui.closest('form'); }
    if(!form) throw new Error('نموذج التسجيل غير متاح');
    var iframeName='rf_'+Date.now();
    var iframe=document.createElement('iframe');
    iframe.name=iframeName; iframe.style.cssText='position:absolute;width:0;height:0;border:0;visibility:hidden';
    document.body.appendChild(iframe);
    var nForm=document.createElement('form'); nForm.method='POST';
    var action=form.getAttribute('action')||'/register'; if(action.indexOf('http')!==0) action=abs(action);
    nForm.action=action; nForm.target=iframeName; nForm.style.display='none';
    form.querySelectorAll('input').forEach(function(inp){
      if(!inp.name) return;
      var t=(inp.type||'').toLowerCase();
      if(t==='submit'||t==='button'||t==='reset'||t==='file') return;
      if(inp.name==='username'||inp.name==='email'||inp.name==='password'||inp.name==='email_confirm'||inp.name==='password_confirm'||inp.name==='agreement') return;
      if(t==='checkbox'||t==='radio'){ if(inp.checked){ var h=document.createElement('input'); h.type='hidden'; h.name=inp.name; h.value=inp.value||'on'; nForm.appendChild(h); } return; }
      var h=document.createElement('input'); h.type='hidden'; h.name=inp.name; h.value=inp.value||''; nForm.appendChild(h);
    });
    function addH(n,v){ var h=document.createElement('input'); h.type='hidden'; h.name=n; h.value=v; nForm.appendChild(h); }
    addH('username',u); addH('email',em); addH('email_confirm',em); addH('password',p); addH('password_confirm',p2); addH('agreement','1');
    document.body.appendChild(nForm); nForm.submit();
    var done=false;
    function finish(){
      if(done) return; done=true;
      setTimeout(function(){ try{ document.body.removeChild(iframe); }catch(e){} try{ document.body.removeChild(nForm); }catch(e){} },100);
      ntf.innerHTML='<div class="notice success"><i class="fa-solid fa-circle-check"></i> تم إرسال طلب التسجيل — قد تحتاج تفعيل البريد</div>';
      toast('تم إرسال التسجيل ✓','success');
      setTimeout(function(){ A.go('#/login'); },2000);
    }
    iframe.onload=function(){ setTimeout(finish,1500); };
    setTimeout(finish,10000);
  }).catch(function(err){
    ntf.innerHTML='<div class="notice error"><i class="fa-solid fa-circle-xmark"></i> '+esc(err.message||'فشل التسجيل')+'</div>';
    btn.disabled=false; btn.innerHTML='<i class="fa-solid fa-user-plus"></i> إنشاء الحساب';
  });
}

/* ====== نموذج الرد / موضوع جديد ====== */
function openReplyForm(path){
  var m=path.match(/\/t(\d+)/); if(!m){ toast('معرّف الموضوع غير صالح','error'); return; }
  var tid=m[1];
  openFormOverlay(CFG.origin+'/post?mode=reply&t='+tid, 'الرد على الموضوع', 'reply', tid);
}

function openNewTopicForm(path){
  var m=path.match(/\/f(\d+)/); if(!m){ toast('معرّف القسم غير صالح','error'); return; }
  var fid=m[1];
  openFormOverlay(CFG.origin+'/post?mode=newtopic&f='+fid, 'موضوع جديد', 'newtopic', fid);
}

function insertAtCursor(textarea, text){
  if(!textarea) return;
  var start=textarea.selectionStart||0;
  var end=textarea.selectionEnd||0;
  var val=textarea.value;
  textarea.value=val.substring(0,start)+text+val.substring(end);
  textarea.selectionStart=textarea.selectionEnd=start+text.length;
  textarea.focus();
}

function openFormOverlay(url, title, type, targetId){
  var old=document.getElementById('formOverlay'); if(old) old.remove();
  var overlay=document.createElement('div');
  overlay.id='formOverlay';
  overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px';
  var container=document.createElement('div');
  container.style.cssText='width:100%;max-width:760px;max-height:92vh;background:linear-gradient(160deg,#0a3d2e,#062b1f);border:2px solid #d4af37;border-radius:14px;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.7);display:flex;flex-direction:column';
  var header=document.createElement('div');
  header.style.cssText='padding:11px 16px;background:#0a3d2e;border-bottom:2px solid #d4af37;display:flex;justify-content:space-between;align-items:center;flex-shrink:0';
  header.innerHTML='<h3 style="margin:0;font-family:\'Aref Ruqaa\',serif;font-size:15px;color:#ffd700"><i class="fa-solid fa-pen"></i> '+esc(title)+'</h3><button id="closeOverlayBtn" style="background:#c62828;color:#fff;border:0;width:32px;height:32px;border-radius:50%;cursor:pointer;font-size:16px;display:grid;place-items:center"><i class="fa-solid fa-xmark"></i></button>';
  var body=document.createElement('div');
  body.style.cssText='padding:16px;overflow-y:auto;flex:1;color:#fdf6e3;font-family:\'Cairo\',Tahoma,sans-serif;';
  body.innerHTML='<div style="text-align:center;padding:35px"><i class="fa-solid fa-circle-notch fa-spin" style="font-size:30px;color:#d4af37"></i><p style="margin-top:11px;font-size:12px;opacity:.8">جاري تحميل نموذج النشر...</p></div>';
  container.appendChild(header); container.appendChild(body); overlay.appendChild(container); document.body.appendChild(overlay);
  var closeOverlay=function(){ overlay.remove(); document.body.style.overflow=''; };
  document.getElementById('closeOverlayBtn').onclick=closeOverlay;
  document.body.style.overflow='hidden';

  fetchHtml(url).then(function(html){
    var doc=new DOMParser().parseFromString(html,'text/html');
    var form=doc.querySelector('form[action*="posting"], form[action*="post"], form[name="post"], form#post');
    if(!form){ var ta=doc.querySelector('textarea[name="message"]'); if(ta) form=ta.closest('form'); }
    if(!form) throw new Error('لم يتم العثور على نموذج النشر — سجّل دخولك أولاً');

    var hiddenFields='', seenNames={};
    form.querySelectorAll('input').forEach(function(inp){
      var t=(inp.type||'text').toLowerCase();
      if(t==='submit'||t==='button'||t==='reset'||t==='file') return;
      if(!inp.name) return;
      if(t==='checkbox'||t==='radio'){
        if(inp.checked){ hiddenFields+='<input type="hidden" name="'+esc(inp.name)+'" value="'+esc(inp.value||'on')+'" />'; seenNames[inp.name]=true; }
        return;
      }
      hiddenFields+='<input type="hidden" name="'+esc(inp.name)+'" value="'+esc(inp.value||'')+'" />'; seenNames[inp.name]=true;
    });
    form.querySelectorAll('select').forEach(function(sel){
      if(sel.name){ hiddenFields+='<input type="hidden" name="'+esc(sel.name)+'" value="'+esc(sel.value||'')+'" />'; seenNames[sel.name]=true; }
    });
    if(!seenNames['post']){ hiddenFields+='<input type="hidden" name="post" value="1" />'; seenNames['post']=true; }
    try{
      var u=new URL(url);
      ['mode','t','f'].forEach(function(k){ var v=u.searchParams.get(k); if(v&&!seenNames[k]){ hiddenFields+='<input type="hidden" name="'+k+'" value="'+esc(v)+'" />'; seenNames[k]=true; } });
    }catch(e){}

    var fileFields='';
    var fileInputs = form.querySelectorAll('input[type="file"]');
    if(fileInputs.length){
      fileInputs.forEach(function(inp, idx){
        if(!inp.name) return;
        var fid_ = 'filefield_'+idx;
        fileFields += '<div style="margin-bottom:11px">' +
          '<label style="display:block;margin-bottom:5px;font-size:12px;color:#f4d47c;font-weight:800">' +
          '<i class="fa-solid fa-paperclip"></i> رفع صورة من الجهاز' + (idx>0?' '+(idx+1):'') + '</label>' +
          '<input type="file" id="'+fid_+'" name="'+esc(inp.name)+'" accept="image/*" ' +
          'style="width:100%;box-sizing:border-box;padding:7px 10px;border-radius:8px;' +
          'border:1.5px solid rgba(212,175,55,.4);background:rgba(0,0,0,.35);' +
          'color:#fdf6e3;font-family:inherit;font-size:12px;cursor:pointer" />' +
          '<div id="'+fid_+'_preview" style="margin-top:7px;display:none;text-align:center">' +
          '<img style="max-height:130px;max-width:100%;border-radius:8px;border:1.5px solid rgba(212,175,55,.4)" />' +
          '<div style="font-size:10px;color:#c8e6c9;margin-top:4px"></div></div>' +
          '</div>';
      });
    }

    var subjectField='';
    if(type==='newtopic'){
      var subj=form.querySelector('input[name="subject"], textarea[name="subject"]');
      subjectField='<div style="margin-bottom:12px"><label style="display:block;margin-bottom:6px;font-size:12px;color:#f4d47c;font-weight:800">عنوان الموضوع</label><input type="text" name="subject" value="'+esc(subj?subj.value:'')+'" maxlength="200" placeholder="اكتب العنوان..." style="width:100%;box-sizing:border-box;padding:9px 11px;border-radius:8px;border:1.5px solid rgba(212,175,55,.4);background:rgba(0,0,0,.35);color:#fdf6e3;font-family:inherit;font-size:13px;outline:none" /></div>';
    }

    var actionUrl=form.getAttribute('action')||url;
    if(actionUrl.charAt(0)==='/') actionUrl=CFG.origin+actionUrl;
    else if(!/^https?:/i.test(actionUrl)) actionUrl=CFG.origin+'/'+actionUrl;

    body.innerHTML=
      '<form id="asd-clean-form" action="'+esc(actionUrl)+'" method="post" enctype="multipart/form-data" style="margin:0">'+
        hiddenFields + subjectField +
        '<div style="margin-bottom:12px">'+
          '<label style="display:block;margin-bottom:6px;font-size:12px;color:#f4d47c;font-weight:800">المحتوى</label>'+
          '<div style="display:flex;gap:6px;margin-bottom:7px;flex-wrap:wrap;align-items:center">'+
            '<button type="button" id="asd-imgurl-toggle" style="padding:7px 12px;border-radius:8px;background:rgba(212,175,55,.15);color:#f4d47c;border:1.5px solid rgba(212,175,55,.45);cursor:pointer;font-weight:800;font-family:inherit;font-size:11.5px;display:inline-flex;align-items:center;gap:5px"><i class="fa-solid fa-link"></i> صورة برابط [img]</button>'+
            '<span style="font-size:10px;color:rgba(244,212,124,.6)">لإدراج صورة داخل النص بصيغة <code style="background:rgba(0,0,0,.4);padding:1px 5px;border-radius:4px;font-family:monospace">[img]رابط[/img]</code></span>'+
          '</div>'+
          '<div id="asd-imgurl-row" style="display:none;margin-bottom:8px;padding:10px;background:rgba(0,0,0,.3);border:1px solid rgba(212,175,55,.35);border-radius:9px">'+
            '<label style="display:block;margin-bottom:5px;font-size:11px;color:#f4d47c;font-weight:800"><i class="fa-solid fa-image"></i> رابط الصورة</label>'+
            '<input type="url" id="asd-imgurl-input" placeholder="https://example.com/image.jpg" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:7px;border:1.5px solid rgba(212,175,55,.35);background:rgba(0,0,0,.45);color:#fdf6e3;font-family:inherit;font-size:12px;outline:none;direction:ltr;text-align:left" />'+
            '<div id="asd-imgurl-preview" style="display:none;margin-top:7px;text-align:center">'+
              '<img style="max-height:120px;max-width:100%;border-radius:7px;border:1.5px solid rgba(212,175,55,.4)" />'+
            '</div>'+
            '<div style="display:flex;gap:6px;margin-top:7px;justify-content:flex-end">'+
              '<button type="button" id="asd-imgurl-close" style="padding:7px 13px;border-radius:7px;background:rgba(255,255,255,.08);color:#f4d47c;border:1px solid rgba(212,175,55,.3);cursor:pointer;font-weight:700;font-family:inherit;font-size:11px">إلغاء</button>'+
              '<button type="button" id="asd-imgurl-insert" style="padding:7px 14px;border-radius:7px;background:linear-gradient(135deg,#d4af37,#b8952a);color:#062b1f;border:0;cursor:pointer;font-weight:900;font-family:inherit;font-size:11.5px"><i class="fa-solid fa-check"></i> إدراج في المحتوى</button>'+
            '</div>'+
          '</div>'+
          '<textarea name="message" id="asd-message" style="width:100%;box-sizing:border-box;min-height:250px;padding:10px 12px;border-radius:8px;border:1.5px solid rgba(212,175,55,.4);background:rgba(0,0,0,.35);color:#fdf6e3;font-family:\'Amiri\',serif;font-size:15px;line-height:1.85;resize:vertical;outline:none" placeholder="اكتب المحتوى هنا..."></textarea>'+
        '</div>'+
        fileFields+
        '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px">'+
        '<button type="button" id="asd-cancel-btn" style="padding:9px 18px;border-radius:8px;background:rgba(212,175,55,.1);color:#f4d47c;border:1.5px solid rgba(212,175,55,.4);cursor:pointer;font-weight:800;font-family:inherit">إلغاء</button>'+
        '<button type="submit" id="asd-submit-btn" style="padding:9px 20px;border-radius:8px;background:linear-gradient(135deg,#d4af37,#b8952a);color:#062b1f;border:0;cursor:pointer;font-weight:900;font-family:inherit">'+(type==='newtopic'?'نشر الموضوع':'إرسال الرد')+'</button>'+
        '</div></form>';

    var msgArea = document.getElementById('asd-message');
    var urlToggle = document.getElementById('asd-imgurl-toggle');
    var urlRow = document.getElementById('asd-imgurl-row');
    var urlInput = document.getElementById('asd-imgurl-input');
    var urlInsert = document.getElementById('asd-imgurl-insert');
    var urlClose = document.getElementById('asd-imgurl-close');
    var urlPreview = document.getElementById('asd-imgurl-preview');
    var urlPreviewImg = urlPreview ? urlPreview.querySelector('img') : null;

    if(urlToggle){
      urlToggle.onclick = function(){
        var visible = urlRow.style.display === 'block';
        urlRow.style.display = visible ? 'none' : 'block';
        if(!visible) setTimeout(function(){ if(urlInput) urlInput.focus(); }, 30);
      };
    }
    if(urlClose){
      urlClose.onclick = function(){
        urlRow.style.display='none'; urlInput.value='';
        urlPreview.style.display='none';
        if(urlPreviewImg) urlPreviewImg.src='';
      };
    }
    if(urlInput){
      urlInput.oninput = function(){
        var v = urlInput.value.trim();
        if(v && /^https?:\/\/.+/i.test(v)){
          urlPreviewImg.onerror = function(){ urlPreview.style.display='none'; };
          urlPreviewImg.onload = function(){ urlPreview.style.display='block'; };
          urlPreviewImg.src = v;
        } else {
          urlPreview.style.display='none';
          urlPreviewImg.src = '';
        }
      };
      urlInput.onkeydown = function(ev){
        if(ev.key === 'Enter'){ ev.preventDefault(); if(urlInsert) urlInsert.click(); }
      };
    }
    if(urlInsert){
      urlInsert.onclick = function(){
        var v = urlInput.value.trim();
        if(!v){ toast('أدخل رابط الصورة أولاً','warning'); urlInput.focus(); return; }
        if(!/^https?:\/\/.+/i.test(v)){ toast('الرابط يجب أن يبدأ بـ http:// أو https://','error'); urlInput.focus(); return; }
        var code = '[img]' + v + '[/img]';
        insertAtCursor(msgArea, code);
        urlInput.value=''; urlPreview.style.display='none'; urlRow.style.display='none';
        toast('تم إدراج الصورة في المحتوى ✓','success');
      };
    }

    fileInputs.forEach(function(inp, idx){
      var fid_ = 'filefield_'+idx;
      var el = document.getElementById(fid_);
      if(!el) return;
      el.onchange = function(ev){
        var file = ev.target.files && ev.target.files[0];
        var pv = document.getElementById(fid_+'_preview');
        if(!pv) return;
        if(!file || !file.type || file.type.indexOf('image/')!==0){ pv.style.display='none'; return; }
        var img = pv.querySelector('img');
        var txt = pv.querySelector('div');
        var url = URL.createObjectURL(file);
        img.src = url;
        txt.textContent = file.name + ' — ' + Math.round(file.size/1024) + ' KB';
        pv.style.display='block';
        img.onload = function(){ URL.revokeObjectURL(url); };
      };
    });

    document.getElementById('asd-cancel-btn').onclick=closeOverlay;
    var cleanForm=document.getElementById('asd-clean-form');
    var submitBtn=document.getElementById('asd-submit-btn');

    cleanForm.onsubmit=function(e){
      e.preventDefault();
      if(submitBtn.disabled) return;
      var origText=submitBtn.innerHTML;
      submitBtn.disabled=true; submitBtn.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';
      var statusBox=document.getElementById('asd-status-box');
      if(!statusBox){
        statusBox=document.createElement('div');
        statusBox.id='asd-status-box';
        statusBox.style.cssText='margin:12px 0;padding:11px 14px;border-radius:9px;font-size:12px;font-weight:700;display:flex;align-items:flex-start;gap:9px;line-height:1.6';
        cleanForm.insertBefore(statusBox, cleanForm.lastElementChild);
      }
      function setStatus(k, icon, html){
        var m={info:['rgba(30,90,180,.15)','rgba(30,90,180,.5)','#b8d4ff'],success:['rgba(46,125,50,.18)','rgba(76,175,80,.6)','#a5e8a5'],error:['rgba(198,40,40,.18)','rgba(244,67,54,.6)','#ffb0b0'],warning:['rgba(239,108,0,.18)','rgba(255,152,0,.6)','#ffcc80']};
        var c=m[k]||m.info;
        statusBox.style.background=c[0]; statusBox.style.border='1.5px solid '+c[1]; statusBox.style.color=c[2];
        statusBox.innerHTML='<i class="fa-solid '+icon+'" style="margin-top:2px;font-size:14px"></i><div>'+html+'</div>';
      }
      setStatus('info','fa-circle-notch fa-spin','جاري إرسال المشاركة إلى المنتدى...<br><span style="font-size:11px;font-weight:600;opacity:.85">يرجى الانتظار — قد يستغرق التأكيد بضع ثوانٍ حسب سرعة الاتصال ورفع الصورة.</span>');
      var fd=new FormData(cleanForm); if(!fd.has('post')) fd.append('post','1');
      var postedMessage=(fd.get('message')||'').toString().trim();
      var plainMsg=postedMessage.replace(/\[\/?[^\]]+\]/g,'').replace(/\s+/g,' ').trim();

      fetch(cleanForm.action,{method:'POST',body:fd,credentials:'include',redirect:'follow'})
        .then(function(res){ return res.text().then(function(text){ return {res:res,text:text,finalUrl:res.url||''}; }); })
        .then(function(r){
          if(/\/login/i.test(r.finalUrl)&&!/\/login/i.test(cleanForm.action)){
            setStatus('error','fa-circle-xmark','انتهت صلاحية الجلسة — يرجى تسجيل الدخول مجدداً.');
            submitBtn.disabled=false; submitBtn.innerHTML=origText; return;
          }
          var errMsg='';
          try{ var ed=new DOMParser().parseFromString(r.text,'text/html'); var ee=ed.querySelector('.error, .errmsg, .errorbox, .alert-error, .message-error, #error, .errorlist, .post-error'); if(ee) errMsg=ee.textContent.trim().substring(0,200); }catch(e){}
          if(!errMsg){
            var pats=[/لا يمكنك\s+(نشر|إرسال|الرد|إضافة)/i,/الرسالة\s+(قصيرة|فارغة|غير صالحة|مرفوضة)/i,/يجب\s+(عليك\s+)?(الانتظار|انتظار)/i,/انتظر\s+\d+/i,/you\s+cannot\s+post/i,/you\s+must\s+wait/i,/message\s+is\s+too\s+short/i,/flood\s+control/i,/لم\s+يتم\s+(نشر|إرسال)\s+(الموضوع|المشاركة|الرد)/i];
            for(var i=0;i<pats.length;i++){ if(pats[i].test(r.text)){ var em=r.text.match(pats[i]); errMsg=em?em[0].substring(0,150):'رفض المنتدى النشر'; break; } }
          }
          if(errMsg){
            setStatus('error','fa-circle-xmark','فشل النشر: '+esc(errMsg));
            toast('خطأ: '+errMsg,'error');
            submitBtn.disabled=false; submitBtn.innerHTML=origText; return;
          }
          var plainResp='';
          try{ var td=document.createElement('div'); td.innerHTML=r.text; plainResp=(td.textContent||'').replace(/\s+/g,' '); }catch(e){}
          var succPats=[/تم\s+(نشر|إرسال|إضافة|إدراج|تسجيل)\s+(الموضوع|المشاركة|الرد|مشاركتك|موضوعك|ردك)/i,/(الموضوع|المشاركة|الرد|مشاركتك|موضوعك|ردك)\s+(تم|قد\s+تم)\s+(نشره|إرساله|إضافته|تسجيله)/i,/message\s+(has\s+been\s+)?posted/i,/reply\s+(has\s+been\s+)?posted/i,/post(ed)?\s+successfully/i,/succès/i,/votre\s+(message|réponse)\s+a\s+été\s+(posté|envoyé)/i];
          var hasSucc=succPats.some(function(p){ return p.test(r.text)||p.test(plainResp); });
          var respHasMsg=false;
          if(plainMsg.length>=5){
            var probes=[plainMsg.substring(0,Math.min(30,plainMsg.length)),plainMsg.substring(0,Math.min(20,plainMsg.length)),plainMsg.substring(0,Math.min(12,plainMsg.length))];
            for(var j=0;j<probes.length;j++){ if(probes[j].length>=5&&plainResp.indexOf(probes[j])!==-1){ respHasMsg=true; break; } }
          }
          var newTid=null;
          var m1=r.finalUrl.match(/\/t(\d+)/); if(m1) newTid=m1[1];
          if(!newTid){ var m2=r.text.match(/\/t(\d+)/); if(m2) newTid=m2[1]; }
          var urlChanged=r.finalUrl&&/\/t\d+/.test(r.finalUrl)&&!/post(ing)?(\?|$)/i.test(r.finalUrl);
          var success=hasSucc||respHasMsg||(newTid&&urlChanged);
          if(success){ return handleSuccess(newTid); }
          if(newTid){
            return fetchHtml(CFG.origin+'/t'+newTid).then(function(th){
              var dv=document.createElement('div'); dv.innerHTML=th;
              var tt=(dv.textContent||'').replace(/\s+/g,' ');
              var verified=plainMsg.length>=5&&tt.indexOf(plainMsg.substring(0,Math.min(20,plainMsg.length)))!==-1;
              if(verified) handleSuccess(newTid); else handleUncertain(newTid);
            }).catch(function(){ handleUncertain(newTid); });
          }
          handleUncertain(null);
        }).catch(function(err){
          setStatus('error','fa-circle-xmark','فشل الاتصال بالمنتدى: '+esc(err.message||'خطأ غير معروف')+' — يمكنك المحاولة مرة أخرى.');
          toast('فشل الاتصال','error');
          submitBtn.disabled=false; submitBtn.innerHTML=origText;
        });

      function handleSuccess(tid){
        setStatus('success','fa-circle-check','<strong>تم إرسال '+(type==='newtopic'?'الموضوع':'الرد')+' بنجاح ✓</strong><br><span style="font-size:11.5px;font-weight:600;opacity:.9">سيظهر في المنتدى بعد التثبيت. سيتم تحويلك للرئيسية.</span>');
        submitBtn.innerHTML='<i class="fa-solid fa-check"></i> تم الإرسال';
        submitBtn.style.background='#2e7d32';
        if(tid){
          var title2='';
          if(type==='newtopic'){ var si=cleanForm.querySelector('[name="subject"]'); if(si) title2=si.value.trim(); }
          else { var tt2=document.getElementById('topicTitle'); if(tt2) title2=tt2.textContent.trim(); }
          addPending({path:'/t'+tid,title:title2||('موضوع #'+tid),author:(S.user&&S.user.name)?S.user.name:'',fid:type==='newtopic'?String(targetId):null,ts:Date.now(),isPending:true});
        }
        toast('تم الإرسال ✓','success');
        clearTopicsCache();
        setTimeout(function(){
          try{ closeOverlay(); }catch(e){}
          showForumSuccessBanner(type==='newtopic'?'✓ تم إرسال موضوعك بنجاح':'✓ تم إرسال ردّك بنجاح',
            'ستجده في قائمة <strong>"آخر المواضيع"</strong> بشارة <span style="color:#ffd700;font-weight:800">جديد</span>. تابع تصفح المنتدى بحرية.');
          A.go('#/');
        },1400);
      }
      function handleUncertain(tid){
        setStatus('warning','fa-triangle-exclamation','<strong>تم الإرسال، بانتظار تأكيد المنتدى</strong><br><span style="font-size:11.5px;font-weight:600;opacity:.9">ابحث عن '+(type==='newtopic'?'موضوعك':'ردّك')+' في "آخر المواضيع" بشارة "جديد". <span style="color:#ff8888">لا تضغط الإرسال مجدداً.</span></span>');
        submitBtn.innerHTML='<i class="fa-solid fa-paper-plane"></i> تم الإرسال (تحقق)';
        submitBtn.style.background='#ef6c00';
        if(tid){
          addPending({path:'/t'+tid,title:'موضوع #'+tid,author:(S.user&&S.user.name)?S.user.name:'',fid:type==='newtopic'?String(targetId):null,ts:Date.now(),isPending:true});
          clearTopicsCache();
        }
        toast('تم الإرسال — يرجى التحقق','warning');
        setTimeout(function(){
          try{ closeOverlay(); }catch(e){}
          showForumSuccessBanner('⏳ تم الإرسال — في انتظار تأكيد المنتدى',
            'عادةً يظهر '+(type==='newtopic'?'موضوعك':'ردّك')+' خلال لحظات بشارة <span style="color:#ffd700;font-weight:800">جديد</span>. لا حاجة لإعادة الإرسال.',
            'warning');
          A.go('#/');
        },2400);
      }
    };

    setTimeout(function(){ if(msgArea) msgArea.focus(); },100);
  }).catch(function(err){
    body.innerHTML='<div style="text-align:center;padding:30px;color:#ffaaaa;font-family:Cairo,sans-serif"><i class="fa-solid fa-triangle-exclamation" style="font-size:34px;display:block;margin-bottom:11px"></i><h3 style="margin-bottom:7px">تعذر تحميل النموذج</h3><p style="font-size:12px;opacity:.85">'+esc(err.message)+'</p><a href="'+esc(url)+'" target="_blank" style="display:inline-block;margin-top:14px;padding:9px 18px;background:#d4af37;color:#062b1f;border-radius:8px;text-decoration:none;font-weight:900">فتح في نافذة جديدة</a></div>';
  });

  var escH=function(ev){ if(ev.key==='Escape'){ closeOverlay(); document.removeEventListener('keydown',escH); } };
  document.addEventListener('keydown', escH);
}

/* ====== اختيار القسم لموضوع جديد ====== */
function getSectionsFlat(){
  var c=cacheGet('sections'); if(!c) return null;
  var flat=[]; c.forEach(function(g){ (g.boards||[]).forEach(function(b){ flat.push(b); }); });
  return flat.length?flat:null;
}

function newTopicDefault(){
  if(!S.user){ toast('سجّل دخولك أولاً','warning'); A.go('#/login'); return; }
  var flat=getSectionsFlat(); if(flat){ pickAndOpenNewTopic(flat); return; }
  toast('جاري تحميل الأقسام...','info');
  fetchHtml(CFG.origin+'/').then(function(html){
    var g=parseSections(html); cacheSet('sections',g);
    var f=[]; g.forEach(function(grp){ (grp.boards||[]).forEach(function(b){ f.push(b); }); });
    if(!f.length){ toast('لا توجد أقسام متاحة','error'); return; }
    pickAndOpenNewTopic(f);
  }).catch(function(){ toast('تعذر تحميل الأقسام','error'); });
}

function pickAndOpenNewTopic(boards){
  if(boards.length===1){ A.newTopic(boards[0].path); return; }
  showSectionPicker(boards);
}

function showSectionPicker(boards){
  var old=document.getElementById('pickerOverlay'); if(old) old.remove();
  var overlay=document.createElement('div');
  overlay.id='pickerOverlay';
  overlay.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px';
  var container=document.createElement('div');
  container.style.cssText='width:100%;max-width:520px;max-height:88vh;background:linear-gradient(160deg,#0a3d2e,#062b1f);border:2px solid #d4af37;border-radius:14px;overflow:hidden;display:flex;flex-direction:column';
  var header=document.createElement('div');
  header.style.cssText='padding:12px 16px;background:#0a3d2e;border-bottom:2px solid #d4af37;display:flex;justify-content:space-between;align-items:center;flex-shrink:0';
  header.innerHTML='<h3 style="margin:0;font-family:\'Aref Ruqaa\',serif;font-size:15px;color:#ffd700"><i class="fa-solid fa-folder-open"></i> اختر القسم للنشر</h3><button id="closePickerBtn" style="background:#c62828;color:#fff;border:0;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:14px;display:grid;place-items:center"><i class="fa-solid fa-xmark"></i></button>';
  var body=document.createElement('div');
  body.style.cssText='padding:11px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:7px';
  boards.forEach(function(b,i){
    var isDef=(i===0);
    var btn=document.createElement('button');
    btn.style.cssText='padding:11px 13px;background:'+(isDef?'rgba(212,175,55,.18)':'rgba(6,43,31,.7)')+';border:1.5px solid '+(isDef?'#ffd700':'rgba(212,175,55,.35)')+';border-radius:9px;color:#fdf6e3;font-family:Cairo,sans-serif;font-size:12.5px;font-weight:700;text-align:right;cursor:pointer;display:flex;align-items:center;gap:9px;transition:background .2s,border-color .2s';
    btn.innerHTML='<i class="fa-solid fa-folder" style="color:#d4af37"></i><span style="flex:1">'+esc(b.title)+'</span>'+(isDef?'<span style="font-size:9px;background:#d4af37;color:#062b1f;padding:2px 7px;border-radius:99px;font-weight:900">مُقترح</span>':'')+'<i class="fa-solid fa-chevron-left" style="color:#d4af37;opacity:.5;font-size:10px"></i>';
    btn.onmouseover=function(){ btn.style.background='rgba(212,175,55,.25)'; btn.style.borderColor='#ffd700'; };
    btn.onmouseout=function(){ btn.style.background=isDef?'rgba(212,175,55,.18)':'rgba(6,43,31,.7)'; btn.style.borderColor=isDef?'#ffd700':'rgba(212,175,55,.35)'; };
    btn.onclick=function(){ closePicker(); A.newTopic(b.path); };
    body.appendChild(btn);
  });
  container.appendChild(header); container.appendChild(body); overlay.appendChild(container); document.body.appendChild(overlay);
  var closePicker=function(){ overlay.remove(); document.body.style.overflow=''; };
  document.getElementById('closePickerBtn').onclick=closePicker;
  document.body.style.overflow='hidden';
  overlay.onclick=function(ev){ if(ev.target===overlay) closePicker(); };
  var escH=function(ev){ if(ev.key==='Escape'){ closePicker(); document.removeEventListener('keydown',escH); } };
  document.addEventListener('keydown', escH);
}

/* ====== حسابي / خروج ====== */
function loadProfile(){
  var box=$('profileBox');
  box.innerHTML='<div class="loading"><i class="fa-solid fa-circle-notch"></i><p>جاري تحميل بيانات العضوية...</p></div>';
  var user=S.user||{};
  var profilePath=user.profileUrl|| (user.id?'/u'+user.id:'/profile?mode=editprofile');
  fetchHtml(CFG.origin+profilePath).then(function(html){
    var doc=new DOMParser().parseFromString(html,'text/html');
    var av=user.avatar||'';
    if(!av){ var im=doc.querySelector('.postprofile img, .avatar img, .user-avatar img, #profile-advanced-right img, img[alt*="avatar"]'); if(im) av=im.getAttribute('src')||''; }
    var name=user.name||'';
    var nameNode=doc.querySelector('#profile-advanced-details h1, .page-title, .username, .name, h1');
    if(!name && nameNode) name=nameNode.textContent.trim();
    var stats=[];
    var postCount=user.posts;
    var txt=doc.body?doc.body.innerText:'';
    var pm=txt.match(/(?:عدد\s+المساهمات|المساهمات|عدد\s+المشاركات|المشاركات)\s*:?\s*([\d,]+)/i);
    if(!postCount&&pm) postCount=parseInt(pm[1].replace(/,/g,''),10)||null;
    if(postCount!=null) stats.push({v:postCount,l:'مشاركة'});
    var join=txt.match(/(?:تاريخ\s+التسجيل|تاريخ التسجيل|انضم\s+في)\s*:?\s*([^\n]{3,45})/i);
    if(join) stats.push({v:join[1].trim(),l:'تاريخ الانضمام'});
    var uid=user.id||'';
    box.innerHTML='<div class="profile-card"><div class="profile-avatar">'+(av?'<img src="'+esc(abs(av))+'" alt="صورة العضو"/>':'<i class="fa-solid fa-user-astronaut"></i>')+'</div><div class="profile-name">'+esc(name||'العضو')+'</div><p style="font-size:11px;color:var(--gold-light);opacity:.8">ملف العضوية في منتدى نوسا البحر</p><div class="profile-stats">'+(uid?'<div class="profile-stat"><strong>#'+esc(uid)+'</strong><span>رقم العضوية</span></div>':'')+stats.map(function(x){return '<div class="profile-stat"><strong>'+esc(x.v)+'</strong><span>'+esc(x.l)+'</span></div>';}).join('')+'<div class="profile-stat"><strong>نشط</strong><span>حالة الدخول الحالية</span></div></div><div class="profile-actions"><a class="profile-btn" href="'+esc(CFG.origin+profilePath)+'" target="_blank" rel="noopener"><i class="fa-solid fa-id-card"></i> الملف الأصلي</a><button class="profile-btn" onclick="A.go(\'#/\')"><i class="fa-solid fa-house"></i> الأقسام</button><button class="profile-btn danger" onclick="A.logout()"><i class="fa-solid fa-right-from-bracket"></i> خروج</button></div></div>';
  }).catch(function(){
    box.innerHTML='<div class="profile-card"><div class="profile-avatar">'+(user.avatar?'<img src="'+esc(user.avatar)+'" alt=""/>':'<i class="fa-solid fa-user-astronaut"></i>')+'</div><div class="profile-name">'+esc(user.name||'العضو')+'</div><div class="profile-stats">'+(user.id?'<div class="profile-stat"><strong>#'+esc(user.id)+'</strong><span>رقم العضوية</span></div>':'')+(user.posts!=null?'<div class="profile-stat"><strong>'+esc(user.posts)+'</strong><span>مشاركة</span></div>':'')+'</div><div class="profile-actions"><button class="profile-btn" onclick="A.go(\'#/\')"><i class="fa-solid fa-house"></i> الأقسام</button><button class="profile-btn danger" onclick="A.logout()"><i class="fa-solid fa-right-from-bracket"></i> خروج</button></div><p class="tool-note">تعذر تحميل بعض تفاصيل الملف الأصلي، لكن بيانات الدخول الأساسية ما زالت متاحة.</p></div>';
  });
}

function doLogout(){
  if(!confirm('تسجيل الخروج؟')) return;
  fetchHtml(CFG.origin+'/login?logout=1').catch(function(){}).then(function(){
    S.user=null; S.checked=false; updateUser();
    toast('تم الخروج ✓','success');
    setTimeout(function(){ location.reload(); },400);
  });
}

function setBreadcrumb(items){
  var el=$('breadcrumb');
  if(!items||!items.length){ el.style.display='none'; return; }
  var h='';
  items.forEach(function(it,i){
    if(i>0) h+='<i class="fa-solid fa-chevron-left"></i>';
    if(it.href) h+='<a onclick="A.go(\''+it.href+'\');return false;">'+esc(it.label)+'</a>';
    else h+='<span class="cur">'+esc(it.label)+'</span>';
  });
  el.innerHTML=h; el.style.display='flex';
}

function showView(id){
  document.querySelectorAll('.view').forEach(function(v){ v.classList.remove('active'); });
  var el=$(id); if(el) el.classList.add('active');
  document.querySelectorAll('.nav-link').forEach(function(l){ l.classList.remove('active'); });
  if(id==='v-sections'){ var nb=document.querySelector('[data-nav="home"]'); if(nb) nb.classList.add('active'); }
}

function route(){
  var hash=window.location.hash.slice(1)||'/';
  showView('v-sections');
  if(hash==='/'||hash===''){
    setBreadcrumb([{label:'الأقسام'}]);
    loadSections(); loadLatestTopics();
    return;
  }
  if(/^\/f\d+/.test(hash)){
    showView('v-topics');
    setBreadcrumb([{label:'الأقسام',href:'#/'},{label:'القسم'}]);
    loadTopics(hash);
    loadLatestTopics();
    return;
  }
  if(/^\/t\d+/.test(hash)){ showView('v-topic'); setBreadcrumb([{label:'الأقسام',href:'#/'},{label:'الموضوع'}]); loadTopic(hash); return; }
  if(hash==='/login'){ showView('v-login'); setBreadcrumb([{label:'تسجيل الدخول'}]); $('loginNtf').innerHTML=''; $('loginForm').reset(); return; }
  if(hash==='/register'){ showView('v-register'); setBreadcrumb([{label:'حساب جديد'}]); $('registerNtf').innerHTML=''; $('registerForm').reset(); return; }
  if(hash==='/profile'){ if(!S.user){ A.go('#/login'); return; } showView('v-profile'); setBreadcrumb([{label:'حسابي'}]); loadProfile(); return; }
  A.go('#/');
}


/* ====== تهيئة الهوية المدارية ومركز الأدوات ====== */
var TOOL_DEFS=[
  {id:'calendar',name:'التاريخ والتقويم',icon:'fa-calendar-days',desc:'الساعة والتاريخ والتقويم الشهري'},
  {id:'weather',name:'الطقس',icon:'fa-cloud-sun',desc:'الحرارة والرطوبة والرياح وحالة السماء'},
  {id:'prayer',name:'مواقيت الصلاة',icon:'fa-mosque',desc:'أوقات الصلاة حسب المدينة أو الموقع'},
  {id:'health',name:'معلومات صحية',icon:'fa-heart-pulse',desc:'مؤشر كتلة الجسم وإرشادات عامة'},
  {id:'calculator',name:'الحاسبة العلمية',icon:'fa-calculator',desc:'عمليات علمية ودوال رياضية'},
  {id:'fortune',name:'حظك اليوم',icon:'fa-star',desc:'رسالة يومية ترفيهية'},
  {id:'zodiac',name:'الأبراج كاملة',icon:'fa-star-and-crescent',desc:'الأبراج الاثنا عشر وصفاتها الترفيهية'}
];
var toolMonth=new Date().getMonth(), toolYear=new Date().getFullYear(), calcAngle='DEG';
var zodiacData=[
 {name:'الحمل',symbol:'♈',from:[3,21],to:[4,19],element:'ناري',traits:'المبادرة والحماس والجرأة وحب البدايات.'},
 {name:'الثور',symbol:'♉',from:[4,20],to:[5,20],element:'ترابي',traits:'الصبر والثبات والذوق العملي وتقدير الجمال.'},
 {name:'الجوزاء',symbol:'♊',from:[5,21],to:[6,20],element:'هوائي',traits:'الفضول وسرعة التعلم والقدرة على التواصل.'},
 {name:'السرطان',symbol:'♋',from:[6,21],to:[7,22],element:'مائي',traits:'الاهتمام بالعائلة والخيال والوفاء للمقربين.'},
 {name:'الأسد',symbol:'♌',from:[7,23],to:[8,22],element:'ناري',traits:'الثقة والكرم والإبداع وحب القيادة.'},
 {name:'العذراء',symbol:'♍',from:[8,23],to:[9,22],element:'ترابي',traits:'الدقة والتنظيم والانتباه للتفاصيل.'},
 {name:'الميزان',symbol:'♎',from:[9,23],to:[10,22],element:'هوائي',traits:'التوازن واللباقة وتقدير الجمال والعدل.'},
 {name:'العقرب',symbol:'♏',from:[10,23],to:[11,21],element:'مائي',traits:'التركيز والعمق والإصرار والخصوصية.'},
 {name:'القوس',symbol:'♐',from:[11,22],to:[12,21],element:'ناري',traits:'التفاؤل وحب الاستكشاف والانفتاح.'},
 {name:'الجدي',symbol:'♑',from:[12,22],to:[1,19],element:'ترابي',traits:'الطموح والانضباط والمسؤولية.'},
 {name:'الدلو',symbol:'♒',from:[1,20],to:[2,18],element:'هوائي',traits:'الاستقلال والابتكار والاهتمام بالأفكار الجديدة.'},
 {name:'الحوت',symbol:'♓',from:[2,19],to:[3,20],element:'مائي',traits:'الخيال والتعاطف والحس الفني.'}
];
var fortuneLines=[
 'اجعل أولويتك اليوم إتمام خطوة صغيرة كنت تؤجلها؛ التقدم الهادئ يصنع فرقاً.',
 'امنح الحوار وقتاً كافياً، فقد تحمل وجهة نظر مختلفة فكرة تستحق الانتباه.',
 'رتّب مهامك على مهل، ولا تجعل كثرة الخيارات تسرق منك بداية بسيطة.',
 'خصص مساحة للراحة والقراءة؛ صفاء الذهن يساعدك على رؤية التفاصيل.',
 'تواصل مع شخص تقدّر حضوره، فالكلمة الطيبة تفتح باباً جميلاً.',
 'تعامل مع المفاجآت بمرونة، وراجع المعلومات قبل اتخاذ قرار مهم.',
 'اليوم مناسب للتعلم والتجربة، بشرط أن توازن بين الحماس والتخطيط.'
];
function buildAlphabetOrbit(id,letters){
  var box=document.getElementById(id); if(!box||box.dataset.ready) return; box.dataset.ready='1';
  var radius=31;
  letters.forEach(function(ch,i){
    var a=(360/letters.length)*i;
    var b=document.createElement('span'); b.className='brand-glyph'; b.textContent=ch;
    b.style.transform='rotateY('+a+'deg) translateZ('+radius+'px) rotateY('+(-a)+'deg)';
    box.appendChild(b);
  });
}
function positionBrandWideOrbit(box){
  if(!box)return;
  var brand=box.closest('.brand');
  if(!brand)return;
  var w=brand.clientWidth||238, h=brand.clientHeight||76;
  var secondary=box.classList.contains('brand-wide-orbit-secondary');
  var badge=secondary?19:23;
  var rx=Math.max(14,Math.min(w*(secondary?.32:.405),w/2-badge/2-5));
  var ry=Math.max(7,Math.min(h*(secondary?.19:.255),h/2-badge/2-4));
  box.dataset.orbitRx=String(rx);
  box.dataset.orbitRy=String(ry);
  box.dataset.orbitCx=String(w/2);
  box.dataset.orbitCy=String(h/2);
}
var brandArabicLetterPool=Array.from('ابتثجحخدذرزسشصضطظعغفقكلمنهوي');
function scheduleBrandGlyphChange(letter,index,ringIndex){
  if(!letter||window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var delay=5200+((index+ringIndex*2)%5)*860;
  window.setTimeout(function(){
    if(!letter.isConnected)return;
    letter.classList.add('is-changing');
    window.setTimeout(function(){
      if(!letter.isConnected)return;
      var current=Number(letter.getAttribute('data-letter-cycle')||0);
      var next=(current+1+index*2+ringIndex)%brandArabicLetterPool.length;
      letter.setAttribute('data-letter-cycle',String(next));
      letter.textContent=brandArabicLetterPool[next];
      letter.classList.remove('is-changing');
      scheduleBrandGlyphChange(letter,index,ringIndex);
    },300);
  },delay);
}
function buildBrandWideOrbit(id,letters){
  var box=document.getElementById(id); if(!box||box.dataset.ready)return;
  box.dataset.ready='1';
  var secondary=box.classList.contains('brand-wide-orbit-secondary');
  var ringIndex=secondary?1:0;
  var chars=(letters||[]).filter(function(ch){return String(ch).trim()!=='';}).slice(0,7);
  box.dataset.enterTime=String(performance.now());
  chars.forEach(function(ch,index){
    var glyph=document.createElement('span');
    glyph.className='brand-wide-glyph '+(index%2?'glyph-teal':'glyph-gold');
    glyph.setAttribute('data-orbit-angle',String((360/chars.length)*index+(secondary?42:0)));
    glyph.setAttribute('data-sequence-index',String(index));
    glyph.style.setProperty('--letter-delay',(index*125+ringIndex*420)+'ms');
    glyph.setAttribute('aria-hidden','true');
    glyph.style.setProperty('--glyph-opacity','0');
    glyph.style.setProperty('--glyph-blur','6px');
    var letter=document.createElement('span');
    letter.className='brand-glyph-letter';
    letter.textContent=ch;
    letter.setAttribute('data-letter-cycle',String((index*4+ringIndex*7)%brandArabicLetterPool.length));
    glyph.appendChild(letter);
    box.appendChild(glyph);
    scheduleBrandGlyphChange(letter,index,ringIndex);
  });
  [
    {angle:22,extra:'planet-gold'},
    {angle:202,extra:'planet-turquoise'}
  ].forEach(function(p){
    var planet=document.createElement('span');
    planet.className='brand-orbit-planet '+p.extra;
    planet.setAttribute('data-orbit-angle',String(p.angle+(secondary?16:0)));
    planet.setAttribute('aria-hidden','true');
    box.appendChild(planet);
  });
  [48,132,228,312].forEach(function(a,i){
    var star=document.createElement('span');
    star.className='brand-orbit-star star-'+(i+1);
    star.textContent=i%2?'✧':'✦';
    star.setAttribute('data-orbit-angle',String(a+(secondary?12:0)));
    star.setAttribute('aria-hidden','true');
    box.appendChild(star);
  });
  positionBrandWideOrbit(box);
  if(!window.__brandOrbitResizeBound){
    window.__brandOrbitResizeBound=true;
    var resizeTimer=0;
    window.addEventListener('resize',function(){
      clearTimeout(resizeTimer);
      resizeTimer=setTimeout(function(){
        document.querySelectorAll('.brand-wide-orbit').forEach(positionBrandWideOrbit);
      },80);
    },{passive:true});
    if(window.ResizeObserver){
      var brand=document.querySelector('.brand');
      if(brand){
        var orbitObserver=new ResizeObserver(function(){
          document.querySelectorAll('.brand-wide-orbit').forEach(positionBrandWideOrbit);
        });
        orbitObserver.observe(brand);
      }
    }
  }
  startBrandOrbitAnimation();
}
function startBrandOrbitAnimation(){
  if(window.__brandOrbitFrameStarted)return;
  window.__brandOrbitFrameStarted=true;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame(now){
    var boxes=document.querySelectorAll('.brand-wide-orbit');
    boxes.forEach(function(box){
      var brand=box.closest('.brand');if(!brand)return;
      var secondary=box.classList.contains('brand-wide-orbit-secondary');
      var ringIndex=secondary?1:0;
      var rx=Number(box.dataset.orbitRx)||70,ry=Number(box.dataset.orbitRy)||14;
      var cx=Number(box.dataset.orbitCx)||brand.clientWidth/2,cy=Number(box.dataset.orbitCy)||brand.clientHeight/2;
      var speed=reduced?0:(secondary?-.0105:.014);
      if(!reduced&&(brand.matches(':hover')||brand.contains(document.activeElement)))speed*=1.22;
      var revealTime=Number(brand.dataset.orbitRevealTime)||0;
      box.querySelectorAll('[data-orbit-angle]').forEach(function(item){
        var initial=Number(item.getAttribute('data-orbit-angle'))||0;
        var angle=(initial+now*speed)%360,rad=angle*Math.PI/180;
        var x=cx+Math.cos(rad)*rx,y=cy+Math.sin(rad)*ry;
        var isGlyph=item.classList.contains('brand-wide-glyph');
        var depth=Math.sin(rad)*(secondary?9:13);
        var face=Math.cos(rad)*(secondary?10:14);
        var scale=1;
        if(isGlyph){
          var sequence=Number(item.getAttribute('data-sequence-index'))||0;
          var delay=(secondary?420:0)+sequence*125;
          var active=brand.classList.contains('is-interacting')&&revealTime>0;
          var progress=reduced?(active?1:0):(active?Math.max(0,Math.min(1,(now-revealTime-delay)/760)):0);
          var eased=1-Math.pow(1-progress,3);
          var naturalScale=(secondary?.84:.9)+(Math.sin(rad)+1)*(secondary?.07:.085);
          scale=naturalScale*(.07+.93*eased);
          depth+=-(1-eased)*(secondary?225:250);
          item.style.setProperty('--glyph-opacity',eased.toFixed(3));
          item.style.setProperty('--glyph-blur',((1-eased)*6).toFixed(2)+'px');
        }
        item.style.left=x.toFixed(2)+'px';
        item.style.top=y.toFixed(2)+'px';
        item.style.setProperty('--orbit-depth',depth.toFixed(2)+'px');
        item.style.setProperty('--orbit-face',face.toFixed(2)+'deg');
        item.style.setProperty('--orbit-scale',scale.toFixed(3));
      });
    });
    if(!reduced)window.__brandOrbitFrame=window.requestAnimationFrame(frame);
  }
  window.__brandOrbitFrame=window.requestAnimationFrame(frame);
}
function setTheme(mode){
  var day=mode==='day';
  document.body.setAttribute('data-theme',day?'day':'night');
  try{localStorage.setItem('nawasa_theme',day?'day':'night');}catch(e){}
  var dayButton=$('themeDayButton'),nightButton=$('themeNightButton');
  if(dayButton){dayButton.classList.toggle('active',day);dayButton.setAttribute('aria-pressed',day?'true':'false');}
  if(nightButton){nightButton.classList.toggle('active',!day);nightButton.setAttribute('aria-pressed',!day?'true':'false');}
  var meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.content=day?'#edf4f2':'#0b2638';
}
function initHeaderScroll(){
  var header=document.querySelector('.top-bar');
  if(!header)return;
  var spacer=document.getElementById('headerSpacer');
  if(!spacer){spacer=document.createElement('div');spacer.id='headerSpacer';spacer.className='header-spacer';spacer.setAttribute('aria-hidden','true');header.insertAdjacentElement('afterend',spacer);}
  function syncSpacer(){
    var was=header.classList.contains('is-scrolled');
    header.classList.remove('is-scrolled');
    spacer.style.height=Math.ceil(header.getBoundingClientRect().height)+'px';
    header.classList.toggle('is-scrolled',window.scrollY>34);
  }
  function updateHeaderState(){header.classList.toggle('is-scrolled',window.scrollY>34);}
  if(!header.dataset.scrollReady){
    header.dataset.scrollReady='1';
    window.addEventListener('scroll',updateHeaderState,{passive:true});
    window.addEventListener('resize',syncSpacer,{passive:true});
    if(window.visualViewport)window.visualViewport.addEventListener('resize',syncSpacer,{passive:true});
  }
  syncSpacer();
}
var activeForumSearchQuery='';
var forumSearchRequestId=0;
function forumSearchUrl(query,alternate){
  var params='search_keywords='+encodeURIComponent(query)+'&search_where=-1&search_time=0&search_terms=all&show_results=topics&sort_by=0&sort_dir=DESC';
  return CFG.origin+(alternate?'/search.forum?':'/search?')+params;
}
function forumSearchUrls(query){
  var q=encodeURIComponent(query);
  return [
    forumSearchUrl(query,false),
    forumSearchUrl(query,true),
    CFG.origin+'/search?search_keywords='+q+'&search_where=-1&show_results=topics'
  ];
}
function openForumSearch(query){
  var modal=$('forumSearchModal'),results=$('forumSearchResults');
  if(!modal||!results)return;
  activeForumSearchQuery=trimAr(query);
  var requestId=++forumSearchRequestId;
  var urls=forumSearchUrls(activeForumSearchQuery);
  $('forumSearchTerm').textContent='«'+activeForumSearchQuery+'»';
  $('forumSearchSummary').textContent='جارٍ البحث في عناوين المواضيع ومحتواها...';
  $('forumSearchCount').textContent='';
  $('forumSearchExternal').href=urls[0];
  results.innerHTML='<div class="forum-search-loading"><span class="forum-search-spinner"></span><strong>جارٍ استكشاف المواضيع</strong><p>يتم البحث في نتائج المنتدى وتجهيز العناوين والمقتطفات داخل النافذة.</p></div>';
  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');
  document.body.classList.add('forum-search-open');
  var close=$('forumSearchClose'); if(close)close.focus();

  function isCurrent(){return requestId===forumSearchRequestId&&modal.classList.contains('show');}
  function useCacheOrExplain(lastError){
    if(!isCurrent())return;
    var cached=searchCachedForumTopics(activeForumSearchQuery);
    if(cached.length){renderForumSearchResults(cached,activeForumSearchQuery,'cache');return;}
    $('forumSearchSummary').textContent=lastError?'تعذر الاتصال بخدمة البحث؛ لم تتوفر نتائج محفوظة على هذا الجهاز.':'لم يعثر المنتدى على نتائج مطابقة لهذه العبارة.';
    $('forumSearchCount').textContent='';
    results.innerHTML='<div class="forum-search-empty '+(lastError?'is-error':'')+'"><i class="fa-solid '+(lastError?'fa-cloud-arrow-down':'fa-book-open')+'"></i><h3>'+(lastError?'تعذر تحميل النتائج':'لا توجد نتائج مطابقة')+'</h3><p>'+(lastError?'قد يمنع المتصفح قراءة نتائج المنتدى مباشرة عند فتح الملف من نطاق مختلف. افتح صفحة البحث الأصلية أو ارفع الصفحة على نطاق المنتدى نفسه ثم أعد المحاولة.':'جرّب كلمة أقصر أو عبارة أخرى، أو افتح صفحة البحث الأصلية لعرض نتائجها.')+'</p><a class="forum-search-fallback" href="'+esc(urls[0])+'" target="_blank" rel="noopener">فتح نتائج البحث في المنتدى الأصلي <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div>';
  }
  function tryFeed(){
    if(!isCurrent())return;
    fetchHtml(CFG.origin+'/feed').then(function(xml){
      if(!isCurrent())return;
      var feedResults=parseForumSearchFeed(xml,activeForumSearchQuery);
      if(feedResults.length){renderForumSearchResults(feedResults,activeForumSearchQuery,'feed');return;}
      useCacheOrExplain(false);
    }).catch(function(err){useCacheOrExplain(err||true);});
  }
  function tryEndpoint(index,lastError){
    if(!isCurrent())return Promise.resolve();
    return fetchHtml(urls[index]).then(function(html){
      if(!isCurrent())return;
      var found=parseForumSearchResults(html,activeForumSearchQuery);
      if(found.length){renderForumSearchResults(found,activeForumSearchQuery,'live');return;}
      if(index+1<urls.length)return tryEndpoint(index+1,lastError);
      tryFeed();
    }).catch(function(err){
      if(!isCurrent())return;
      if(index+1<urls.length)return tryEndpoint(index+1,err);
      tryFeed();
    });
  }
  tryEndpoint(0,null);
}
function closeForumSearch(){
  var modal=$('forumSearchModal'); if(!modal)return;
  forumSearchRequestId++;
  modal.classList.remove('show'); modal.setAttribute('aria-hidden','true');
  document.body.classList.remove('forum-search-open');
}
function searchForum(event){
  if(event)event.preventDefault();
  var input=$('forumSearchInput'),query=trimAr(input&&input.value);
  if(query.length<2){if(input)input.focus();toast('اكتب حرفين على الأقل للبحث في المواضيع','warning');return false;}
  openForumSearch(query);return false;
}
function forumSearchPath(href){
  var raw=String(href||'').trim();
  if(!raw)return '';
  try{
    var base=new URL(CFG.origin+'/');
    var u=new URL(raw,base);
    if(u.hostname&&u.hostname.toLowerCase()!==base.hostname.toLowerCase())return '';
    var path=u.pathname||'';
    var m=path.match(/(?:^|\/)t(\d+)(?:[-/?.]|$)/i);
    if(m)return '/t'+m[1];
    var paramNames=['t','topic_id','showtopic','topic'];
    for(var i=0;i<paramNames.length;i++){
      var v=u.searchParams.get(paramNames[i]);
      if(v&&/^\d+$/.test(v))return '/t'+v;
    }
    m=path.match(/\/(?:topic|viewtopic|view-topic)[^/]*\/(\d+)(?:[-/?.]|$)/i);
    if(m)return '/t'+m[1];
    return '';
  }catch(e){
    var p=toPath(raw).replace(/#.*$/,'');
    var m2=p.match(/(?:^|\/)t(\d+)(?:[-/?.]|$)/i)||p.match(/[?&](?:t|topic_id|showtopic|topic)=(\d+)/i);
    return m2?'/t'+m2[1]:'';
  }
}
function parseForumSearchResults(html,query){
  var doc=new DOMParser().parseFromString(String(html||''),'text/html');
  var found=[],seen={};
  var preferred=Array.prototype.slice.call(doc.querySelectorAll('a.topictitle, .topic-title a, .search-title a, .search-result-title a, a[href*="/t"], a[href*="viewtopic"], a[href*="topic_id="], a[href*="showtopic="]'));
  var allLinks=Array.prototype.slice.call(doc.querySelectorAll('a[href]'));
  /* Keep the preferred links first, but always inspect all anchors if a template uses another markup. */
  var candidates=preferred.concat(allLinks.filter(function(a){return preferred.indexOf(a)===-1;}));
  function textOf(el){return trimAr(el&&(el.innerText||el.textContent)||'');}
  candidates.forEach(function(a){
    if(a.closest('header,nav,footer,#header,#footer,.navbar,.breadcrumb,.pun-crumbs,.latest-topics,.recent-topics,.module,aside,.postprofile,.signature,.pagination,script,style,[hidden],[aria-hidden="true"]'))return;
    var path=forumSearchPath(a.getAttribute('href')||a.href||'');
    if(!path)return;
    var id=extractTid(path)||path;
    if(seen[id])return;
    var title=textOf(a)||trimAr(a.getAttribute('title')||a.getAttribute('aria-label')||'');
    if(!title||title.length<3||title.length>210||/^(اقرأ المزيد|المزيد|عرض الموضوع|رد|اقتباس|الصفحة التالية|السابق|التالي)$/i.test(title))return;
    var row=a.closest('.search-result, .searchresult, .search-row, .topic-row, li, article, dl, tr')||a.parentElement||a;
    var excerptNode=row&&row.querySelector?row.querySelector('.postbody, .post-entry, .content, .search-content, .post-content, .topic-excerpt, .post-text, .search-result-content, .search-result-excerpt, .description, dd'):null;
    var excerpt=excerptNode?textOf(excerptNode):'';
    excerpt=excerpt.replace(title,'').replace(/\s+/g,' ').trim();
    if(excerpt.length>380)excerpt=excerpt.slice(0,377)+'…';
    var authorNode=row&&row.querySelector?row.querySelector('.username, .author, .poster, .postprofile a, .topic-author, .search-author'):null;
    var dateNode=row&&row.querySelector?row.querySelector('time, .date, .post-date, .postdetails, .search-date'):null;
    seen[id]=true;
    var rawTopicHref=a.getAttribute('href')||a.href||path;
    found.push({path:path,url:abs(rawTopicHref),title:title,excerpt:excerpt,author:authorNode?textOf(authorNode):'',date:dateNode?textOf(dateNode):''});
  });
  return found.slice(0,60);
}
function parseForumSearchFeed(xml,query){
  var doc=new DOMParser().parseFromString(String(xml||''),'text/xml');
  if(doc.querySelector('parsererror'))return [];
  var tokens=normAr(query).split(/\s+/).filter(Boolean),items=[],seen={};
  Array.prototype.forEach.call(doc.querySelectorAll('item'),function(item){
    var title=trimAr(item.querySelector('title')&&item.querySelector('title').textContent);
    var link=trimAr(item.querySelector('link')&&item.querySelector('link').textContent);
    var path=forumSearchPath(link);
    if(!title||!path)return;
    var desc=trimAr(item.querySelector('description')&&item.querySelector('description').textContent);
    var hay=normAr(title+' '+desc);
    var score=tokens.reduce(function(n,t){return n+(hay.indexOf(t)!==-1?1:0);},0);
    var id=extractTid(path)||path;
    if(!score||seen[id])return;
    seen[id]=true;
    var author=item.getElementsByTagName('dc:creator')[0]||item.querySelector('author');
    var date=item.querySelector('pubDate');
    items.push({path:path,url:abs(link),title:title,excerpt:desc.slice(0,380),author:author?trimAr(author.textContent):'',date:date?trimAr(date.textContent):'',_score:score});
  });
  items.sort(function(a,b){return b._score-a._score;});
  return items.slice(0,40).map(function(x){delete x._score;return x;});
}
function searchCachedForumTopics(query){
  var q=normAr(query),tokens=q.split(/\s+/).filter(Boolean),all=[],seen={};
  function add(item){
    if(!item)return;
    var path=forumSearchPath(item.path||item.url||'');
    var title=trimAr(item.title||item.name||'');
    if(!path||!title)return;
    var key=extractTid(path)||path;if(seen[key])return;
    var excerpt=trimAr(item.excerpt||item.desc||item.content||'');
    var hay=normAr(title+' '+excerpt+' '+(item.author||''));
    var score=tokens.reduce(function(n,t){return n+(hay.indexOf(t)!==-1?1:0);},0);
    if(!score)return;
    seen[key]=true;
    all.push({path:path,title:title,excerpt:excerpt.slice(0,380),author:trimAr(item.author||''),date:trimAr(item.date||''),_score:score});
  }
  try{
    var cache=JSON.parse(localStorage.getItem(CFG.cacheKey)||'{}');
    Object.keys(cache).forEach(function(key){
      if(key!=='latest'&&key.indexOf('topics_')!==0)return;
      var entry=cache[key];if(!entry||!entry.data)return;
      if(entry.ts&&Date.now()-entry.ts>24*60*60*1000)return;
      var data=entry.data;
      if(Array.isArray(data))data.forEach(add);
      else if(data&&Array.isArray(data.topics))data.topics.forEach(add);
    });
  }catch(e){}
  try{getPending().forEach(add);}catch(e){}
  all.sort(function(a,b){return b._score-a._score;});
  return all.slice(0,40).map(function(x){delete x._score;return x;});
}
function highlightForumSearch(text,query){
  var safe=esc(text||'');
  var q=String(query||'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  if(!q)return safe;
  try{return safe.replace(new RegExp('('+q+')','gi'),'<mark>$1</mark>');}catch(e){return safe;}
}
var activeForumSearchItems=[];
var activeForumSearchSource='live';
var forumPreviewRequestId=0;
function renderForumSearchResults(items,query,source){
  var results=$('forumSearchResults'); if(!results)return;
  activeForumSearchItems=(items||[]).map(function(item){
    var path=forumSearchPath(item.path||item.url||'');
    return Object.assign({},item,{path:path,url:item.url||abs(item.path||path)});
  }).filter(function(item){return item.path&&item.title;});
  activeForumSearchSource=source||'live';
  var isCache=source==='cache';
  $('forumSearchSummary').textContent=isCache
    ?'هذه نتائج محفوظة من مواضيع سبق تحميلها على هذا الجهاز؛ افتح أي عنوان لمحاولة تحميل نصه الأصلي.'
    :(activeForumSearchItems.length?'اختر عنوانًا لعرض محتوى الموضوع داخل النافذة، مع رابط الموضوع الأصلي وخيارات المشاركة.':'اكتمل البحث، ولم نعثر على مواضيع مطابقة لهذه العبارة.');
  $('forumSearchCount').textContent=activeForumSearchItems.length?(activeForumSearchItems.length+(isCache?' نتيجة محفوظة':' نتيجة')):'';
  if(!activeForumSearchItems.length){
    results.innerHTML='<div class="forum-search-empty"><i class="fa-solid fa-book-open"></i><h3>لا توجد نتائج مطابقة</h3><p>جرّب كلمة أقصر أو صياغة مختلفة، ثم أعد البحث.</p></div>';
    return;
  }
  results.innerHTML=activeForumSearchItems.map(function(item,index){
    var topicUrl=item.url||abs(item.path);
    return '<button class="forum-search-result" type="button" data-topic-path="'+esc(item.path)+'" data-topic-url="'+esc(topicUrl)+'" data-topic-title="'+esc(item.title)+'">'+
      '<span class="forum-search-result-index">'+String(index+1).padStart(2,'0')+'</span>'+
      '<span class="forum-search-result-main"><strong>'+highlightForumSearch(item.title,query)+'</strong>'+
      (item.excerpt?'<span class="forum-search-excerpt">'+highlightForumSearch(item.excerpt,query)+'</span>':'<span class="forum-search-excerpt">افتح الموضوع لقراءة محتواه الكامل ومتابعة النقاش.</span>')+
      '<span class="forum-search-meta">'+(item.author?'<span><i class="fa-solid fa-user"></i> '+esc(item.author)+'</span>':'')+(item.date?'<span><i class="fa-regular fa-clock"></i> '+esc(item.date.slice(0,70))+'</span>':'')+'<span><i class="fa-solid fa-book-open"></i> قراءة الموضوع</span></span></span>'+
      '<span class="forum-search-result-arrow"><i class="fa-solid fa-arrow-left"></i></span></button>';
  }).join('');
}
function safeForumTopicUrl(url,path){
  try{
    var u=new URL(url||path,CFG.origin+'/');
    if(u.origin!==new URL(CFG.origin).origin)return CFG.origin+path;
    return u.href;
  }catch(e){return CFG.origin+path;}
}
function sanitizeForumPreviewHtml(html){
  var box=document.createElement('div'); box.innerHTML=String(html||'');
  box.querySelectorAll('script,style,form,button,input,textarea,select,object,embed,ins,.signature,.post-signature,.post-actions,.post-buttons,.post-tools,.post-options,.attachbox,.quote-box').forEach(function(el){el.remove();});
  box.querySelectorAll('*').forEach(function(el){
    Array.prototype.slice.call(el.attributes||[]).forEach(function(a){
      var n=a.name.toLowerCase(),v=String(a.value||'').trim();
      if(n.indexOf('on')===0||n==='srcdoc'||((n==='href'||n==='src'||n==='xlink:href')&&/^\s*javascript:/i.test(v)))el.removeAttribute(a.name);
    });
    if(el.tagName==='IFRAME'){
      var src=el.getAttribute('src')||'';
      var allowed=/^(https?:)?\/\/(www\.)?(youtube\.com|youtube-nocookie\.com|youtu\.be|player\.vimeo\.com|dailymotion\.com|www\.dailymotion\.com)\//i.test(src);
      if(!allowed){el.remove();return;}
      el.setAttribute('loading','lazy');el.setAttribute('allowfullscreen','');
    }
    if(el.tagName==='A'){
      var href=el.getAttribute('href')||'';
      if(href&&!/^#|^mailto:|^tel:/i.test(href)){
        try{el.href=new URL(href,CFG.origin).href;el.target='_blank';el.rel='noopener noreferrer';}catch(e){el.removeAttribute('href');}
      }
    }
    if(el.tagName==='IMG'){
      var im=el.getAttribute('src')||'';
      if(im&&!/^(https?:|data:|blob:)/i.test(im))el.setAttribute('src',abs(im));
      el.setAttribute('loading','lazy');el.style.maxWidth='100%';el.style.height='auto';
    }
  });
  return box.innerHTML;
}
function forumTopicShareToolbar(title,url){
  var u=encodeURIComponent(url),t=encodeURIComponent(title||'موضوع من منتدى نوسا البحر');
  return '<div class="forum-topic-preview-toolbar">'+
    '<button type="button" class="forum-topic-back" onclick="A.backToForumSearchResults()"><i class="fa-solid fa-arrow-right"></i> العودة للنتائج</button>'+
    '<a class="forum-topic-original" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-up-right-from-square"></i> الموضوع الأصلي</a>'+
    '<div class="forum-topic-share" aria-label="مشاركة الموضوع">'+
    '<a title="مشاركة في فيسبوك" aria-label="فيسبوك" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u='+u+'"><i class="fa-brands fa-facebook-f"></i></a>'+
    '<a title="مشاركة في إكس" aria-label="إكس" target="_blank" rel="noopener noreferrer" href="https://twitter.com/intent/tweet?url='+u+'&text='+t+'"><i class="fa-brands fa-x-twitter"></i></a>'+
    '<a title="مشاركة في واتساب" aria-label="واتساب" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+t+'%20'+u+'"><i class="fa-brands fa-whatsapp"></i></a>'+
    '<a title="مشاركة في تيليجرام" aria-label="تيليجرام" target="_blank" rel="noopener noreferrer" href="https://t.me/share/url?url='+u+'&text='+t+'"><i class="fa-brands fa-telegram"></i></a>'+
    '<button type="button" title="نسخ رابط الموضوع" aria-label="نسخ الرابط" data-copy-topic-url="'+esc(url)+'"><i class="fa-solid fa-link"></i></button></div></div>';
}
function renderForumTopicPreview(data,item,url){
  var results=$('forumSearchResults'); if(!results)return;
  var title=(data&&data.title)||item.title||'موضوع المنتدى';
  var posts=(data&&data.posts)||[];
  $('forumSearchSummary').textContent='محتوى الموضوع داخل نافذة البحث · '+posts.length+' مشاركة';
  $('forumSearchCount').textContent='قراءة مباشرة';
  var html=forumTopicShareToolbar(title,url)+'<div class="forum-topic-preview-body"><h3 class="forum-topic-preview-title">'+esc(title)+'</h3>';
  if(!posts.length){
    html+='<div class="forum-search-empty is-error"><i class="fa-solid fa-file-circle-exclamation"></i><h3>تعذر استخراج نص الموضوع</h3><p>يمكن فتح الموضوع الأصلي من الزر أعلى النافذة. قد يستخدم هذا الموضوع قالبًا خاصًا لا تتعرف عليه أداة القراءة بعد.</p></div>';
  }else{
    posts.forEach(function(p,index){
      html+='<article class="forum-topic-preview-post"><div class="forum-topic-preview-posthead"><span class="forum-topic-avatar"><i class="fa-solid fa-user"></i></span><span><strong>'+esc(p.author||'كاتب المنتدى')+'</strong>'+(p.date?'<small>'+esc(p.date)+'</small>':'')+'</span>'+(index===0?'<em>الموضوع</em>':'')+'</div><div class="post-content">'+sanitizeForumPreviewHtml(p.content)+'</div></article>';
    });
  }
  html+='</div>';
  results.innerHTML=html;
}
function openForumTopicPreview(path,url,title){
  var results=$('forumSearchResults'); if(!results)return;
  var cleanPath=forumSearchPath(path||url||'');
  if(!cleanPath){toast('رابط الموضوع غير صالح','warning');return;}
  var originalUrl=safeForumTopicUrl(url,cleanPath);
  var request=++forumPreviewRequestId;
  $('forumSearchSummary').textContent='جارٍ تحميل محتوى الموضوع داخل النافذة...';
  $('forumSearchCount').textContent='تحميل';
  results.innerHTML=forumTopicShareToolbar(title||'موضوع المنتدى',originalUrl)+'<div class="forum-search-loading"><span class="forum-search-spinner"></span><strong>جارٍ فتح الموضوع</strong><p>يتم تحميل المشاركات وتنظيف محتواها قبل عرضها هنا.</p></div>';
  function current(){return request===forumPreviewRequestId&&$('forumSearchModal')&&$('forumSearchModal').classList.contains('show');}
  var cached=null;
  try{cached=cacheGet('topic_'+cleanPath);}catch(e){}
  if(cached&&cached.posts&&cached.posts.length){renderForumTopicPreview(cached,{title:title},originalUrl);return;}
  fetchHtml(originalUrl).then(function(html){
    if(!current())return;
    var data=parseTopic(html);
    if(!data.posts||!data.posts.length){
      var doc=new DOMParser().parseFromString(html,'text/html');
      var fallback=[];
      doc.querySelectorAll('.postbody,.nf-inner,.post-entry,.content.message').forEach(function(el,i){
        var copy=el.cloneNode(true);copy.querySelectorAll('script,style,form,button,input,textarea,select,.signature,.post-actions,.post-buttons').forEach(function(x){x.remove();});
        var text=trimAr(copy.textContent||'');
        if(text.length>4)fallback.push({author:'مشاركة '+(i+1),date:'',content:sanitizeForumPreviewHtml(copy.innerHTML)});
      });
      if(fallback.length)data={title:data.title||title||'موضوع المنتدى',posts:fallback};
    }
    try{cacheSet('topic_'+cleanPath,data);}catch(e){}
    if(current())renderForumTopicPreview(data,{title:title},originalUrl);
  }).catch(function(err){
    if(!current())return;
    $('forumSearchSummary').textContent='تعذر تحميل محتوى الموضوع من نطاق المنتدى.';
    $('forumSearchCount').textContent='';
    results.innerHTML=forumTopicShareToolbar(title||'موضوع المنتدى',originalUrl)+'<div class="forum-search-empty is-error"><i class="fa-solid fa-cloud-arrow-down"></i><h3>تعذر فتح المحتوى داخل النافذة</h3><p>قد تكون الصفحة مفتوحة من ملف محلي أو نطاق آخر، أو يمنع الخادم القراءة العابرة للنطاق. رابط الموضوع الأصلي والمشاركة يظلان متاحين.</p><a class="forum-search-fallback" href="'+esc(originalUrl)+'" target="_blank" rel="noopener noreferrer">فتح الموضوع الأصلي <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div>';
  });
}
function backToForumSearchResults(){
  forumPreviewRequestId++;
  renderForumSearchResults(activeForumSearchItems,activeForumSearchQuery,activeForumSearchSource);
}
function copyForumTopicLink(url){
  var value=String(url||'');
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(value).then(function(){toast('تم نسخ رابط الموضوع','success');}).catch(function(){toast('تعذر نسخ الرابط تلقائياً','warning');});}
  else{var t=document.createElement('textarea');t.value=value;document.body.appendChild(t);t.select();try{document.execCommand('copy');toast('تم نسخ رابط الموضوع','success');}catch(e){toast('تعذر نسخ الرابط','warning');}t.remove();}
}
function initForumSearch(){
  var modal=$('forumSearchModal'),close=$('forumSearchClose'),results=$('forumSearchResults');
  if(!modal||modal.dataset.ready)return;
  modal.dataset.ready='1';
  if(close)close.addEventListener('click',closeForumSearch);
  modal.addEventListener('click',function(e){if(e.target===modal)closeForumSearch();});
  if(results)results.addEventListener('click',function(e){
    var copy=e.target.closest('[data-copy-topic-url]');
    if(copy){e.preventDefault();copyForumTopicLink(copy.getAttribute('data-copy-topic-url'));return;}
    var card=e.target.closest('[data-topic-path]');
    if(!card)return;
    e.preventDefault();
    openForumTopicPreview(card.getAttribute('data-topic-path'),card.getAttribute('data-topic-url'),card.getAttribute('data-topic-title'));
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('show'))closeForumSearch();});
}

function initCreativeUI(){
  var alpha='ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
  buildBrandWideOrbit('brandWideOrbit',Array.from('منتدىنو'));
  buildBrandWideOrbit('brandOrbitSecondary',Array.from('ساالبحر'));
  initForumSearch();
  var orbit=$('toolsOrbit'),dock=$('toolsDock');
  if(orbit&&!orbit.dataset.ready){
    orbit.dataset.ready='1';
    TOOL_DEFS.forEach(function(t,i){
      var b=document.createElement('button'); b.type='button'; b.className='tool-satellite';
      b.style.setProperty('--angle',(i*360/TOOL_DEFS.length)+'deg'); b.setAttribute('data-tool',t.id); b.setAttribute('aria-label',t.name); b.title=t.name;
      b.innerHTML='<i class="fa-solid '+t.icon+'"></i>'; b.onclick=function(){openTool(t.id);}; orbit.appendChild(b);
    });
  }
  var main=$('toolsMainButton');
  if(main&&!main.dataset.ready){main.dataset.ready='1';main.setAttribute('aria-controls','toolsOrbit');main.onclick=function(){var isOpen=dock.classList.toggle('open');main.setAttribute('aria-expanded',isOpen?'true':'false');main.setAttribute('aria-label',isOpen?'إغلاق مدار الأدوات':'فتح الأدوات');};}
  var close=$('toolsClose'),modal=$('toolsModal');
  if(close&&!close.dataset.ready){close.dataset.ready='1';close.onclick=closeTools;}
  if(modal&&!modal.dataset.ready){modal.dataset.ready='1';modal.addEventListener('click',function(e){if(e.target===modal)closeTools();});document.addEventListener('keydown',function(e){if(e.key==='Escape')closeTools();});}
  var themeDay=$('themeDayButton'),themeNight=$('themeNightButton');
  if(themeDay&&!themeDay.dataset.ready){themeDay.dataset.ready='1';themeDay.onclick=function(){setTheme('day');};}
  if(themeNight&&!themeNight.dataset.ready){themeNight.dataset.ready='1';themeNight.onclick=function(){setTheme('night');};}
  var saved='night'; try{saved=localStorage.getItem('nawasa_theme')||'night';}catch(e){} setTheme(saved);
  initHeaderScroll();
  renderToolsHub();
  updateCalendarClock(); setInterval(updateCalendarClock,1000);
}
function openTools(){
  var m=$('toolsModal'); if(!m)return; m.classList.add('show');
  var d=$('toolsDock'); if(d)d.classList.remove('open');
  var b=$('toolsMainButton'); if(b)b.setAttribute('aria-expanded','false');
  renderToolsHub();
}
function closeTools(){var m=$('toolsModal');if(m)m.classList.remove('show');}
function renderToolsHub(){
  $('toolsModalTitle').textContent='مركز أدوات نوسا البحر';
  $('toolsModalSub').textContent='سبع أدوات تفاعلية — ومنها حظك اليوم';
  $('toolContent').innerHTML='';
  $('toolsQuickGrid').innerHTML=TOOL_DEFS.map(function(t){return '<button class="tool-card" type="button" onclick="A.openTool(\''+t.id+'\')"><i class="fa-solid '+t.icon+'"></i><strong>'+t.name+'</strong><small style="font-size:9px;color:#b9ebe4">'+t.desc+'</small></button>';}).join('');
}
function openTool(id){
  var t=TOOL_DEFS.filter(function(x){return x.id===id;})[0]; if(!t)return;
  openTools(); $('toolsModalTitle').textContent=t.name; $('toolsModalSub').textContent=t.desc;
  $('toolContent').innerHTML=toolMarkup(id);
  $('toolContent').scrollIntoView({block:'nearest',behavior:'smooth'});
  if(id==='calendar')renderCalendar();
  if(id==='weather'||id==='prayer'){
    var city=$('toolCity'); if(city)city.value='نوسا البحر';
  }
  if(id==='zodiac')renderZodiac();
  if(id==='fortune')renderFortune();
  if(id==='health')initMedicalHub();
  if(id==='calculator')initCalculator();
}
function medicalHubMarkup(){
 return '<div class="tool-pane medical-hub" dir="rtl">'+
 '<div class="medical-hub-hero"><div><span class="calc-eyebrow">NAWASA MEDICAL CENTER</span><h3><i class="fa-solid fa-heart-pulse"></i> بوابة الصحة والمنتدى الطبي</h3><p>موجز قسم المنتدى الطبي، محركات بحث صحية موثوقة، ومجموعة حاسبات تثقيفية.</p></div><div class="medical-hero-icon"><i class="fa-solid fa-stethoscope"></i></div></div>'+
 '<div class="medical-tabs"><button type="button" class="medical-tab active" data-medical-tab="feed" onclick="A.medicalTab(\'feed\')"><i class="fa-solid fa-rss"></i> موجز المنتدى الطبي</button><button type="button" class="medical-tab" data-medical-tab="calculators" onclick="A.medicalTab(\'calculators\')"><i class="fa-solid fa-calculator"></i> الحاسبات الصحية</button></div>'+
 '<section class="medical-section active" id="medicalFeedSection">'+
 '<div class="medical-feed-top"><div><h4><i class="fa-solid fa-notes-medical"></i> أحدث موضوعات القسم الطبي</h4><p>يعرض أحدث العناوين والمقتطفات من القسم رقم 22.</p></div><a class="medical-feed-open" href="'+CFG.origin+'/feed/?f=22" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-rss"></i> فتح RSS</a></div>'+
 '<div class="medical-feed-list" id="medicalFeedList"><div class="forum-search-loading"><span class="forum-search-spinner"></span><strong>جارٍ تحميل موجز القسم الطبي</strong><p>يتم الاتصال بموجز المنتدى ثم تجربة صفحة القسم عند الحاجة.</p></div></div>'+
 '<div class="medical-search-box"><h4><i class="fa-solid fa-magnifying-glass"></i> ابحث في المصادر الطبية</h4><div class="tool-row"><input id="medicalSearchInput" class="tool-input" type="search" placeholder="مثلاً: ضغط الدم، السكري، التغذية..."/><button class="tool-action" type="button" onclick="A.searchMedicalSources()">بحث</button></div><div id="medicalSearchLinks" class="medical-search-links"><span>اكتب موضوعًا لعرض روابط البحث في المصادر الطبية.</span></div></div>'+
 '<div class="medical-forum-actions"><a href="'+MEDICAL_SECTION_URL+'" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-comments"></i> دخول قسم المنتدى الطبي</a><button type="button" onclick="A.loadMedicalFeed()"><i class="fa-solid fa-rotate"></i> تحديث الموجز</button></div>'+
 '</section>'+
 '<section class="medical-section" id="medicalCalculatorsSection" hidden>'+
 '<div class="medical-calc-intro"><strong>حاسبات صحية وتثقيفية</strong><p>أدخل القيم المطلوبة. النتائج تقديرية ولا تُستخدم للتشخيص أو لتحديد جرعات علاجية.</p></div>'+
 '<div class="medical-calculator-grid">'+
 '<article class="medical-calc-card"><h4><i class="fa-solid fa-weight-scale"></i> مؤشر كتلة الجسم BMI</h4><div class="medical-inputs"><label>الطول (سم)<input class="tool-input" id="healthHeight" type="number" min="100" max="230" step="0.1" placeholder="مثال: 170"></label><label>الوزن (كجم)<input class="tool-input" id="healthWeight" type="number" min="20" max="350" step="0.1" placeholder="مثال: 70"></label></div><button class="tool-action" type="button" onclick="A.calcBMI()">احسب BMI</button><div id="healthResult" class="medical-result" aria-live="polite"></div><small>للبالغين فقط؛ لا يُفسر منفردًا للأطفال أو الحوامل أو الرياضيين.</small></article>'+
 '<article class="medical-calc-card"><h4><i class="fa-solid fa-fire-flame-curved"></i> الأيض والسعرات اليومية</h4><div class="medical-inputs"><label>الجنس المستخدم في المعادلة<select class="tool-input" id="energySex"><option value="female">أنثى</option><option value="male">ذكر</option></select></label><label>العمر (سنة)<input class="tool-input" id="energyAge" type="number" min="18" max="100" value="30"></label><label>الطول (سم)<input class="tool-input" id="energyHeight" type="number" min="120" max="230" value="170"></label><label>الوزن (كجم)<input class="tool-input" id="energyWeight" type="number" min="30" max="300" value="70"></label><label class="full">مستوى النشاط<select class="tool-input" id="energyActivity"><option value="1.2">قليل الحركة</option><option value="1.375">نشاط خفيف (1–3 أيام)</option><option value="1.55" selected>نشاط متوسط (3–5 أيام)</option><option value="1.725">نشاط مرتفع (6–7 أيام)</option><option value="1.9">نشاط شديد جدًا</option></select></label></div><button class="tool-action" type="button" onclick="A.calcEnergyNeeds()">احسب الأيض والسعرات</button><div id="energyResult" class="medical-result" aria-live="polite"></div><small>تقدير بمعادلة Mifflin–St Jeor ومضاعف نشاط عام؛ الاحتياج الفردي قد يختلف.</small></article>'+
 '<article class="medical-calc-card"><h4><i class="fa-solid fa-ruler-combined"></i> قياسات الجسم والوزن المرجعي</h4><div class="medical-inputs"><label>الطول (سم)<input class="tool-input" id="measureHeight" type="number" min="100" max="230" value="170"></label><label>الوزن (كجم)<input class="tool-input" id="measureWeight" type="number" min="20" max="350" value="70"></label><label class="full">محيط الخصر (سم)<input class="tool-input" id="measureWaist" type="number" min="30" max="200" placeholder="اختياري"></label></div><button class="tool-action" type="button" onclick="A.calcBodyMeasures()">احسب القياسات</button><div id="measureResult" class="medical-result" aria-live="polite"></div><small>يشمل BMI ونطاق وزن مرجعي للبالغين ونسبة الخصر للطول ومساحة سطح الجسم (Mosteller).</small></article>'+
 '<article class="medical-calc-card"><h4><i class="fa-solid fa-person-pregnant"></i> الحمل والدورة والإباضة</h4><div class="medical-inputs"><label class="full">تاريخ أول يوم لآخر دورة<input class="tool-input" id="cycleLastPeriod" type="date"></label><label>طول الدورة (يوم)<input class="tool-input" id="cycleLength" type="number" min="21" max="35" value="28"></label></div><button class="tool-action" type="button" onclick="A.calcPregnancyCycle()">احسب التواريخ التقديرية</button><div id="cycleResult" class="medical-result" aria-live="polite"></div><small>حساب تقويمي تقريبي؛ لا يؤكد الحمل ولا يغني عن المتابعة الطبية أو السونار.</small></article>'+
 '<article class="medical-calc-card"><h4><i class="fa-solid fa-heart-pulse"></i> نطاق نبض القلب أثناء النشاط</h4><div class="medical-inputs"><label class="full">العمر (سنة)<input class="tool-input" id="heartAge" type="number" min="15" max="100" value="30"></label></div><button class="tool-action" type="button" onclick="A.calcHeartZones()">احسب النطاق التقريبي</button><div id="heartResult" class="medical-result" aria-live="polite"></div><small>تقدير عام لمناطق النبض؛ قد لا يناسب من لديهم أمراض قلبية أو يتناولون أدوية تؤثر في النبض.</small></article>'+
 '<article class="medical-calc-card"><h4><i class="fa-solid fa-arrow-right-arrow-left"></i> محولات القياسات الطبية</h4><div class="medical-inputs"><label>الجلوكوز (mg/dL)<input class="tool-input" id="glucoseMg" type="number" step="any" placeholder="مثال: 100"></label><label>أو (mmol/L)<input class="tool-input" id="glucoseMmol" type="number" step="any" placeholder="مثال: 5.6"></label><label>الحرارة (°C)<input class="tool-input" id="tempCelsius" type="number" step="any" placeholder="مثال: 37"></label><label>أو (°F)<input class="tool-input" id="tempFahrenheit" type="number" step="any" placeholder="مثال: 98.6"></label></div><button class="tool-action" type="button" onclick="A.convertMedicalUnits()">تحويل القيم</button><div id="conversionResult" class="medical-result" aria-live="polite"></div><small>تحويل وحدات رياضي فقط، ولا يفسر نتيجة تحليل أو يحدد وجود مرض.</small></article>'+
 '</div><div class="tool-note medical-disclaimer"><i class="fa-solid fa-shield-heart"></i> تنبيه: هذه الحاسبات للتثقيف والحساب التقريبي فقط. لا تُستخدم لتشخيص الأمراض أو تغيير الأدوية أو اتخاذ قرار علاجي؛ اعتمد على الطبيب والقياسات المخبرية المعتمدة عند الحاجة.</div>'+
 '</section></div>';
}

function toolMarkup(id){
 if(id==='calendar')return '<div class="tool-pane"><h3><i class="fa-regular fa-calendar-days"></i> التاريخ والتقويم الميلادي والهجري</h3><div class="tool-stat-grid"><div class="tool-stat"><span>الوقت المحلي</span><strong id="toolClock">--:--:--</strong></div><div class="tool-stat"><span>التاريخ الميلادي</span><strong id="toolDate">--</strong></div><div class="tool-stat"><span>التاريخ الهجري</span><strong id="toolHijriDate">--</strong></div></div><div class="calendar-head" style="margin-top:16px"><button class="tool-action" onclick="A.calendarMove(-1)" aria-label="الشهر السابق"><i class="fa-solid fa-chevron-right"></i></button><strong id="calendarMonth"></strong><button class="tool-action" onclick="A.calendarMove(1)" aria-label="الشهر التالي"><i class="fa-solid fa-chevron-left"></i></button></div><div class="calendar-grid" id="calendarGrid"></div><div class="tool-convert-row"><label for="calendarConvertInput">تحويل تاريخ ميلادي إلى هجري</label><input class="tool-input" id="calendarConvertInput" type="date"/><button class="tool-action" type="button" onclick="A.convertHijri()">تحويل التاريخ</button><div id="calendarConvertResult" class="tool-note">اختر تاريخاً لعرض ما يقابله بالتقويم الهجري التقريبي.</div></div><div class="tool-note">يعرض التقويم الشهري الميلادي، ويحوّل التاريخ باستخدام تقويم أم القرى/الهجري الذي يوفره المتصفح عند دعمه. قد يختلف التاريخ الهجري يوماً بحسب اعتماد الرؤية المحلية.</div></div>';
 if(id==='weather')return '<div class="tool-pane"><h3><i class="fa-solid fa-cloud-sun"></i> حالة الطقس الآن</h3><p>أدخل اسم المدينة للحصول على الطقس الحالي من خدمة Open-Meteo، أو استخدم موقع جهازك بعد منح إذن الموقع.</p><div class="tool-row"><input class="tool-input" id="toolCity" value="نوسا البحر" placeholder="اسم المدينة"/><button class="tool-action" onclick="A.loadWeather()">عرض الطقس</button><button class="tool-action" onclick="A.useDeviceLocation(\'weather\')"><i class="fa-solid fa-location-crosshairs"></i> موقعي</button></div><div id="weatherResult" class="tool-content"><div class="tool-note">لم يتم جلب الطقس بعد. اضغط «عرض الطقس» لطلب بيانات حديثة.</div></div><div class="tool-note">قد تختلف النتائج حسب دقة اسم المدينة وتوفر بيانات المحطة الأقرب. لا يحتاج مصدر الطقس إلى مفتاح API.</div></div>';
 if(id==='prayer')return '<div class="tool-pane"><h3><i class="fa-solid fa-mosque"></i> مواقيت الصلاة</h3><p>تُحسب المواقيت بحسب المدينة أو إحداثيات جهازك، مع عرض المصدر وطريقة الحساب.</p><div class="tool-row"><input class="tool-input" id="toolCity" value="نوسا البحر" placeholder="المدينة"/><button class="tool-action" onclick="A.loadPrayer()">عرض المواقيت</button><button class="tool-action" onclick="A.useDeviceLocation(\'prayer\')"><i class="fa-solid fa-location-crosshairs"></i> موقعي</button></div><div id="prayerResult" class="tool-content"><div class="tool-note">حدد المدينة أو استخدم موقعك لعرض مواقيت اليوم.</div></div><div class="tool-note">الأوقات تقديرية وفق طريقة الحساب المختارة؛ قد تختلف دقائق قليلة عن تقويم الجهة الرسمية المحلية.</div></div>';
 if(id==='health')return medicalHubMarkup();
 if(id==='calculator')return `
 <div class="tool-pane advanced-calculator" dir="rtl">
   <div class="calc-hero"><div><span class="calc-eyebrow">SCIENTIFIC LAB</span><h3><i class="fa-solid fa-square-root-variable"></i> الآلة العلمية المتقدمة</h3><p>حسابات علمية، معادلات، رسوم دوال، وهندسة في مساحة واحدة</p></div><div class="calc-hero-icon"><i class="fa-solid fa-function"></i></div></div>
   <div class="calc-tabs" role="tablist" aria-label="أقسام الآلة الحاسبة">
     <button type="button" class="calc-tab active" data-calc-tab="scientific" onclick="A.calcTab('scientific')"><i class="fa-solid fa-calculator"></i> علمية</button>
     <button type="button" class="calc-tab" data-calc-tab="equations" onclick="A.calcTab('equations')"><i class="fa-solid fa-superscript"></i> معادلات ودوال</button>
     <button type="button" class="calc-tab" data-calc-tab="geometry" onclick="A.calcTab('geometry')"><i class="fa-solid fa-shapes"></i> هندسة وأشكال</button>
   </div>
   <section class="calc-section active" id="calcSectionScientific" data-calc-section="scientific">
     <div class="calc-control-row"><button class="tool-action" id="angleModeBtn" onclick="A.toggleAngle()">الوضع: DEG</button><span class="calc-hint">يمكنك الكتابة مباشرة أو استخدام لوحة المفاتيح العلمية</span></div>
     <label class="calc-display-wrap"><span>الإدخال الرياضي</span><input id="calcDisplay" class="calc-display" type="text" dir="ltr" inputmode="decimal" autocomplete="off" spellcheck="false" value="0" aria-label="التعبير الرياضي" onkeydown="if(event.key==='Enter'){event.preventDefault();A.calcKey('=')}"/></label>
     <div class="calc-result-line"><span>النتيجة</span><strong id="calcLiveResult">0</strong><button type="button" class="calc-copy" onclick="A.copyCalcResult()" title="نسخ النتيجة"><i class="fa-regular fa-copy"></i></button></div>
     <div class="calc-grid" id="calcKeys"></div>
     <div class="calc-note-grid"><span><b>ثوابت:</b> π، e، τ</span><span><b>دوال:</b> مثلثية وعكسية ولوغاريتمية</span><span><b>عمليات:</b> أسس، جذور، عاملي ونسب مئوية</span></div>
   </section>
   <section class="calc-section" id="calcSectionEquations" data-calc-section="equations" hidden>
     <div class="calc-subcard"><h4><i class="fa-solid fa-wand-magic-sparkles"></i> حل المعادلات ذات المتغير x</h4><p>اكتب التعبير الذي تريد إيجاد جذوره مثل <code>x^2-5x+6</code>، أو اكتب معادلة مثل <code>x^2=9</code>.</p>
       <div class="calc-field-row"><label for="equationInput">المعادلة أو التعبير</label><input id="equationInput" class="tool-input calc-math-input" dir="ltr" value="x^2-5x+6" placeholder="مثال: x^2 - 5x + 6 = 0"/></div>
       <div class="calc-field-grid"><label>من x<input class="tool-input" id="equationMin" type="number" value="-20" step="any"/></label><label>إلى x<input class="tool-input" id="equationMax" type="number" value="20" step="any"/></label></div>
       <div class="calc-action-row"><button type="button" class="tool-action" onclick="A.solveEquation()"><i class="fa-solid fa-equals"></i> إيجاد الجذور</button><button type="button" class="tool-action secondary" onclick="A.calcDerivative()">المشتقة عند x</button><button type="button" class="tool-action secondary" onclick="A.calcIntegral()">التكامل المحدد</button></div>
       <div class="calc-field-grid"><label>قيمة x للمشتقة<input class="tool-input" id="derivativeAt" type="number" value="1" step="any"/></label><label>بداية التكامل a<input class="tool-input" id="integralA" type="number" value="0" step="any"/></label><label>نهاية التكامل b<input class="tool-input" id="integralB" type="number" value="2" step="any"/></label></div>
       <div class="calc-output" id="equationResult" aria-live="polite">ستظهر الجذور والنتائج هنا.</div>
     </div>
     <div class="calc-subcard"><h4><i class="fa-solid fa-chart-line"></i> رسم الدوال البياني</h4><p>ارسم دوال مثل <code>sin(x)</code> أو <code>x^2-4</code> أو <code>1/x</code>.</p>
       <div class="calc-field-row"><label for="graphExpression">الدالة f(x)</label><input id="graphExpression" class="tool-input calc-math-input" dir="ltr" value="sin(x)" placeholder="مثال: sin(x) + x/4"/></div>
       <div class="calc-field-grid"><label>xmin<input id="graphXMin" class="tool-input" type="number" value="-10" step="any"/></label><label>xmax<input id="graphXMax" class="tool-input" type="number" value="10" step="any"/></label><label>ymin<input id="graphYMin" class="tool-input" type="number" value="-2" step="any"/></label><label>ymax<input id="graphYMax" class="tool-input" type="number" value="2" step="any"/></label></div>
       <div class="calc-action-row"><button type="button" class="tool-action" onclick="A.drawGraph()"><i class="fa-solid fa-chart-area"></i> ارسم الدالة</button><button type="button" class="tool-action secondary" onclick="A.graphPreset('sin(x)')">sin</button><button type="button" class="tool-action secondary" onclick="A.graphPreset('x^2')">x²</button><button type="button" class="tool-action secondary" onclick="A.graphPreset('cos(x)')">cos</button></div>
       <div class="calc-chart-wrap"><canvas id="functionGraph" aria-label="الرسم البياني للدالة"></canvas></div><div class="calc-chart-caption" id="graphCaption">الرسم البياني تفاعلي مع حدود المحاور التي تحددها.</div>
     </div>
   </section>
   <section class="calc-section" id="calcSectionGeometry" data-calc-section="geometry" hidden>
     <div class="calc-subcard"><h4><i class="fa-solid fa-compass-drafting"></i> حساب المحيط والمساحة والحجم للأشكال الشائعة</h4><p>اختر شكلاً هندسياً وأدخل أبعاده لتحصل على القياسات الأساسية.</p>
       <div class="calc-field-row"><label for="geometryShape">نوع الشكل</label><select id="geometryShape" class="tool-input" onchange="A.updateGeometryFields()"><optgroup label="أشكال مستوية"><option value="circle">دائرة</option><option value="square">مربع</option><option value="rectangle">مستطيل</option><option value="triangle">مثلث</option><option value="trapezoid">شبه منحرف</option><option value="ellipse">قطع ناقص / شكل بيضاوي</option><option value="polygon">مضلع منتظم</option></optgroup><optgroup label="مجسمات ثلاثية الأبعاد"><option value="cube">مكعب</option><option value="cuboid">متوازي مستطيلات</option><option value="cylinder">أسطوانة</option><option value="cone">مخروط</option><option value="sphere">كرة</option><option value="hemisphere">نصف كرة</option><option value="triangularPrism">منشور ثلاثي</option></optgroup></select></div>
       <div class="calc-field-grid" id="geometryFields"></div>
       <div class="calc-action-row"><button type="button" class="tool-action" onclick="A.calcGeometry()"><i class="fa-solid fa-calculator"></i> احسب القياسات</button><button type="button" class="tool-action secondary" onclick="A.resetGeometry()">إعادة ضبط</button></div>
       <div class="calc-output" id="geometryResult" aria-live="polite">اختر الشكل وأدخل أبعاده لعرض المحيط أو المساحة أو الحجم.</div>
       <div class="calc-note-grid"><span>تُعرض وحدات الطول كما أدخلتها.</span><span>المساحة بوحدات مربعة.</span><span>الحجم بوحدات مكعبة.</span></div>
     </div>
   </section>
   <div class="tool-note calc-safety-note">يدعم المحلل الدوال الرياضية الشائعة دون تشغيل شيفرات خارجية. المشتقة والتكامل والجذور العددية نتائج تقريبية ضمن حدود المجال المحدد؛ وقد تحتاج بعض المعادلات الخاصة أو المتقطعة إلى أسلوب حل مختلف.</div>
 </div>`;
 if(id==='fortune')return '<div class="tool-pane"><h3><i class="fa-solid fa-sparkles"></i> رسالة اليوم</h3><div id="fortuneResult"></div><div class="tool-note">هذه رسالة تحفيزية ترفيهية تتغير يومياً، وليست تنبؤاً بالمستقبل أو أساساً لاتخاذ القرارات.</div></div>';
 if(id==='zodiac')return '<div class="tool-pane"><h3><i class="fa-solid fa-star"></i> الأبراج الاثنا عشر</h3><p>اختر البرج للاطلاع على تواريخ الفترة والصفات المتداولة في وصفه الترفيهي.</p><div class="zodiac-grid" id="zodiacGrid"></div><div id="zodiacDetail" class="zodiac-detail">اختر برجاً لعرض التفاصيل.</div><div class="tool-note">الأبراج والتوقعات محتوى ترفيهي وثقافي، ولا يوجد دليل علمي يثبت قدرتها على تحديد الشخصية أو التنبؤ بالأحداث.</div></div>';
 return '';
}
function hijriDateText(date){
 try{
  return new Intl.DateTimeFormat('ar-EG-u-ca-islamic', {weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(date);
 }catch(e){
  try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(date);}catch(x){return 'غير متاح في هذا المتصفح';}
 }
}
function updateCalendarClock(){
 var c=$('toolClock'),d=$('toolDate'),h=$('toolHijriDate'); if(!c&&!d&&!h)return; var now=new Date();
 if(c)c.textContent=now.toLocaleTimeString('ar-EG',{hour12:true});
 if(d)d.textContent=now.toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
 if(h)h.textContent=hijriDateText(now);
}
function convertHijri(){
 var input=$('calendarConvertInput'),out=$('calendarConvertResult'); if(!input||!out)return;
 if(!input.value){out.textContent='اختر التاريخ أولاً.';return;}
 var date=new Date(input.value+'T12:00:00');
 if(isNaN(date.getTime())){out.textContent='التاريخ المدخل غير صحيح.';return;}
 var greg=date.toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
 out.innerHTML='<strong>الميلادي:</strong> '+esc(greg)+'<br/><strong>الهجري:</strong> '+esc(hijriDateText(date));
}
function renderCalendar(){
 var grid=$('calendarGrid'),label=$('calendarMonth'); if(!grid||!label)return;
 var first=new Date(toolYear,toolMonth,1), days=new Date(toolYear,toolMonth+1,0).getDate();
 label.textContent=first.toLocaleDateString('ar-EG',{month:'long',year:'numeric'});
 var names=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 grid.innerHTML=names.map(function(n){return '<span>'+n+'</span>';}).join('');
 for(var i=0;i<first.getDay();i++)grid.innerHTML+='<span></span>';
 var now=new Date();
 for(var day=1;day<=days;day++){
  var isToday=now.getFullYear()===toolYear&&now.getMonth()===toolMonth&&now.getDate()===day;
  grid.innerHTML+='<button type="button" class="'+(isToday?'today':'')+'" title="'+day+'">'+day+'</button>';
 }
}
function calendarMove(n){toolMonth+=n;if(toolMonth<0){toolMonth=11;toolYear--;}if(toolMonth>11){toolMonth=0;toolYear++;}renderCalendar();}
function geocodeCity(city){
  var query=String(city||'').trim();
  if(!query || /نوسا\s*البحر/i.test(query)){
    return Promise.resolve({name:'نوسا البحر – مركز أجا، الدقهلية',latitude:30.8417,longitude:31.2889,country:'مصر'});
  }
  return fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(query)+'&count=1&language=ar&format=json').then(function(r){if(!r.ok)throw new Error('تعذر الاتصال بخدمة تحديد المدينة');return r.json();}).then(function(j){if(!j.results||!j.results.length)throw new Error('لم نعثر على المدينة. جرّب كتابة الاسم بالإنجليزية أو اسم أقرب مدينة.');return j.results[0];});
}
function weatherCodeText(code){var map={0:'سماء صافية',1:'صحو غالباً',2:'غائم جزئياً',3:'غائم',45:'ضباب',48:'ضباب متجمد',51:'رذاذ خفيف',53:'رذاذ متوسط',55:'رذاذ كثيف',61:'مطر خفيف',63:'مطر متوسط',65:'مطر غزير',71:'ثلوج خفيفة',73:'ثلوج متوسطة',75:'ثلوج غزيرة',80:'زخات مطر خفيفة',81:'زخات مطر',82:'زخات مطر قوية',95:'عواصف رعدية',96:'عاصفة مع برد',99:'عاصفة قوية'};return map[code]||'حالة جوية متغيرة';}
function loadWeatherAt(lat,lon,place){
 var box=$('weatherResult'); if(!box)return; box.innerHTML='<div class="loading"><i class="fa-solid fa-circle-notch"></i><p>جارٍ جلب حالة الطقس...</p></div>';
 var url='https://api.open-meteo.com/v1/forecast?latitude='+lat+'&longitude='+lon+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=sunrise,sunset&timezone=auto';
 fetch(url).then(function(r){if(!r.ok)throw new Error('خدمة الطقس غير متاحة حالياً');return r.json();}).then(function(j){var c=j.current||{},d=j.daily||{};box.innerHTML='<div class="tool-stat-grid"><div class="tool-stat"><span>الموقع</span><strong>'+esc(place||'الموقع المحدد')+'</strong></div><div class="tool-stat"><span>الحرارة الحالية</span><strong>'+esc(c.temperature_2m)+'°</strong></div><div class="tool-stat"><span>المحسوسة</span><strong>'+esc(c.apparent_temperature)+'°</strong></div><div class="tool-stat"><span>الحالة</span><strong>'+weatherCodeText(c.weather_code)+'</strong></div><div class="tool-stat"><span>الرطوبة</span><strong>'+esc(c.relative_humidity_2m)+'%</strong></div><div class="tool-stat"><span>سرعة الرياح</span><strong>'+esc(c.wind_speed_10m)+' كم/س</strong></div><div class="tool-stat"><span>الشروق</span><strong>'+esc(d.sunrise&&d.sunrise[0]?d.sunrise[0].slice(11,16):'—')+'</strong></div><div class="tool-stat"><span>الغروب</span><strong>'+esc(d.sunset&&d.sunset[0]?d.sunset[0].slice(11,16):'—')+'</strong></div></div><p class="tool-note">آخر تحديث: '+new Date(c.time||Date.now()).toLocaleString('ar-EG')+' · المصدر: Open-Meteo</p>';}).catch(function(e){box.innerHTML='<div class="notice error">'+esc(e.message)+'</div>';});
}
function loadWeather(){var c=$('toolCity');geocodeCity(c?c.value.trim():'').then(function(p){loadWeatherAt(p.latitude,p.longitude,[p.name,p.admin1,p.country].filter(Boolean).join('، '));}).catch(function(e){$('weatherResult').innerHTML='<div class="notice error">'+esc(e.message)+'</div>';});}
function prayerAt(lat,lon,place){
 var box=$('prayerResult');if(!box)return;box.innerHTML='<div class="loading"><i class="fa-solid fa-circle-notch"></i><p>جارٍ حساب المواقيت...</p></div>';
 var n=new Date(),date=('0'+n.getDate()).slice(-2)+'-'+('0'+(n.getMonth()+1)).slice(-2)+'-'+n.getFullYear();
 var url='https://api.aladhan.com/v1/timings/'+date+'?latitude='+lat+'&longitude='+lon+'&method=5';
 fetch(url).then(function(r){if(!r.ok)throw new Error('تعذر الوصول إلى خدمة مواقيت الصلاة');return r.json();}).then(function(j){if(j.code!==200||!j.data)throw new Error('لم تصل بيانات المواقيت');var x=j.data.timings,items=[['الفجر',x.Fajr],['الشروق',x.Sunrise],['الظهر',x.Dhuhr],['العصر',x.Asr],['المغرب',x.Maghrib],['العشاء',x.Isha]];box.innerHTML='<p style="color:#b9ebe4;font-size:11px">'+esc(place||j.data.meta.timezone||'الموقع المحدد')+' · '+esc(j.data.date.readable||date)+'</p><div class="tool-stat-grid">'+items.map(function(v){return '<div class="tool-stat"><span>'+v[0]+'</span><strong>'+esc(v[1])+'</strong></div>';}).join('')+'</div><p class="tool-note">طريقة الحساب: أم القرى (5). المنطقة الزمنية: '+esc(j.data.meta.timezone||'حسب الموقع')+' · المصدر: AlAdhan API</p>';}).catch(function(e){box.innerHTML='<div class="notice error">'+esc(e.message)+'</div>';});
}
function loadPrayer(){var c=$('toolCity');var city=c?c.value.trim():'نوسا البحر';geocodeCity(city).then(function(p){prayerAt(p.latitude,p.longitude,[p.name,p.admin1,p.country].filter(Boolean).join('، '));}).catch(function(e){$('prayerResult').innerHTML='<div class="notice error">'+esc(e.message)+'</div>';});}
function useDeviceLocation(kind){
 if(!navigator.geolocation){toast('المتصفح لا يدعم تحديد الموقع','warning');return;}
 var box=$(kind==='weather'?'weatherResult':'prayerResult');if(box)box.innerHTML='<div class="loading"><i class="fa-solid fa-location-crosshairs"></i><p>بانتظار إذن الموقع...</p></div>';
 navigator.geolocation.getCurrentPosition(function(pos){var a=pos.coords.latitude,b=pos.coords.longitude;if(kind==='weather')loadWeatherAt(a,b,'موقع الجهاز');else prayerAt(a,b,'موقع الجهاز');},function(err){if(box)box.innerHTML='<div class="notice error">لم يُسمح بتحديد الموقع أو تعذر الحصول عليه. أدخل المدينة يدوياً. ('+esc(err.message)+')</div>';},{enableHighAccuracy:false,timeout:12000,maximumAge:300000});
}
function calcBMI(){var h=Number($('healthHeight').value),w=Number($('healthWeight').value),box=$('healthResult');if(!(h>=50&&h<=250&&w>=10&&w<=350)){box.innerHTML='<div class="notice error">أدخل طولاً بين 50 و250 سم ووزناً بين 10 و350 كجم.</div>';return;}var bmi=w/Math.pow(h/100,2),label=bmi<18.5?'أقل من النطاق المعتاد للبالغين':bmi<25?'ضمن النطاق المعتاد للبالغين':bmi<30?'أعلى من النطاق المعتاد للبالغين':'مرتفع وفق تصنيف BMI للبالغين';box.innerHTML='<div class="health-result"><strong style="font-size:21px;color:#f0c991">'+bmi.toFixed(1)+'</strong><br>'+label+'<p>مؤشر كتلة الجسم أداة فرز تقريبية، ولا يقيس تركيب الجسم أو يشخّص حالة صحية بمفرده.</p></div>';}
var dailyFortuneText={
 general:['ابدأ يومك بخطوة مرتبة ولا تستعجل الوصول إلى النتيجة.','قد يفيدك الإصغاء قبل الرد؛ التفاصيل الصغيرة تصنع فارقًا.','وازن بين الحماس والهدوء، واختر ما تستطيع إنجازه الآن.','وقت مناسب لمراجعة خطة مؤجلة وإعادة ترتيب الأولويات.','اترك مساحة لفكرة جديدة، لكن اختبرها بهدوء قبل الالتزام.','لا تحمل يومك أكثر مما يحتمل؛ التدرج أفضل من التشتت.','تواصل بوضوح وابتعد عن الافتراضات غير المؤكدة.','امنح نفسك فرصة للتعلم من تجربة سابقة دون لوم.','رتّب وقتك حول أهم مهمة، واترك الباقي لما بعد ذلك.','قد تجد فائدة في التعاون وتقاسم المسؤوليات.','تعامل بمرونة مع تغيير الخطة، واحتفظ بهدفك الأساسي.','استثمر لحظة صفاء في قراءة أو مراجعة أو تخطيط بسيط.'],
 work:['قسّم المهمة الكبيرة إلى خطوات قصيرة قابلة للإنجاز.','راجع الأرقام والتفاصيل قبل إرسال قرار أو رسالة مهمة.','اطلب رأيًا ثانيًا عند الحاجة، فالتعاون يوفر الوقت.','ابدأ بالأولوية الأعلى بدل الانشغال بالمهام السهلة فقط.','التنظيم الهادئ يسبق السرعة؛ جهّز أدواتك أولًا.','تعامل مع الملاحظات باعتبارها فرصة لتحسين العمل.','تجنّب تعدد المهام عندما تحتاج إلى تركيز عميق.','ضع موعدًا واقعيًا، ولا تعد بما يتجاوز وقتك.','فكرة إبداعية قد تستحق تدوينها ومراجعتها لاحقًا.','حافظ على تواصل مهني واضح ومختصر.','أنهِ ما بدأته قبل فتح مشروع جديد.','خصص وقتًا قصيرًا للتعلم أو تطوير مهارة.'],
 relations:['استمع باهتمام وعبّر عن تقديرك بكلمة صادقة.','لا تفسر الصمت على أنه موقف؛ اسأل بلطف عند الحاجة.','الوضوح والاحترام يختصران كثيرًا من سوء الفهم.','امنح المقربين وقتًا دون انشغال بالشاشة.','تجنّب النقاش الحاد إذا كان التعب أو التوتر حاضرًا.','رسالة لطيفة قد تعيد دفء التواصل.','ضع حدودًا هادئة وواضحة عندما تحتاج إلى مساحة.','تقبّل اختلاف الرأي دون تحويله إلى خلاف شخصي.','شارك فكرة أو ذكرى جميلة مع شخص تثق به.','التوازن بين العطاء والاهتمام بالنفس مهم.','اختر الحوار المباشر بدل التخمين.','التسامح لا يمنعك من توضيح ما أزعجك.'],
 wellbeing:['خذ استراحة قصيرة بين المهام واشرب الماء بانتظام.','حافظ على موعد نوم مناسب قدر الإمكان.','الحركة الخفيفة الملائمة لقدرتك قد تساعد على تنشيط اليوم.','خفف الضوضاء الرقمية وامنح ذهنك دقائق هادئة.','اختر وجبة متوازنة تناسب احتياجاتك وظروفك.','لا تهمل الراحة عند الشعور بالإرهاق.','اجعل نشاطك متدرجًا ومناسبًا لحالتك الصحية.','خصص دقائق للتنفس الهادئ أو الاسترخاء.','وازن بين وقت العمل ووقت العائلة والراحة.','راقب احتياجات جسمك دون مبالغة في تفسير الإشارات.','الخروج إلى الهواء الطلق قد يمنحك تجديدًا لطيفًا.','اطلب المشورة المتخصصة عند استمرار أي عرض صحي.'],
 advice:['الأفضل اليوم هو القرار الواضح لا القرار المتعجل.','اكتب أهم ثلاث أولويات ولا تشتت جهدك.','اترك مساحة للتغيير دون التخلي عن مبادئك.','اسأل عندما لا تكون المعلومة مكتملة.','ابدأ بما تستطيع، ثم حسّن النتيجة خطوة خطوة.','لا تقارن إيقاعك بإيقاع الآخرين.','احفظ وقتك لما يضيف قيمة حقيقية.','كن كريمًا في التقدير ودقيقًا في الوعود.','تعلّم من الماضي دون أن تسمح له بتعطيل الحاضر.','اختر الهدوء عندما لا تكون الاستجابة العاجلة ضرورية.','وثّق الفكرة الجيدة قبل أن تنساها.','اجعل نهاية اليوم فرصة لمراجعة بسيطة وممتنة.']
};
function fortuneSeedFor(date,index){return (date.getFullYear()*10000+(date.getMonth()+1)*100+date.getDate()+index*17);}
function dailyFortuneForSign(sign,index,date){
  var seed=fortuneSeedFor(date,index);
  function pick(key,offset){var a=dailyFortuneText[key];return a[(seed+offset*7+index*3)%a.length];}
  return {general:pick('general',1),work:pick('work',2),relations:pick('relations',3),wellbeing:pick('wellbeing',4),advice:pick('advice',5)};
}
function renderFortune(){
  var box=$('fortuneResult');if(!box)return;
  var date=new Date(),dateLabel=date.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  var cards=zodiacData.map(function(z,index){
    var f=dailyFortuneForSign(z,index,date);
    return '<article class="fortune-sign-card"><div class="fortune-sign-head"><span class="fortune-sign-symbol">'+z.symbol+'</span><span><strong>'+esc(z.name)+'</strong><small>'+z.from[1]+'/'+z.from[0]+' – '+z.to[1]+'/'+z.to[0]+'</small></span><em>'+esc(z.element)+'</em></div><p class="fortune-general">'+esc(f.general)+'</p><div class="fortune-detail-lines"><p><b><i class="fa-solid fa-briefcase"></i> العمل والتعلّم:</b> '+esc(f.work)+'</p><p><b><i class="fa-solid fa-heart"></i> العلاقات:</b> '+esc(f.relations)+'</p><p><b><i class="fa-solid fa-leaf"></i> العافية:</b> '+esc(f.wellbeing)+'</p><p><b><i class="fa-solid fa-lightbulb"></i> نصيحة اليوم:</b> '+esc(f.advice)+'</p></div></article>';
  }).join('');
  box.innerHTML='<div class="fortune-datebar"><span><i class="fa-regular fa-calendar-days"></i> '+esc(dateLabel)+'</span><span><i class="fa-solid fa-sparkles"></i> قراءة اليوم للأبراج الاثني عشر</span></div><div class="fortune-sign-grid">'+cards+'</div><div class="tool-note">هذه فقرات ترفيهية عامة للتسلية والتأمل، وليست تنبؤات علمية أو أساسًا لاتخاذ قرارات شخصية أو مالية أو صحية.</div>';
}

function zodiacForDate(d){var m=d.getMonth()+1,day=d.getDate();return zodiacData.filter(function(z){var a=z.from,b=z.to;if(z.name==='الجدي')return (m===12&&day>=22)||(m===1&&day<=19);return (m===a[0]&&day>=a[1])||(m===b[0]&&day<=b[1]);})[0]||zodiacData[0];}
function renderZodiac(selected){var grid=$('zodiacGrid'),detail=$('zodiacDetail');if(!grid||!detail)return;grid.innerHTML=zodiacData.map(function(z){return '<button class="zodiac-button '+(selected===z.name?'active':'')+'" type="button" onclick="A.selectZodiac(\''+z.name+'\')"><span style="font-size:20px;display:block;color:#f0c991">'+z.symbol+'</span>'+z.name+'</button>';}).join('');var z=zodiacData.filter(function(q){return q.name===(selected||zodiacForDate(new Date()).name);})[0];detail.innerHTML='<strong style="font-size:16px;color:#f0c991">'+z.symbol+' '+z.name+'</strong><br>الفترة: '+z.from[1]+'/'+z.from[0]+' – '+z.to[1]+'/'+z.to[0]+'<br>العنصر في التصنيف التقليدي: '+z.element+'<br>سمات متداولة ترفيهياً: '+z.traits;}
function selectZodiac(name){renderZodiac(name);}
/* محرك رياضي آمن: محلل تعبيرات مستقل، لا يستخدم eval أو Function */
function tokenizeMath(input){
 var s=String(input||'').replace(/π/g,'pi').replace(/τ/g,'tau').replace(/×/g,'*').replace(/÷/g,'/').replace(/[−–]/g,'-').replace(/√/g,'sqrt');
 // دعم الضرب الضمني مثل 2x و 3pi و 2(x+1)، مع عدم الفصل بين اسم الدالة وقوسها.
 s=s.replace(/(\d|\))\s*(?=(?:pi|tau|e|x)\b|\()/gi,'$1*');
 var re=/\s*(?:(\d+(?:\.\d*)?|\.\d+)(?:([eE][+-]?\d+))?|([a-zA-Z]+)|([()+\-*/^%!%,]))/gy;
 var out=[],i=0;
 while(i<s.length){re.lastIndex=i;var m=re.exec(s);if(!m)throw new Error('رمز غير مفهوم قرب: '+s.slice(i,i+12));out.push(m[1]!==undefined?m[1]+(m[2]||''):m[3]!==undefined?m[3].toLowerCase():m[4]);i=re.lastIndex;}
 return out;
}
function evaluateMath(input,variables){
 var t=tokenizeMath(input),p=0,vars=variables||{};
 function peek(){return t[p];}function eat(){return t[p++];}
 function factorial(n){if(n<0||n>170||Math.floor(n)!==n)throw new Error('العامل ! للأعداد الصحيحة من 0 إلى 170');var r=1;for(var i=2;i<=n;i++)r*=i;return r;}
 var fns={
  sin:function(v){return Math.sin(calcAngle==='DEG'?v*Math.PI/180:v);},cos:function(v){return Math.cos(calcAngle==='DEG'?v*Math.PI/180:v);},tan:function(v){return Math.tan(calcAngle==='DEG'?v*Math.PI/180:v);},sec:function(v){return 1/Math.cos(calcAngle==='DEG'?v*Math.PI/180:v);},csc:function(v){return 1/Math.sin(calcAngle==='DEG'?v*Math.PI/180:v);},cot:function(v){return 1/Math.tan(calcAngle==='DEG'?v*Math.PI/180:v);},
  asin:function(v){var z=Math.asin(v);return calcAngle==='DEG'?z*180/Math.PI:z;},acos:function(v){var z=Math.acos(v);return calcAngle==='DEG'?z*180/Math.PI:z;},atan:function(v){var z=Math.atan(v);return calcAngle==='DEG'?z*180/Math.PI:z;},asec:function(v){var z=Math.acos(1/v);return calcAngle==='DEG'?z*180/Math.PI:z;},acsc:function(v){var z=Math.asin(1/v);return calcAngle==='DEG'?z*180/Math.PI:z;},acot:function(v){var z=Math.atan(1/v);return calcAngle==='DEG'?z*180/Math.PI:z;},atan2:function(y,x){var z=Math.atan2(y,x);return calcAngle==='DEG'?z*180/Math.PI:z;},
  sqrt:Math.sqrt,cbrt:Math.cbrt,log:Math.log10,log10:Math.log10,ln:Math.log,abs:Math.abs,exp:Math.exp,floor:Math.floor,ceil:Math.ceil,round:Math.round,
  sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,asinh:Math.asinh,acosh:Math.acosh,atanh:Math.atanh,sign:Math.sign,trunc:Math.trunc,
  min:Math.min,max:Math.max,pow:Math.pow,hypot:Math.hypot,mod:function(a,b){return a%b;},deg:function(v){return v*180/Math.PI;},rad:function(v){return v*Math.PI/180}
 };
 function primary(){
  var x=peek();
  if(x==='('){eat();var v=expr();if(eat()!==')')throw new Error('قوس غير مغلق');return v;}
  if(!x)throw new Error('أكمل العملية');
  if(/^\d/.test(x)||/^\.\d/.test(x)){eat();return Number(x);}
  if(/^[a-z]+$/i.test(x)){
   eat();var name=x.toLowerCase();
   if(name==='pi')return Math.PI;if(name==='e')return Math.E;if(name==='tau')return Math.PI*2;if(name==='phi')return (1+Math.sqrt(5))/2;
   if(name==='x'){if(typeof vars.x!=='number')throw new Error('المتغير x يحتاج إلى قيمة');return vars.x;}
   if(name==='ans'){if(typeof vars.ans!=='number')throw new Error('لا توجد نتيجة سابقة');return vars.ans;}
   if(peek()==='('){eat();var args=[];if(peek()!==')'){args.push(expr());while(peek()===','){eat();args.push(expr());}}if(eat()!==')')throw new Error('قوس الدالة غير مغلق');if(!fns[name])throw new Error('دالة غير مدعومة: '+name);if(name==='log'&&args.length===2)return Math.log(args[0])/Math.log(args[1]);return fns[name].apply(null,args);}
   throw new Error('استخدم '+name+' مع أقواس، مثل '+name+'(2)');
  }
  throw new Error('قيمة غير صالحة: '+x);
 }
 function postfix(){var v=primary();while(peek()==='!'||peek()==='%'){var op=eat();v=op==='!'?factorial(v):v/100;}return v;}
 function power(){var v=postfix();if(peek()==='^'){eat();v=Math.pow(v,unary());}return v;}
 function unary(){if(peek()==='+'){eat();return unary();}if(peek()==='-'){eat();return -unary();}return power();}
 function term(){var v=unary();while(peek()==='*'||peek()==='/'){var op=eat(),w=unary();v=op==='*'?v*w:v/w;}return v;}
 function expr(){var v=term();while(peek()==='+'||peek()==='-'){var op=eat(),w=term();v=op==='+'?v+w:v-w;}return v;}
 var result=expr();if(p<t.length)throw new Error('رمز زائد: '+t[p]);if(!isFinite(result))throw new Error('النتيجة غير معرفة في الأعداد الحقيقية');return result;
}
var calcLastAnswer=0;
function initCalculator(){
 var g=$('calcKeys');if(!g)return;
 var keys=[
  ['AC','op'],['DEL','op'],['(','op'],[')','op'],['%','op'],['÷','op'],
  ['sin(','fn'],['cos(','fn'],['tan(','fn'],['sec(','fn'],['csc(','fn'],['cot(','fn'],
  ['asin(','fn'],['acos(','fn'],['atan(','fn'],['asec(','fn'],['acsc(','fn'],['acot(','fn'],
  ['sqrt(','fn'],['cbrt(','fn'],['ln(','fn'],['log(','fn'],['abs(','fn'],['exp(','fn'],
  ['7',''],['8',''],['9',''],['×','op'],['^','op'],['!','op'],
  ['4',''],['5',''],['6',''],['−','op'],['pi','op'],['e','op'],
  ['1',''],['2',''],['3',''],['+','op'],['x','op'],['tau','op'],
  ['0',''],['.',''],[',','op'],['min(','fn'],['max(','fn'],['=','equal']
 ];
 g.innerHTML=keys.map(function(k){return '<button type="button" class="'+k[1]+'" onclick="A.calcKey(\''+k[0]+'\')">'+k[0]+'</button>';}).join('');
 var d=$('calcDisplay');if(d&&!d.dataset.bound){d.dataset.bound='1';d.addEventListener('input',updateCalcLive);d.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();calcKey('=');}});}
 updateCalcLive();updateGeometryFields();
}
function updateCalcLive(){var d=$('calcDisplay'),out=$('calcLiveResult');if(!d||!out)return;try{var v=evaluateMath(d.value||'0',{ans:calcLastAnswer});out.textContent=prettyCalc(v);}catch(e){out.textContent='…';}}
function prettyCalc(v){if(!isFinite(v))return 'غير معرّف';if(Math.abs(v)<1e-12)return '0';return Number(v.toPrecision(12)).toLocaleString('en-US',{maximumFractionDigits:10});}
function calcKey(k){
 var d=$('calcDisplay');if(!d)return;
 if(k==='AC'){d.value='0';updateCalcLive();return;}
 if(k==='DEL'){d.value=d.value.length>1?d.value.slice(0,-1):'0';updateCalcLive();return;}
 if(k==='='){try{var result=evaluateMath(d.value||'0',{ans:calcLastAnswer});calcLastAnswer=result;d.value=String(Number(result.toPrecision(13)));var live=$('calcLiveResult');if(live)live.textContent=prettyCalc(result);}catch(e){var live=$('calcLiveResult');if(live)live.textContent='خطأ: '+e.message;}return;}
 if(d.value==='0'||d.value.indexOf('خطأ:')===0)d.value='';d.value+=k;updateCalcLive();d.focus();
}
function toggleAngle(){calcAngle=calcAngle==='DEG'?'RAD':'DEG';var b=$('angleModeBtn');if(b)b.textContent='الوضع: '+calcAngle;updateCalcLive();if($('functionGraph'))drawGraph();}
function calcTab(name){
 document.querySelectorAll('[data-calc-tab]').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-calc-tab')===name);});
 document.querySelectorAll('[data-calc-section]').forEach(function(sec){var on=sec.getAttribute('data-calc-section')===name;sec.hidden=!on;sec.classList.toggle('active',on);});
 if(name==='equations'&&$('functionGraph'))drawGraph();
 if(name==='geometry')updateGeometryFields();
}
function expressionForSolve(){var raw=String(($('equationInput')||{}).value||'').trim();if(!raw)throw new Error('اكتب المعادلة أولاً');var parts=raw.split('=');if(parts.length>2)throw new Error('اكتب طرفين فقط للمعادلة');return parts.length===2?'('+parts[0]+')-('+parts[1]+')':raw;}
function solveEquation(){
 var box=$('equationResult');if(!box)return;try{
  var expr=expressionForSolve(),lo=Number($('equationMin').value),hi=Number($('equationMax').value);
  if(!isFinite(lo)||!isFinite(hi)||lo>=hi)throw new Error('تحقق من مجال x؛ يجب أن تكون البداية أصغر من النهاية.');
  var steps=2400,dx=(hi-lo)/steps,roots=[],prevX=lo,prevY=evaluateMath(expr,{x:lo});
  function addRoot(x){if(!isFinite(x))return;if(!roots.some(function(r){return Math.abs(r-x)<1e-5*Math.max(1,Math.abs(x));}))roots.push(x);}
  if(Math.abs(prevY)<1e-8)addRoot(prevX);
  for(var i=1;i<=steps;i++){
   var x=lo+i*dx,y;try{y=evaluateMath(expr,{x:x});}catch(e){prevX=x;prevY=NaN;continue;}
   if(Math.abs(y)<1e-8)addRoot(x);
   if(isFinite(prevY)&&isFinite(y)&&prevY*y<0){var a=prevX,b=x,fa=prevY;for(var j=0;j<65;j++){var mid=(a+b)/2,fm=evaluateMath(expr,{x:mid});if(Math.abs(fm)<1e-12){a=b=mid;break;}if(fa*fm<=0)b=mid;else{a=mid;fa=fm;}}addRoot((a+b)/2);}
   prevX=x;prevY=y;
  }
  // محاولات نيوتن متعددة البدايات لالتقاط الجذور المزدوجة التي لا تغيّر إشارة الدالة.
  for(var seed=0;seed<=48;seed++){
   var nx=lo+(hi-lo)*seed/48;
   for(var ni=0;ni<45;ni++){
    var nv;try{nv=evaluateMath(expr,{x:nx});}catch(ex){break;}
    if(Math.abs(nv)<1e-9){if(nx>=lo&&nx<=hi)addRoot(nx);break;}
    var nh=Math.max(1e-6,Math.abs(nx)*1e-6),nd;try{nd=(evaluateMath(expr,{x:nx+nh})-evaluateMath(expr,{x:nx-nh}))/(2*nh);}catch(ex2){break;}
    if(!isFinite(nd)||Math.abs(nd)<1e-12)break;
    var next=nx-nv/nd;if(!isFinite(next)||next<lo-(hi-lo)*.1||next>hi+(hi-lo)*.1)break;
    if(Math.abs(next-nx)<1e-11){nx=next;break;}nx=next;
   }
   if(nx>=lo&&nx<=hi){try{if(Math.abs(evaluateMath(expr,{x:nx}))<1e-7)addRoot(nx);}catch(ignore){}}
  }
  roots.sort(function(a,b){return a-b;});
  if(!roots.length){box.innerHTML='<div class="calc-empty-result"><i class="fa-solid fa-circle-info"></i> لم نعثر على جذر ضمن المجال المحدد. قد تكون الحلول خارج المجال أو مركبة أو تحتاج طريقة عددية متخصصة.</div>';return;}
  box.innerHTML='<strong class="calc-output-title">الجذور التقريبية ('+roots.length+')</strong><div class="calc-roots">'+roots.map(function(r,i){return '<span><b>x'+(i+1)+'</b><strong>'+prettyCalc(r)+'</strong></span>';}).join('')+'</div><small>طريقة عددية هجينة: مسح المجال والتنصيف ومحاولات نيوتن متعددة البدايات.</small>';
 }catch(e){box.innerHTML='<div class="calc-error">'+esc(e.message)+'</div>';}
}
function expressionForGraph(){var el=$('graphExpression');return String(el&&el.value||'').trim()||'sin(x)';}
function calcDerivative(){var box=$('equationResult');if(!box)return;try{var expr=expressionForSolve(),x=Number($('derivativeAt').value);if(!isFinite(x))throw new Error('أدخل قيمة صحيحة لـ x');var h=Math.max(1e-5,Math.abs(x)*1e-5),d=(evaluateMath(expr,{x:x+h})-evaluateMath(expr,{x:x-h}))/(2*h);box.innerHTML='<strong class="calc-output-title">المشتقة العددية عند x = '+prettyCalc(x)+'</strong><div class="calc-big-number">f\'('+prettyCalc(x)+') ≈ '+prettyCalc(d)+'</div><small>تقريب الفروق المركزية باستخدام خطوة h = '+prettyCalc(h)+'</small>';}catch(e){box.innerHTML='<div class="calc-error">'+esc(e.message)+'</div>';}}
function calcIntegral(){var box=$('equationResult');if(!box)return;try{var expr=expressionForSolve(),a=Number($('integralA').value),b=Number($('integralB').value);if(!isFinite(a)||!isFinite(b)||a===b)throw new Error('أدخل حدّي تكامل مختلفين');var n=1200;if(n%2)n++;var h=(b-a)/n,sum=evaluateMath(expr,{x:a})+evaluateMath(expr,{x:b});for(var i=1;i<n;i++)sum+=(i%2?4:2)*evaluateMath(expr,{x:a+i*h});var val=sum*h/3;box.innerHTML='<strong class="calc-output-title">التكامل المحدد بطريقة سمبسون</strong><div class="calc-big-number">∫ f(x) dx ≈ '+prettyCalc(val)+'</div><small>من '+prettyCalc(a)+' إلى '+prettyCalc(b)+' · '+n+' تقسيمات عددية</small>';}catch(e){box.innerHTML='<div class="calc-error">'+esc(e.message)+'</div>';}}
function graphPreset(expr){var el=$('graphExpression');if(el)el.value=expr;drawGraph();}
function drawGraph(){
 var canvas=$('functionGraph');if(!canvas)return;var expr=expressionForGraph(),xMin=Number($('graphXMin').value),xMax=Number($('graphXMax').value),yMin=Number($('graphYMin').value),yMax=Number($('graphYMax').value),caption=$('graphCaption');
 if(![xMin,xMax,yMin,yMax].every(isFinite)||xMin>=xMax||yMin>=yMax){if(caption)caption.textContent='تحقق من حدود المحاور؛ يجب أن تكون القيمة الصغرى أقل من الكبرى.';return;}
 var rect=canvas.getBoundingClientRect(),cssW=Math.max(320,rect.width||640),cssH=Math.max(220,Math.min(420,cssW*.56)),dpr=Math.min(window.devicePixelRatio||1,2);
 canvas.width=Math.round(cssW*dpr);canvas.height=Math.round(cssH*dpr);canvas.style.height=cssH+'px';var ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);
 var W=cssW,H=cssH,pad={l:48,r:14,t:16,b:30},pw=W-pad.l-pad.r,ph=H-pad.t-pad.b;
 var day=document.body.getAttribute('data-theme')==='day',grid=day?'rgba(35,105,103,.16)':'rgba(185,235,228,.16)',axis=day?'#567b78':'#d5e9e3',ink=day?'#365d5b':'#c3ddd7',curve=day?'#147f7e':'#f0c991';
 ctx.clearRect(0,0,W,H);ctx.fillStyle=day?'#f7fbf9':'#081f30';ctx.fillRect(0,0,W,H);
 function px(x){return pad.l+(x-xMin)/(xMax-xMin)*pw;}function py(y){return pad.t+(yMax-y)/(yMax-yMin)*ph;}
 var sx=(xMax-xMin)/10,sy=(yMax-yMin)/8;function nice(v){var p=Math.pow(10,Math.floor(Math.log10(Math.abs(v)||1))),n=v/p;return (n<=1?1:n<=2?2:n<=5?5:10)*p;};sx=nice(sx);sy=nice(sy);
 ctx.lineWidth=1;ctx.strokeStyle=grid;ctx.fillStyle=ink;ctx.font='10px Cairo, sans-serif';ctx.textAlign='center';
 for(var gx=Math.ceil(xMin/sx)*sx;gx<=xMax;gx+=sx){var xx=px(gx);ctx.beginPath();ctx.moveTo(xx,pad.t);ctx.lineTo(xx,H-pad.b);ctx.stroke();ctx.fillText(Number(gx.toPrecision(4)),xx,H-9);}
 ctx.textAlign='right';for(var gy=Math.ceil(yMin/sy)*sy;gy<=yMax;gy+=sy){var yy=py(gy);ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(W-pad.r,yy);ctx.stroke();ctx.fillText(Number(gy.toPrecision(4)),pad.l-7,yy+3);}
 ctx.strokeStyle=axis;ctx.lineWidth=1.5;if(xMin<=0&&xMax>=0){ctx.beginPath();ctx.moveTo(px(0),pad.t);ctx.lineTo(px(0),H-pad.b);ctx.stroke();}if(yMin<=0&&yMax>=0){ctx.beginPath();ctx.moveTo(pad.l,py(0));ctx.lineTo(W-pad.r,py(0));ctx.stroke();}
 ctx.strokeStyle=curve;ctx.lineWidth=2.5;ctx.lineJoin='round';ctx.beginPath();var started=false,lastY=null;
 for(var i=0;i<=pw;i++){var x=xMin+(i/pw)*(xMax-xMin),y;try{y=evaluateMath(expr,{x:x});}catch(e){started=false;lastY=null;continue;}if(!isFinite(y)||y<yMin-(yMax-yMin)*2||y>yMax+(yMax-yMin)*2){started=false;lastY=null;continue;}var yy=py(y);if(!started||Math.abs(yy-lastY)>ph*.55){ctx.moveTo(px(x),yy);started=true;}else ctx.lineTo(px(x),yy);lastY=yy;}
 ctx.stroke();if(caption)caption.textContent='f(x) = '+expr+' · المجال x من '+xMin+' إلى '+xMax+' · الوضع '+calcAngle;
}
var geometrySpecs={
 circle:[['r','نصف القطر']],square:[['a','طول الضلع']],rectangle:[['a','الطول'],['b','العرض']],triangle:[['a','الضلع الأول'],['b','الضلع الثاني'],['c','الضلع الثالث']],trapezoid:[['a','القاعدة الكبرى'],['b','القاعدة الصغرى'],['c','الضلع الثالث'],['d','الضلع الرابع'],['h','الارتفاع']],ellipse:[['a','نصف المحور الأكبر a'],['b','نصف المحور الأصغر b']],polygon:[['n','عدد الأضلاع'],['a','طول الضلع']],cube:[['a','طول الحرف']],cuboid:[['a','الطول'],['b','العرض'],['c','الارتفاع']],cylinder:[['r','نصف القطر'],['h','الارتفاع']],cone:[['r','نصف القطر'],['h','الارتفاع']],sphere:[['r','نصف القطر']],hemisphere:[['r','نصف القطر']],triangularPrism:[['a','الضلع الأول للقاعدة'],['b','الضلع الثاني للقاعدة'],['c','الضلع الثالث للقاعدة'],['h','طول المنشور']]
};
function updateGeometryFields(){var box=$('geometryFields'),sel=$('geometryShape');if(!box||!sel)return;var spec=geometrySpecs[sel.value]||[];box.innerHTML=spec.map(function(f){return '<label>'+f[1]+'<input class="tool-input" type="number" min="0" step="any" data-geometry-key="'+f[0]+'" placeholder="'+f[0]+'"/></label>';}).join('');var out=$('geometryResult');if(out)out.textContent='أدخل أبعاد الشكل ثم اضغط «احسب القياسات». ';}
function resetGeometry(){updateGeometryFields();}
function calcGeometry(){
 var sel=$('geometryShape');if(!sel)return;var key=sel.value,vals={};document.querySelectorAll('[data-geometry-key]').forEach(function(el){vals[el.getAttribute('data-geometry-key')]=Number(el.value);});
 for(var k in vals){if(!(vals[k]>0)||!isFinite(vals[k])){$('geometryResult').innerHTML='<div class="calc-error">أدخل جميع الأبعاد بأرقام أكبر من صفر.</div>';return;}}
 var a=vals.a,b=vals.b,c=vals.c,d=vals.d,h=vals.h,r=vals.r,n=vals.n,area=0,per=0,vol=null,surface=null,extra='';
 if(key==='polygon'&&(!Number.isInteger(n)||n<3)){ $('geometryResult').innerHTML='<div class="calc-error">عدد أضلاع المضلع يجب أن يكون عدداً صحيحاً لا يقل عن 3.</div>';return; }
 if(key==='circle'){area=Math.PI*r*r;per=2*Math.PI*r;}
 else if(key==='square'){area=a*a;per=4*a;}
 else if(key==='rectangle'){area=a*b;per=2*(a+b);}
 else if(key==='triangle'){if(a+b<=c||a+c<=b||b+c<=a){$('geometryResult').innerHTML='<div class="calc-error">الأضلاع لا تكوّن مثلثاً صالحاً.</div>';return;}per=a+b+c;var sp=per/2;area=Math.sqrt(sp*(sp-a)*(sp-b)*(sp-c));extra='المساحة محسوبة بصيغة هيرون.';}
 else if(key==='trapezoid'){area=(a+b)*h/2;per=a+b+c+d;}
 else if(key==='ellipse'){area=Math.PI*a*b;var hh=Math.pow(a-b,2)/Math.pow(a+b,2);per=Math.PI*(a+b)*(1+3*hh/(10+Math.sqrt(4-3*hh)));extra='المحيط تقريبي بصيغة رامانوجان.';}
 else if(key==='polygon'){per=n*a;area=n*a*a/(4*Math.tan(Math.PI/n));extra='المضلع منتظم، وطول الضلع واحد لجميع أضلاعه.';}
 else if(key==='cube'){vol=a*a*a;surface=6*a*a;}
 else if(key==='cuboid'){vol=a*b*c;surface=2*(a*b+a*c+b*c);}
 else if(key==='cylinder'){vol=Math.PI*r*r*h;surface=2*Math.PI*r*(r+h);extra='المساحة تشمل القاعدتين والسطح الجانبي.';}
 else if(key==='cone'){var sl=Math.sqrt(r*r+h*h);vol=Math.PI*r*r*h/3;surface=Math.PI*r*(r+sl);extra='المساحة الكلية = القاعدة + السطح الجانبي.';}
 else if(key==='sphere'){vol=4*Math.PI*r*r*r/3;surface=4*Math.PI*r*r;}
 else if(key==='hemisphere'){vol=2*Math.PI*r*r*r/3;surface=3*Math.PI*r*r;extra='المساحة السطحية تشمل القاعدة الدائرية.';}
 else if(key==='triangularPrism'){if(a+b<=c||a+c<=b||b+c<=a){$('geometryResult').innerHTML='<div class="calc-error">أضلاع قاعدة المنشور لا تكوّن مثلثاً صالحاً.</div>';return;}var ss=(a+b+c)/2,baseA=Math.sqrt(ss*(ss-a)*(ss-b)*(ss-c));vol=baseA*h;surface=(a+b+c)*h+2*baseA;extra='حجم المنشور = مساحة القاعدة المثلثة × طول المنشور.';}
 var rows=[];if(per)rows.push(['المحيط',prettyCalc(per)]);if(area)rows.push(['المساحة',prettyCalc(area)]);if(vol!==null)rows.push(['الحجم',prettyCalc(vol)]);if(surface!==null)rows.push(['المساحة السطحية الكلية',prettyCalc(surface)]);
 $('geometryResult').innerHTML='<div class="geometry-results">'+rows.map(function(q){return '<div><span>'+q[0]+'</span><strong>'+q[1]+'</strong></div>';}).join('')+'</div>'+(extra?'<small>'+extra+'</small>':'');
}
function copyCalcResult(){var t=$('calcLiveResult');if(!t)return;var value=t.textContent;if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(value).then(function(){toast('تم نسخ النتيجة','success');}).catch(function(){toast('تعذر النسخ تلقائياً','warning');});else toast('النسخ غير مدعوم في هذا المتصفح','warning');}

function medicalTab(tab){
 var names=['feed','calculators'];
 names.forEach(function(n){var sec=$('medical'+(n==='feed'?'Feed':'Calculators')+'Section'),btn=document.querySelector('[data-medical-tab="'+n+'"]');if(sec){sec.hidden=n!==tab;sec.classList.toggle('active',n===tab);}if(btn)btn.classList.toggle('active',n===tab);});
}
function initMedicalHub(){
 medicalTab('feed');
 var d=new Date();
 var dateInput=$('cycleLastPeriod');if(dateInput&&!dateInput.value){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-28);dateInput.value=x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2);}
 loadMedicalFeed();
}
var MEDICAL_SECTION_URL=CFG.origin+'/f22-%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AF%D9%89-%D8%A7%D9%84%D8%B7%D8%A8%D9%89';
var MEDICAL_FEED_URLS=[CFG.origin+'/feed/?f=22',CFG.origin+'/feed/?f=22&type=atom',MEDICAL_SECTION_URL];
function localNameText(node,name){
 var all=node?node.getElementsByTagName('*'):[];
 for(var i=0;i<all.length;i++)if(String(all[i].localName||all[i].nodeName).toLowerCase().split(':').pop()===name.toLowerCase())return trimAr(all[i].textContent||'');
 var direct=node&&node.getElementsByTagName?node.getElementsByTagName(name):[];
 return direct&&direct.length?trimAr(direct[0].textContent||''):'';
}
function parseMedicalFeed(text){
 var doc=new DOMParser().parseFromString(String(text||''),'text/xml');
 if(doc.querySelector('parsererror'))return [];
 var entries=Array.prototype.slice.call(doc.getElementsByTagName('item'));
 Array.prototype.forEach.call(doc.getElementsByTagName('*'),function(n){if(String(n.localName||'').toLowerCase()==='entry'&&entries.indexOf(n)===-1)entries.push(n);});
 var out=[],seen={};
 entries.forEach(function(n){
  var title=localNameText(n,'title');if(!title)return;
  var link='';var nodes=n.getElementsByTagName('*');
  for(var i=0;i<nodes.length;i++){if(String(nodes[i].localName||'').toLowerCase()==='link'){link=(nodes[i].getAttribute('href')||nodes[i].textContent||'').trim();if(link)break;}}
  if(!link){var id=localNameText(n,'id');if(/^https?:\/\//i.test(id))link=id;}
  var path=forumSearchPath(link);if(!path)return;
  var key=extractTid(path)||path;if(seen[key])return;seen[key]=true;
  var desc=localNameText(n,'description')||localNameText(n,'summary')||localNameText(n,'content');
  var temp=document.createElement('div');temp.innerHTML=desc;desc=trimAr(temp.textContent||desc).slice(0,420);
  var date=localNameText(n,'pubDate')||localNameText(n,'updated')||localNameText(n,'published');
  var author=localNameText(n,'creator')||localNameText(n,'name');
  out.push({title:title,url:abs(link),path:path,excerpt:desc,date:date,author:author});
 });
 return out.slice(0,30);
}
function parseMedicalForumPage(html){
 var doc=new DOMParser().parseFromString(String(html||''),'text/html'),out=[],seen={};
 var links=Array.prototype.slice.call(doc.querySelectorAll('a.topictitle,a[href*="/t"]'));
 links.forEach(function(a){
  var raw=a.getAttribute('href')||a.href||'',path=forumSearchPath(raw),title=trimAr(a.textContent||a.getAttribute('title')||'');
  if(!path||title.length<3||title.length>220)return;
  if(a.closest('header,nav,footer,.breadcrumb,.pagination,.postprofile,.signature'))return;
  var key=extractTid(path)||path;if(seen[key])return;seen[key]=true;
  var row=a.closest('li,article,dl,tr,.topic-row,.row,.forabg')||a.parentElement;
  var desc='';if(row){var c=row.querySelector('.postbody,.post-entry,.topic-excerpt,.description,.topic-description,.genmed,dd');if(c)desc=trimAr(c.textContent||'').replace(title,'').slice(0,360);}
  out.push({title:title,path:path,url:abs(raw),excerpt:desc,author:'',date:''});
 });
 return out.slice(0,30);
}
function renderMedicalFeed(items,source){
 var box=$('medicalFeedList');if(!box)return;
 if(!items||!items.length){box.innerHTML='<div class="medical-feed-empty"><i class="fa-solid fa-rss"></i><strong>لم تصل موضوعات من الموجز</strong><p>يمكن فتح موجز RSS أو صفحة القسم مباشرة. قد يتطلب عرض العناصر داخل النافذة تشغيل الصفحة على نطاق المنتدى نفسه.</p><a href="'+esc(MEDICAL_FEED_URLS[0])+'" target="_blank" rel="noopener noreferrer">فتح موجز RSS للقسم 22</a></div>';return;}
 box.innerHTML='<div class="medical-feed-source">'+(source==='feed'?'المصدر: موجز RSS/Atom للقسم 22':'المصدر: صفحة المنتدى الطبي')+' · '+items.length+' موضوع</div>'+items.map(function(it,i){return '<article class="medical-feed-item"><span class="medical-feed-number">'+(i+1)+'</span><div class="medical-feed-content"><a href="'+esc(it.url||abs(it.path))+'" target="_blank" rel="noopener noreferrer">'+esc(it.title)+'</a>'+(it.excerpt?'<p>'+esc(it.excerpt)+'</p>':'')+'<div class="medical-feed-meta">'+(it.author?'<span><i class="fa-solid fa-user"></i> '+esc(it.author)+'</span>':'')+(it.date?'<span><i class="fa-regular fa-clock"></i> '+esc(it.date.slice(0,55))+'</span>':'')+'</div></div><a class="medical-feed-arrow" href="'+esc(it.url||abs(it.path))+'" target="_blank" rel="noopener" aria-label="فتح الموضوع"><i class="fa-solid fa-arrow-up-right-from-square"></i></a></article>';}).join('');
}
function loadMedicalFeed(){
 var box=$('medicalFeedList');if(!box)return;
 box.innerHTML='<div class="forum-search-loading"><span class="forum-search-spinner"></span><strong>جارٍ تحديث مواضيع المنتدى الطبي</strong><p>محاولة قراءة RSS/Atom الخاص بالقسم 22.</p></div>';
 var idx=0;
 function next(lastError){
  if(idx>=MEDICAL_FEED_URLS.length){renderMedicalFeed([], '');return;}
  var url=MEDICAL_FEED_URLS[idx++];
  fetchHtml(url).then(function(data){
   var items=(url.indexOf('/feed/')!==-1)?parseMedicalFeed(data):parseMedicalForumPage(data);
   if(items.length){renderMedicalFeed(items,url.indexOf('/feed/')!==-1?'feed':'forum');return;}
   next(null);
  }).catch(function(e){next(e||lastError);});
 }
 next(null);
}
function searchMedicalSources(){
 var input=$('medicalSearchInput'),query=trimAr(input&&input.value),box=$('medicalSearchLinks');
 if(!box)return;if(query.length<2){box.innerHTML='<span>اكتب كلمتين أو أكثر لبدء البحث.</span>';return;}
 var q=encodeURIComponent(query),sites=[
  ['منظمة الصحة العالمية WHO','https://www.who.int/search?query='+q,'fa-earth-americas'],
  ['المكتبة الطبية MedlinePlus','https://medlineplus.gov/search/?query='+q,'fa-book-medical'],
  ['الخدمات الصحية البريطانية NHS','https://www.nhs.uk/search/results?q='+q,'fa-stethoscope'],
  ['مراكز مكافحة الأمراض CDC','https://search.cdc.gov/search/?query='+q,'fa-shield-virus'],
  ['Mayo Clinic','https://www.mayoclinic.org/search/search-results?q='+q,'fa-hospital'],
  ['Cleveland Clinic','https://my.clevelandclinic.org/search?q='+q,'fa-heart-pulse']
 ];
 var googleFallback=function(domain){return 'https://www.google.com/search?q='+encodeURIComponent('site:'+domain+' '+query);};
 box.innerHTML='<a class="medical-search-chip primary" href="'+esc(CFG.origin+'/search?search_keywords='+q+'&search_where=22&search_time=0&search_terms=all&show_results=topics')+'" target="_blank" rel="noopener"><i class="fa-solid fa-comments"></i> بحث داخل المنتدى الطبي</a>'+sites.map(function(x){return '<a class="medical-search-chip" href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer"><i class="fa-solid '+x[2]+'"></i> '+esc(x[0])+'</a>';}).join('')+'<a class="medical-search-chip" href="'+esc(googleFallback('who.int'))+'" target="_blank" rel="noopener"><i class="fa-brands fa-google"></i> بحث بديل في WHO</a>';
}
function medicalTab(tab){
 var names=['feed','calculators'];names.forEach(function(n){var sec=$(n==='feed'?'medicalFeedSection':'medicalCalculatorsSection'),btn=document.querySelector('[data-medical-tab="'+n+'"]');if(sec){sec.hidden=n!==tab;sec.classList.toggle('active',n===tab);}if(btn)btn.classList.toggle('active',n===tab);});
}
function calcEnergyNeeds(){
 var sex=$('energySex').value,age=Number($('energyAge').value),h=Number($('energyHeight').value),w=Number($('energyWeight').value),activity=Number($('energyActivity').value),out=$('energyResult');
 if(!(age>=18&&age<=100&&h>=120&&h<=230&&w>=30&&w<=300&&activity>0)){out.innerHTML='<span class="medical-error">تحقق من العمر والطول والوزن ومستوى النشاط.</span>';return;}
 var bmr=10*w+6.25*h-5*age+(sex==='male'?5:-161),tdee=bmr*activity;
 out.innerHTML='<div class="medical-result-grid"><div><small>الأيض الأساسي التقديري BMR</small><strong>'+Math.round(bmr)+' سعرة/يوم</strong></div><div><small>الاحتياج اليومي التقريبي للمحافظة</small><strong>'+Math.round(tdee)+' سعرة/يوم</strong></div></div><p>المعادلة تقديرية ولا تراعي كل الفروق الفردية أو الحالات الطبية أو الحمل والرضاعة.</p>';
}
function calcBodyMeasures(){
 var h=Number($('measureHeight').value),w=Number($('measureWeight').value),waist=Number($('measureWaist').value),out=$('measureResult');
 if(!(h>=100&&h<=230&&w>=20&&w<=350)){out.innerHTML='<span class="medical-error">أدخل طولًا بين 100 و230 سم ووزنًا صحيحًا.</span>';return;}
 var hm=h/100,bmi=w/(hm*hm),min=18.5*hm*hm,max=24.9*hm*hm,bsa=Math.sqrt(h*w/3600),ratio=waist>0?waist/h:null;
 out.innerHTML='<div class="medical-result-grid"><div><small>مؤشر كتلة الجسم</small><strong>'+bmi.toFixed(1)+'</strong></div><div><small>نطاق وزن مرجعي للبالغين وفق BMI 18.5–24.9</small><strong>'+min.toFixed(1)+' – '+max.toFixed(1)+' كجم</strong></div><div><small>مساحة سطح الجسم (Mosteller)</small><strong>'+bsa.toFixed(2)+' م²</strong></div>'+(ratio!==null?'<div><small>نسبة الخصر إلى الطول</small><strong>'+ratio.toFixed(2)+'</strong></div>':'')+'</div><p>النطاق المرجعي ليس هدفًا علاجيًا فرديًا. نسبة الخصر والطول مؤشر تقريبي، ولا تشخّص حالة صحية.</p>';
}
function calcPregnancyCycle(){
 var value=$('cycleLastPeriod').value,cycle=Number($('cycleLength').value),out=$('cycleResult');
 if(!value||!(cycle>=21&&cycle<=35)){out.innerHTML='<span class="medical-error">أدخل تاريخًا صحيحًا وطول دورة بين 21 و35 يومًا.</span>';return;}
 var start=new Date(value+'T12:00:00');if(isNaN(start.getTime())){out.innerHTML='<span class="medical-error">التاريخ غير صالح.</span>';return;}
 var add=function(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x;},fmt=function(d){return d.toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'});};
 var due=add(start,280+(cycle-28)),next=add(start,cycle),ovu=add(next,-14),fertileStart=add(ovu,-5),fertileEnd=add(ovu,1),today=new Date();today.setHours(12,0,0,0);
 var diff=Math.max(0,Math.floor((today-start)/86400000)),weeks=Math.floor(diff/7),days=diff%7;
 out.innerHTML='<div class="medical-result-grid"><div><small>موعد الولادة المتوقع حسابيًا</small><strong>'+fmt(due)+'</strong></div><div><small>عمر الحمل التقريبي من آخر دورة</small><strong>'+weeks+' أسبوع و'+days+' يوم</strong></div><div><small>الدورة التالية المتوقعة</small><strong>'+fmt(next)+'</strong></div><div><small>نافذة الخصوبة التقديرية</small><strong>'+fmt(fertileStart)+' – '+fmt(fertileEnd)+'</strong></div></div><p>تقديرات تقويمية على أساس طول الدورة المدخل؛ التاريخ الفعلي قد يختلف ويُراجع مع مختص.</p>';
}
function calcHeartZones(){
 var age=Number($('heartAge').value),out=$('heartResult');if(!(age>=15&&age<=100)){out.innerHTML='<span class="medical-error">أدخل عمرًا بين 15 و100 سنة.</span>';return;}
 var max=Math.round(208-.7*age),moderate1=Math.round(max*.5),moderate2=Math.round(max*.7),vigorous1=Math.round(max*.7),vigorous2=Math.round(max*.85);
 out.innerHTML='<div class="medical-result-grid"><div><small>الحد الأقصى التقديري للنبض</small><strong>'+max+' نبضة/دقيقة</strong></div><div><small>نطاق متوسط (50–70%)</small><strong>'+moderate1+'–'+moderate2+'</strong></div><div><small>نطاق أعلى (70–85%)</small><strong>'+vigorous1+'–'+vigorous2+'</strong></div></div><p>تقدير تقريبي باستخدام معادلة 208 − 0.7 × العمر. لا تستخدمه دون استشارة إذا كان لديك مرض قلبي أو أعراض أو أدوية تؤثر في النبض.</p>';
}
function convertMedicalUnits(){
 var mg=Number($('glucoseMg').value),mm=Number($('glucoseMmol').value),c=Number($('tempCelsius').value),f=Number($('tempFahrenheit').value),rows=[];
 if($('glucoseMg').value.trim()!==''&&mg>=0)rows.push('<div><small>الجلوكوز</small><strong>'+ (mg/18).toFixed(2)+' mmol/L</strong></div>');
 else if($('glucoseMmol').value.trim()!==''&&mm>=0)rows.push('<div><small>الجلوكوز</small><strong>'+ (mm*18).toFixed(1)+' mg/dL</strong></div>');
 if($('tempCelsius').value.trim()!=='')rows.push('<div><small>درجة الحرارة</small><strong>'+ (c*9/5+32).toFixed(1)+' °F</strong></div>');
 else if($('tempFahrenheit').value.trim()!=='')rows.push('<div><small>درجة الحرارة</small><strong>'+ ((f-32)*5/9).toFixed(1)+' °C</strong></div>');
 $('conversionResult').innerHTML=rows.length?'<div class="medical-result-grid">'+rows.join('')+'</div>':'<span class="medical-error">أدخل قيمة واحدة على الأقل للتحويل.</span>';
}
function selectFortuneSign(name){/* احتُفظ بالتوافق مع أزرار/إصدارات سابقة؛ تعرض النسخة الحالية الأبراج الاثني عشر معًا. */renderFortune();}

window.A={
  go:function(h){ window.location.hash=h; },
  back:function(){ history.back(); },
  login:doLogin,
  register:doRegister,
  logout:doLogout,
  reply:openReplyForm,
  newTopic:openNewTopicForm,
  newTopicDefault:newTopicDefault,
  install:installApp,
  filterSections:filterSections,
  reloadSections:function(){ loadSections(true); },
  openTools:openTools, openTool:openTool, searchForum:searchForum, calendarMove:calendarMove, convertHijri:convertHijri, loadWeather:loadWeather, loadPrayer:loadPrayer,
  useDeviceLocation:useDeviceLocation, calcBMI:calcBMI, selectZodiac:selectZodiac, calcKey:calcKey, toggleAngle:toggleAngle,
  calcTab:calcTab, solveEquation:solveEquation, calcDerivative:calcDerivative, calcIntegral:calcIntegral, drawGraph:drawGraph, graphPreset:graphPreset,
  updateGeometryFields:updateGeometryFields, calcGeometry:calcGeometry, resetGeometry:resetGeometry, copyCalcResult:copyCalcResult
};
Object.assign(window.A,{backToForumSearchResults:backToForumSearchResults,copyForumTopicLink:copyForumTopicLink,medicalTab:medicalTab,loadMedicalFeed:loadMedicalFeed,searchMedicalSources:searchMedicalSources,calcEnergyNeeds:calcEnergyNeeds,calcBodyMeasures:calcBodyMeasures,calcPregnancyCycle:calcPregnancyCycle,calcHeartZones:calcHeartZones,convertMedicalUnits:convertMedicalUnits,selectFortuneSign:selectFortuneSign});

var brandHome=document.querySelector('.brand'); if(brandHome){brandHome.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();A.go('#/');}});}
window.addEventListener('hashchange', route);
document.addEventListener('DOMContentLoaded', function(){ initPWA(); initCreativeUI(); checkUser().then(route); });
if(document.readyState!=='loading'){ initPWA(); initCreativeUI(); checkUser().then(route); }
})();
