(function(){
  'use strict';
  const root = document.getElementById('nawasa-member-search');
  if (!root || root.dataset.nmsReady === '1') return;
  root.dataset.nmsReady = '1';

  const FORUM = 'https://nawasa-elbahr.yoo7.com';
  const MEMBERLIST_URL = FORUM + '/memberlist';
  const DEFAULT_AVATAR = 'https://i.servimg.com/u/f18/16/89/40/74/profil10.jpg';
  const stage = root.querySelector('#nms-stage');
  const canvas = root.querySelector('#nms-network');
  const nodesHost = root.querySelector('#nms-nodes');
  const form = root.querySelector('#nms-form');
  const input = root.querySelector('#nms-query');
  const submit = root.querySelector('#nms-submit');
  const modal = root.querySelector('#nms-modal');
  // نقل نافذة النتائج إلى body يجعلها فوق الهيدر والقوائم وأي عناصر ذات z-index داخل المنتدى.
  if (modal && document.body && modal.parentNode !== document.body) {
    modal.classList.add('nms-portal-modal');
    modal.style.setProperty('position','fixed','important');
    modal.style.setProperty('z-index','2147483647','important');
    document.body.appendChild(modal);
  }
  const resultsHost = modal ? modal.querySelector('#nms-results') : null;
  const queryLabel = modal ? modal.querySelector('#nms-modal-query') : null;
  const closeButtons = modal ? modal.querySelectorAll('[data-nms-close]') : [];
  const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  let memberNodes = [];
  let memberEdges = [];
  let pointer = null;
  let ripples = [];
  let sceneFrame = 0;
  let resizeObserver = null;
  let lastFocus = null;
  let previousHtmlOverflow = '';
  let previousBodyOverflow = '';

  function safeText(value){ return String(value || '').replace(/\s+/g,' ').trim(); }
  function absoluteUrl(value, base){
    try { return new URL(value, base || FORUM).href; } catch (_) { return ''; }
  }
  function initials(name){
    const words = safeText(name).split(' ').filter(Boolean);
    return (words.length > 1 ? words[0][0] + words[1][0] : (words[0] || 'ن')[0]).toUpperCase();
  }
  function usableImage(img){
    if (!img) return '';
    const raw = img.getAttribute('data-src') || img.getAttribute('data-original') || img.getAttribute('data-lazy-src') || img.getAttribute('src') || '';
    if (!raw || raw.startsWith('data:image/svg') || /spacer|blank|pixel|smilies|icon_mini|logo/i.test(raw)) return '';
    return absoluteUrl(raw, MEMBERLIST_URL);
  }

  function extractMembers(html){
    const doc = new DOMParser().parseFromString(html,'text/html');
    const found = [];
    const seen = new Set();
    const anchors = Array.from(doc.querySelectorAll('a[href]')).filter(a => {
      try { return /\/u\d+(?:[-/]|$)/i.test(new URL(a.getAttribute('href'), FORUM).pathname) || /(?:^|\/)u\d+(?:[-/]|$)/i.test(new URL(a.getAttribute('href'), FORUM).pathname); }
      catch (_) { return false; }
    });

    anchors.forEach(anchor => {
      const profile = absoluteUrl(anchor.getAttribute('href'), MEMBERLIST_URL);
      const row = anchor.closest('tr, li, article, .member, .memberlist-row, .row1, .row2') || anchor.parentElement?.parentElement || anchor.parentElement;
      const rowText = row ? safeText(row.textContent) : '';
      const name = safeText(anchor.textContent || anchor.getAttribute('title') || anchor.getAttribute('aria-label') || (rowText.split(' ').slice(0,8).join(' ')));
      if (!name || !profile || seen.has(profile)) return;
      seen.add(profile);
      let avatar = '';
      if (row) {
        const imgs = Array.from(row.querySelectorAll('img'));
        const ranked = imgs.map(img => ({img, src:usableImage(img), size:(parseInt(img.getAttribute('width'),10)||0)*(parseInt(img.getAttribute('height'),10)||0)}))
          .filter(item => item.src)
          .sort((a,b)=>b.size-a.size);
        avatar = ranked.length ? ranked[0].src : '';
      }
      found.push({name, profile, avatar});
    });
    return found;
  }

  function distributeNodes(members){
    nodesHost.innerHTML = '';
    memberNodes = [];
    memberEdges = [];
    const isMobile = window.matchMedia('(max-width:760px)').matches;
    const rect = stage.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    if (!w || !h) return;

    // حتى 150 عضواً، بتوزيع عشوائي متوازن على الجانبين وحول منطقة البحث.
    const chosen = members.slice(0,150);
    const protectedSelectors = [
      '.nms-brand-pill','.nms-content h2','.nms-gold-lead','.nms-description',
      '.nms-form','.nms-actions','.nms-link-slider','.nms-bottom-caption'
    ];
    const safeRects = protectedSelectors.map(selector=>root.querySelector(selector)).filter(Boolean).map(el=>{
      const r=el.getBoundingClientRect();
      const pad=isMobile?7:12;
      return {left:r.left-rect.left-pad,right:r.right-rect.left+pad,top:r.top-rect.top-pad,bottom:r.bottom-rect.top+pad};
    });
    const formEl=root.querySelector('.nms-form');
    const fr=formEl ? formEl.getBoundingClientRect() : null;
    const formRect=fr ? {left:fr.left-rect.left,right:fr.right-rect.left,top:fr.top-rect.top,bottom:fr.bottom-rect.top} : null;
    const placed=[];
    const minGap=isMobile?17:23;

    function makeRandom(member,index){
      let seed=2166136261;
      const source=String(member.profile||member.name||index);
      for(let i=0;i<source.length;i++) seed=Math.imul(seed^source.charCodeAt(i),16777619);
      seed=(seed+Math.imul(index+1,374761393))>>>0;
      return function(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    }
    function candidate(rand){
      const mode=rand();
      let x,y;
      if(mode<.58){
        // الكتلة الأساسية: انتشار متفرق على الجانبين.
        const side=rand()<.5?0:1;
        const spread=isMobile?36:35.5;
        x=side===0 ? (1.8+rand()*spread)*w/100 : (62.7+rand()*35.5)*w/100;
        y=(2.5+rand()*94.5)*h/100;
      }else if(mode<.91 && formRect){
        // مجموعة متناثرة تحيط بمربع البحث من أعلى وأسفل وحافتيه.
        const side=Math.floor(rand()*4);
        const gap=(isMobile?10:14)+rand()*(isMobile?30:64);
        if(side===0){x=formRect.left+rand()*Math.max(1,formRect.right-formRect.left);y=formRect.top-gap;}
        else if(side===1){x=formRect.left+rand()*Math.max(1,formRect.right-formRect.left);y=formRect.bottom+gap;}
        else if(side===2){x=formRect.left-gap;y=formRect.top+rand()*(formRect.bottom-formRect.top);}
        else{x=formRect.right+gap;y=formRect.top+rand()*(formRect.bottom-formRect.top);}
      }else{
        x=(2+rand()*96)*w/100;
        y=(2+rand()*96)*h/100;
      }
      return {x,y};
    }
    function acceptable(point){
      const radius=isMobile?7:10;
      if(point.x<radius+2||point.x>w-radius-2||point.y<radius+2||point.y>h-radius-2)return false;
      // لا نضع الصور فوق النصوص أو الأزرار؛ تظل موزعة حول حواف هذه المناطق.
      if(safeRects.some(r=>point.x>r.left-radius&&point.x<r.right+radius&&point.y>r.top-radius&&point.y<r.bottom+radius))return false;
      for(const old of placed){
        const dx=point.x-old.x,dy=point.y-old.y;
        if(dx*dx+dy*dy<minGap*minGap)return false;
      }
      return true;
    }

    chosen.forEach((member,index)=>{
      const rand=makeRandom(member,index);
      let point=null;
      for(let attempt=0;attempt<110;attempt++){
        const test=candidate(rand);
        if(acceptable(test)){point=test;break;}
      }
      // احتياط للشاشات الضيقة أو كثافة الصور: نقطة عشوائية قرب أحد الجانبين دون تعطيل التحميل.
      if(!point){
        for(let attempt=0;attempt<80;attempt++){
          const side=rand()<.5?0:1;
          const test={x:(side===0?2+rand()*38:60+rand()*38)*w/100,y:(3+rand()*94)*h/100};
          if(acceptable(test)){point=test;break;}
        }
      }
      if(!point){
        const side=index%2;
        point={x:(side===0?3+rand()*30:67+rand()*30)*w/100,y:(4+(index*37.7)%91)*h/100};
      }
      placed.push(point);

      const link = document.createElement('a');
      link.className = 'nms-node' + (rand()<.075 ? ' nms-node--featured' : '');
      link.href = member.profile;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = member.name;
      link.setAttribute('aria-label','زيارة ملف العضو ' + member.name);
      link.dataset.name = member.name;
      const image = document.createElement('img');
      image.alt = member.name;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.referrerPolicy = 'strict-origin-when-cross-origin';
      image.dataset.nmsFallback = '0';
      image.addEventListener('error',function(){
        if(image.dataset.nmsFallback !== '1'){
          image.dataset.nmsFallback = '1';
          image.src = DEFAULT_AVATAR;
          return;
        }
        image.onerror = null;
        const fallback = document.createElement('span');
        fallback.className = 'nms-node-fallback';
        fallback.textContent = initials(member.name);
        image.replaceWith(fallback);
      });
      image.src = member.avatar || DEFAULT_AVATAR;
      link.appendChild(image);
      nodesHost.appendChild(link);

      link.style.left = point.x + 'px';
      link.style.top = point.y + 'px';
      const scale = isMobile ? (.62+rand()*.30) : (.68+rand()*.52);
      link.style.setProperty('--nms-node-scale', String(scale));
      const depth = .65 + rand()*1.25;
      link.style.setProperty('--nms-depth', String(depth));
      memberNodes.push({el:link,x:point.x,y:point.y,name:member.name,depth,index:index,waveX:0,waveY:0,waveZ:0,parallaxX:0,parallaxY:0,parallaxZ:0});
    });
    buildMemberEdges();
    resizeCanvas();
    drawNetwork();
  }

  // وصلات ثابتة خافتة بين أقرب الأعضاء في الجانب نفسه.
  function buildMemberEdges(){
    memberEdges=[];
    const used=new Set();
    const threshold=Math.max(70,Math.min(175,stage.clientWidth*.095));
    memberNodes.forEach((node,i)=>{
      const nearest=[];
      for(let j=0;j<memberNodes.length;j++){
        if(i===j) continue;
        const other=memberNodes[j];
        // إبقاء الروابط على الجانب ذاته حتى لا تمر عبر مربع البحث.
        if((node.x<stage.clientWidth/2)!==(other.x<stage.clientWidth/2)) continue;
        const dx=node.x-other.x,dy=node.y-other.y;
        const distance=Math.sqrt(dx*dx+dy*dy);
        if(distance<threshold) nearest.push({j, distance});
      }
      nearest.sort((a,b)=>a.distance-b.distance);
      nearest.slice(0,2).forEach(item=>{
        const a=Math.min(i,item.j),b=Math.max(i,item.j),key=a+':'+b;
        if(used.has(key)) return;
        used.add(key);
        memberEdges.push({a,b,phase:((a*17.17+b*9.31)%628)/100,weight:1-item.distance/threshold});
      });
    });
  }

  // قارات مبسطة مرسومة كنقاط، بإحداثيات نسبية داخل مساحة العنصر.
  function pointInPolygon(x,y,poly){
    let inside=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const xi=poly[i][0], yi=poly[i][1], xj=poly[j][0], yj=poly[j][1];
      const intersect=((yi>y)!==(yj>y)) && (x < (xj-xi)*(y-yi)/((yj-yi)||0.000001)+xi);
      if(intersect) inside=!inside;
    }
    return inside;
  }
  const worldContinents = [
    [[5,26],[8,19],[13,14],[18,12],[23,16],[26,21],[24,26],[21,30],[19,36],[16,40],[12,38],[10,33],[7,31]],
    [[20,41],[24,42],[27,47],[27,53],[25,59],[24,66],[21,73],[19,67],[18,59],[18,51]],
    [[25,9],[30,7],[34,11],[33,17],[29,20],[26,16]],
    [[36,22],[40,17],[46,15],[50,17],[55,15],[60,17],[66,16],[72,19],[78,21],[84,26],[86,31],[82,34],[77,33],[73,37],[68,35],[65,40],[60,37],[56,40],[51,36],[47,39],[43,35],[39,33],[36,28]],
    [[42,38],[47,36],[52,39],[55,44],[54,50],[51,57],[48,64],[45,62],[42,56],[40,49],[40,43]],
    [[70,38],[74,39],[77,43],[76,47],[73,45]],
    [[75,58],[80,56],[85,59],[88,64],[85,69],[80,70],[76,66]],
    [[89,36],[91,37],[92,40],[90,42],[88,40]]
  ];
  let mapDots=[];
  function buildWorldDots(){
    mapDots=[];
    let seed=1;
    for(let y=8;y<=74;y+=2.15){
      for(let x=4;x<=94;x+=1.35){
        if(worldContinents.some(poly=>pointInPolygon(x,y,poly))){
          const variation=Math.sin(x*17.13+y*9.71);
          mapDots.push({x,y,size:.72+(Math.abs(variation)*.95),tone:Math.abs(Math.cos(x*4.7+y*3.1))});
          seed++;
        }
      }
    }
  }
  buildWorldDots();

  function resizeCanvas(){
    if(!canvas || !ctx) return;
    const rect = stage.getBoundingClientRect();
    const dpr = Math.max(1,Math.min(window.devicePixelRatio || 1,2));
    canvas.width = Math.round(rect.width*dpr);
    canvas.height = Math.round(rect.height*dpr);
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }

  function updateSceneDepth(x,y){
    const rect=stage.getBoundingClientRect();
    if(!rect.width || !rect.height) return;
    const nx=Math.max(-1,Math.min(1,(x/rect.width-.5)*2));
    const ny=Math.max(-1,Math.min(1,(y/rect.height-.5)*2));
    stage.style.setProperty('--nms-tilt-x',(-ny*4.2).toFixed(2)+'deg');
    stage.style.setProperty('--nms-tilt-y',(nx*5.1).toFixed(2)+'deg');
    const isMobile=window.matchMedia('(max-width:760px)').matches;
    memberNodes.forEach(node=>{
      const depth=node.depth || .9;
      const dx=node.x-x,dy=node.y-y;
      const distance=Math.sqrt(dx*dx+dy*dy);
      const influence=Math.max(0,1-distance/(isMobile?145:285));
      node.parallaxX=nx*depth*(isMobile?2.1:4.1);
      node.parallaxY=ny*depth*(isMobile?1.6:3.3);
      node.parallaxZ=depth*5+influence*17;
      node.el.style.setProperty('--nms-parallax-x',node.parallaxX.toFixed(2)+'px');
      node.el.style.setProperty('--nms-parallax-y',node.parallaxY.toFixed(2)+'px');
      node.el.style.setProperty('--nms-parallax-z',node.parallaxZ.toFixed(2)+'px');
    });
  }

  // موجة ثلاثية الأبعاد تتحرك من موضع المؤشر عبر صور الأعضاء.
  function updateMemberWaves(now){
    const mobile=window.matchMedia('(max-width:760px)').matches;
    const radius=mobile?185:345;
    memberNodes.forEach(node=>{
      let waveX=0,waveY=0,waveZ=0;
      if(pointer&&pointer.active){
        const dx=node.x-pointer.x,dy=node.y-pointer.y;
        const distance=Math.sqrt(dx*dx+dy*dy);
        const influence=Math.max(0,1-distance/radius);
        const phase=distance*.035-now*.0042+node.index*.43;
        const amplitude=1.2+influence*8.5;
        const angle=Math.atan2(dy,dx);
        const wave=Math.sin(phase)*amplitude;
        waveX=Math.cos(angle)*wave*.58;
        waveY=Math.sin(angle)*wave*.78+Math.cos(phase*.72+node.index*.17)*amplitude*.20;
        waveZ=(.5+.5*Math.cos(phase*.82))*((node.depth||.8)*2+influence*13);
      }
      node.waveX=waveX;node.waveY=waveY;node.waveZ=waveZ;
      node.el.style.setProperty('--nms-wave-x',waveX.toFixed(2)+'px');
      node.el.style.setProperty('--nms-wave-y',waveY.toFixed(2)+'px');
      node.el.style.setProperty('--nms-wave-z',waveZ.toFixed(2)+'px');
    });
  }

  function animateScene(now){
    sceneFrame=0;
    updateMemberWaves(now);
    drawNetwork(now);
    if((pointer&&pointer.active)||ripples.length){
      sceneFrame=requestAnimationFrame(animateScene);
    }else{
      root.querySelectorAll('.nms-node').forEach(node=>{
        node.style.setProperty('--nms-wave-x','0px');
        node.style.setProperty('--nms-wave-y','0px');
        node.style.setProperty('--nms-wave-z','0px');
      });
    }
  }
  function requestSceneFrame(){
    if(!sceneFrame) sceneFrame=requestAnimationFrame(animateScene);
  }

  function drawRipples(w,h){
    if(!ripples.length) return;
    const now=performance.now();
    const keep=[];
    const mobile=window.matchMedia('(max-width:760px)').matches;
    const maxRadius=Math.min(mobile?112:178,Math.max(75,Math.min(w,h)*.28));
    ripples.forEach(ripple=>{
      const progress=(now-ripple.start)/1050;
      if(progress>=1) return;
      keep.push(ripple);
      const eased=1-Math.pow(1-progress,3);
      const radius=maxRadius*eased;
      const fade=Math.pow(1-progress,1.35);
      ctx.save();
      ctx.globalCompositeOperation='lighter';

      // هالة ناعمة تتفتح من موضع النقر.
      const halo=ctx.createRadialGradient(ripple.x,ripple.y,0,ripple.x,ripple.y,Math.max(2,radius));
      halo.addColorStop(0,'rgba(20,145,76,'+(fade*.11).toFixed(3)+')');
      halo.addColorStop(.48,'rgba(69,190,112,'+(fade*.055).toFixed(3)+')');
      halo.addColorStop(1,'rgba(69,190,112,0)');
      ctx.fillStyle=halo;
      ctx.beginPath();ctx.arc(ripple.x,ripple.y,radius,0,Math.PI*2);ctx.fill();

      // ثلاث حلقات متتابعة بلمعة بيضاء وخضراء.
      for(let ring=0;ring<3;ring++){
        const lag=ring*.16;
        const ringProgress=Math.max(0,Math.min(1,(progress-lag)/(1-lag)));
        if(ringProgress<=0) continue;
        const ringRadius=maxRadius*(1-Math.pow(1-ringProgress,3));
        const alpha=Math.pow(1-ringProgress,1.2)*(.72-ring*.14);
        ctx.beginPath();ctx.arc(ripple.x,ripple.y,ringRadius,0,Math.PI*2);
        ctx.strokeStyle=ring===0?'rgba(8,112,56,'+alpha.toFixed(3)+')':'rgba(43,164,91,'+alpha.toFixed(3)+')';
        ctx.lineWidth=ring===0?1.7:1.05;
        ctx.shadowColor=ring===0?'rgba(15,132,67,.82)':'rgba(49,177,99,.72)';
        ctx.shadowBlur=12*(1-ringProgress);
        ctx.stroke();
      }

      // نقاط صغيرة تلمع على محيط الموجة وتخفت تدريجياً.
      ctx.shadowBlur=5;
      for(let dot=0;dot<12;dot++){
        const angle=(Math.PI*2*dot/12)+(progress*.65);
        const orbit=radius*(.86+(dot%3)*.045);
        const px=ripple.x+Math.cos(angle)*orbit;
        const py=ripple.y+Math.sin(angle)*orbit;
        ctx.beginPath();ctx.arc(px,py,1.1+fade*1.35,0,Math.PI*2);
        ctx.fillStyle='rgba(26,137,72,'+(fade*.8).toFixed(3)+')';ctx.fill();
      }
      ctx.restore();
    });
    ripples=keep;
  }

  // يرسم الروابط كخيوط منحنية خافتة، وتزداد عمقاً ولمعاناً قرب المؤشر.
  function drawMemberLinks(now){
    if(!memberEdges.length) return;
    const time=now||performance.now();
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    memberEdges.forEach(edge=>{
      const a=memberNodes[edge.a],b=memberNodes[edge.b];
      if(!a||!b) return;
      const ax=a.x+a.parallaxX+a.waveX, ay=a.y+a.parallaxY+a.waveY;
      const bx=b.x+b.parallaxX+b.waveX, by=b.y+b.parallaxY+b.waveY;
      const dx=bx-ax,dy=by-ay,len=Math.sqrt(dx*dx+dy*dy)||1;
      let influence=0;
      if(pointer&&pointer.active){
        const mx=(ax+bx)/2,my=(ay+by)/2;
        const pd=Math.sqrt((mx-pointer.x)*(mx-pointer.x)+(my-pointer.y)*(my-pointer.y));
        influence=Math.max(0,1-pd/(window.matchMedia('(max-width:760px)').matches?190:355));
      }
      const alpha=.055+influence*.34+edge.weight*.018;
      ctx.strokeStyle='rgba(12,113,56,'+Math.min(.48,alpha).toFixed(3)+')';
      ctx.lineWidth=.48+influence*1.12;
      ctx.shadowColor='rgba(130,255,168,'+(influence*.78).toFixed(3)+')';
      ctx.shadowBlur=influence*8;
      const nx=-dy/len,ny=dx/len;
      const amplitude=(.45+influence*7.2)*(0.55+edge.weight*.45);
      const steps=7;
      ctx.beginPath();
      for(let step=0;step<=steps;step++){
        const t=step/steps;
        const envelope=Math.sin(Math.PI*t);
        const ripple=Math.sin(t*Math.PI*2.15-time*.0021+edge.phase)*amplitude*envelope;
        const zWave=Math.cos(t*Math.PI*2+time*.0017+edge.phase)*influence*2.2*envelope;
        const px=ax+dx*t+nx*ripple;
        const py=ay+dy*t+ny*ripple-zWave;
        if(step===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
      }
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawNetwork(now){
    if(!ctx) return;
    const rect=stage.getBoundingClientRect();
    const w=rect.width,h=rect.height;
    ctx.clearRect(0,0,w,h);
    if(!w || !h) return;
    const mobile=window.matchMedia('(max-width:760px)').matches;
    const radius=mobile?115:285;

    // خريطة العالم المنقطة: تتحول النقاط إلى أخضر زمردي وأبيض مضيء قرب المؤشر.
    mapDots.forEach(dot=>{
      const x=dot.x*w/100,y=dot.y*h/100;
      const dx=pointer?x-pointer.x:9999;
      const dy=pointer?y-pointer.y:9999;
      const dist=Math.sqrt(dx*dx+dy*dy);
      const influence=pointer&&pointer.active?Math.max(0,1-dist/radius):0;
      const baseAlpha=.20+dot.tone*.17;
      const size=dot.size+influence*1.65;
      ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);
      if(influence>.02){
        const white=Math.max(0,(influence-.48)*1.65);
        const r=Math.round(20+white*125+influence*20);
        const g=Math.round(145+white*85);
        const b=Math.round(72+white*130);
        ctx.fillStyle='rgba('+r+','+g+','+b+','+Math.min(.99,baseAlpha+influence*.72).toFixed(3)+')';
        ctx.shadowColor='rgba(157,255,190,'+(influence*.92).toFixed(3)+')';
        ctx.shadowBlur=2+influence*13;
      }else{
        ctx.fillStyle='rgba(24,126,66,'+baseAlpha.toFixed(3)+')';
        ctx.shadowBlur=0;
      }
      ctx.fill();
    });
    ctx.shadowBlur=0;

    // روابط دقيقة بين النقاط المجاورة في الخريطة، تظهر بوضوح أكبر حول المؤشر.
    if(pointer&&pointer.active){
      const nearby=mapDots.map(dot=>({x:dot.x*w/100,y:dot.y*h/100})).filter(point=>{
        const dx=point.x-pointer.x,dy=point.y-pointer.y;
        return dx*dx+dy*dy<radius*radius;
      });
      for(let i=0;i<nearby.length;i++){
        let linked=0;
        for(let j=i+1;j<nearby.length&&linked<2;j++){
          const dx=nearby[i].x-nearby[j].x,dy=nearby[i].y-nearby[j].y;
          const distance=Math.sqrt(dx*dx+dy*dy);
          if(distance<(mobile?27:43)){
            const near=Math.max(0,1-Math.sqrt((nearby[i].x-pointer.x)**2+(nearby[i].y-pointer.y)**2)/radius);
            ctx.beginPath();ctx.moveTo(nearby[i].x,nearby[i].y);ctx.lineTo(nearby[j].x,nearby[j].y);
            ctx.strokeStyle='rgba(18,135,70,'+(near*.34).toFixed(3)+')';ctx.lineWidth=.8;ctx.stroke();
            linked++;
          }
        }
      }
    }

    // شبكة أعضاء خافتة في الوضع العادي، وتتموج في العمق عند اقتراب المؤشر.
    drawMemberLinks(now);

    // خيوط إضافية تربط صور الأعضاء القريبة بالمؤشر وتضيء عند مروره.
    if(memberNodes.length&&pointer&&pointer.active){
      memberNodes.forEach(node=>{
        const dx=node.x-pointer.x,dy=node.y-pointer.y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<radius*1.08){
          const alpha=Math.max(0,1-dist/(radius*1.08));
          ctx.beginPath();ctx.moveTo(pointer.x,pointer.y);ctx.lineTo(node.x,node.y);
          ctx.strokeStyle='rgba(16,132,67,'+(alpha*.55).toFixed(3)+')';ctx.lineWidth=.9;ctx.stroke();
          ctx.beginPath();ctx.arc(node.x,node.y,1.5+alpha*2,0,Math.PI*2);
          ctx.fillStyle='rgba(29,148,78,'+(alpha*.96).toFixed(3)+')';ctx.fill();
        }
      });
      const glow=ctx.createRadialGradient(pointer.x,pointer.y,1,pointer.x,pointer.y,mobile?38:62);
      glow.addColorStop(0,'rgba(29,145,77,.14)');glow.addColorStop(1,'rgba(29,145,77,0)');
      ctx.beginPath();ctx.arc(pointer.x,pointer.y,mobile?38:62,0,Math.PI*2);ctx.fillStyle=glow;ctx.fill();
    }

    drawRipples(w,h);
  }

  stage.addEventListener('pointermove',function(event){
    const rect=stage.getBoundingClientRect();
    pointer={x:event.clientX-rect.left,y:event.clientY-rect.top,active:true};
    stage.classList.add('is-scene-active');
    updateSceneDepth(pointer.x,pointer.y);
    requestSceneFrame();
  },{passive:true});
  stage.addEventListener('pointerleave',function(){
    pointer=null;
    stage.classList.remove('is-scene-active');
    stage.style.setProperty('--nms-tilt-x','0deg');
    stage.style.setProperty('--nms-tilt-y','0deg');
    memberNodes.forEach(node=>{
      node.parallaxX=0;node.parallaxY=0;node.parallaxZ=0;
      node.waveX=0;node.waveY=0;node.waveZ=0;
      node.el.style.setProperty('--nms-parallax-x','0px');
      node.el.style.setProperty('--nms-parallax-y','0px');
      node.el.style.setProperty('--nms-parallax-z','0px');
      node.el.style.setProperty('--nms-wave-x','0px');
      node.el.style.setProperty('--nms-wave-y','0px');
      node.el.style.setProperty('--nms-wave-z','0px');
    });
    if(ripples.length) requestSceneFrame(); else drawNetwork();
  },{passive:true});

  // نقرة على مساحة الخلفية أو على نقطة/دائرة عضو تطلق موجة ضوئية تتسع ثم تتلاشى.
  stage.addEventListener('click',function(event){
    const target=event.target;
    const clickedMember=target.closest && target.closest('.nms-node');
    const clickedControl=target.closest && target.closest('a:not(.nms-node),button,input,textarea,select,[role="button"]');
    if(clickedControl&&!clickedMember) return;
    const rect=stage.getBoundingClientRect();
    ripples.push({x:event.clientX-rect.left,y:event.clientY-rect.top,start:performance.now()});
    if(ripples.length>5) ripples.shift();
    requestSceneFrame();
  },false);

  async function loadMembers(){
    const unique = new Map();
    // استخدم صيغة ترقيم الصفحات نفسها التي يولدها المنتدى (start=0,50,100).
    for(const start of [0,50,100]){
      try{
        const pageUrl = new URL(MEMBERLIST_URL);
        pageUrl.search = 'mode=lastvisit&order=DESC&start=' + start + '&username';
        const response = await fetch(pageUrl.href,{credentials:'same-origin',cache:'no-store',redirect:'follow'});
        if(!response.ok) throw new Error('تعذر تحميل صفحة الأعضاء: ' + response.status);
        const html = await response.text();
        const pageMembers = extractMembers(html);
        pageMembers.forEach(member=>{if(!unique.has(member.profile)) unique.set(member.profile,member);});
        // اعرض الأعضاء فور الحصول على كل صفحة بدلاً من انتظار الصفحات الثلاث.
        if(unique.size) distributeNodes(Array.from(unique.values()).slice(0,150));
        if(!pageMembers.length) console.warn('[Nawasa Search] لم تُستخرج ملفات أعضاء من start=' + start);
      }catch(pageError){
        console.warn('[Nawasa Search] member page start=' + start + ':',pageError);
      }
    }
    if(!unique.size){
      // محاولة ثانية باستخدام عنوان الصفحة الأساسية، في حال رفض الخادم معاملات الترتيب.
      try{
        const response = await fetch(MEMBERLIST_URL,{credentials:'same-origin',cache:'no-store'});
        if(response.ok){
          const fallbackMembers = extractMembers(await response.text());
          fallbackMembers.forEach(member=>{if(!unique.has(member.profile)) unique.set(member.profile,member);});
          if(unique.size) distributeNodes(Array.from(unique.values()).slice(0,150));
        }
      }catch(error){console.warn('[Nawasa Search] fallback member fetch:',error);}
    }
    if(!unique.size){
      console.warn('[Nawasa Search] تعذر جلب الأعضاء. تحقق من وضع العنصر داخل نفس نطاق المنتدى.');
      nodesHost.innerHTML = '';
      memberNodes = [];
      resizeCanvas();
      drawNetwork();
    }
  }

  function openModal(query){
    lastFocus=document.activeElement;
    queryLabel.textContent='عبارة البحث: «'+query+'»';
    resultsHost.innerHTML='<div class="nms-loading"><span class="nms-spinner"></span><b>نبحث في موضوعات المنتدى...</b></div>';
    resultsHost.setAttribute('aria-busy','true');
    modal.hidden=false;
    modal.setAttribute('aria-hidden','false');
    previousHtmlOverflow=document.documentElement.style.overflow;
    previousBodyOverflow=document.body ? document.body.style.overflow : '';
    document.documentElement.style.overflow='hidden';
    if(document.body) document.body.style.overflow='hidden';
    const close=modal.querySelector('.nms-close');
    if(close) close.focus();
  }
  function closeModal(){
    modal.hidden=true;
    modal.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow=previousHtmlOverflow;
    if(document.body) document.body.style.overflow=previousBodyOverflow;
    if(lastFocus && typeof lastFocus.focus==='function') lastFocus.focus();
  }
  closeButtons.forEach(button=>button.addEventListener('click',closeModal));
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape' && !modal.hidden) closeModal();
  });

  function findResultCards(doc,baseUrl){
    const selectors=['a.topictitle','a[href*="/t"]','a[href*="viewtopic"]','a[href*="t="]'];
    const candidates=Array.from(doc.querySelectorAll(selectors.join(',')));
    const found=[];
    const seen=new Set();
    candidates.forEach(anchor=>{
      const title=safeText(anchor.textContent);
      const href=absoluteUrl(anchor.getAttribute('href'),baseUrl);
      if(!title || title.length<2 || !href) return;
      let parsed;
      try{parsed=new URL(href);}catch(_){return;}
      if(parsed.hostname!==new URL(FORUM).hostname) return;
      const topicLike=/\/t\d+/i.test(parsed.pathname) || /viewtopic/i.test(parsed.pathname) || parsed.searchParams.has('t');
      if(!topicLike) return;
      if(seen.has(href)) return;
      // تجاهل روابط التنقل التي قد تستخدم مسار الموضوع ضمن قوائم عامة.
      const parent=anchor.closest('li, tr, article, dl, .search, .post, .row, .row1, .row2') || anchor.parentElement?.parentElement || anchor.parentElement;
      let snippet=parent ? safeText(parent.textContent) : '';
      snippet=snippet.replace(title,'').replace(/^(?:موضوع|الموضوع|عنوان الموضوع)\s*[:：-]?/,'').trim();
      snippet=snippet.slice(0,360);
      if(snippet.length>4 && /بحث متقدم|تسجيل الدخول|نسيت كلمة السر|الصفحة الرئيسية/.test(snippet) && title.length<5) return;
      seen.add(href);
      found.push({title,url:href,snippet});
    });
    return found.slice(0,40);
  }

  function renderResults(items,query,searchUrl){
    resultsHost.innerHTML='';
    resultsHost.setAttribute('aria-busy','false');
    if(!items.length){
      const empty=document.createElement('div');
      empty.className='nms-empty';
      const strong=document.createElement('strong');
      strong.textContent='لم نعثر على نتائج قابلة للعرض';
      const detail=document.createElement('div');
      detail.textContent='قد لا تكون هناك موضوعات مطابقة، أو أن المنتدى غيّر بنية صفحة النتائج. جرّب عبارة أخرى.';
      empty.append(strong,detail);
      const original=document.createElement('a');
      original.href=searchUrl;original.target='_blank';original.rel='noopener noreferrer';
      original.textContent='فتح صفحة نتائج البحث الأصلية';
      original.style.cssText='display:inline-block;margin-top:12px;padding:9px 14px;border-radius:10px;background:#e8f7ed;color:#087443;text-decoration:none;font-weight:700;font-size:12px';
      empty.appendChild(original);
      resultsHost.appendChild(empty);
      return;
    }
    const list=document.createElement('div');list.className='nms-result-list';
    items.forEach(item=>{
      const card=document.createElement('a');card.className='nms-result';
      card.href=item.url;card.target='_blank';card.rel='noopener noreferrer';
      const title=document.createElement('div');title.className='nms-result-title';title.textContent=item.title;
      card.appendChild(title);
      if(item.snippet){const snippet=document.createElement('p');snippet.className='nms-result-snippet';snippet.textContent=item.snippet;card.appendChild(snippet);}
      const meta=document.createElement('div');meta.className='nms-result-meta';meta.textContent='منتدى نوسا البحر  ·  فتح الموضوع ↗';
      card.appendChild(meta);
      list.appendChild(card);
    });
    resultsHost.appendChild(list);
  }

  async function searchForum(query){
    const searchUrl=new URL('/search',FORUM);
    searchUrl.search=new URLSearchParams({
      search_keywords:query,
      search_where:'-1',
      search_time:'0',
      search_fields:'all',
      search_terms:'all',
      show_results:'topics',
      submit:'بحث'
    }).toString();
    openModal(query);
    submit.disabled=true;
    try{
      const response=await fetch(searchUrl.href,{credentials:'same-origin',cache:'no-store'});
      if(!response.ok) throw new Error('تعذر تنفيذ البحث ('+response.status+')');
      const html=await response.text();
      const doc=new DOMParser().parseFromString(html,'text/html');
      const items=findResultCards(doc,response.url || searchUrl.href);
      renderResults(items,query,searchUrl.href);
    }catch(error){
      console.error('[Nawasa Search] search:',error);
      resultsHost.innerHTML='';
      resultsHost.setAttribute('aria-busy','false');
      const message=document.createElement('div');message.className='nms-empty';
      const strong=document.createElement('strong');strong.textContent='تعذر جلب النتائج داخل النافذة';
      const detail=document.createElement('div');detail.textContent='تأكد من وضع هذا العنصر داخل نطاق منتدى نوسا البحر، ثم جرّب مرة أخرى. يمكنك فتح صفحة البحث الأصلية من الرابط التالي.';
      const link=document.createElement('a');link.href=searchUrl.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent='فتح نتائج البحث في المنتدى';
      link.style.cssText='display:inline-block;margin-top:12px;padding:9px 14px;border-radius:10px;background:#e8f7ed;color:#087443;text-decoration:none;font-weight:700;font-size:12px';
      message.append(strong,detail,link);resultsHost.appendChild(message);
    }finally{submit.disabled=false;}
  }


  // شريط روابط قابل للسحب بالماوس واللمس مع أزرار تنقل ومؤشر تقدم.
  const sliderWindow = root.querySelector('#nms-slider-window');
  const sliderTrack = root.querySelector('#nms-topics');
  const sliderPrev = root.querySelector('.nms-slider-prev');
  const sliderNext = root.querySelector('.nms-slider-next');
  const sliderProgress = root.querySelector('#nms-slider-progress-fill');
  let sliderOffset = 0;
  let dragStartX = 0;
  let dragStartOffset = 0;
  let dragMoved = false;
  let suppressChipClick = false;
  function sliderMaximum(){
    return sliderWindow && sliderTrack ? Math.max(0,sliderTrack.scrollWidth-sliderWindow.clientWidth) : 0;
  }
  function updateSlider(){
    if(!sliderWindow || !sliderTrack) return;
    const max = sliderMaximum();
    sliderOffset = Math.max(0,Math.min(max,sliderOffset));
    sliderTrack.style.setProperty('--nms-slider-shift',(-sliderOffset)+'px');
    if(sliderProgress) sliderProgress.style.width = (max ? (sliderOffset/max*100) : 100) + '%';
    if(sliderPrev) sliderPrev.disabled = sliderOffset <= 1;
    if(sliderNext) sliderNext.disabled = sliderOffset >= max-1;
  }
  if(sliderWindow && sliderTrack){
    sliderPrev?.addEventListener('click',()=>{sliderOffset-=Math.max(140,sliderWindow.clientWidth*.72);updateSlider();});
    sliderNext?.addEventListener('click',()=>{sliderOffset+=Math.max(140,sliderWindow.clientWidth*.72);updateSlider();});
    sliderWindow.addEventListener('keydown',event=>{
      if(event.key==='ArrowLeft'){event.preventDefault();sliderOffset+=Math.max(100,sliderWindow.clientWidth*.55);updateSlider();}
      if(event.key==='ArrowRight'){event.preventDefault();sliderOffset-=Math.max(100,sliderWindow.clientWidth*.55);updateSlider();}
    });
    sliderWindow.addEventListener('pointerdown',event=>{
      if(event.pointerType==='mouse' && event.button!==0) return;
      dragStartX=event.clientX;dragStartOffset=sliderOffset;dragMoved=false;
      sliderWindow.classList.add('is-dragging');
      try{sliderWindow.setPointerCapture(event.pointerId);}catch(_){ }
    });
    sliderWindow.addEventListener('pointermove',event=>{
      if(!sliderWindow.classList.contains('is-dragging')) return;
      const delta=event.clientX-dragStartX;
      if(Math.abs(delta)>5) dragMoved=true;
      if(dragMoved){sliderOffset=dragStartOffset-delta;updateSlider();}
    });
    const finishSliderDrag=()=>{
      if(!sliderWindow.classList.contains('is-dragging')) return;
      sliderWindow.classList.remove('is-dragging');
      if(dragMoved){suppressChipClick=true;window.setTimeout(()=>{suppressChipClick=false;},160);}
      updateSlider();
    };
    sliderWindow.addEventListener('pointerup',finishSliderDrag);
    sliderWindow.addEventListener('pointercancel',finishSliderDrag);
    sliderTrack.addEventListener('click',event=>{if(suppressChipClick){event.preventDefault();event.stopPropagation();}},true);
    if('ResizeObserver' in window){new ResizeObserver(updateSlider).observe(sliderWindow);}
    window.addEventListener('resize',updateSlider,{passive:true});
    window.requestAnimationFrame(()=>{updateSlider();window.requestAnimationFrame(updateSlider);});
    window.setTimeout(updateSlider,350);
    if(document.fonts && document.fonts.ready){document.fonts.ready.then(updateSlider).catch(()=>{});}
  }

  const micButton = root.querySelector('#nms-mic');
  if(micButton){
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!SpeechRecognition){micButton.hidden=true;}
    else{
      micButton.addEventListener('click',function(){
        try{
          const recognition = new SpeechRecognition();
          recognition.lang='ar-EG'; recognition.interimResults=false; recognition.maxAlternatives=1;
          micButton.classList.add('is-listening');
          recognition.onresult=function(event){input.value=event.results[0][0].transcript;input.focus();};
          recognition.onerror=function(){micButton.classList.remove('is-listening');};
          recognition.onend=function(){micButton.classList.remove('is-listening');};
          recognition.start();
        }catch(error){micButton.classList.remove('is-listening');}
      });
    }
  }

  form.addEventListener('submit',function(event){
    event.preventDefault();
    const query=safeText(input.value);
    if(!query) return;
    searchForum(query);
  });

  // المحافظة على مواضع العقد بعد تغيير حجم الشاشة.
  if('ResizeObserver' in window){
    resizeObserver=new ResizeObserver(function(){
      if(memberNodes.length){
        const current=memberNodes.map(node=>({name:node.name,profile:node.el.href,avatar:node.el.querySelector('img')?.src || ''}));
        distributeNodes(current);
      }else{resizeCanvas();drawNetwork();}
      updateSlider();
    });
    resizeObserver.observe(stage);
  }else{
    window.addEventListener('resize',function(){resizeCanvas();drawNetwork();});
  }

  loadMembers();
})();
