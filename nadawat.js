//<![CDATA[
(function(){
'use strict';
var nav=document.getElementById('nw3d-header-nav');
var forumNav=document.getElementById('nw3d-forum-navbar');
var forumNavLinks=document.getElementById('nw3d-forum-navbar-links');
var source=document.getElementById('nw3d-header-source');
var quickWrap=document.getElementById('nw3d-quick-wrap');
var quickButton=document.getElementById('nw3d-quick-toggle');
var quickPanel=document.getElementById('nw3d-quick-panel');
var quickClose=document.getElementById('nw3d-quick-close');
var quickLinks=document.getElementById('nw3d-quick-links');
var brandbar=document.getElementById('nw3d-brandbar');
var controlGroup=document.getElementById('nw3d-control-group');
var navMenuWrap=document.getElementById('nw3d-nav-menu-wrap');
var navMenuButton=document.getElementById('nw3d-nav-menu-toggle');
var navMenuPanel=document.getElementById('nw3d-nav-menu-panel');
var navMenuClose=document.getElementById('nw3d-nav-menu-close');
var searchTriggerButton=null;
var searchModal=document.getElementById('nw3d-search-modal');
var searchForm=searchModal&&searchModal.querySelector('.nw3d-search-form');
var searchInput=searchForm&&searchForm.querySelector('input[name="q"]');
var searchMode=searchForm&&searchForm.querySelector('select[name="mode"]');
var searchScope=searchForm&&searchForm.querySelector('select[name="scope"]');
var searchTags=searchForm&&searchForm.querySelector('input[name="tags"]');
var localResults=searchModal&&searchModal.querySelector('#nw3d-local-results');
if(!nav || nav.getAttribute('data-ready')==='1') return;
nav.setAttribute('data-ready','1');
nav.innerHTML='';
function clean(value){return String(value||'').replace(/[\u200e\u200f\u202a-\u202e]/g,'').replace(/\s+/g,' ').trim();}
function iconName(label){
var s=clean(label).toLowerCase();
var rules=[
[/بحث|search/,'search'],
[/مواضيع لم يرد|لم يرد|بلا رد|unanswered/,'unanswered'],
[/الجديد|آخر|حديث|latest|new/,'latest'],
[/مشاركاتي|مساهمات|مشاركات/,'posts'],
[/منشور|تدوين|مقال|كتابة|شعر|قصيد|أدب|نثر/,'write'],
[/أعضاء|الأعضاء|member|عضو/,'members'],
[/صور|معرض|gallery|ألبوم/,'gallery'],
[/شائع|faq|مساعدة|سؤال/,'help'],
[/اتصل|تواصل|contact/,'contact'],
[/رسائل|message|بريد/,'messages'],
[/تسجيل|register|اشتراك/,'register'],
[/دخول|login|تسجيل الدخول/,'login'],
[/خروج|logout/,'logout'],
[/ملف|profile|بياناتي|البيانات الشخصية|شخصية/,'profile'],
[/رئيسية|الرئيسية|home|forum|منتدى/,'home'],
[/تقويم|calendar/,'calendar'],
[/مجموعات|groups/,'groups']
];
for(var i=0;i<rules.length;i++){if(rules[i][0].test(s)) return rules[i][1];}
return 'sparkle';
}
var iconPaths={
home:'M3 10.8 12 3l9 7.8M5.5 9.3V21h13V9.3M9.5 21v-7h5v7',
latest:'m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3ZM19 16l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5',
posts:'M7 4h13v16H7zM4 7v14h13M10 8h7M10 12h7M10 16h5',
unanswered:'M21 11.5a8.4 8.4 0 0 1-8.8 8.4 9.5 9.5 0 0 1-3.8-.9L3 21l1.5-4.4a8.1 8.1 0 0 1-1.7-5.1A8.4 8.4 0 0 1 11.5 3h.7a8.4 8.4 0 0 1 8.8 8.5Z M10 9a2 2 0 1 1 3.6 1.2c-.8 1-1.6 1.2-1.6 2.8M12 16.5h.01',
write:'M4 20l4.2-.9L19 8.3 15.7 5 5 15.7 4 20ZM14.8 5.9l3.3 3.3M4 4h6',
members:'M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM16 4.3a3.5 3.5 0 0 1 0 6.8M17 14.5a4 4 0 0 1 4 4V20',
gallery:'M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13ZM3 16l5-5 4 4 3-3 6 6M15.5 8h.01',
help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9a2.6 2.6 0 1 1 4.3 2c-1.1.9-1.8 1.2-1.8 2.8M12 17h.01',
contact:'M3 5h18v14H3zM3.5 6l8.5 7 8.5-7',
messages:'M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13ZM4 6l8 6.4L20 6M7 16h4',
search:'M10.8 3.5a7.3 7.3 0 1 0 0 14.6 7.3 7.3 0 0 0 0-14.6ZM16.2 16.2 21 21',
register:'M15 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19 8v6M16 11h6',
login:'M14 4h6v16h-6M10 8l4 4-4 4M14 12H3',
logout:'M10 4H4v16h6M14 8l-4 4 4 4M10 12h11',
profile:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0',
calendar:'M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01',
groups:'M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM16 11a3 3 0 1 0-1.1-5.8M17 15h1a3 3 0 0 1 3 3v2',
sparkle:'M12 3l2.1 6.3L21 12l-6.9 2.7L12 21l-2.1-6.3L3 12l6.9-2.7L12 3Z'
};
function makeIcon(name){
var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','nw3d-icon-svg');svg.setAttribute('aria-hidden','true');
var path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',iconPaths[name]||iconPaths.sparkle);svg.appendChild(path);return svg;
}
function isHiddenForumControl(label,href){
var text=clean(label).toLowerCase();var url=String(href||'').toLowerCase();
if(/س\s*و\s*ج|س\s*\+\s*ج|اسئلة|أسئلة|شائعة|faq|help|بحث|search/.test(text))return true;
return /\/search(?:[./?&#]|$)|search\.forum/.test(url) && !/[?&]search_id=(?:egosearch|unanswered)(?:&|$)/.test(url);
}
function accountType(label,href){
var text=clean(label).toLowerCase();var url=String(href||'').toLowerCase();
if(/رسائل|بريد|message|inbox|صندوق الوارد/.test(text)||/privmsg|private.?message/.test(url))return 'messages';
if(/البيانات الشخصية|الملف الشخصي|ملفي|بياناتي|profile|editprofile|معلوماتي/.test(text)||/profile\.forum|mode=editprofile|profile\?/.test(url))return 'profile';
return '';
}
function hasUnreadMessages(original,label){
if(!original)return false;
var state=[label,original.getAttribute('title'),original.getAttribute('aria-label'),original.className,original.innerText||original.textContent].join(' ');
var markers=original.querySelector('.newpm,.new-message,.new_message,.unread,.unread-count,.notification,.badge,[data-unread="true"]');
if(markers)return true;
var descendants=original.querySelectorAll('[title],[alt],[aria-label],[class],[src],[data-unread]');
Array.prototype.forEach.call(descendants,function(el){
state+=' '+[el.getAttribute('title'),el.getAttribute('alt'),el.getAttribute('aria-label'),el.className,el.getAttribute('src'),el.getAttribute('data-unread')].join(' ');
});
if(/لا\s+توجد\s+رسائل\s+جديدة|لا\s+رسائل\s+جديدة|0\s+رسائل/i.test(state))return false;
if(/new.?pm|new.?message|unread|رسائل?\s+جديدة|رسالة\s+جديدة|غير\s+مقروء|لديك\s+رسائل|data-unread.{0,5}true/i.test(state))return true;
var count=state.match(/(?:رسائل?|messages?)[^0-9]{0,20}([1-9][0-9]*)/i);
return !!count;
}
function makeAccountLink(href,label,original,type){
label=clean(label);if(!href||!label||!nav)return;
var a=document.createElement('a');a.href=href;a.className='nw3d-forum-account-link';a.title=label;a.setAttribute('aria-label',label);
if(original&&original.getAttribute('target')){a.target=original.getAttribute('target');if(a.target==='_blank')a.rel='noopener noreferrer';}
var icon=document.createElement('span');icon.className='nw3d-account-icon';icon.setAttribute('aria-hidden','true');icon.appendChild(makeIcon(type==='messages'?'messages':'profile'));a.appendChild(icon);
var text=document.createElement('span');text.textContent=type==='messages'?'الرسائل':(label||'البيانات الشخصية');a.appendChild(text);
var dot=null;
function syncUnread(){
if(type!=='messages')return;
var unread=hasUnreadMessages(original,label);
a.classList.toggle('has-unread',unread);
if(unread&&!dot){dot=document.createElement('i');dot.className='nw3d-unread-dot';dot.setAttribute('aria-hidden','true');a.appendChild(dot);}
if(!unread&&dot){dot.remove();dot=null;}
a.title=unread?label+' — توجد رسائل جديدة':label;
}
syncUnread();
if(type==='messages'&&original&&window.MutationObserver){
var watcher=new MutationObserver(syncUnread);
watcher.observe(original,{attributes:true,childList:true,subtree:true,characterData:true});
}
return a;
}
function makeLink(href,label,original,kind,targetBox){
label=clean(label);if(!href||!label||href==='#'||/^\s*javascript:/i.test(href))return;
var a=document.createElement('a');a.href=href;a.className=kind==='quick'?'nw3d-quick-link':'nw3d-nav-link';a.title=label;a.setAttribute('aria-label',label);
if(kind==='quick')a.setAttribute('role','menuitem');
if(original&&original.getAttribute('target')){a.target=original.getAttribute('target');if(a.target==='_blank')a.rel='noopener noreferrer';}
var icon=document.createElement('span');icon.className=kind==='quick'?'nw3d-quick-icon':'nw3d-nav-icon';icon.setAttribute('aria-hidden','true');icon.appendChild(makeIcon(iconName(label)));
var text=document.createElement('span');text.className=kind==='quick'?'nw3d-quick-label':'nw3d-nav-label';text.textContent=label;
a.appendChild(icon);a.appendChild(text);targetBox.appendChild(a);return a;
}
function setQuickOpen(open){
if(!quickPanel||!quickButton||!quickWrap)return;
quickPanel.hidden=!open;quickWrap.classList.toggle('is-open',!!open);quickButton.setAttribute('aria-expanded',open?'true':'false');
}
function setNavMenuOpen(open){
if(!navMenuPanel||!navMenuButton||!navMenuWrap)return;
navMenuPanel.hidden=!open;navMenuWrap.classList.toggle('is-open',!!open);navMenuButton.setAttribute('aria-expanded',open?'true':'false');
}
function updateNavLayout(){
if(!nav||!brandbar||!controlGroup||!navMenuPanel)return;
var compact=window.matchMedia?window.matchMedia('(max-width: 900px)').matches:window.innerWidth<=900;
if(compact&&nav.parentNode!==navMenuPanel){navMenuPanel.appendChild(nav);setNavMenuOpen(false);}
else if(!compact&&nav.parentNode!==brandbar){brandbar.insertBefore(nav,controlGroup.nextSibling);setNavMenuOpen(false);}
}
function openSearch(){if(!searchModal)return;searchModal.classList.add('nw3d-open');searchModal.setAttribute('aria-hidden','false');if(searchTriggerButton)searchTriggerButton.classList.add('is-searching');var input=searchModal.querySelector('input[name="q"]');if(input)window.setTimeout(function(){input.focus();},40);}
function closeSearch(){if(!searchModal)return;searchModal.classList.remove('nw3d-open','nw3d-query-running');searchModal.setAttribute('aria-hidden','true');if(searchTriggerButton)searchTriggerButton.classList.remove('is-searching');}
function makeSearchButton(){
var b=document.createElement('button');b.type='button';b.id='nw3d-search-trigger';b.className='nw3d-search-trigger';b.title='بحث في المنتدى';b.setAttribute('aria-label','بحث في المنتدى');
var icon=document.createElement('span');icon.className='nw3d-search-icon-wrap';icon.setAttribute('aria-hidden','true');
var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','nw3d-search-svg');
var lens=document.createElementNS('http://www.w3.org/2000/svg','circle');lens.setAttribute('cx','10.5');lens.setAttribute('cy','10.5');lens.setAttribute('r','6.3');lens.setAttribute('class','nw3d-search-lens');svg.appendChild(lens);
var handle=document.createElementNS('http://www.w3.org/2000/svg','path');handle.setAttribute('d','M15.2 15.2 21 21');handle.setAttribute('class','nw3d-search-handle');svg.appendChild(handle);icon.appendChild(svg);
var label=document.createElement('span');label.className='nw3d-nav-label';label.textContent='بحث';b.appendChild(icon);b.appendChild(label);b.addEventListener('click',openSearch);
if(controlGroup&&navMenuWrap)controlGroup.insertBefore(b,navMenuWrap);else if(controlGroup)controlGroup.appendChild(b);else nav.insertBefore(b,nav.firstChild);
searchTriggerButton=b;
}
function isQuickOnly(label,href){
var text=clean(label).toLowerCase();
var url=String(href||'').toLowerCase();
return /بوابة|portal|مكتبة\s*الصور|مكتبه\s*الصور|photo\s*library|المجموعات|مجموعات|groups/.test(text) ||
/\/portal(?:[./?&#]|$)|\/gallery(?:[./?&#]|$)|\/groups?(?:[./?&#]|$)/.test(url);
}
function searchPageUrl(query,mode,tags){
var url='/search?search_keywords='+encodeURIComponent(query)+'&search_fields=all&search_terms=all&search_where=-1&show_results='+(mode==='posts'?'posts':'topics');
if(tags)url+='&search_tags='+encodeURIComponent(tags);
return url;
}
function updateEngineLinks(){
if(!searchModal||!searchInput)return;
var q=clean(searchInput.value),tags=clean(searchTags&&searchTags.value);
var combined=clean(q+' '+tags);
var finalQuery=clean('site:nawasa-elbahr.yoo7.com '+combined);
var encoded=encodeURIComponent(finalQuery);
var urls={
google:'https://www.google.com/search?q='+encoded,
bing:'https://www.bing.com/search?q='+encoded,
duckduckgo:'https://duckduckgo.com/?q='+encoded,
yahoo:'https://search.yahoo.com/search?p='+encoded,
brave:'https://search.brave.com/search?q='+encoded,
yandex:'https://yandex.com/search/?text='+encoded,
ecosia:'https://www.ecosia.org/search?q='+encoded,
startpage:'https://www.startpage.com/sp/search?query='+encoded
};
Array.prototype.forEach.call(searchModal.querySelectorAll('[data-engine]'),function(a){
var active=!!combined;a.href=active?urls[a.getAttribute('data-engine')]:'#';
a.classList.toggle('is-disabled',!active);a.setAttribute('aria-disabled',active?'false':'true');
});
}
function renderForumResults(query,mode,tags){
if(!localResults)return;
if(searchModal)searchModal.classList.add('nw3d-query-running');
localResults.innerHTML='';
var loading=document.createElement('div');loading.className='nw3d-results-empty';loading.textContent='جارٍ البحث في '+(mode==='posts'?'المساهمات والردود':'الموضوعات')+'...';localResults.appendChild(loading);
var url=searchPageUrl(query,mode,tags);
fetch(url,{credentials:'same-origin'}).then(function(response){if(!response.ok)throw new Error('search');return response.text();}).then(function(html){
var doc=new DOMParser().parseFromString(html,'text/html');
var anchors=Array.prototype.slice.call(doc.querySelectorAll('a.topictitle,a[href*="/t"]'));
var seen=Object.create(null),items=[];
anchors.forEach(function(a){
var href=a.getAttribute('href')||'',title=clean(a.innerText||a.textContent);
if(!title||!/\/t\d+/i.test(href)||seen[href]||/مواضيع مشابهة|مشاهدة|التالي|السابق|إغلاق/i.test(title))return;
seen[href]=true;
var snippet='',node=a;
for(var level=0;level<4&&node;level++,node=node.parentElement){
var candidate=clean(node.innerText||node.textContent);
if(candidate.length>title.length+18&&candidate.length<1200){snippet=candidate.replace(title,'').trim();break;}
}
items.push({href:new URL(href,window.location.origin).href,title:title,snippet:snippet.slice(0,230)});
});
localResults.innerHTML='';
if(!items.length){
var empty=document.createElement('div');empty.className='nw3d-results-empty';empty.textContent='لم نعثر على نتائج مطابقة داخل المنتدى. جرّب كلمات أخرى أو استخدم محركات البحث العالمية.';localResults.appendChild(empty);
}else{
items.slice(0,30).forEach(function(item){
var card=document.createElement('a');card.className='nw3d-result-card';card.href=item.href;
var title=document.createElement('strong');title.textContent=item.title;card.appendChild(title);
if(item.snippet){var excerpt=document.createElement('span');excerpt.textContent=item.snippet;card.appendChild(excerpt);}
localResults.appendChild(card);
});
}
var more=document.createElement('a');more.className='nw3d-results-more';more.href=url;more.textContent='فتح صفحة نتائج المنتدى كاملة';localResults.appendChild(more);
if(searchModal)searchModal.classList.remove('nw3d-query-running');
}).catch(function(){
localResults.innerHTML='';var message=document.createElement('div');message.className='nw3d-results-empty';message.textContent='تعذّر عرض النتائج داخل النافذة حاليًا. يمكنك فتح صفحة نتائج المنتدى مباشرة.';localResults.appendChild(message);
var fallback=document.createElement('a');fallback.className='nw3d-results-more';fallback.href=url;fallback.textContent='فتح نتائج المنتدى';localResults.appendChild(fallback);
if(searchModal)searchModal.classList.remove('nw3d-query-running');
});
}
var quickItems=[
['https://nawasa-elbahr.yoo7.com/publi','المنشورات'],
['https://nawasa-elbahr.yoo7.com/latest','ما الجديد؟'],
['https://nawasa-elbahr.yoo7.com/search.forum?search_id=egosearch','جميع مشاركاتي'],
['https://nawasa-elbahr.yoo7.com/search.forum?search_id=unanswered','مواضيع لم يرد عليها'],
['https://nawasa-elbahr.yoo7.com/memberlist','قائمة الأعضاء'],
['https://nawasa-elbahr.yoo7.com/gallery/index.htm','صور نوسا البحر'],
['https://nawasa-elbahr.yoo7.com/faq','أسئلة شائعة'],
['https://nawasa-elbahr.yoo7.com/contact','اتصل بنا']
];
var quickSeen=Object.create(null);
quickItems.forEach(function(item){var key=item[0];if(!quickSeen[key]){quickSeen[key]=true;makeLink(item[0],item[1],null,'quick',quickLinks);}});
var mainSeen=Object.create(null),accountSeen=Object.create(null),accountButtons={profile:null,messages:null};
if(source){
var links=source.querySelectorAll('a[href]');
Array.prototype.forEach.call(links,function(original){
var label=clean(original.getAttribute('aria-label')||original.getAttribute('title')||original.innerText||original.textContent);
if(!label){var image=original.querySelector('img[alt],img[title]');if(image)label=clean(image.getAttribute('alt')||image.getAttribute('title'));}
var href=original.getAttribute('href')||'';if(!href||!label)return;
if(isHiddenForumControl(label,href))return;
var absolute;try{absolute=new URL(href,window.location.href).href;}catch(e){absolute=href;}
var home=document.querySelector('#nw3d-brandbar .nw3d-brand-main');if(home&&absolute===home.href)return;
var type=accountType(label,href);
if(type){
if(!accountSeen[type]){accountSeen[type]=true;accountButtons[type]=makeAccountLink(absolute,label,original,type);}
return;
}
if(isQuickOnly(label,href)){
if(!quickSeen[absolute]){quickSeen[absolute]=true;makeLink(href,label,original,'quick',quickLinks);}
return;
}
if(mainSeen[absolute])return;mainSeen[absolute]=true;
makeLink(absolute,label,original,'main',nav);
});
}
var logoutButton=null;
Array.prototype.some.call(nav.children,function(item){if(/خروج|logout/i.test(clean(item.textContent||item.getAttribute('aria-label')))){logoutButton=item;return true;}return false;});
['profile','messages'].forEach(function(type){var item=accountButtons[type];if(item){if(logoutButton)nav.insertBefore(item,logoutButton);else nav.appendChild(item);}});
makeSearchButton();
updateNavLayout();
window.addEventListener('resize',updateNavLayout,{passive:true});
if(navMenuButton)navMenuButton.addEventListener('click',function(e){e.preventDefault();setNavMenuOpen(navMenuPanel.hidden);});
if(navMenuClose)navMenuClose.addEventListener('click',function(){setNavMenuOpen(false);if(navMenuButton)navMenuButton.focus();});
if(navMenuPanel)navMenuPanel.addEventListener('click',function(e){if(e.target.closest('a'))setNavMenuOpen(false);});
if(forumNavLinks&&forumNavLinks.children.length===0&&forumNav){forumNav.style.display='none';}
if(source){source.style.display='none';source.setAttribute('aria-hidden','true');}
if(nav.children.length===0){
var fallback=document.createElement('span');fallback.textContent='مرحبًا بكم في منتدى نوسا البحر';fallback.style.cssText='color:#668c74;font:600 11px Cairo,Tahoma,sans-serif;padding:6px';nav.appendChild(fallback);
}
if(quickButton){quickButton.addEventListener('click',function(e){e.preventDefault();setQuickOpen(quickPanel.hidden);});}
if(quickClose)quickClose.addEventListener('click',function(){setQuickOpen(false);quickButton.focus();});
if(quickPanel)quickPanel.addEventListener('click',function(e){if(e.target.closest('a'))setQuickOpen(false);});
document.addEventListener('click',function(e){if(quickWrap&&!quickWrap.contains(e.target))setQuickOpen(false);if(navMenuWrap&&!navMenuWrap.contains(e.target))setNavMenuOpen(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setQuickOpen(false);setNavMenuOpen(false);closeSearch();}});
if(searchModal){
var closeBtn=searchModal.querySelector('.nw3d-search-close');
if(closeBtn)closeBtn.addEventListener('click',closeSearch);
searchModal.addEventListener('click',function(e){if(e.target===searchModal)closeSearch();});
if(searchForm)searchForm.addEventListener('submit',function(e){
e.preventDefault();var query=clean(searchInput&&searchInput.value),tags=clean(searchTags&&searchTags.value);if(!query&&!tags){if(searchInput)searchInput.focus();return;}
updateEngineLinks();renderForumResults(query,searchMode&&searchMode.value,tags);
});
if(searchInput)searchInput.addEventListener('input',updateEngineLinks);
if(searchTags)searchTags.addEventListener('input',updateEngineLinks);
if(searchScope)searchScope.addEventListener('change',updateEngineLinks);
Array.prototype.forEach.call(searchModal.querySelectorAll('[data-engine]'),function(a){a.addEventListener('click',function(e){if(a.getAttribute('aria-disabled')==='true'){e.preventDefault();if(searchInput)searchInput.focus();}});});
updateEngineLinks();
}
})();
//]]>
