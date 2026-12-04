/*
 * Nawasa Forum — mobile topic-link compatibility fix
 * Converts JavaScript-only topic cards into real same-page anchors.
 * This leaves the current hash router and data-path values unchanged.
 */
(function () {
  'use strict';

  if (window.__nawasaMobileTopicLinkFix) return;
  window.__nawasaMobileTopicLinkFix = true;

  var selector = 'div.topic-item[data-path], div.latest-item[data-path]';

  function normalizeTopicPath(value) {
    var path = String(value || '').trim();
    if (!path) return '';

    // Accept an absolute link only when it belongs to the original forum.
    if (/^https?:\/\//i.test(path)) {
      try {
        var parsed = new URL(path, window.location.href);
        if (parsed.hostname !== 'nawasa-elbahr.yoo7.com') return '';
        path = parsed.pathname + parsed.search;
      } catch (error) {
        return '';
      }
    }

    if (path.charAt(0) !== '/') path = '/' + path;

    // A topic route must begin with /t followed by its numeric topic ID.
    if (!/^\/t\d+(?:p\d+)?(?:-[^?#]*)?(?:\?[^#]*)?$/i.test(path)) return '';
    return path;
  }

  function upgradeCard(card) {
    if (!card || !card.parentNode || card.tagName === 'A') return;

    var path = normalizeTopicPath(card.getAttribute('data-path'));
    if (!path) return;

    var link = document.createElement('a');
    var attrs = Array.prototype.slice.call(card.attributes || []);
    attrs.forEach(function (attr) {
      if (attr.name.toLowerCase() !== 'onclick' && attr.name.toLowerCase() !== 'href') {
        link.setAttribute(attr.name, attr.value);
      }
    });

    link.href = '#' + path;
    link.setAttribute('data-mobile-topic-link', 'true');
    link.setAttribute('draggable', 'false');

    var title = card.querySelector('.topic-title, .latest-title');
    link.setAttribute('aria-label', title ? ('فتح الموضوع: ' + title.textContent.trim()) : 'فتح الموضوع');

    while (card.firstChild) link.appendChild(card.firstChild);
    card.parentNode.replaceChild(link, card);
  }

  function scan(root) {
    if (!root) return;
    if (root.nodeType === 1 && root.matches && root.matches(selector)) upgradeCard(root);
    if (root.querySelectorAll) {
      Array.prototype.forEach.call(root.querySelectorAll(selector), upgradeCard);
    }
  }

  function init() {
    scan(document);
    if (!document.body || !window.MutationObserver) return;

    var observer = new MutationObserver(function (records) {
      records.forEach(function (record) {
        Array.prototype.forEach.call(record.addedNodes, function (node) {
          if (node.nodeType === 1) scan(node);
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  var style = document.createElement('style');
  style.textContent = [
    '.topic-item[data-mobile-topic-link],.latest-item[data-mobile-topic-link]{display:flex;-webkit-tap-highlight-color:transparent;touch-action:manipulation;text-decoration:none!important;cursor:pointer}',
    '.topic-item[data-mobile-topic-link]:focus-visible,.latest-item[data-mobile-topic-link]:focus-visible{outline:2px solid #39c6c0;outline-offset:3px}',
    '.topic-item[data-mobile-topic-link]:active,.latest-item[data-mobile-topic-link]:active{filter:brightness(1.12)}'
  ].join('\n');
  (document.head || document.documentElement).appendChild(style);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

  </script>
  <script>
(function(){
  function initPlanetaryBrand(){
    var brand=document.querySelector('.brand');
    if(!brand||brand.dataset.planetSequenceReady)return;
    brand.dataset.planetSequenceReady='1';
    var planet=document.createElement('span');
    planet.className='brand-assembled-planet';
    planet.setAttribute('aria-hidden','true');
    var title=document.createElement('span');
    title.className='brand-assembled-title';
    title.textContent='منتدى نوسا البحر';
    planet.appendChild(title);
    brand.appendChild(planet);
    var timer=0,active=false,sequence=0;
    function enter(){
      if(active)return;
      active=true;
      var run=++sequence;
      clearTimeout(timer);
      brand.classList.remove('is-assembling','is-assembled');
      brand.classList.add('is-interacting');
      brand.dataset.orbitRevealTime=String(performance.now());
      /* Let the orbital letters complete their staggered approach, then gather into one planet. */
      timer=window.setTimeout(function(){
        if(!active||sequence!==run||!brand.isConnected)return;
        brand.classList.add('is-assembling');
        window.setTimeout(function(){
          if(active&&sequence===run&&brand.isConnected)brand.classList.add('is-assembled');
        },520);
      },2700);
    }
    function leave(){
      if(!active)return;
      active=false;sequence++;clearTimeout(timer);
      brand.classList.remove('is-assembled','is-assembling','is-interacting');
      delete brand.dataset.orbitRevealTime;
    }
    brand.addEventListener('pointerenter',function(e){
      if(e.pointerType==='mouse'||e.pointerType==='pen'||!e.pointerType)enter();
    });
    brand.addEventListener('pointerleave',function(e){
      if(e.pointerType==='mouse'||e.pointerType==='pen'||!e.pointerType)leave();
    });
    brand.addEventListener('focusin',enter);
    brand.addEventListener('focusout',function(e){
      if(!e.relatedTarget||!brand.contains(e.relatedTarget))leave();
    });
    document.addEventListener('visibilitychange',function(){if(document.hidden)leave();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initPlanetaryBrand,{once:true});
  else initPlanetaryBrand();
})();
</script>

<script>
/* Nawasa Forum — in-page membership popover, section-only topics, and SPA navigation */
(function () {
  'use strict';
  if (window.__nawasaMemberAndNavigationFixV3) return;
  window.__nawasaMemberAndNavigationFixV3 = true;

  var FORUM_ORIGIN = 'https://nawasa-elbahr.yoo7.com';
  var FORUM_HOST = 'nawasa-elbahr.yoo7.com';
  var loginBusy = false;
  var logoutBusy = false;
  var sessionSyncBusy = false;
  var slotObserver = null;
  var profileDataCache = Object.create(null);

  function addStyles() {
    if (document.getElementById('nawasaMemberNavigationStylesV3')) return;
    var style = document.createElement('style');
    style.id = 'nawasaMemberNavigationStylesV3';
    style.textContent = [
      '#userSlot{display:inline-flex;align-items:center;max-width:100%;min-width:0;vertical-align:middle;}',
      '#userSlot .user-pill{position:relative;display:flex!important;align-items:center;gap:8px;max-width:100%;min-height:40px;padding:4px 6px;border:1px solid rgba(57,198,192,.34);border-radius:999px;background:linear-gradient(135deg,rgba(14,75,77,.96),rgba(7,39,54,.97));box-shadow:0 7px 20px rgba(0,0,0,.2);color:#fff;}',
      '#userSlot .nw-member-control{position:relative;display:inline-flex;align-items:center;min-width:0;}',
      '#userSlot .nw-member-trigger{display:inline-flex;align-items:center;gap:8px;min-width:0;max-width:100%;padding:3px 10px 3px 6px;border:1px solid transparent;border-radius:999px;background:linear-gradient(135deg,rgba(49,151,139,.25),rgba(255,255,255,.07));color:#fff;cursor:pointer;transition:background .2s,border-color .2s,transform .2s,box-shadow .2s;font:800 12px/1.5 Cairo,Tahoma,sans-serif;}',
      '#userSlot .nw-member-trigger:hover,#userSlot .nw-member-control.is-open .nw-member-trigger{background:rgba(57,198,192,.2);border-color:rgba(121,235,218,.48);box-shadow:0 4px 15px rgba(57,198,192,.14);transform:translateY(-1px);}',
      '#userSlot .nw-member-trigger-icon{width:29px;height:29px;min-width:29px;display:grid;place-items:center;overflow:hidden;border-radius:50%;border:1px solid rgba(255,255,255,.48);background:linear-gradient(145deg,#1b958a,#174c61);color:#e8fffb;box-shadow:0 2px 8px rgba(0,0,0,.2);}',
      '#userSlot .nw-member-trigger-icon img{width:100%;height:100%;object-fit:cover;display:block;}',
      '#userSlot .nw-member-trigger-name{display:block;max-width:135px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      '#userSlot .nw-member-trigger-chevron{font-size:10px;color:#a8eee4;transition:transform .2s;}',
      '#userSlot .nw-member-control.is-open .nw-member-trigger-chevron{transform:rotate(180deg);}',
      '#userSlot .nw-member-popover{position:absolute;z-index:99999;top:calc(100% + 12px);inset-inline-end:0;width:min(330px,calc(100vw - 26px));display:none;overflow:hidden;border:1px solid rgba(102,221,204,.36);border-radius:20px;background:linear-gradient(155deg,rgba(10,43,56,.99),rgba(6,30,43,.99));color:#effffc;box-shadow:0 22px 60px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.08);text-align:right;direction:rtl;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);}',
      '#userSlot .nw-member-control.is-open .nw-member-popover{display:block;animation:nwMemberPopoverIn .2s ease both;}',
      '@keyframes nwMemberPopoverIn{from{opacity:0;transform:translateY(-7px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}',
      '#userSlot .nw-member-popover-head{display:flex;align-items:center;gap:13px;padding:17px 17px 14px;background:radial-gradient(circle at 88% 12%,rgba(57,198,192,.22),transparent 48%),linear-gradient(135deg,rgba(20,92,94,.68),rgba(8,43,60,.7));border-bottom:1px solid rgba(134,226,211,.16);}',
      '#userSlot .nw-member-large-avatar{width:66px;height:66px;min-width:66px;display:grid;place-items:center;overflow:hidden;border-radius:20px;border:2px solid rgba(171,246,231,.72);background:linear-gradient(145deg,#168b80,#143f59);color:#fff;font-size:27px;box-shadow:0 6px 20px rgba(0,0,0,.25);}',
      '#userSlot .nw-member-large-avatar img{width:100%;height:100%;object-fit:cover;display:block;}',
      '#userSlot .nw-member-popover-name{display:block;font:900 16px/1.65 Cairo,Tahoma,sans-serif;color:#fff;overflow-wrap:anywhere;}',
      '#userSlot .nw-member-popover-subtitle{display:block;margin-top:2px;color:#aee6dd;font:600 11px/1.7 Cairo,Tahoma,sans-serif;}',
      '#userSlot .nw-member-facts{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:13px 15px;}',
      '#userSlot .nw-member-fact{min-width:0;padding:9px 10px;border:1px solid rgba(143,224,209,.14);border-radius:12px;background:rgba(255,255,255,.045);}',
      '#userSlot .nw-member-fact-label{display:block;color:#91cfc5;font:700 10px/1.5 Cairo,Tahoma,sans-serif;}',
      '#userSlot .nw-member-fact-value{display:block;margin-top:3px;color:#fff;font:800 11px/1.7 Cairo,Tahoma,sans-serif;overflow-wrap:anywhere;}',
      '#userSlot .nw-member-empty-facts{padding:3px 17px 13px;color:#a8c9c9;font:600 11px/1.8 Cairo,Tahoma,sans-serif;}',
      '#userSlot .nw-member-popover-actions{display:flex;align-items:center;gap:8px;padding:0 15px 15px;}',
      '#userSlot .nw-member-profile{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:37px;padding:0 12px;border:1px solid rgba(88,219,199,.3);border-radius:11px;background:linear-gradient(135deg,#137a76,#115269);color:#fff;cursor:pointer;font:800 11px Cairo,Tahoma,sans-serif;transition:filter .2s,transform .2s;}',
      '#userSlot .nw-member-profile:hover{filter:brightness(1.15);transform:translateY(-1px);}',
      '#userSlot .nw-member-popover-close{width:37px;height:37px;border:1px solid rgba(255,255,255,.14);border-radius:11px;background:rgba(255,255,255,.07);color:#d4f1eb;cursor:pointer;}',
      '#userSlot .nw-member-logout{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:0 11px;border:1px solid rgba(255,132,132,.38);border-radius:999px;background:linear-gradient(135deg,#a7353c,#76222e);color:#fff;font:800 11px Cairo,Tahoma,sans-serif;cursor:pointer;transition:transform .2s,filter .2s,box-shadow .2s;white-space:nowrap;}',
      '#userSlot .nw-member-logout:hover{transform:translateY(-2px);filter:brightness(1.12);box-shadow:0 6px 15px rgba(130,26,43,.28);}',
      '#userSlot .nw-member-logout:disabled,#loginBtn:disabled{opacity:.6;cursor:wait;transform:none;}',
      'body.nawasa-authenticated #v-login{display:none!important;}',
      'body.nawasa-authenticated #userSlot a[href*="/login"],body.nawasa-authenticated #userSlot a[href*="register"],body.nawasa-authenticated #userSlot [data-auth="login"],body.nawasa-authenticated #userSlot .login-btn,body.nawasa-authenticated #userSlot .nav-login,body.nawasa-authenticated #userSlot .auth-login{display:none!important;}',
      '#sectionLatestTopicsWrap{display:none!important;visibility:hidden!important;height:0!important;overflow:hidden!important;margin:0!important;padding:0!important;}',
      '#topicsBox .topic-title a,#topicsBox a.topic-title,#topicsBox .topictitle{display:block;white-space:normal!important;overflow-wrap:anywhere;word-break:normal;line-height:1.9;}',
      '#topicsBox .topic-author,#topicsBox .topic-meta .author,#topicsBox .topic-meta .username{display:inline-block;max-width:100%;white-space:normal;overflow-wrap:anywhere;word-break:normal;}',
      '#topicsBox .topic-item,.latest-box .latest-item{min-width:0;}',
      '#topicsBox .topic-title,.latest-box .latest-title{display:block;min-width:0;white-space:normal!important;overflow-wrap:anywhere;word-break:normal;line-height:1.85;}',
      '#topicsBox .topic-meta,.latest-box .latest-meta{max-width:100%;display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;}',
      '#topicsBox .topic-meta span,.latest-box .latest-meta{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere;}',
      '#topicBox .post-author{display:block!important;max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.7;}',
      '#topicBox .post-info{min-width:0;max-width:calc(100% - 58px);}',
      '#topicBox .post-content{min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:normal;}',
      '#topicBox .post-content a.nw-topic-internal{display:inline;color:#50d8c6;text-decoration:none;border-bottom:1px dashed currentColor;transition:color .2s,background .2s,box-shadow .2s;border-radius:4px;}',
      '#topicBox .post-content a.nw-topic-internal:hover{color:#fff;background:rgba(57,198,192,.13);box-shadow:0 3px 12px rgba(57,198,192,.12);}',
      '#loginNtf .nw-auth-message{margin:10px 0;padding:10px 13px;border-radius:12px;font:700 12px/1.8 Cairo,Tahoma,sans-serif;}',
      '#loginNtf .nw-auth-message.success{color:#d9fff2;background:rgba(18,128,75,.18);border:1px solid rgba(80,210,150,.35);}',
      '#loginNtf .nw-auth-message.error{color:#ffe1e1;background:rgba(167,53,60,.18);border:1px solid rgba(255,132,132,.35);}',
      '@media(max-width:700px){',
      ' #userSlot .user-pill{gap:5px;padding:3px 5px;min-height:35px;}',
      ' #userSlot .nw-member-trigger{gap:5px;padding:2px 6px 2px 3px;font-size:10.5px;}',
      ' #userSlot .nw-member-trigger-icon{width:26px;height:26px;min-width:26px;}',
      ' #userSlot .nw-member-trigger-name{max-width:88px;}',
      ' #userSlot .nw-member-logout{min-height:29px;padding:0 8px;font-size:10px;}',
      ' #userSlot .nw-member-logout .nw-logout-label{display:none;}',
      ' #userSlot .nw-member-popover{position:fixed;top:72px;inset-inline-end:10px;width:min(320px,calc(100vw - 20px));}',
      ' #userSlot .nw-member-facts{gap:6px;padding:11px 12px;}',
      ' #topicsBox .topic-item{align-items:flex-start;}',
      ' #topicsBox .topic-body{min-width:0;width:100%;}',
      ' #topicsBox .topic-title,.latest-box .latest-title{font-size:13px;line-height:1.9;}',
      ' #topicsBox .topic-meta,.latest-box .latest-meta{font-size:10.5px;line-height:1.7;}',
      ' #topicBox .post-header{align-items:flex-start;flex-wrap:wrap;}',
      ' #topicBox .post-info{flex:1 1 calc(100% - 58px);}',
      ' #topicBox .post-author{font-size:12px;}',
      ' #topicBox .post-content img,#topicBox .post-content iframe,#topicBox .post-content video{max-width:100%;}',
      '}',
      '.nav-links{display:flex!important;align-items:center!important;gap:8px;flex-wrap:wrap;} ',
      '.nav-links #userSlot{display:inline-flex!important;align-items:center!important;align-self:center;flex:0 0 auto;width:auto!important;max-width:none!important;min-width:0!important;height:auto;margin:0!important;padding:0!important;line-height:1;vertical-align:middle;} ',
      '.nav-links #userSlot .user-pill{position:relative;display:inline-flex!important;flex-direction:row!important;align-items:center!important;justify-content:center;gap:7px;max-width:none!important;min-height:0!important;height:auto!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;overflow:visible!important;color:inherit;} ',
      '.nav-links #userSlot .nw-member-control{display:inline-flex!important;align-items:center;align-self:center;flex:0 0 auto;position:relative;min-width:0;} ',
      '.nav-links #userSlot .nw-member-trigger{display:inline-flex!important;align-items:center;justify-content:center;gap:7px;height:38px;min-height:38px;box-sizing:border-box;padding:0 11px 0 7px;border:1px solid rgba(91,206,194,.28);border-radius:11px;background:linear-gradient(145deg,rgba(255,255,255,.10),rgba(255,255,255,.045));box-shadow:0 3px 10px rgba(0,0,0,.12);color:#fff;font:800 12px/1.3 Cairo,Tahoma,sans-serif;white-space:nowrap;} ',
      '.nav-links #userSlot .nw-member-trigger:hover,.nav-links #userSlot .nw-member-control.is-open .nw-member-trigger{background:linear-gradient(145deg,rgba(57,198,192,.24),rgba(255,255,255,.08));border-color:rgba(121,235,218,.56);box-shadow:0 4px 14px rgba(57,198,192,.16);transform:translateY(-1px);} ',
      '.nav-links #userSlot .nw-member-trigger-icon{width:26px;height:26px;min-width:26px;} ',
      '.nav-links #userSlot .nw-member-trigger-name{max-width:122px;} ',
      '.nav-links #userSlot .nw-member-logout{display:inline-flex!important;align-items:center;justify-content:center;gap:6px;height:38px;min-height:38px;box-sizing:border-box;margin:0;padding:0 11px;border:1px solid rgba(255,143,151,.32);border-radius:11px;background:linear-gradient(145deg,rgba(164,55,66,.35),rgba(106,34,47,.30));box-shadow:0 3px 10px rgba(0,0,0,.12);color:#fff;font:800 12px/1.3 Cairo,Tahoma,sans-serif;white-space:nowrap;} ',
      '.nav-links #userSlot .nw-member-logout:hover{background:linear-gradient(145deg,rgba(183,63,75,.52),rgba(119,36,51,.45));border-color:rgba(255,157,165,.58);transform:translateY(-1px);box-shadow:0 4px 14px rgba(130,26,43,.2);} ',
      '.nav-links #userSlot .nw-member-logout .nw-logout-label{display:inline!important;} ',
      '@media(max-width:700px){.nav-links{justify-content:center;gap:6px;flex-wrap:wrap}.nav-links #userSlot{flex:0 0 auto;max-width:100%}.nav-links #userSlot .user-pill{gap:5px}.nav-links #userSlot .nw-member-trigger,.nav-links #userSlot .nw-member-logout{height:34px;min-height:34px;padding-left:8px;padding-right:8px;font-size:10.5px;border-radius:10px}.nav-links #userSlot .nw-member-trigger-icon{width:24px;height:24px;min-width:24px}.nav-links #userSlot .nw-member-trigger-name{max-width:90px}.nav-links #userSlot .nw-member-logout .nw-logout-label{display:inline!important}.nav-links #userSlot .nw-member-popover{position:fixed;top:72px;inset-inline-end:10px;width:min(320px,calc(100vw - 20px));}} ',
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  function getA() {
    return window.A && typeof window.A.go === 'function' ? window.A : null;
  }

  function showAuthMessage(message, kind) {
    var target = document.getElementById('loginNtf');
    if (!target) return;
    target.innerHTML = '';
    var node = document.createElement('div');
    node.className = 'nw-auth-message ' + (kind === 'success' ? 'success' : 'error');
    node.setAttribute('role', kind === 'success' ? 'status' : 'alert');
    node.textContent = message;
    target.appendChild(node);
  }

  function hideRepeatedLatestBox() {
    var box = document.getElementById('sectionLatestTopicsWrap');
    if (!box) return;
    box.setAttribute('aria-hidden', 'true');
    box.style.setProperty('display', 'none', 'important');
    box.style.setProperty('visibility', 'hidden', 'important');
  }

  function profileAnchorIn(root) {
    if (!root || !root.querySelectorAll) return null;
    var links = root.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (/(?:\/u\d+(?:[-/?#]|$)|mode=viewprofile|[?&]u=\d+|\/profile(?:[/?#]|$))/i.test(href)) return links[i];
    }
    return null;
  }

  function safeForumUrl(value, fallback) {
    try {
      var url = new URL(value || fallback || '/', FORUM_ORIGIN);
      return url.hostname.toLowerCase() === FORUM_HOST ? url.href : new URL(fallback || '/', FORUM_ORIGIN).href;
    } catch (error) {
      return new URL(fallback || '/', FORUM_ORIGIN).href;
    }
  }

  function safeImageUrl(value) {
    try {
      var url = new URL(value || '', FORUM_ORIGIN);
      return (url.protocol === 'https:' || url.protocol === 'http:') ? url.href : '';
    } catch (error) {
      return '';
    }
  }

  function extractMemberFromDocument(doc, fallbackName) {
    if (!doc) return null;
    var logoutNode = Array.prototype.slice.call(doc.querySelectorAll('a[href]')).find(function (a) {
      var href = a.getAttribute('href') || '';
      var label = (a.textContent || '').replace(/\s+/g, ' ').trim();
      return /(?:logout|log-out|log_out|deconnexion|logoff)/i.test(href) || /تسجيل\s*الخروج/i.test(label);
    });

    var profile = null;
    var area = null;
    if (logoutNode) {
      var scan = logoutNode;
      for (var depth = 0; scan && depth < 8; depth++, scan = scan.parentElement) {
        var possible = profileAnchorIn(scan);
        if (possible) {
          area = scan;
          profile = possible;
          break;
        }
        if (scan.matches && scan.matches('#fa_welcome,#fa_right,#fa_menu,#fa_usermenu,#user_menu,#user-menu,.user-menu,.userbar,.header-user,.member-menu')) area = scan;
      }
    }

    if (!area) area = doc.querySelector('#fa_welcome,#fa_right,#fa_menu,#fa_usermenu,#user_menu,#user-menu,.user-menu,.userbar,.header-user,.member-menu,.navbar,#page-header,header') || doc.body;
    if (!profile) profile = profileAnchorIn(area) || profileAnchorIn(doc.querySelector('#fa_toolbar,#page-header,header,.navbar') || doc.body);

    var name = '';
    if (profile) name = (profile.getAttribute('title') || profile.getAttribute('aria-label') || profile.textContent || '').replace(/\s+/g, ' ').trim();
    if (!name || /^(?:حسابي|الملف الشخصي|ملفي الشخصي|profile|my profile)$/i.test(name)) {
      var nameNode = area.querySelector('.username,.user-name,.member-name,[data-username],#fa_welcome a[href*="/u"]');
      if (nameNode) name = (nameNode.getAttribute('data-username') || nameNode.textContent || '').replace(/\s+/g, ' ').trim();
    }
    if (!name) name = String(fallbackName || '').trim();

    var avatarNode = (profile && profile.querySelector('img')) || area.querySelector('.avatar img,.user-avatar img,.user-img img,[class*="avatar"] img,img.avatar');
    var avatar = avatarNode ? (avatarNode.getAttribute('src') || avatarNode.getAttribute('data-src') || avatarNode.getAttribute('data-original') || '') : '';
    if (avatar) avatar = safeImageUrl(avatar);

    var profileUrl = profile ? safeForumUrl(profile.getAttribute('href'), '/profile?mode=editprofile') : safeForumUrl('/profile?mode=editprofile');
    var logoutUrl = logoutNode ? safeForumUrl(logoutNode.getAttribute('href'), '/login?logout=1') : safeForumUrl('/login?logout=1');
    var authenticated = !!logoutNode || (!!profile && !!name && /(?:fa_welcome|fa_right|user-menu|userbar|member-menu|header-user)/i.test((area.id || '') + ' ' + (area.className || '')));
    if (!authenticated) return null;
    return { name: name || 'عضو المنتدى', avatar: avatar, profileUrl: profileUrl, logoutUrl: logoutUrl, details: [] };
  }

  function extractPublicProfileFacts(doc) {
    if (!doc) return [];
    var allowed = /(عدد\s*(?:المساهمات|المشاركات)|(?:المساهمات|المشاركات)|تاريخ\s*(?:التسجيل|الانضمام)|(?:تاريخ التسجيل|تاريخ الانضمام)|النقاط|الرتبة|اللقب)/i;
    var found = Object.create(null);
    var containers = Array.prototype.slice.call(doc.querySelectorAll('.profile_field,.profile-field,.field_uneditable,.field,dl,tr,li,.profile-info-row,.profile-stat'));
    containers.forEach(function (node) {
      var labelNode = node.querySelector('dt,.label,.field-label,label,strong,b,th');
      var valueNode = node.querySelector('dd,.value,.field-value,.field-content,td');
      var label = labelNode ? (labelNode.textContent || '') : '';
      var value = valueNode ? (valueNode.textContent || '') : '';
      if (!label && !value) {
        var raw = (node.textContent || '').replace(/\s+/g, ' ').trim();
        var match = raw.match(/^([^:：]{2,35})\s*[:：]\s*(.{1,90})$/);
        if (match) { label = match[1]; value = match[2]; }
      }
      label = String(label || '').replace(/[：:]\s*$/, '').replace(/\s+/g, ' ').trim();
      value = String(value || '').replace(/\s+/g, ' ').trim();
      if (!label || !value || !allowed.test(label) || value.length > 90) return;
      if (/البريد|الإيميل|الهاتف|العنوان|الموقع|كلمة المرور|ip/i.test(label)) return;
      if (value === label || /^(?:غير محدد|غير معروف|لا يوجد|---?)$/i.test(value)) return;
      found[label] = value;
    });
    return Object.keys(found).slice(0, 6).map(function (label) { return { label: label, value: found[label] }; });
  }

  function extractProfileAvatar(doc) {
    if (!doc) return '';
    var selectors = ['#profile-advanced-right img', '.profile-ava img', '.profile-avatar img', '.profile-pic img', '.avatar img', 'img.avatar'];
    for (var i = 0; i < selectors.length; i++) {
      var image = doc.querySelector(selectors[i]);
      if (!image) continue;
      var src = image.getAttribute('src') || image.getAttribute('data-src') || image.getAttribute('data-original') || '';
      src = safeImageUrl(src);
      if (src && !/blank|default-avatar|no-avatar/i.test(src)) return src;
    }
    return '';
  }

  function fetchMemberProfileDetails(profileUrl) {
    var url = safeForumUrl(profileUrl, '/profile?mode=editprofile');
    if (profileDataCache[url]) return profileDataCache[url];
    profileDataCache[url] = window.fetch(url, {
      method: 'GET', credentials: 'include', redirect: 'follow', cache: 'no-store',
      headers: { 'Accept': 'text/html,application/xhtml+xml' }
    }).then(function (response) {
      if (!response.ok) throw new Error('تعذر تحميل بيانات الملف الشخصي.');
      return response.text();
    }).then(function (markup) {
      var doc = new DOMParser().parseFromString(markup, 'text/html');
      return { details: extractPublicProfileFacts(doc), avatar: extractProfileAvatar(doc) };
    }).catch(function () {
      return { details: [], avatar: '' };
    });
    return profileDataCache[url];
  }

  function memberRenderKey(member) {
    return [member.name || '', member.avatar || '', member.profileUrl || '', member.logoutUrl || '', JSON.stringify(member.details || [])].join('|');
  }

  function closeMemberPopover(control) {
    if (!control) return;
    control.classList.remove('is-open');
    control.__nwOpenedByClick = false;
    var trigger = control.querySelector('.nw-member-trigger');
    var popover = control.querySelector('.nw-member-popover');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (popover) popover.setAttribute('aria-hidden', 'true');
  }

  function openMemberPopover(control) {
    if (!control) return;
    control.classList.add('is-open');
    var trigger = control.querySelector('.nw-member-trigger');
    var popover = control.querySelector('.nw-member-popover');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    if (popover) popover.setAttribute('aria-hidden', 'false');
  }

  function createButton(className, title, html) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.title = title;
    button.setAttribute('aria-label', title);
    button.innerHTML = html;
    return button;
  }

  function applyMemberToPage(member) {
    if (!member) return;
    var slot = document.getElementById('userSlot');
    if (!slot) return;
    var renderKey = memberRenderKey(member);
    if (slot.getAttribute('data-member-render-key') === renderKey && slot.querySelector('.nw-generated-user-pill')) return;

    slot.setAttribute('data-native-logout-url', member.logoutUrl || safeForumUrl('/login?logout=1'));
    slot.setAttribute('data-member-profile-url', member.profileUrl || safeForumUrl('/profile?mode=editprofile'));
    slot.setAttribute('data-member-name', member.name || 'عضو المنتدى');
    slot.setAttribute('data-member-render-key', renderKey);
    slot.innerHTML = '';

    var pill = document.createElement('div');
    pill.className = 'user-pill nw-generated-user-pill';
    pill.setAttribute('role', 'group');
    pill.setAttribute('aria-label', 'أدوات العضو ' + (member.name || ''));

    var control = document.createElement('div');
    control.className = 'nw-member-control';
    var trigger = createButton('nw-member-trigger', 'عرض بيانات العضو ' + (member.name || ''), '');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');

    var smallAvatar = document.createElement('span');
    smallAvatar.className = 'nw-member-trigger-icon';
    if (member.avatar) {
      var smallImage = document.createElement('img');
      smallImage.src = member.avatar;
      smallImage.alt = '';
      smallImage.loading = 'lazy';
      smallAvatar.appendChild(smallImage);
    } else {
      smallAvatar.innerHTML = '<i class="fa-solid fa-user"></i>';
    }
    var triggerName = document.createElement('span');
    triggerName.className = 'nw-member-trigger-name';
    triggerName.textContent = member.name || 'عضو المنتدى';
    var chevron = document.createElement('i');
    chevron.className = 'fa-solid fa-chevron-down nw-member-trigger-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    trigger.appendChild(smallAvatar);
    trigger.appendChild(triggerName);
    trigger.appendChild(chevron);
    control.appendChild(trigger);

    var popover = document.createElement('div');
    popover.className = 'nw-member-popover';
    popover.id = 'nawasaMemberPopover';
    popover.setAttribute('role', 'dialog');
    popover.setAttribute('aria-label', 'بيانات العضو');
    popover.setAttribute('aria-hidden', 'true');

    var head = document.createElement('div');
    head.className = 'nw-member-popover-head';
    var largeAvatar = document.createElement('div');
    largeAvatar.className = 'nw-member-large-avatar';
    if (member.avatar) {
      var largeImage = document.createElement('img');
      largeImage.src = member.avatar;
      largeImage.alt = 'صورة ' + (member.name || 'العضو');
      largeImage.loading = 'lazy';
      largeAvatar.appendChild(largeImage);
    } else {
      largeAvatar.innerHTML = '<i class="fa-solid fa-user"></i>';
    }
    var headCopy = document.createElement('div');
    var memberName = document.createElement('strong');
    memberName.className = 'nw-member-popover-name';
    memberName.textContent = member.name || 'عضو المنتدى';
    var subtitle = document.createElement('span');
    subtitle.className = 'nw-member-popover-subtitle';
    subtitle.textContent = 'عضوية منتدى نوسا البحر';
    headCopy.appendChild(memberName);
    headCopy.appendChild(subtitle);
    head.appendChild(largeAvatar);
    head.appendChild(headCopy);
    popover.appendChild(head);

    var facts = Array.isArray(member.details) ? member.details : [];
    if (facts.length) {
      var factGrid = document.createElement('div');
      factGrid.className = 'nw-member-facts';
      facts.forEach(function (fact) {
        if (!fact || !fact.label || !fact.value) return;
        var factBox = document.createElement('div');
        factBox.className = 'nw-member-fact';
        var factLabel = document.createElement('span');
        factLabel.className = 'nw-member-fact-label';
        factLabel.textContent = fact.label;
        var factValue = document.createElement('strong');
        factValue.className = 'nw-member-fact-value';
        factValue.textContent = fact.value;
        factBox.appendChild(factLabel);
        factBox.appendChild(factValue);
        factGrid.appendChild(factBox);
      });
      if (factGrid.childNodes.length) popover.appendChild(factGrid);
    } else {
      var emptyFacts = document.createElement('p');
      emptyFacts.className = 'nw-member-empty-facts';
      emptyFacts.textContent = 'يمكنك فتح ملفك الشخصي للاطلاع على بيانات عضويتك ومشاركاتك.';
      popover.appendChild(emptyFacts);
    }

    var popoverActions = document.createElement('div');
    popoverActions.className = 'nw-member-popover-actions';
    var profileButton = createButton('nw-member-profile', 'فتح الملف الشخصي', '<i class="fa-solid fa-user-gear"></i><span>الملف الشخصي</span>');
    profileButton.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      closeMemberPopover(control);
      var app = getA();
      if (app) app.go('#/profile');
      else window.location.hash = '#/profile';
    });
    var closeButton = createButton('nw-member-popover-close', 'إغلاق بطاقة العضو', '<i class="fa-solid fa-xmark"></i>');
    closeButton.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      closeMemberPopover(control);
      trigger.focus();
    });
    popoverActions.appendChild(profileButton);
    popoverActions.appendChild(closeButton);
    popover.appendChild(popoverActions);
    control.appendChild(popover);

    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      // If hover/focus opened the card first, the click should pin it open.
      // A second deliberate click closes it; outside click or Escape also closes it.
      if (control.classList.contains('is-open') && control.__nwOpenedByClick) closeMemberPopover(control);
      else { control.__nwOpenedByClick = true; openMemberPopover(control); }
    });
    control.addEventListener('pointerenter', function (event) {
      if (!event.pointerType || event.pointerType === 'mouse' || event.pointerType === 'pen') openMemberPopover(control);
    });
    control.addEventListener('pointerleave', function (event) {
      if (!event.pointerType || event.pointerType === 'mouse' || event.pointerType === 'pen') {
        if (!control.contains(document.activeElement)) closeMemberPopover(control);
      }
    });
    control.addEventListener('focusin', function () { openMemberPopover(control); });
    control.addEventListener('focusout', function (event) {
      if (!event.relatedTarget || !control.contains(event.relatedTarget)) closeMemberPopover(control);
    });
    control.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMemberPopover(control);
        trigger.focus();
      }
    });

    var logoutButton = createButton('nw-member-logout', 'تسجيل الخروج', '<i class="fa-solid fa-right-from-bracket"></i><span class="nw-logout-label"> خروج</span>');
    logoutButton.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      logoutInPage(logoutButton);
    });

    pill.appendChild(control);
    pill.appendChild(logoutButton);
    slot.appendChild(pill);

    document.body.classList.add('nawasa-authenticated');
    var loginView = document.getElementById('v-login');
    if (loginView) loginView.style.setProperty('display', 'none', 'important');
  }

  function applyMemberAndEnrich(member) {
    if (!member) return;
    member.details = Array.isArray(member.details) ? member.details : [];
    applyMemberToPage(member);
    if (!member.profileUrl) return;
    fetchMemberProfileDetails(member.profileUrl).then(function (data) {
      var slot = document.getElementById('userSlot');
      if (!slot || slot.getAttribute('data-member-profile-url') !== member.profileUrl) return;
      var enriched = Object.assign({}, member, {
        details: data.details && data.details.length ? data.details : member.details,
        avatar: member.avatar || data.avatar || ''
      });
      applyMemberToPage(enriched);
    });
  }

  function clearMemberFromPage() {
    var slot = document.getElementById('userSlot');
    if (slot) {
      slot.innerHTML = '';
      ['data-member-name', 'data-member-profile-url', 'data-native-logout-url', 'data-member-render-key'].forEach(function (attr) { slot.removeAttribute(attr); });
    }
    document.body.classList.remove('nawasa-authenticated');
    var loginView = document.getElementById('v-login');
    if (loginView) loginView.style.removeProperty('display');
    var loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.reset();
    var app = getA();
    if (app) app.go('#/login');
    else window.location.hash = '#/login';
  }

  function serializeNativeForm(form) {
    var params = new URLSearchParams();
    if (!form || !form.elements) return params;
    Array.prototype.forEach.call(form.elements, function (field) {
      if (!field.name || field.disabled) return;
      var type = (field.type || '').toLowerCase();
      if ((type === 'checkbox' || type === 'radio') && !field.checked) return;
      if (type === 'submit' || type === 'button' || type === 'image' || type === 'reset') return;
      params.append(field.name, field.value == null ? '' : field.value);
    });
    return params;
  }

  function nativeUsernameInput(form) {
    if (!form) return null;
    return form.querySelector('input[name="username"]') || form.querySelector('input[type="text"]') || form.querySelector('input[name*="user" i]');
  }

  async function loadNativeLoginForm() {
    var response = await window.fetch(FORUM_ORIGIN + '/login', {
      method: 'GET', credentials: 'include', redirect: 'follow', cache: 'no-store',
      headers: { 'Accept': 'text/html,application/xhtml+xml' }
    });
    if (!response.ok) throw new Error('تعذر الوصول إلى صفحة المصادقة في المنتدى.');
    var html = await response.text();
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var form = Array.prototype.slice.call(doc.querySelectorAll('form')).find(function (item) {
      return item.querySelector('input[type="password"],input[name*="password" i]') && nativeUsernameInput(item);
    }) || null;
    return { doc: doc, form: form };
  }

  async function readCurrentForumMember(fallbackName) {
    var response = await window.fetch(FORUM_ORIGIN + '/', {
      method: 'GET', credentials: 'include', redirect: 'follow', cache: 'no-store',
      headers: { 'Accept': 'text/html,application/xhtml+xml' }
    });
    if (!response.ok) throw new Error('تعذر التحقق من جلسة المنتدى.');
    var html = await response.text();
    var doc = new DOMParser().parseFromString(html, 'text/html');
    return extractMemberFromDocument(doc, fallbackName);
  }

  async function loginInPage(event) {
    if (event) { event.preventDefault(); event.stopPropagation(); }
    if (loginBusy) return false;
    var form = document.getElementById('loginForm');
    if (!form) return false;
    var usernameField = form.querySelector('input[name="username"]');
    var passwordField = form.querySelector('input[name="password"]');
    var rememberField = form.querySelector('input[name="autologin"]');
    var username = usernameField ? usernameField.value.trim() : '';
    var password = passwordField ? passwordField.value : '';
    if (!username || !password) {
      showAuthMessage('يرجى إدخال اسم المستخدم وكلمة المرور.', 'error');
      return false;
    }

    loginBusy = true;
    var loginButton = document.getElementById('loginBtn');
    if (loginButton) {
      loginButton.disabled = true;
      loginButton.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> جارٍ تسجيل الدخول';
    }
    showAuthMessage('جارٍ التحقق من بياناتك داخل المنتدى…', 'success');

    try {
      var native = await loadNativeLoginForm();
      var nativeForm = native.form;
      var payload = serializeNativeForm(nativeForm);
      var nativeUsername = nativeUsernameInput(nativeForm);
      var nativePassword = nativeForm && nativeForm.querySelector('input[type="password"],input[name*="password" i]');
      var userKey = nativeUsername && nativeUsername.name ? nativeUsername.name : 'username';
      var passKey = nativePassword && nativePassword.name ? nativePassword.name : 'password';
      payload.set(userKey, username);
      payload.set(passKey, password);
      if (rememberField) payload.set(rememberField.name || 'autologin', rememberField.checked ? '1' : '0');
      else if (!payload.has('autologin')) payload.set('autologin', '1');
      if (nativeForm) {
        var submit = nativeForm.querySelector('button[type="submit"][name],input[type="submit"][name]');
        if (submit) payload.set(submit.name, submit.value || 'Login');
      }
      if (!payload.has('login')) payload.set('login', 'Login');

      var action = nativeForm ? safeForumUrl(nativeForm.getAttribute('action') || nativeForm.action, '/login') : FORUM_ORIGIN + '/login';
      var response = await window.fetch(action, {
        method: 'POST', credentials: 'include', redirect: 'follow', cache: 'no-store',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'Accept': 'text/html,application/xhtml+xml', 'X-Requested-With': 'XMLHttpRequest' },
        body: payload.toString()
      });
      if (!response.ok) throw new Error('رفض المنتدى طلب تسجيل الدخول.');
      var responseHtml = await response.text();
      var member = await readCurrentForumMember(username);
      if (!member) member = extractMemberFromDocument(new DOMParser().parseFromString(responseHtml, 'text/html'), username);
      if (!member) throw new Error('لم يؤكد المنتدى نجاح تسجيل الدخول. تأكد من صحة البيانات، ومن السماح بملفات تعريف الارتباط للمنتدى داخل المتصفح.');

      applyMemberAndEnrich(member);
      if (passwordField) passwordField.value = '';
      showAuthMessage('تم تسجيل الدخول بنجاح. اضغط اسم العضو أو مرّر المؤشر عليه لعرض صورته وبيانات عضويته.', 'success');
      if (/^#\/login(?:[/?]|$)/i.test(window.location.hash)) {
        var app = getA();
        if (app) app.go('#/');
        else window.location.hash = '#/';
      }
    } catch (error) {
      var message = error && error.message ? error.message : 'تعذر تسجيل الدخول داخل الصفحة.';
      if (/failed to fetch|networkerror|load failed/i.test(message)) message = 'تعذر الاتصال بنظام تسجيل الدخول من داخل الصفحة. تحقق من اتصال المنتدى، ومن سماح المتصفح بملفات تعريف الارتباط والطلبات إلى نطاق المنتدى.';
      showAuthMessage(message, 'error');
    } finally {
      loginBusy = false;
      if (loginButton) {
        loginButton.disabled = false;
        loginButton.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> دخول';
      }
    }
    return false;
  }

  async function logoutInPage(button) {
    if (logoutBusy) return;
    logoutBusy = true;
    if (button) button.disabled = true;
    var slot = document.getElementById('userSlot');
    var logoutUrl = slot && slot.getAttribute('data-native-logout-url');
    logoutUrl = safeForumUrl(logoutUrl || '/login?logout=1', '/login?logout=1');
    try {
      var response = await window.fetch(logoutUrl, {
        method: 'GET', credentials: 'include', redirect: 'follow', cache: 'no-store',
        headers: { 'Accept': 'text/html,application/xhtml+xml' }
      });
      if (!response.ok) throw new Error('لم يقبل المنتدى طلب تسجيل الخروج.');
      var memberAfterLogout = await readCurrentForumMember('');
      if (memberAfterLogout) throw new Error('ما زالت جلسة المنتدى نشطة؛ لم يتم إخفاء بيانات العضو.');
      clearMemberFromPage();
      showAuthMessage('تم تسجيل الخروج من المنتدى، ويمكنك تسجيل الدخول مجددًا من هذه الصفحة.', 'success');
    } catch (error) {
      if (button) button.disabled = false;
      var message = error && error.message ? error.message : 'تعذر تسجيل الخروج داخل الصفحة.';
      if (/failed to fetch|networkerror|load failed/i.test(message)) message = 'تعذر الاتصال بخدمة الخروج من داخل الصفحة. لم نغيّر حالة العضو حتى لا تظهر الصفحة وكأنها سجلت الخروج دون إنهاء الجلسة.';
      showAuthMessage(message, 'error');
    } finally {
      logoutBusy = false;
    }
  }

  function enhanceUserSlot() {
    var slot = document.getElementById('userSlot');
    if (!slot) return;
    hideRepeatedLatestBox();

    if (slot.querySelector('.nw-generated-user-pill')) {
      document.body.classList.add('nawasa-authenticated');
      var generatedLoginView = document.getElementById('v-login');
      if (generatedLoginView) generatedLoginView.style.setProperty('display', 'none', 'important');
      return;
    }

    var existingPill = slot.querySelector('.user-pill');
    if (existingPill) {
      var profile = profileAnchorIn(existingPill) || profileAnchorIn(slot);
      var nameNode = existingPill.querySelector('.nw-member-name,.username,.user-name,[data-username]') || profile;
      var memberName = slot.getAttribute('data-member-name') || (nameNode && (nameNode.getAttribute('data-username') || nameNode.textContent) || existingPill.textContent || '').replace(/\s+/g, ' ').trim();
      var avatarNode = existingPill.querySelector('img');
      var logoutLink = slot.querySelector('a[href*="logout"],a[href*="log_out"],a[href*="log-out"]');
      var parsed = extractMemberFromDocument(slot.ownerDocument, memberName);
      var member = parsed || (memberName ? {
        name: memberName,
        avatar: avatarNode ? safeImageUrl(avatarNode.getAttribute('src') || avatarNode.getAttribute('data-src')) : '',
        profileUrl: profile ? safeForumUrl(profile.getAttribute('href'), '/profile?mode=editprofile') : safeForumUrl('/profile?mode=editprofile'),
        logoutUrl: logoutLink ? safeForumUrl(logoutLink.getAttribute('href'), '/login?logout=1') : safeForumUrl('/login?logout=1'),
        details: []
      } : null);
      if (member) applyMemberAndEnrich(member);
      return;
    }

    var logoutNode = slot.querySelector('a[href*="logout"],a[href*="log_out"],a[href*="log-out"]');
    if (logoutNode && logoutNode.href) slot.setAttribute('data-native-logout-url', logoutNode.href);
    var profileLink = profileAnchorIn(slot);
    if (profileLink) {
      var foundMember = extractMemberFromDocument(slot.ownerDocument, profileLink.textContent.trim());
      if (foundMember) applyMemberAndEnrich(foundMember);
    } else if (document.body.classList.contains('nawasa-authenticated') && !sessionSyncBusy) {
      window.setTimeout(syncMemberSession, 160);
    }
  }

  async function syncMemberSession() {
    if (sessionSyncBusy) return;
    sessionSyncBusy = true;
    try {
      var member = await readCurrentForumMember('');
      if (member) applyMemberAndEnrich(member);
      else if (!document.body.classList.contains('nawasa-authenticated')) {
        var loginView = document.getElementById('v-login');
        if (loginView) loginView.style.removeProperty('display');
      }
    } catch (error) {
      // Keep local login available when cross-origin session inspection is blocked.
    } finally {
      sessionSyncBusy = false;
    }
  }

  function installInPageLogin() {
    var form = document.getElementById('loginForm');
    if (!form || form.__nawasaInPageLoginInstalled) return;
    form.__nawasaInPageLoginInstalled = true;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      loginInPage(event);
      return false;
    }, true);
    if (window.A && typeof window.A === 'object') {
      try { window.A.login = loginInPage; } catch (error) {}
    }
  }

  function routeForForumLink(anchor) {
    if (!anchor || !anchor.getAttribute('href')) return '';
    try {
      var url = new URL(anchor.getAttribute('href'), FORUM_ORIGIN);
      if (url.hostname.toLowerCase() !== FORUM_HOST) return '';
      var path = url.pathname;
      if (/^\/t\d+(?:p\d+)?(?:[-/]|$)/i.test(path)) return '#' + path + url.search;
      if (/^\/f\d+(?:[-/]|$)/i.test(path)) return '#' + path + url.search;
      if (/^\/viewtopic(?:\.php)?$/i.test(path)) {
        var tid = url.searchParams.get('t');
        if (tid && /^\d+$/.test(tid)) {
          var topicRoute = '#/t' + tid;
          var start = url.searchParams.get('start');
          return topicRoute + (start && /^\d+$/.test(start) ? '?start=' + start : '');
        }
      }
      if (/^\/viewforum(?:\.php)?$/i.test(path)) {
        var fid = url.searchParams.get('f');
        if (fid && /^\d+$/.test(fid)) {
          var forumRoute = '#/f' + fid;
          var forumStart = url.searchParams.get('start');
          return forumRoute + (forumStart && /^\d+$/.test(forumStart) ? '?start=' + forumStart : '');
        }
      }
    } catch (error) {}
    return '';
  }

  function installSamePageTopicNavigation() {
    document.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var anchor = event.target && event.target.closest
        ? event.target.closest('#topicBox a[href], #topicsBox a[href], #topicsLatestBox a[href], #latestTopicsBox a[href], #breadcrumb a[href]')
        : null;
      if (!anchor) return;
      var route = routeForForumLink(anchor);
      if (!route) return;
      event.preventDefault();
      event.stopPropagation();
      anchor.classList.add('nw-topic-internal');
      anchor.removeAttribute('target');
      var app = getA();
      if (app) app.go(route);
      else window.location.hash = route;
    }, true);
  }

  function installMemberPopoverDismiss() {
    if (document.__nawasaMemberPopoverDismissV3) return;
    document.__nawasaMemberPopoverDismissV3 = true;
    document.addEventListener('click', function (event) {
      var openControls = document.querySelectorAll('#userSlot .nw-member-control.is-open');
      Array.prototype.forEach.call(openControls, function (control) {
        if (!control.contains(event.target)) closeMemberPopover(control);
      });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      Array.prototype.forEach.call(document.querySelectorAll('#userSlot .nw-member-control.is-open'), closeMemberPopover);
    });
  }

  function installCardRefresh() {
    var roots = ['topicsBox', 'topicsLatestBox', 'latestTopicsBox', 'topicBox'];
    if (!window.MutationObserver) return;
    roots.forEach(function (id) {
      var root = document.getElementById(id);
      if (!root || root.__nawasaCardObserverV3) return;
      root.__nawasaCardObserverV3 = true;
      var mo = new MutationObserver(function () {
        root.querySelectorAll('.topic-item .topic-title, .latest-item .latest-title').forEach(function (title) {
          title.style.whiteSpace = 'normal';
          title.style.overflowWrap = 'anywhere';
        });
        root.querySelectorAll('.topic-meta span, .latest-meta').forEach(function (meta) {
          meta.style.whiteSpace = 'normal';
          meta.style.overflowWrap = 'anywhere';
        });
      });
      mo.observe(root, { childList: true, subtree: true });
    });
  }

  function init() {
    addStyles();
    hideRepeatedLatestBox();
    enhanceUserSlot();
    installInPageLogin();
    installSamePageTopicNavigation();
    installMemberPopoverDismiss();
    installCardRefresh();

    var slot = document.getElementById('userSlot');
    if (slot && window.MutationObserver && !slot.__nawasaMemberObserverV3) {
      slot.__nawasaMemberObserverV3 = true;
      slotObserver = new MutationObserver(function () {
        if (slotObserver) {
          slotObserver.disconnect();
          enhanceUserSlot();
          installInPageLogin();
          slotObserver.observe(slot, { childList: true, subtree: true });
        }
      });
      slotObserver.observe(slot, { childList: true, subtree: true });
    }
    window.addEventListener('hashchange', function () {
      hideRepeatedLatestBox();
      enhanceUserSlot();
      installInPageLogin();
    });
    window.setTimeout(enhanceUserSlot, 500);
    window.setTimeout(installInPageLogin, 500);
    window.setTimeout(syncMemberSession, 900);
    window.setTimeout(syncMemberSession, 1800);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
</script>

<script id="nawasaProfileTopicUiV4">
/* Nawasa Forum — in-page member profile, reply identity, author label and similar topics */
(function () {
  'use strict';
  if (window.__nawasaProfileTopicUiV4) return;
  window.__nawasaProfileTopicUiV4 = true;

  var FORUM_ORIGIN = 'https://nawasa-elbahr.yoo7.com';
  var FORUM_HOST = 'nawasa-elbahr.yoo7.com';
  var profileRequest = null;
  var topicObserver = null;
  var topicUpdateQueued = false;
  var activeProfileMember = null;
  var activeProfileState = null;
  var profileBoxObserver = null;

  function safeForumUrl(value) {
    try {
      var url = new URL(value || '/', FORUM_ORIGIN);
      return url.hostname.toLowerCase() === FORUM_HOST ? url.href : '';
    } catch (error) { return ''; }
  }

  function safeImageUrl(value) {
    try {
      var url = new URL(value || '', FORUM_ORIGIN);
      return (url.protocol === 'https:' || url.protocol === 'http:') ? url.href : '';
    } catch (error) { return ''; }
  }

  function currentMember() {
    var slot = document.getElementById('userSlot');
    if (!slot || !document.body.classList.contains('nawasa-authenticated')) return null;
    var avatar = slot.getAttribute('data-member-avatar') || '';
    if (!avatar) {
      var image = slot.querySelector('.nw-member-trigger-icon img,.nw-member-large-avatar img,.user-pill img');
      if (image) avatar = image.getAttribute('src') || image.getAttribute('data-src') || '';
    }
    var nameNode = slot.querySelector('.nw-member-trigger-name,.nw-member-popover-name,.nw-member-name,.username,.user-name,[data-username]');
    var name = normalizeText(slot.getAttribute('data-member-name') || (nameNode && (nameNode.getAttribute('data-username') || nameNode.textContent)) || 'عضو المنتدى');
    var details = [];
    slot.querySelectorAll('.nw-member-fact').forEach(function (fact) {
      var label = fact.querySelector('.nw-member-fact-label');
      var value = fact.querySelector('.nw-member-fact-value');
      if (label && value && normalizeText(label.textContent) && normalizeText(value.textContent)) {
        details.push({ label: normalizeText(label.textContent), value: normalizeText(value.textContent) });
      }
    });
    var storedProfileUrl = slot.getAttribute('data-member-profile-url') || '';
    var profileUrl = isPublicProfileHref(storedProfileUrl) ? safeForumUrl(storedProfileUrl) : '';
    if (!profileUrl) {
      var liveLinks = profileLinks(document, name);
      if (liveLinks.length) profileUrl = safeForumUrl(liveLinks[0].getAttribute('href'));
    }
    return { name: name || 'عضو المنتدى', avatar: safeImageUrl(avatar), profileUrl: profileUrl, details: details };
  }

  function addStyles() {
    if (document.getElementById('nawasaProfileTopicUiStylesV4')) return;
    var style = document.createElement('style');
    style.id = 'nawasaProfileTopicUiStylesV4';
    style.textContent = [
      '#v-profile.view{display:none!important;}#v-profile.view.active{display:block!important;}#v-profile .nw-profile-page{max-width:900px;margin:8px auto 24px;padding:clamp(12px,2.5vw,24px);border:1px solid rgba(67,184,165,.28);border-radius:24px;background:linear-gradient(145deg,rgba(11,48,60,.97),rgba(7,31,45,.98));color:#effffc;box-shadow:0 18px 45px rgba(0,0,0,.2);direction:rtl;text-align:right;}',
      '#v-profile .nw-profile-native-section{margin:18px 0 4px;overflow:hidden;border:1px solid rgba(114,220,201,.24);border-radius:18px;background:rgba(255,255,255,.035);}',
      '#v-profile .nw-profile-native-head{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding:12px 15px;color:#eafff8;background:linear-gradient(120deg,rgba(19,112,101,.42),rgba(13,54,69,.55));font:900 12px/1.8 Cairo,Tahoma,sans-serif;}#v-profile .nw-profile-native-head i{color:#e7c978;font-size:16px;}#v-profile .nw-profile-native-head small{margin-inline-start:auto;color:#a9d9cf;font:600 10px/1.8 Cairo,Tahoma,sans-serif;}',
      '#v-profile .nw-profile-native-frame{display:block;width:100%;height:980px;min-height:760px;border:0;background:#fff;}',
      '#v-profile .nw-profile-native-fallback{margin:0;padding:8px 12px;color:#acd0cc;font:600 10px/1.8 Cairo,Tahoma,sans-serif;background:rgba(0,0,0,.12);}',
      '#v-profile .nw-profile-banner{position:relative;display:flex;align-items:center;gap:17px;padding:clamp(16px,3vw,25px);border:1px solid rgba(117,225,206,.2);border-radius:19px;background:radial-gradient(circle at 90% 12%,rgba(73,211,185,.22),transparent 40%),linear-gradient(125deg,rgba(20,100,93,.54),rgba(11,52,69,.5));overflow:hidden;}',
      '#v-profile .nw-profile-avatar{width:94px;height:94px;min-width:94px;display:grid;place-items:center;overflow:hidden;border:3px solid rgba(178,249,230,.75);border-radius:25px;background:linear-gradient(145deg,#188e80,#173f5a);color:white;font-size:36px;box-shadow:0 8px 23px rgba(0,0,0,.25);}',
      '#v-profile .nw-profile-avatar img{width:100%;height:100%;display:block;object-fit:cover;}',
      '#v-profile .nw-profile-name{display:block;margin:0;color:#fff;font:900 clamp(19px,3vw,25px)/1.65 Cairo,Tahoma,sans-serif;overflow-wrap:anywhere;}',
      '#v-profile .nw-profile-subtitle{display:block;margin-top:4px;color:#b7e9de;font:600 12px/1.9 Cairo,Tahoma,sans-serif;}',
      '#v-profile .nw-profile-online{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:4px 10px;border:1px solid rgba(91,221,157,.32);border-radius:999px;background:rgba(25,131,82,.18);color:#c9ffe0;font:800 10px Cairo,Tahoma,sans-serif;}',
      '#v-profile .nw-profile-online i{color:#70e9a4;font-size:8px;}',
      '#v-profile .nw-profile-section-title{display:flex;align-items:center;gap:9px;margin:19px 2px 10px;color:#d9fff5;font:900 14px/1.8 Cairo,Tahoma,sans-serif;}',
      '#v-profile .nw-profile-section-title i{color:#78ddc9;}',
      '#v-profile .nw-profile-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;}',
      '#v-profile .nw-profile-fact{display:flex;flex-direction:column;justify-content:center;min-height:66px;}',
      '#v-profile .nw-profile-actions a{min-width:150px;}',
      '#v-profile .nw-profile-action:hover{filter:brightness(1.12);transform:translateY(-1px);}',
      '#v-profile .nw-profile-fact{min-width:0;padding:12px 14px;border:1px solid rgba(130,217,202,.16);border-radius:14px;background:rgba(255,255,255,.045);}',
      '#v-profile .nw-profile-fact-label{display:block;color:#8fcfc2;font:700 10px/1.7 Cairo,Tahoma,sans-serif;}',
      '#v-profile .nw-profile-fact-value{display:block;margin-top:3px;color:#fff;font:800 13px/1.8 Cairo,Tahoma,sans-serif;overflow-wrap:anywhere;}',
      '#v-profile .nw-profile-note{margin:13px 2px 0;color:#acd0cc;font:600 11px/1.9 Cairo,Tahoma,sans-serif;}',
      '#v-profile .nw-profile-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:18px;}',
      '#v-profile .nw-profile-action{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;padding:0 15px;border:1px solid rgba(92,218,198,.28);border-radius:12px;background:linear-gradient(135deg,#137d75,#104e62);color:#fff;text-decoration:none;cursor:pointer;font:800 11px Cairo,Tahoma,sans-serif;}',
      '#v-profile .nw-profile-loading{display:flex;align-items:center;gap:10px;padding:14px;color:#b5e8dc;font:700 12px Cairo,Tahoma,sans-serif;}',
      '#topicBox .nw-connected-reply-card{display:flex!important;align-items:center;gap:11px;max-width:100%;margin:14px 0;padding:11px 13px;border:1px solid rgba(75,202,169,.3);border-radius:15px;background:linear-gradient(115deg,rgba(16,92,79,.22),rgba(15,54,70,.4));color:#eafff8;direction:rtl;text-align:right;box-shadow:0 7px 18px rgba(0,0,0,.1);}',
      '#topicBox .nw-connected-reply-avatar{width:42px;height:42px;min-width:42px;display:grid;place-items:center;overflow:hidden;border:2px solid rgba(135,232,205,.65);border-radius:50%;background:linear-gradient(145deg,#188b7e,#19465c);color:#fff;font-size:17px;}',
      '#topicBox .nw-connected-reply-avatar img{width:100%;height:100%;object-fit:cover;display:block;}',
      '#topicBox .nw-connected-reply-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:2px;}',
      '#topicBox .nw-connected-reply-copy strong{color:#fff;font:900 12px/1.8 Cairo,Tahoma,sans-serif;overflow-wrap:anywhere;}',
      '#topicBox .nw-connected-reply-copy span{color:#a9dbce;font:600 10px/1.8 Cairo,Tahoma,sans-serif;}',
      '#topicBox .nw-connected-reply-state{display:inline-flex;align-items:center;gap:5px;color:#a9f0c5;font:800 10px Cairo,Tahoma,sans-serif;white-space:nowrap;}',
      '#topicBox .nw-author-label{display:inline-flex!important;align-items:center;gap:7px;color:#8bdccf!important;font:800 11px/1.8 Cairo,Tahoma,sans-serif;}',
      '#topicBox .nw-author-label i{color:#e5c77c;font-size:13px;}',
      '#topicBox .nw-similar-topics-heading{display:flex;align-items:center;gap:9px;margin:18px 0 12px;padding:10px 13px;border-inline-start:3px solid #6bd7c4;border-radius:11px;background:linear-gradient(90deg,rgba(30,125,111,.12),rgba(255,255,255,.035));color:#e9fff8;font:900 13px/1.8 Cairo,Tahoma,sans-serif;}',
      '#topicBox .nw-similar-topics-heading i{color:#e4c779;font-size:15px;}',
      '@media(max-width:600px){#v-profile .nw-profile-banner{gap:12px;padding:15px;}#v-profile .nw-profile-avatar{width:70px;height:70px;min-width:70px;border-radius:19px;}#v-profile .nw-profile-facts{grid-template-columns:1fr;}#topicBox .nw-connected-reply-card{align-items:flex-start;flex-wrap:wrap;}#topicBox .nw-connected-reply-state{margin-inline-start:53px;}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  function createEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function normalizeText(value) {
    return String(value || '').replace(/[\u064B-\u065F\u0670ـ]/g, '').replace(/\s+/g, ' ').trim();
  }

  function isPublicProfileHref(href) {
    var raw = String(href || '');
    if (/mode=editprofile|mode=register|\/login/i.test(raw)) return false;
    return /\/u\d+(?:[-/?#]|$)|mode=viewprofile|[?&]u=\d+|\/profile\/\d+/i.test(raw);
  }

  function profileLinks(doc, memberName) {
    if (!doc) return [];
    var selectors = ['#fa_toolbar','#fa_welcome','#fa_right','#fa_menu','#fa_usermenu','#user_menu','#user-menu','.user-menu','.userbar','.header-user','.member-menu','#page-header','header','.navbar'];
    var rooted = [];
    selectors.forEach(function (selector) {
      Array.prototype.forEach.call(doc.querySelectorAll(selector), function (root) {
        Array.prototype.forEach.call(root.querySelectorAll('a[href]'), function (anchor) {
          if (isPublicProfileHref(anchor.getAttribute('href')) && rooted.indexOf(anchor) < 0) rooted.push(anchor);
        });
      });
    });
    // Some Forumotion themes place the current member link outside the toolbar.
    // Fall back to all page links only when the toolbar yielded no public profile link.
    var candidates = rooted.length ? rooted : Array.prototype.filter.call(doc.querySelectorAll('a[href]'), function (anchor) {
      return isPublicProfileHref(anchor.getAttribute('href'));
    });
    var expected = normalizeText(memberName).toLowerCase();
    candidates.sort(function (a, b) {
      function score(node) {
        var text = normalizeText(node.getAttribute('data-username') || node.getAttribute('title') || node.getAttribute('aria-label') || node.textContent).toLowerCase();
        var href = node.getAttribute('href') || '';
        var n = 0;
        if (expected && text === expected) n += 150;
        else if (expected && text.indexOf(expected) >= 0) n += 90;
        if (/\/u\d+(?:[-/?#]|$)/i.test(href)) n += 45;
        if (/mode=viewprofile/i.test(href)) n += 35;
        if (node.querySelector('img')) n += 8;
        return n;
      }
      return score(b)-score(a);
    });
    // If the toolbar's profile link is only a generic caption, inspect the full page
    // for a link whose visible name matches the current member.
    if (expected && candidates.length && scoreProfileLink(candidates[0], expected) < 80) {
      var pageCandidates = Array.prototype.filter.call(doc.querySelectorAll('a[href]'), function (anchor) {
        return isPublicProfileHref(anchor.getAttribute('href'));
      });
      pageCandidates.sort(function (a,b) {
        function score(node) {
          var text=normalizeText(node.getAttribute('data-username') || node.getAttribute('title') || node.getAttribute('aria-label') || node.textContent).toLowerCase();
          var n=0;
          if (text===expected) n+=150;
          else if (text.indexOf(expected)>=0) n+=90;
          if (/\/u\d+(?:[-/?#]|$)/i.test(node.getAttribute('href')||'')) n+=45;
          if (node.querySelector('img')) n+=8;
          return n;
        }
        return score(b)-score(a);
      });
      if (pageCandidates.length && pageCandidates[0] !== candidates[0]) candidates=pageCandidates.concat(candidates);
    }
    return candidates;
  }

  function scoreProfileLink(anchor, expected) {
    if (!anchor) return 0;
    var text=normalizeText(anchor.getAttribute('data-username') || anchor.getAttribute('title') || anchor.getAttribute('aria-label') || anchor.textContent).toLowerCase();
    if (text===expected) return 150;
    if (text.indexOf(expected)>=0) return 90;
    return /\/u\d+(?:[-/?#]|$)/i.test(anchor.getAttribute('href')||'') ? 45 : 0;
  }

  function isLoginDocument(doc, finalUrl) {
    if (!doc) return true;
    if (finalUrl && /\/login(?:[/?#]|$)/i.test(finalUrl)) return true;
    var bodyText = normalizeText(doc.body && doc.body.textContent);
    var passwordForms = Array.prototype.slice.call(doc.querySelectorAll('form')).filter(function (form) {
      return !!form.querySelector('input[type="password"],input[name*="password" i]');
    });
    return passwordForms.length > 0 && /تسجيل الدخول|دخول|log in|login/i.test(bodyText);
  }

  function safeProfileFacts(doc) {
    if (!doc) return [];
    var found=Object.create(null);
    var blocked=/(البريد|الإيميل|الايميل|الهاتف|الجوال|رقم الهاتف|كلمة المرور|ip|الحساب البنكي|رمز خاص)/i;
    var map=[
      {re:/^(?:(?:عدد|مجموع)\s*)?(?:المساهمات|المشاركات|الرسائل|posts?|messages?)$/i,label:'عدد المشاركات'},
      {re:/^(?:(?:عدد|مجموع)\s*)?(?:المواضيع|الموضوعات|topics?)$/i,label:'عدد المواضيع'},
      {re:/^(?:تاريخ\s*)?(?:التسجيل|الانضمام|joined|registration date)$/i,label:'تاريخ التسجيل'},
      {re:/^(?:آخر\s*زيارة|last visit|last activity)$/i,label:'آخر زيارة'},
      {re:/^(?:الرتبة|اللقب|rank|title)$/i,label:'الرتبة'},
      {re:/^(?:النقاط|points?)$/i,label:'النقاط'},
      {re:/^(?:السمعة|reputation)$/i,label:'السمعة'},
      {re:/^(?:الأصدقاء|الاصدقاء|friends?)$/i,label:'الأصدقاء'},
      {re:/^(?:المجموعة|المجموعات|group|groups)$/i,label:'المجموعة'},
      {re:/^(?:المستوى|level)$/i,label:'المستوى'}
    ];
    function add(rawLabel,rawValue){
      var label=normalizeText(rawLabel).replace(/[：:]\s*$/,'');
      var value=normalizeText(rawValue);
      if(!label||!value||blocked.test(label)||value.length>140||/^(?:غير محدد|غير معروف|لا يوجد|---?)$/i.test(value))return;
      for(var i=0;i<map.length;i++)if(map[i].re.test(label)){if(!found[map[i].label])found[map[i].label]=value;return;}
    }
    Array.prototype.forEach.call(doc.querySelectorAll('dl'),function(dl){
      Array.prototype.forEach.call(dl.querySelectorAll('dt'),function(dt){
        var next=dt.nextElementSibling;
        while(next&&next.tagName!=='DD'&&next.parentElement===dt.parentElement)next=next.nextElementSibling;
        if(next&&next.tagName==='DD')add(dt.textContent,next.textContent);
      });
    });
    Array.prototype.forEach.call(doc.querySelectorAll('tr'),function(row){
      var cells=row.querySelectorAll('th,td');if(cells.length>=2)add(cells[0].textContent,cells[1].textContent);
    });
    Array.prototype.forEach.call(doc.querySelectorAll('#profile-advanced-details li,#profile-advanced-right li,#profile-advanced-left li,.profile_field,.profile-field,.field_uneditable,.profile-info-row,.profile-stat,.profile-row,.field-row,[id^="field_id"]'),function(node){
      var labelNode=node.querySelector('dt,.label,.field-label,label,strong,b,th');
      var valueNode=node.querySelector('dd,.value,.field-value,.field-content,td');
      if(labelNode&&valueNode)add(labelNode.textContent,valueNode.textContent);
      else {var raw=normalizeText(node.textContent);var match=raw.match(/^([^:：]{2,45})\s*[:：]\s*(.{1,140})$/);if(match)add(match[1],match[2]);}
    });
    // Legacy Forumotion profile templates may print label/value pairs as adjacent text nodes.
    Array.prototype.forEach.call(doc.querySelectorAll('#profile-advanced-details,#profile-advanced-right,#profile-advanced-left,.main-content,.page-content'),function(scope){
      var text=normalizeText(scope.textContent);
      var contribution=text.match(/(?:عدد\s*)?المساهمات\s*[:：]?\s*([\d٠-٩۰-۹,،.]+)/);
      if(contribution)add('عدد المساهمات',contribution[1]);
      var rank=text.match(/الرتبة\s*[:：]?\s*([^\n]{1,100}?)(?=\s+(?:أصدقاء|المواضيع|عدد المساهمات)|$)/);
      if(rank)add('الرتبة',rank[1]);
    });
    return Object.keys(found).map(function(label){return {label:label,value:found[label]};}).slice(0,10);
  }

  function profileAvatarFromDoc(doc) {
    if (!doc) return '';
    var selectors = ['#profile-advanced-right img','#profile-advanced-left img','#profile-advanced-details img','.profile-ava img','.profile-avatar img','.profile-pic img','.profile-photo img','.user-avatar img','.avatar img','img.avatar'];
    for (var i = 0; i < selectors.length; i++) {
      var img = doc.querySelector(selectors[i]);
      if (!img) continue;
      var src = img.getAttribute('src') || img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('data-lazy-src') || '';
      src = safeImageUrl(src);
      if (src && !/blank|default-avatar|no-avatar|anonymous/i.test(src)) return src;
    }
    return '';
  }

  async function fetchHtmlDocument(url) {
    var response = await window.fetch(url, {
      method: 'GET', credentials: 'include', redirect: 'follow', cache: 'no-store',
      headers: { 'Accept': 'text/html,application/xhtml+xml' }
    });
    if (!response.ok) throw new Error('تعذر تحميل ملف العضو.');
    var markup = await response.text();
    return { doc: new DOMParser().parseFromString(markup, 'text/html'), url: response.url || url };
  }

  async function loadProfileData(member) {
    var candidateUrls = [];
    function addCandidate(value) {
      if (!value || !isPublicProfileHref(value)) return;
      var url = safeForumUrl(value);
      if (url && candidateUrls.indexOf(url) < 0) candidateUrls.push(url);
    }
    addCandidate(member.profileUrl);
    try { profileLinks(document, member.name).forEach(function (anchor) { addCandidate(anchor.getAttribute('href')); }); } catch (error) {}
    if (!candidateUrls.length) {
      try {
        var home = await fetchHtmlDocument(FORUM_ORIGIN + '/');
        profileLinks(home.doc, member.name).forEach(function (anchor) { addCandidate(anchor.getAttribute('href')); });
      } catch (error) {}
    }
    for (var i=0;i<candidateUrls.length;i++) {
      try {
        var result = await fetchHtmlDocument(candidateUrls[i]);
        if (isLoginDocument(result.doc,result.url) || /mode=editprofile|\/login(?:[/?#]|$)/i.test(result.url)) continue;
        var titleNode=result.doc.querySelector('#profile-advanced-details h1,#profile-advanced-right h1,#profile-advanced-details .h3,.profile-username,.profile-username a,h1.page-title,.username');
        var title=titleNode?normalizeText(titleNode.textContent):'';
        if (/تسجيل الدخول|login|log in|ملف شخصي|الملف الشخصي/i.test(title)) title='';
        var details=safeProfileFacts(result.doc);
        var avatar=profileAvatarFromDoc(result.doc)||member.avatar;
        return {loaded:true,url:result.url,name:title||member.name,avatar:avatar,details:details.length?details:(member.details||[])};
      } catch (error) {
        // A cross-origin HTML fetch can be blocked by CORS even when a browser iframe
        // is allowed to display the public profile page.
        return {loaded:false,url:candidateUrls[i],name:member.name,avatar:member.avatar,details:member.details||[]};
      }
    }
    return {loaded:false,url:member.profileUrl||'',name:member.name,avatar:member.avatar,profileUrl:member.profileUrl||'',details:member.details||[]};
  }

  function profileViewElements() {
    return { view: document.getElementById('v-profile'), box: document.getElementById('profileBox') };
  }

  function clearViewDisplayLocks() {
    // Never leave inline display:none!important on the app's other views.
    // The original SPA owns visibility through the .view.active class.
    document.querySelectorAll('.view').forEach(function (view) {
      view.style.removeProperty('display');
      view.removeAttribute('aria-hidden');
    });
  }

  function showProfileShell() {
    var parts = profileViewElements();
    if (!parts.view || !parts.box) return;
    clearViewDisplayLocks();
    document.querySelectorAll('.view').forEach(function (view) { view.classList.remove('active'); });
    parts.view.classList.add('active');
    parts.view.setAttribute('aria-hidden', 'false');
    var title = parts.view.querySelector('.view-title');
    var subtitle = parts.view.querySelector('.view-sub');
    if (title) title.textContent = 'الملف الشخصي';
    if (subtitle) subtitle.textContent = 'مساحتك الشخصية في منتدى نوسا البحر';
  }

  function releaseProfileViewForNavigation() {
    var parts = profileViewElements();
    if (parts.view) {
      parts.view.classList.remove('active');
      parts.view.style.removeProperty('display');
      parts.view.setAttribute('aria-hidden', 'true');
    }
    clearViewDisplayLocks();
  }

  function renderProfile(member, state) {
    var parts = profileViewElements();
    if (!parts.box) return;
    parts.box.innerHTML = '';
    var card = createEl('section', 'nw-profile-page');
    card.setAttribute('data-nw-profile-page', 'true');
    var banner = createEl('div', 'nw-profile-banner');
    var avatar = createEl('div', 'nw-profile-avatar');
    if (state.avatar) {
      var img = document.createElement('img');
      img.src = safeImageUrl(state.avatar);
      img.alt = 'صورة ' + (state.name || member.name);
      img.loading = 'lazy';
      avatar.appendChild(img);
    } else avatar.innerHTML = '<i class="fa-solid fa-user"></i>';

    var copy = createEl('div', 'nw-profile-copy');
    var name = createEl('h2', 'nw-profile-name', state.name || member.name || 'عضو المنتدى');
    var subtitle = createEl('span', 'nw-profile-subtitle', 'الملف الشخصي · منتدى نوسا البحر');
    var online = createEl('span', 'nw-profile-online');
    online.innerHTML = '<i class="fa-solid fa-circle"></i><span>متصل بحسابه الآن</span>';
    copy.appendChild(name);
    copy.appendChild(subtitle);
    copy.appendChild(online);
    banner.appendChild(avatar);
    banner.appendChild(copy);
    card.appendChild(banner);

    var publicProfileUrl = '';
    var profileCandidate = (state && state.url) || member.profileUrl || '';
    if (profileCandidate && isPublicProfileHref(profileCandidate)) publicProfileUrl = safeForumUrl(profileCandidate);
    if (publicProfileUrl) {
      var nativeSection = createEl('section', 'nw-profile-native-section');
      var nativeHead = createEl('div', 'nw-profile-native-head');
      nativeHead.innerHTML = '<i class="fa-solid fa-address-card" aria-hidden="true"></i><span>الملف الشخصي الكامل</span><small>محتوى العضوية من المنتدى الأصلي داخل هذه الصفحة</small>';
      var nativeFrame = document.createElement('iframe');
      nativeFrame.className = 'nw-profile-native-frame';
      nativeFrame.src = publicProfileUrl;
      nativeFrame.title = 'الملف الشخصي للعضو ' + (state.name || member.name || '');
      nativeFrame.loading = 'eager';
      nativeFrame.referrerPolicy = 'strict-origin-when-cross-origin';
      nativeFrame.setAttribute('scrolling', 'auto');
      nativeFrame.setAttribute('allowtransparency', 'true');
      nativeFrame.setAttribute('data-nw-profile-url', publicProfileUrl);
      nativeSection.appendChild(nativeHead);
      nativeSection.appendChild(nativeFrame);
      var nativeFallback = createEl('p', 'nw-profile-native-fallback', 'إذا لم يظهر الإطار بسبب إعدادات الحماية في المنتدى، استخدم زر فتح الملف العام أدناه.');
      nativeSection.appendChild(nativeFallback);
      card.appendChild(nativeSection);
    }

    var facts = (state.details && state.details.length ? state.details : member.details) || [];
    facts = facts.slice();
    if (!facts.some(function (fact) { return fact && /اسم العضوية|اسم العضو/.test(fact.label); })) {
      facts.unshift({ label: 'اسم العضوية', value: state.name || member.name || 'عضو المنتدى' });
    }
    if (!facts.some(function (fact) { return fact && /حالة الحساب|حالة العضوية/.test(fact.label); })) {
      facts.push({ label: 'حالة الحساب', value: 'متصل الآن' });
    }
    var heading = createEl('h3', 'nw-profile-section-title');
    heading.innerHTML = '<i class="fa-solid fa-id-card"></i><span>تفاصيل العضوية</span>';
    card.appendChild(heading);
    var grid = createEl('div', 'nw-profile-facts');
    facts.forEach(function (fact) {
      if (!fact || !fact.label || !fact.value) return;
      var box = createEl('div', 'nw-profile-fact');
      box.appendChild(createEl('span', 'nw-profile-fact-label', fact.label));
      box.appendChild(createEl('strong', 'nw-profile-fact-value', fact.value));
      grid.appendChild(box);
    });
    if (grid.childNodes.length) card.appendChild(grid);

    if (state.loaded && (state.details || []).length) {
      card.appendChild(createEl('p', 'nw-profile-note', 'هذه البيانات مستخرجة من الملف العام للعضو، وتظهر الحقول التي يتيح المنتدى عرضها فقط.'));
    } else if (state.loaded) {
      card.appendChild(createEl('p', 'nw-profile-note', 'تم الوصول إلى الملف العام، لكن لا توجد إحصاءات إضافية متاحة للعرض العام لهذا الحساب.'));
    } else {
      card.appendChild(createEl('p', 'nw-profile-note', 'تعذر جلب تفاصيل الملف العام تلقائيًا؛ تظهر هنا بيانات العضوية المتاحة داخل جلسة المنتدى.'));
    }

    var actions = createEl('div', 'nw-profile-actions');
    if (publicProfileUrl) {
      var publicLink = createEl('a', 'nw-profile-action');
      publicLink.href = publicProfileUrl;
      publicLink.target = '_blank';
      publicLink.rel = 'noopener noreferrer';
      publicLink.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i><span>فتح الملف العام</span>';
      actions.appendChild(publicLink);
    }
    var back = createEl('button', 'nw-profile-action');
    back.type = 'button';
    back.innerHTML = '<i class="fa-solid fa-arrow-right"></i><span>العودة إلى الأقسام</span>';
    back.addEventListener('click', function () {
      releaseProfileViewForNavigation();
      if (window.A && typeof window.A.go === 'function') window.A.go('#/');
      else window.location.hash = '#/';
      window.setTimeout(releaseProfileViewForNavigation, 0);
    });
    actions.appendChild(back);
    card.appendChild(actions);
    parts.box.appendChild(card);
  }

  async function openMemberProfileInPage() {
    var member = currentMember();
    if (!member) return;
    var control = document.querySelector('#userSlot .nw-member-control');
    if (control) {
      control.classList.remove('is-open');
      var trigger = control.querySelector('.nw-member-trigger');
      var popover = control.querySelector('.nw-member-popover');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (popover) popover.setAttribute('aria-hidden', 'true');
    }
    var requestToken = (profileRequest || 0) + 1;
    profileRequest = requestToken;
    activeProfileMember = member;
    activeProfileState = { loaded: false, name: member.name, avatar: member.avatar, details: member.details };

    if (window.location.hash !== '#/profile') {
      if (window.A && typeof window.A.go === 'function') window.A.go('#/profile');
      else window.location.hash = '#/profile';
    }
    showProfileShell();
    renderProfile(member, activeProfileState);

    var loading = createEl('div', 'nw-profile-loading');
    loading.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i><span>جارٍ تحميل البيانات العامة للعضو…</span>';
    var box = document.getElementById('profileBox');
    if (box) box.appendChild(loading);

    var state = await loadProfileData(member);
    if (profileRequest !== requestToken || !document.body.classList.contains('nawasa-authenticated') || window.location.hash !== '#/profile') return;
    activeProfileMember = member;
    activeProfileState = state;
    showProfileShell();
    renderProfile(member, state);
  }

  function installProfileButtonOverride() {
    document.addEventListener('click', function (event) {
      var button = event.target && event.target.closest ? event.target.closest('#userSlot .nw-member-profile') : null;
      if (!button) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.stopImmediatePropagation) event.stopImmediatePropagation();
      openMemberProfileInPage();
    }, true);
    window.addEventListener('hashchange', function () {
      if (window.location.hash === '#/profile' && document.body.classList.contains('nawasa-authenticated')) {
        var member = currentMember();
        if (member) {
          activeProfileMember = member;
          activeProfileState = activeProfileState || { loaded: false, name: member.name, avatar: member.avatar, details: member.details };
          window.setTimeout(function () {
            if (window.location.hash !== '#/profile') return;
            showProfileShell();
            if (!document.querySelector('#profileBox [data-nw-profile-page]')) renderProfile(activeProfileMember, activeProfileState);
          }, 0);
        }
      } else {
        // Let the original router activate the requested section; remove only our profile lock.
        releaseProfileViewForNavigation();
        profileRequest = (profileRequest || 0) + 1;
      }
    });
    var parts = profileViewElements();
    if (parts.box && window.MutationObserver && !profileBoxObserver) {
      profileBoxObserver = new MutationObserver(function () {
        if (window.location.hash !== '#/profile' || !document.body.classList.contains('nawasa-authenticated')) return;
        if (parts.box.querySelector('[data-nw-profile-page]')) return;
        if (!activeProfileMember) activeProfileMember = currentMember();
        if (!activeProfileMember) return;
        window.setTimeout(function () {
          if (window.location.hash === '#/profile' && !parts.box.querySelector('[data-nw-profile-page]')) {
            showProfileShell();
            renderProfile(activeProfileMember, activeProfileState || { loaded: false, name: activeProfileMember.name, avatar: activeProfileMember.avatar, details: activeProfileMember.details });
          }
        }, 40);
      });
      profileBoxObserver.observe(parts.box, { childList: true, subtree: true });
    }
  }

  function makeConnectedReplyCard(member) {
    var card = createEl('span', 'nw-connected-reply-card');
    card.setAttribute('data-nw-reply-member-card', 'true');
    var avatar = createEl('span', 'nw-connected-reply-avatar');
    if (member.avatar) {
      var img = document.createElement('img');
      img.src = member.avatar;
      img.alt = '';
      img.loading = 'lazy';
      avatar.appendChild(img);
    } else avatar.innerHTML = '<i class="fa-solid fa-user"></i>';
    var copy = createEl('span', 'nw-connected-reply-copy');
    copy.appendChild(createEl('strong', '', member.name || 'عضو المنتدى'));
    copy.appendChild(createEl('span', '', 'بيانات العضو المتصل · يمكنك متابعة تصفح الموضوع'));
    var state = createEl('span', 'nw-connected-reply-state');
    state.innerHTML = '<i class="fa-solid fa-circle-check"></i><span>تم تسجيل الدخول</span>';
    card.appendChild(avatar);
    card.appendChild(copy);
    card.appendChild(state);
    return card;
  }

  function replaceReplyLoginPrompt(root, member) {
    if (!root || !member) return;
    var phrase = /سجل\s*دخولك\s*لتتمكن\s*من\s*الرد|سجل\s*الدخول\s*لتتمكن\s*من\s*الرد|لتتمكن\s*من\s*الرد\s*[—–-]?\s*دخول/i;
    var candidates = Array.prototype.slice.call(root.querySelectorAll('p,div,section,footer,li,small'))
      .filter(function (node) {
        if (node.hasAttribute('data-nw-reply-member-card')) return false;
        var text = normalizeText(node.textContent);
        return text.length > 5 && text.length < 260 && phrase.test(text);
      });
    candidates.sort(function (a, b) { return normalizeText(a.textContent).length - normalizeText(b.textContent).length; });
    if (!candidates.length) return;
    var target = candidates[0];
    if (target.querySelector('[data-nw-reply-member-card]')) return;
    target.innerHTML = '';
    target.classList.add('nw-reply-prompt-connected');
    target.appendChild(makeConnectedReplyCard(member));
  }

  function replaceUnknownAuthorLabels(root) {
    // Keep real author metadata untouched. The text "كاتب الموضوع" is now changed
    // only when it is demonstrably the heading of a related-topics links box.
    return;
  }

  function isTopicLink(anchor) {
    if (!anchor) return false;
    var candidates=[anchor.getAttribute('href'),anchor.getAttribute('data-path'),anchor.getAttribute('data-href'),anchor.getAttribute('data-url')].filter(Boolean);
    return candidates.some(function(value){
      var href=String(value);
      return /(?:^|[\/#])t\d+(?:p\d+)?(?:[-/?#]|$)|viewtopic(?:\.php)?\?[^#]*\bt=\d+/i.test(href);
    });
  }

  function setSimilarHeading(heading) {
    if (!heading) return;
    if (heading.getAttribute('data-nw-similar-heading') === 'true' && normalizeText(heading.textContent) === 'مواضيع مشابهة') return;
    heading.innerHTML = '<i class="fa-solid fa-layer-group" aria-hidden="true"></i><span>مواضيع مشابهة</span>';
    heading.classList.remove('nw-author-label');
    heading.classList.add('nw-similar-topics-heading');
    heading.setAttribute('data-nw-similar-heading', 'true');
    heading.setAttribute('aria-label', 'مواضيع مشابهة');
  }

  function topicLinksOutsidePost(container) {
    if (!container || !container.querySelectorAll) return [];
    return Array.prototype.filter.call(container.querySelectorAll('a[href],a[data-path],a[data-href],a[data-url]'),function(anchor){
      if(!isTopicLink(anchor))return false;
      // Do not blanket-exclude .post-info: several Forumotion templates put the
      // related-topic list in that wrapper. Actual body links are still excluded.
      if(anchor.closest('.post-content,.message-content,.post-message,.message-body'))return false;
      return true;
    });
  }

  function relabelHeadingBeforeRelatedLinks(root) {
    if(!root||!root.querySelectorAll)return;
    var selector='h1,h2,h3,h4,h5,h6,.nw-author-label,.post-author,.author-label,.title,.heading,.section-title,.block-title,span,small,div,p';
    var candidates=Array.prototype.slice.call(root.querySelectorAll(selector)).filter(function(node){
      return /^(?:كاتب\s*الموضوع|كاتب\s*غير\s*محدد|الكاتب)$/.test(normalizeText(node.textContent)) && !node.hasAttribute('data-nw-similar-heading');
    });
    candidates.sort(function(a,b){
      function priority(node){
        if(node.classList&&node.classList.contains('nw-author-label'))return 100;
        if(node.classList&&node.classList.contains('post-author'))return 90;
        if(node.classList&&node.classList.contains('author-label'))return 80;
        if(/^H[1-6]$/.test(node.tagName))return 70;
        if(node.classList&&node.classList.contains('title'))return 60;
        return 10;
      }
      return priority(b)-priority(a);
    });
    for(var i=0;i<candidates.length;i++){
      var heading=candidates[i];
      if(heading.closest('.postprofile,.user-info,.author-info'))continue;
      var cursor=heading;
      for(var depth=0;cursor&&cursor!==root&&depth<9;depth++,cursor=cursor.parentElement){
        var links=topicLinksOutsidePost(cursor).filter(function(anchor){return !!(heading.compareDocumentPosition(anchor)&4);});
        if(links.length&&links.length<=30){setSimilarHeading(heading);return;}
        if(cursor.matches&&cursor.matches('.postprofile,.user-info,.author-info'))break;
      }
    }
  }

  function labelSimilarTopics(root) {
    if(!root)return;
    var namedSelector='[id*="similar" i],[class*="similar" i],[id*="related" i],[class*="related" i],[class*="مشابه"],[id*="مشابه"],[class*="صلة"],[id*="صلة"]';
    var matches=Array.prototype.slice.call(root.querySelectorAll(namedSelector));
    // Work on the outer related/similar container only, not its nested list wrapper.
    var named=matches.filter(function(container){
      if(!topicLinksOutsidePost(container).length)return false;
      var parent=container.parentElement;
      while(parent&&parent!==root){
        if(parent.matches&&parent.matches(namedSelector)&&topicLinksOutsidePost(parent).length)return false;
        parent=parent.parentElement;
      }
      return true;
    });
    named.forEach(function(container){
      // Reuse our previous heading on MutationObserver passes; never append duplicates.
      var heading=container.querySelector('[data-nw-similar-heading="true"]');
      if(!heading)heading=container.querySelector('.nw-author-label,.post-author,.author-label');
      if(!heading)heading=container.querySelector('h1,h2,h3,h4,h5,h6,.title,.heading,.section-title,.block-title');
      if(!heading){heading=createEl('div','nw-similar-topics-heading');container.insertBefore(heading,container.firstChild);}
      setSimilarHeading(heading);
    });
    Array.prototype.forEach.call(root.querySelectorAll('h1,h2,h3,h4,h5,h6,.title,.heading,.section-title,.block-title,.nw-similar-topics-heading'),function(heading){
      var text=normalizeText(heading.textContent);
      if(/(?:مواضيع|موضوعات)\s*(?:مشابهة|متشابهة|ذات\s*صلة)|(?:similar|related)\s*topics/i.test(text)){
        var scope=heading.parentElement||root;
        if(topicLinksOutsidePost(scope).length||heading.closest(namedSelector))setSimilarHeading(heading);
      }
    });
    relabelHeadingBeforeRelatedLinks(root);
  }

  function processTopicUi() {
    topicUpdateQueued=false;
    var view=document.getElementById('v-topic');
    var topicBox=document.getElementById('topicBox');
    if(!view&&!topicBox)return;
    labelSimilarTopics(view||topicBox);
    if(topicBox&&document.body.classList.contains('nawasa-authenticated')){
      var member=currentMember();
      if(member)replaceReplyLoginPrompt(topicBox,member);
    }
  }

  function scheduleTopicUi() {
    if (topicUpdateQueued) return;
    topicUpdateQueued = true;
    window.setTimeout(processTopicUi, 80);
  }

  function installTopicObserver() {
    var root=document.getElementById('v-topic')||document.getElementById('topicBox');
    if(!root||!window.MutationObserver||topicObserver)return;
    topicObserver=new MutationObserver(scheduleTopicUi);
    topicObserver.observe(root,{childList:true,subtree:true,characterData:true});
    processTopicUi();
  }

  function init() {
    addStyles();
    installProfileButtonOverride();
    installTopicObserver();
    var slot = document.getElementById('userSlot');
    if (slot && window.MutationObserver) {
      var memberObserver = new MutationObserver(function () {
        var image = slot.querySelector('.nw-member-trigger-icon img,.nw-member-large-avatar img');
        if (image && image.src) slot.setAttribute('data-member-avatar', image.src);
        scheduleTopicUi();
      });
      memberObserver.observe(slot, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
    }
    window.addEventListener('hashchange', scheduleTopicUi);
    window.setTimeout(scheduleTopicUi, 500);
    window.setTimeout(scheduleTopicUi, 1300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
