    (() => {
      'use strict';
      const PHONE = '01021474053';
      const ARTICLE_URL = 'https://nawasa-elbahr.yoo7.com/t13617-%D8%A7%D9%84%D8%AF%D9%83%D8%AA%D9%88%D8%B1%D8%A9-%D8%A3%D8%B3%D9%85%D8%A7%D8%A1-%D8%B1%D8%B4%D8%A7%D8%AF-%D8%B1%D8%A6%D9%8A%D8%B3%D8%A9-%D9%82%D8%B3%D9%85-%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A1-%D9%88%D8%A7%D9%84%D8%AA%D9%88%D9%84%D9%8A%D8%AF-%D8%A8%D9%85%D8%B3%D8%AA%D8%B4%D9%81%D9%89-%D9%86%D8%A8%D8%B1%D9%88%D9%87';
      const $ = (selector, root = document) => root.querySelector(selector);
      const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
      const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
      const parseDate = value => { if (!value) return null; const [y,m,d] = value.split('-').map(Number); return new Date(Date.UTC(y,m-1,d)); };
      const addDays = (date, days) => new Date(date.getTime() + days * 86400000);
      const dayDiff = (a,b) => Math.floor((Date.UTC(b.getUTCFullYear(),b.getUTCMonth(),b.getUTCDate()) - Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate())) / 86400000);
      const formatDate = date => new Intl.DateTimeFormat('ar-EG', { year:'numeric', month:'long', day:'numeric', timeZone:'UTC' }).format(date);
      const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&','<':'<','>':'>','"':'&quot;',"'":'&#39;'}[c]));

      // Mobile navigation
      const menuToggle = $('#menuToggle');
      const navLinks = $('#navLinks');
      menuToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(open));
      });
      $$('#navLinks a').forEach(link => link.addEventListener('click', () => {
        navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
      }));

      // نافذة الملف التعريفي بتأثير شاشة السونار.
      const profileModal = $('#profileModal');
      const articleModal = $('#medicalArticleModal');
      const profileUrlField = $('#profileUrlField');
      if (profileUrlField) profileUrlField.value = ARTICLE_URL;
      function openModal(modal) {
        if (!modal) return;
        modal.hidden = false;
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        requestAnimationFrame(() => {
          modal.classList.add('show');
          const dialog = modal.querySelector('[role="dialog"]');
          if (dialog) dialog.focus({preventScroll:true});
        });
      }
      function closeModal(modal) {
        if (!modal) return;
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        window.setTimeout(() => { modal.hidden = true; }, 260);
        if (!document.querySelector('.medical-modal.show')) document.body.classList.remove('modal-open');
      }
      $('#profileOpenBtn')?.addEventListener('click', () => openModal(profileModal));
      $('#profileOpenBtnSecondary')?.addEventListener('click', () => openModal(profileModal));
      $$('[data-close-modal]').forEach(button => button.addEventListener('click', () => {
        const modal = document.getElementById(button.getAttribute('data-close-modal'));
        closeModal(modal);
      }));
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape') $$('.medical-modal.show').forEach(closeModal);
      });
      $('#copyProfileUrl')?.addEventListener('click', async () => {
        const value = ARTICLE_URL;
        try {
          await navigator.clipboard.writeText(value);
          toast.textContent = 'تم نسخ رابط الملف التعريفي';
        } catch {
          profileUrlField.focus(); profileUrlField.select();
          toast.textContent = 'حددي الرابط ثم انسخيه';
        }
        toast.classList.add('show');
        window.setTimeout(() => toast.classList.remove('show'), 2300);
      });

      // موجز RSS لقسم المنتدى الطبي (القسم رقم 22 في منتدى نوسا البحر).
      const MEDICAL_FEED_URL = 'https://nawasa-elbahr.yoo7.com/feed/?f=22';
      const FORUM_SECTION_URL = 'https://nawasa-elbahr.yoo7.com/f22';
      const feedTrack = $('#medicalFeedTrack');
      const feedViewport = $('#medicalFeedViewport');
      const feedStatus = $('#feedStatus');
      const feedDot = $('#feedLiveDot');
      const feedCount = $('#feedCount');
      const prevFeedButton = $('#medicalFeedPrev');
      const nextFeedButton = $('#medicalFeedNext');
      let medicalFeedItems = [];
      let activeFeedIndex = 0;
      let feedAutoplay = null;

      const plainText = value => {
        const temp = document.createElement('div');
        temp.innerHTML = String(value || '');
        return (temp.textContent || temp.innerText || '').replace(/\s+/g, ' ').trim();
      };
      const safeHttpUrl = value => {
        try { const url = new URL(value, FORUM_SECTION_URL); return ['http:','https:'].includes(url.protocol) ? url.href : FORUM_SECTION_URL; }
        catch { return FORUM_SECTION_URL; }
      };
      function sanitizeFeedHTML(source) {
        const template = document.createElement('template');
        template.innerHTML = String(source || '');
        template.content.querySelectorAll('script,style,iframe,object,embed,form,button,input,textarea,select,meta,link,base,svg,math').forEach(node => node.remove());
        template.content.querySelectorAll('*').forEach(node => {
          Array.from(node.attributes).forEach(attribute => {
            const name = attribute.name.toLowerCase();
            const value = attribute.value.trim();
            if (name.startsWith('on') || name === 'srcdoc' || name === 'style' || name === 'class' || name === 'id') node.removeAttribute(attribute.name);
            if ((name === 'href' || name === 'src' || name === 'xlink:href') && /^(javascript|vbscript|data):/i.test(value)) node.removeAttribute(attribute.name);
          });
          if (node.tagName === 'A') { node.setAttribute('target','_blank'); node.setAttribute('rel','noopener noreferrer'); }
          if (node.tagName === 'IMG') { node.setAttribute('loading','lazy'); node.setAttribute('alt', node.getAttribute('alt') || 'صورة من موضوع المنتدى'); }
        });
        return template.innerHTML;
      }
      const formatFeedDate = value => {
        if (!value) return 'موضوع من المنتدى';
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return 'موضوع من المنتدى';
        return new Intl.DateTimeFormat('ar-EG',{year:'numeric',month:'short',day:'numeric'}).format(date);
      };
      function showFeedState(kind, title, message) {
        const klass = kind === 'error' ? 'feed-error-card' : 'feed-empty-card';
        feedTrack.innerHTML = `<article class="${klass}"><span class="feed-loading-orbit"><svg class="icon"><use href="#i-${kind === 'error' ? 'alert' : 'rss'}"/></svg></span><strong>${escapeHTML(title)}</strong><p>${escapeHTML(message)}</p>${kind === 'error' ? `<a class="feed-empty-action" href="${MEDICAL_FEED_URL}" target="_blank" rel="noopener">فتح موجز RSS مباشرة</a>` : ''}</article>`;
        feedTrack.style.transform = 'translateX(0px)';
        feedCount.textContent = kind === 'error' ? 'تعذر الاتصال' : 'لا توجد موضوعات';
        prevFeedButton.disabled = true; nextFeedButton.disabled = true;
        feedDot.classList.toggle('is-error', kind === 'error');
      }
      function normalizeFeedItem(item) {
        const content = item.content || item['content:encoded'] || item.description || item.summary || '';
        return {
          title: plainText(item.title || 'موضوع طبي من المنتدى'),
          link: safeHttpUrl(item.link || item.guid || FORUM_SECTION_URL),
          date: item.pubDate || item.published || item.date || '',
          author: plainText(item.author || item.creator || item['dc:creator'] || 'منتدى نوسا البحر'),
          content: String(content || ''),
          excerpt: plainText(item.description || item.content || item.summary || '').slice(0, 360),
          thumbnail: safeHttpUrl(item.thumbnail || item.enclosure?.link || '')
        };
      }
      async function fetchViaCorsProxy(feedUrl = MEDICAL_FEED_URL) {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 16000);
        try {
          const response = await fetch(`https://proxy.cors.dev/${feedUrl}`, {signal:controller.signal,cache:'no-store',headers:{'Accept':'application/rss+xml, application/atom+xml, application/xml, text/xml'}});
          if (!response.ok) throw new Error(`CORS proxy HTTP ${response.status}`);
          const xmlText = await response.text();
          const xml = new DOMParser().parseFromString(xmlText,'text/xml');
          if (xml.querySelector('parsererror')) throw new Error('تعذر تحليل ملف RSS');
          const nodes = Array.from(xml.getElementsByTagName('item')).length ? Array.from(xml.getElementsByTagName('item')) : Array.from(xml.getElementsByTagName('entry'));
          if (!nodes.length) throw new Error('لا يحتوي موجز RSS على عناصر');
          const pick = (node, names) => {
            for (const name of names) {
              const found = Array.from(node.getElementsByTagName('*')).find(el => (el.localName || el.nodeName.split(':').pop()).toLowerCase() === name.toLowerCase());
              if (found) return found;
            }
            return null;
          };
          return nodes.map(node => {
            const title = pick(node,['title']);
            const linkNode = pick(node,['link']);
            const content = pick(node,['encoded','content','description','summary']);
            const description = pick(node,['description','summary']);
            const author = pick(node,['creator','author']);
            const date = pick(node,['pubDate','published','updated','date']);
            return normalizeFeedItem({
              title:title?.textContent || '',
              link:linkNode?.getAttribute('href') || linkNode?.textContent || '',
              guid:pick(node,['guid'])?.textContent || '',
              pubDate:date?.textContent || '',
              author:author?.textContent || '',
              description:description?.textContent || '',
              content:content?.textContent || ''
            });
          }).filter(item => item.title && item.link);
        } finally { window.clearTimeout(timeout); }
      }
      async function fetchForumListingTopics(sectionUrl = FORUM_SECTION_URL) {
        const offsets = [0,20];
        const pages = await Promise.all(offsets.map(async offset => {
          const url = `${sectionUrl}${sectionUrl.includes('?') ? '&' : '?'}start=${offset}`;
          const response = await fetch(`https://proxy.cors.dev/${url}`, {cache:'no-store'});
          if (!response.ok) throw new Error(`Forum listing HTTP ${response.status}`);
          return response.text();
        }));
        const found = new Map();
        pages.forEach(html => {
          const doc = new DOMParser().parseFromString(html,'text/html');
          Array.from(doc.querySelectorAll('a[href*="/t"]')).forEach(anchor => {
            const title = plainText(anchor.textContent);
            const link = safeHttpUrl(anchor.href);
            if (title.length < 6 || !/\/t\d+/i.test(new URL(link).pathname)) return;
            if (!found.has(link)) {
              const holder = anchor.closest('.row,.topiclist_row,.forumline,tr,li,article') || anchor.parentElement;
              found.set(link, normalizeFeedItem({title,link,description:plainText(holder?.textContent || '').slice(0,420)}));
            }
          });
        });
        return Array.from(found.values());
      }
      async function fetchViaRss2Json() {
        const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(MEDICAL_FEED_URL)}`;
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 14000);
        try {
          const response = await fetch(apiUrl, {signal:controller.signal,cache:'no-store',headers:{'Accept':'application/json'}});
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const json = await response.json();
          if (json.status !== 'ok' || !Array.isArray(json.items)) throw new Error(json.message || 'RSS feed unavailable');
          return json.items.map(normalizeFeedItem).filter(item => item.title && item.link);
        } finally { window.clearTimeout(timeout); }
      }
      async function fetchDirectRss() {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 10000);
        let xmlText;
        try {
          const response = await fetch(MEDICAL_FEED_URL, {signal:controller.signal,cache:'no-store',headers:{'Accept':'application/rss+xml, application/atom+xml, application/xml, text/xml'}});
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          xmlText = await response.text();
        } finally { window.clearTimeout(timeout); }
        const xml = new DOMParser().parseFromString(xmlText,'text/xml');
        if (xml.querySelector('parsererror')) throw new Error('تعذر تحليل ملف RSS');
        let nodes = Array.from(xml.getElementsByTagName('item'));
        if (!nodes.length) nodes = Array.from(xml.getElementsByTagName('entry'));
        const value = (node, name) => {
          const found = node.getElementsByTagName(name)[0] || node.getElementsByTagNameNS('*',name.split(':').pop())[0];
          return found ? (found.textContent || found.getAttribute('href') || '') : '';
        };
        return nodes.map(node => normalizeFeedItem({
          title:value(node,'title'),link:value(node,'link') || value(node,'guid'),pubDate:value(node,'pubDate') || value(node,'published'),
          author:value(node,'author') || value(node,'dc:creator'),description:value(node,'description') || value(node,'summary'),
          content:value(node,'encoded') || value(node,'content') || value(node,'description')
        })).filter(item => item.title && item.link);
      }
      function paintFeedCarousel() {
        const cards = $$('.feed-card',feedTrack);
        if (!cards.length) return;
        activeFeedIndex = (activeFeedIndex + cards.length) % cards.length;
        cards.forEach((card,index) => {
          card.classList.toggle('is-active', index === activeFeedIndex);
          card.classList.toggle('is-before', index === activeFeedIndex - 1);
          card.classList.toggle('is-after', index === activeFeedIndex + 1);
        });
        const activeCard = cards[activeFeedIndex];
        const offset = (feedViewport.clientWidth - activeCard.offsetWidth) / 2 - activeCard.offsetLeft;
        feedTrack.style.transform = `translateX(${offset}px)`;
        prevFeedButton.disabled = cards.length < 2;
        nextFeedButton.disabled = cards.length < 2;
      }
      function renderMedicalFeed(items) {
        medicalFeedItems = items;
        activeFeedIndex = 0;
        if (!items.length) {
          showFeedState('empty','لا توجد موضوعات ظاهرة في الموجز الآن','لم يُرجع RSS موضوعات للقسم 22. يمكنك فتح القسم مباشرة أو إعادة المحاولة لاحقًا.');
          feedStatus.textContent = 'اتصل الموجز دون إرجاع موضوعات';
          return;
        }
        feedTrack.innerHTML = items.map((item,index) => `
          <article class="feed-card ${index===0?'is-active':''}" data-feed-card="${index}">
            <div class="feed-card-top"><span class="feed-topic-type"><span><svg class="icon"><use href="#i-cross"/></svg></span> منتدى نوسا البحر الطبي</span><time class="feed-card-date">${escapeHTML(formatFeedDate(item.date))}</time></div>
            <span class="feed-card-badge"><svg class="icon"><use href="#i-stetho"/></svg></span>
            <h3>${escapeHTML(item.title)}</h3>
            <p class="feed-card-excerpt">${escapeHTML(item.excerpt || 'افتحي الموضوع للاطلاع على النص الذي أتاحته تغذية المنتدى.')}</p>
            <div class="feed-card-foot"><small>${escapeHTML(item.author || 'منتدى نوسا البحر')}</small><a class="feed-topic-link" href="${escapeHTML(item.link)}" data-medical-topic="${index}">قراءة داخل النافذة <svg class="icon"><use href="#i-arrow"/></svg></a></div>
          </article>`).join('');
        feedCount.textContent = `${items.length} موضوعًا في الموجز`;
        feedStatus.textContent = 'تم الاتصال بالموجز وتحديث الموضوعات';
        feedDot.classList.remove('is-error');
        requestAnimationFrame(paintFeedCarousel);
      }
      function openMedicalTopic(index) {
        const item = medicalFeedItems[index];
        if (!item) return;
        $('#medicalArticleTitle').textContent = item.title;
        $('#medicalArticleMeta').textContent = `${formatFeedDate(item.date)}  •  ${item.author || 'منتدى نوسا البحر الطبي'}`;
        const body = $('#medicalArticleBody');
        const articleHTML = item.content || item.excerpt;
        body.innerHTML = sanitizeFeedHTML(articleHTML) || `<p>${escapeHTML(item.excerpt || 'لم تتضمن تغذية RSS نصًا للموضوع. استخدمي زر قراءة الموضوع كاملًا لفتح الصفحة الأصلية.')}</p>`;
        $('#medicalArticleOriginal').href = item.link;
        $('#medicalArticleDisclaimer').textContent = 'المحتوى المعروض هو النص الذي أتاحته تغذية RSS؛ قد تكون بعض الموضوعات مختصرة، ويمكن فتح المصدر الأصلي للنص الكامل.';
        openModal(articleModal);
      }
      feedTrack.addEventListener('click', event => {
        const link = event.target.closest('[data-medical-topic]');
        if (!link) return;
        event.preventDefault();
        openMedicalTopic(Number(link.getAttribute('data-medical-topic')));
      });
      const moveFeed = step => {
        if (!medicalFeedItems.length) return;
        activeFeedIndex = (activeFeedIndex + step + medicalFeedItems.length) % medicalFeedItems.length;
        paintFeedCarousel();
      };
      prevFeedButton.addEventListener('click', () => moveFeed(-1));
      nextFeedButton.addEventListener('click', () => moveFeed(1));
      async function loadMedicalFeed() {
        feedStatus.textContent = 'جارٍ تحديث موجز القسم 22…';
        feedDot.classList.remove('is-error');
        $('#refreshMedicalFeed').disabled = true;
        $('#refreshMedicalFeed').classList.add('is-loading');
        try {
          let items;
          try { items = await fetchViaCorsProxy(MEDICAL_FEED_URL); }
          catch (corsProxyError) {
            try { items = await fetchViaRss2Json(); }
            catch (rssServiceError) { items = await fetchDirectRss(); }
          }
          if (items.length < 21) {
            try {
              const listingItems = await fetchForumListingTopics(FORUM_SECTION_URL);
              const known = new Set(items.map(item => item.link));
              items = items.concat(listingItems.filter(item => !known.has(item.link))).slice(0,40);
            } catch (listingError) { /* RSS items remain available when the forum page blocks listing access. */ }
          }
          renderMedicalFeed(items);
        } catch (error) {
          showFeedState('error','تعذر تحميل موجز القسم الطبي','قد تكون تغذية RSS غير مفعّلة في المنتدى، أو قد تمنع خدمة التحويل الاتصال. يمكنك فتح القسم مباشرة أو تجربة زر التحديث.');
          feedStatus.textContent = 'تعذر جلب RSS؛ استخدمي الرابط المباشر';
          console.warn('Medical RSS feed error:', error);
        } finally {
          $('#refreshMedicalFeed').disabled = false;
          $('#refreshMedicalFeed').classList.remove('is-loading');
        }
      }
      $('#refreshMedicalFeed').addEventListener('click', loadMedicalFeed);
      loadMedicalFeed();
      feedViewport.addEventListener('mouseenter', () => window.clearInterval(feedAutoplay));
      feedViewport.addEventListener('mouseleave', () => {
        window.clearInterval(feedAutoplay);
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) feedAutoplay = window.setInterval(() => moveFeed(1), 8500);
      });
      window.addEventListener('resize', () => { if (medicalFeedItems.length) paintFeedCarousel(); });
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) feedAutoplay = window.setInterval(() => moveFeed(1), 8500);

      // Defaults for both pregnancy calculators
      ['asOfDate','scanAsOfDate'].forEach(id => { const el = document.getElementById(id); el.value = todayISO(); });
      $('#lmpDate').max = todayISO();
      $('#scanDate').max = todayISO();

      // Switch between LMP and ultrasound dating
      $$('.calc-tab').forEach(tab => tab.addEventListener('click', () => {
        $$('.calc-tab').forEach(t => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
        const useLmp = tab.dataset.calcTab === 'lmp';
        $('#lmpForm').hidden = !useLmp;
        $('#scanForm').hidden = useLmp;
        $('#calcResult').classList.remove('show');
      }));

      function showResult({weeks, days, dueDate, daysLeft, method, elapsedDays}) {
        const trimester = weeks < 14 ? 'الثلث الأول' : weeks < 28 ? 'الثلث الثاني' : 'الثلث الثالث';
        const progress = Math.max(0, Math.min(100, (elapsedDays / 280) * 100));
        let status = daysLeft >= 0 ? `المتبقي حسابيًا نحو ${daysLeft} يومًا حتى الموعد المتوقع.` : `مرّ ${Math.abs(daysLeft)} يومًا على الموعد المتوقع؛ تواصلي مع الطبيبة لتقييم الحالة وتحديد الخطوة المناسبة.`;
        if (weeks > 42) status = 'يتجاوز العمر المحسوب 42 أسبوعًا؛ يلزم التواصل مع الطبيبة/خدمة الولادة فورًا لتقييم الحالة.';
        $('#calcResult').innerHTML = `
          <strong style="color:var(--wine);font-size:14px">نتيجة تقديرية للحمل</strong>
          <div class="result-grid">
            <div class="result-metric"><strong>${weeks}</strong><span>أسبوعًا مكتملًا</span></div>
            <div class="result-metric"><strong>${days}</strong><span>يوم إضافي</span></div>
            <div class="result-metric"><strong>${escapeHTML(trimester)}</strong><span>مرحلة الحمل</span></div>
          </div>
          <div style="display:flex;justify-content:space-between;gap:10px;font-size:11px;color:#735266"><span>موعد الولادة المتوقع</span><strong style="color:var(--wine)">${escapeHTML(formatDate(dueDate))}</strong></div>
          <div class="progress-track" aria-label="مؤشر تقديري لمدة الحمل"><div class="progress-fill" style="width:${progress}%"></div></div>
          <p class="result-note">${escapeHTML(status)}</p>
          <p class="result-note">طريقة الحساب: ${escapeHTML(method)}. قد يختلف التقدير عن العمر والموعد المعتمدين بعد تقييم السونار.</p>`;
        $('#calcResult').classList.add('show');
      }

      $('#lmpForm').addEventListener('submit', event => {
        event.preventDefault();
        const lmp = parseDate($('#lmpDate').value);
        const asOf = parseDate($('#asOfDate').value);
        const cycle = Number($('#cycleLength').value);
        if (!lmp || !asOf || !Number.isFinite(cycle) || cycle < 20 || cycle > 45) return;
        const elapsed = dayDiff(lmp, asOf);
        if (elapsed < 0 || elapsed > 320) {
          $('#calcResult').innerHTML = '<strong style="color:#9d283b">راجعي البيانات المدخلة</strong><p class="result-note">تاريخ آخر دورة يجب ألا يكون بعد تاريخ الحساب، كما أن الحساب لا يغطي الفترات الأبعد من 320 يومًا.</p>';
          $('#calcResult').classList.add('show'); return;
        }
        const due = addDays(lmp, 280 + (cycle - 28));
        showResult({weeks:Math.floor(elapsed/7),days:elapsed%7,dueDate:due,daysLeft:dayDiff(asOf,due),method:'أول يوم من آخر دورة مع تعديل تقدير موعد الولادة وفق طول الدورة',elapsedDays:elapsed});
      });

      $('#scanForm').addEventListener('submit', event => {
        event.preventDefault();
        const scanDate = parseDate($('#scanDate').value);
        const asOf = parseDate($('#scanAsOfDate').value);
        const weeksAtScan = Number($('#scanWeeks').value);
        const daysAtScan = Number($('#scanDays').value);
        if (!scanDate || !asOf || !Number.isInteger(weeksAtScan) || !Number.isInteger(daysAtScan) || weeksAtScan < 0 || weeksAtScan > 42 || daysAtScan < 0 || daysAtScan > 6) return;
        const diff = dayDiff(scanDate, asOf);
        const totalDays = weeksAtScan * 7 + daysAtScan + diff;
        if (diff < 0 || totalDays < 0 || totalDays > 320) {
          $('#calcResult').innerHTML = '<strong style="color:#9d283b">راجعي البيانات المدخلة</strong><p class="result-note">يجب أن يكون تاريخ الحساب في يوم السونار أو بعده، وأن تكون القيم ضمن الحدود الموضحة.</p>';
          $('#calcResult').classList.add('show'); return;
        }
        const estimatedDue = addDays(scanDate, 280 - (weeksAtScan * 7 + daysAtScan));
        showResult({weeks:Math.floor(totalDays/7),days:totalDays%7,dueDate:estimatedDue,daysLeft:dayDiff(asOf,estimatedDue),method:'عمر الحمل المُسجل في السونار وتاريخ إجرائه',elapsedDays:totalDays});
      });

      // Sonogram-style information carousel
      const sonoSlides = [
        {title:'متابعة نمو الجنين',text:'تساعد فحوص السونار الطبيب على تقييم نمو الجنين ومتابعة تطوره، وربط النتائج بعمر الحمل والتاريخ الطبي.'},
        {title:'وضع الجنين والمشيمة',text:'قد يوضح التصوير وضع الجنين وموقع المشيمة، وتُفسر النتائج وفق توقيت الفحص وما تقتضيه الحالة.'},
        {title:'السائل الأمنيوسي والتقييم',text:'يمكن أن يدخل تقدير كمية السائل الأمنيوسي ضمن التقييم الطبي، إلى جانب عناصر أخرى يحددها الطبيب.'}
      ];
      let sonoIndex = 0;
      const paintSono = () => {
        const slide = sonoSlides[sonoIndex];
        $('#sonoTitle').textContent = slide.title;
        $('#sonoText').textContent = slide.text;
        $('#sonoCounter').textContent = `${String(sonoIndex+1).padStart(2,'0')} — ${String(sonoSlides.length).padStart(2,'0')}`;
        $$('#sonoDots button').forEach((dot,i) => dot.classList.toggle('active', i === sonoIndex));
      };
      const moveSono = step => { sonoIndex = (sonoIndex + step + sonoSlides.length) % sonoSlides.length; paintSono(); };
      $('#sonoPrev').addEventListener('click', () => moveSono(-1));
      $('#sonoNext').addEventListener('click', () => moveSono(1));
      $$('#sonoDots button').forEach((dot,i) => dot.addEventListener('click', () => { sonoIndex = i; paintSono(); }));
      let sonoTimer = setInterval(() => moveSono(1), 6500);
      $('#ultrasound').addEventListener('mouseenter', () => clearInterval(sonoTimer));
      $('#ultrasound').addEventListener('mouseleave', () => { clearInterval(sonoTimer); sonoTimer = setInterval(() => moveSono(1), 6500); });

      // سلايدر مراحل تكوّن الجنين: رسومات SVG تعليمية متدرجة، وليست صور فحص حقيقية.
      const fetalStages = [
        {weeks:'3–5',title:'الإخصاب والانغراس والبدايات الخلوية',trimester:'البدايات الأولى',text:'يحدث الإخصاب وتتكون اللاقحة، ثم تنقسم الخلايا في طريقها إلى الرحم. تتكون الكيسة الأريمية ويبدأ انغراسها في بطانة الرحم، ثم تظهر البدايات الأولى للأنبوبة العصبية والبنية القلبية.',tag:'تأسيس البدايات'},
        {weeks:'6–8',title:'تشكّل البنية الأساسية',trimester:'الثلث الأول',text:'تظهر براعم الذراعين والساقين، وتتضح بدايات العينين والأذنين والفم. تتطور أجهزة الجسم الرئيسية، ويصبح الجنين في نهاية الأسبوع الثامن أقرب إلى الهيئة البشرية.',tag:'الأعضاء والأطراف'},
        {weeks:'9–12',title:'ملامح الجنين تتضح',trimester:'الثلث الأول',text:'يُطلق اسم الجنين على المرحلة بدءًا من الأسبوع التاسع. تتضح ملامح الوجه والأطراف، وتوجد البنى الرئيسية للأعضاء والعظام والعضلات، وتواصل النضج.',tag:'نمو سريع وتمايز'},
        {weeks:'13–16',title:'الحركة والتناسق الأولي',trimester:'الثلث الثاني',text:'تزداد حركة الأطراف ويستطيع الجنين تحريك الرأس وتقريب اليدين من الفم. تتطور ملامح الوجه والجلد، وتبدأ تفاصيل مثل بصمات الأصابع في التكوّن.',tag:'حركة وتفاصيل'},
        {weeks:'17–20',title:'حركات أكثر وضوحًا',trimester:'الثلث الثاني',text:'قد تبدأ الأم بالشعور بحركة الجنين خلال هذه الفترة، ويختلف توقيت الإحساس من حمل لآخر. يتطور السمع ودورات النوم واليقظة، وتظهر طبقة الحماية والوبر الجنيني.',tag:'الحركة والإحساس'},
        {weeks:'21–24',title:'استجابة للمؤثرات',trimester:'الثلث الثاني',text:'تصبح حركات الأطراف أكثر تنسيقًا، وقد يستجيب الجنين للأصوات والحركة. تتطور الجفون والرئتان والجهاز العصبي، لكن الرئتين لا تكونان ناضجتين بما يكفي للحياة خارج الرحم.',tag:'التناسق والنضج'},
        {weeks:'25–28',title:'نضج الحواس والجهاز العصبي',trimester:'الثلث الثالث',text:'تتزايد طبقات الدهون ويواصل الجهاز العصبي نضجه. قد يفتح الجنين عينيه ويرمش، وتبدأ الرئتان إنتاج مادة السرفاكتانت المهمة للتنفس بعد الولادة.',tag:'الحواس والاستعداد'},
        {weeks:'29–32',title:'نمو الدماغ وتراكم الوزن',trimester:'الثلث الثالث',text:'يتسارع نمو الدماغ وتتطور الاستجابة للمؤثرات الصوتية والبصرية. يزداد الوزن وتصبح البشرة أقل شفافية، مع استمرار نضج الرئتين وبعض الوظائف الحيوية.',tag:'نمو ونضج متواصل'},
        {weeks:'33–36',title:'الاستعداد للمرحلة الأخيرة',trimester:'الثلث الثالث',text:'يستمر نمو الدماغ والرئتين واكتساب الوزن، وتقل كمية الوبر الجنيني تدريجيًا. تتغير وضعية الجنين استعدادًا للولادة، وقد يصبح الرأس إلى أسفل.',tag:'الاستعداد للولادة'},
        {weeks:'37–40',title:'اكتمال الحمل والاستعداد للقاء',trimester:'نهاية الحمل',text:'يستمر اكتساب الدهون ونضج الأعضاء، ويكون كثير من الأجنة في وضع الرأس إلى أسفل استعدادًا للولادة. يظل موعد الولادة تقديريًا، وتُتابع الطبيبة وضع الأم والجنين.',tag:'المحطة الأخيرة'}
      ];
      const fetalViewport = $('#fetalStageViewport');
      const fetalTrack = $('#fetalStageTrack');
      const fetalDots = $('#fetalStageDots');
      let fetalIndex = 0;
      let fetalTimer = null;
      const fetalSVG = (index) => {
        const gid = `fetalBodyGradient${index}`;
        if (index === 0) {
          return `<svg class="fetal-art" viewBox="0 0 220 220" role="img" aria-label="رسم توضيحي للبدايات الخلوية">
            <defs><radialGradient id="${gid}" cx="32%" cy="25%"><stop stop-color="#fff"/><stop offset=".48" stop-color="#f6cbdc"/><stop offset="1" stop-color="#bd5d87"/></radialGradient></defs>
            <circle cx="110" cy="108" r="62" fill="none" stroke="#fff" stroke-width="4" opacity=".65"/><circle cx="110" cy="108" r="51" fill="url(#${gid})" stroke="#fff" stroke-width="2"/>
            <g fill="#fff" opacity=".88"><circle cx="91" cy="82" r="10"/><circle cx="113" cy="78" r="11"/><circle cx="132" cy="92" r="10"/><circle cx="83" cy="106" r="11"/><circle cx="106" cy="104" r="12"/><circle cx="129" cy="116" r="11"/><circle cx="95" cy="130" r="10"/><circle cx="116" cy="137" r="9"/></g><circle cx="110" cy="108" r="78" fill="none" stroke="#fef5f8" stroke-dasharray="3 8" stroke-width="2" opacity=".8"/>
          </svg>`;
        }
        const scales=[.48,.57,.65,.72,.79,.85,.91,.97,1.03];
        const scale=scales[index-1] || 1;
        if (index === 1) {
          return `<svg class="fetal-art" viewBox="0 0 220 220" role="img" aria-label="رسم توضيحي للجنين في الأسابيع السادسة إلى الثامنة">
            <defs><linearGradient id="${gid}" x1=".1" y1=".1" x2=".9" y2=".9"><stop stop-color="#fff4f8"/><stop offset=".5" stop-color="#eaa7c2"/><stop offset="1" stop-color="#9e3b68"/></linearGradient></defs>
            <g transform="translate(110 110) scale(.72) translate(-110 -110)"><path d="M108 54c-27-3-46 16-43 43 2 19 18 29 34 33-4 18 4 35 23 41 18 6 38-3 43-21 5-18-8-30-25-36 14-12 17-30 6-45-9-12-22-16-38-15Z" fill="url(#${gid})" stroke="#fff" stroke-width="4"/><path d="M133 139c22 10 28 26 15 37-8 7-19 6-28 1" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M85 126c-12 13-12 23-3 29" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="93" cy="77" r="4" fill="#87415f"/><path d="M79 94c10 7 20 7 29 2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>
          </svg>`;
        }
        return `<svg class="fetal-art" viewBox="0 0 220 220" role="img" aria-label="رسم توضيحي لنمو الجنين في الأسابيع ${index===2?'التاسع إلى الثاني عشر':fetalStages[index].weeks}">
          <defs>
            <linearGradient id="${gid}" x1=".12" y1=".1" x2=".9" y2=".95"><stop stop-color="#fff9fb"/><stop offset=".35" stop-color="#f7c7d9"/><stop offset=".73" stop-color="#d982a6"/><stop offset="1" stop-color="#96375f"/></linearGradient>
            <radialGradient id="fetalHead${index}" cx="30%" cy="24%"><stop stop-color="#fff"/><stop offset=".55" stop-color="#f6c7d9"/><stop offset="1" stop-color="#c36b91"/></radialGradient>
          </defs>
          <ellipse cx="112" cy="188" rx="51" ry="9" fill="#8f174b" opacity=".13"/>
          <g transform="translate(110 112) scale(${scale}) translate(-110 -112)">
            <path d="M116 73c24 1 39 17 38 39-1 15-12 25-23 31 17 7 25 20 22 32-4 16-19 23-35 18-19-6-26-20-22-35 2-9 8-16 16-21-17-7-28-19-29-35-1-17 12-30 33-29Z" fill="url(#${gid})" stroke="#fff" stroke-width="3.2"/>
            <circle cx="105" cy="61" r="31" fill="url(#fetalHead${index})" stroke="#fff" stroke-width="3"/>
            <path d="M128 108c13-10 27-5 30 6 2 9-5 17-15 20M107 143c-12 8-18 20-10 30 6 8 17 10 26 5M99 119c-11 5-19 15-15 24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
            <path d="M92 89c-8 2-13 8-14 15M118 52c7 1 12 5 15 11" fill="none" stroke="#a04c70" stroke-width="2.5" stroke-linecap="round" opacity=".52"/>
            <circle cx="96" cy="58" r="3" fill="#71344f"/><path d="M82 73c7 5 14 6 21 2" fill="none" stroke="#a04c70" stroke-width="2" stroke-linecap="round" opacity=".6"/>
            <path d="M150 157c13 0 20 10 17 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".78"/>
          </g>
          <path d="M52 57c17-25 42-37 68-35M157 174c-18 18-43 26-68 22" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 7" opacity=".55"/>
        </svg>`;
      };
      fetalTrack.innerHTML = fetalStages.map((stage,index) => ({stage,index})).reverse().map(({stage,index}) => `
        <article class="fetal-stage-card" data-fetal-index="${index}">
          <div class="fetal-card-top"><span class="fetal-week-pill">الأسبوع ${stage.weeks}</span><span class="fetal-stage-no">STAGE ${String(index+1).padStart(2,'0')}</span></div>
          <div class="fetal-art-shell">${fetalSVG(index)}</div>
          <h4>${escapeHTML(stage.title)}</h4>
          <p>${escapeHTML(stage.text)}</p>
          <div class="fetal-card-tag"><svg class="icon"><use href="#i-heart"/></svg>${escapeHTML(stage.tag)}</div>
        </article>`).join('');
      fetalDots.innerHTML = fetalStages.map((stage,index) => `<button type="button" data-fetal-dot="${index}" aria-label="الانتقال إلى المرحلة ${index+1}"></button>`).join('');
      function paintFetalStage() {
        const cards = $$('.fetal-stage-card',fetalTrack);
        const active = cards.find(card => Number(card.dataset.fetalIndex) === fetalIndex);
        if (!active) return;
        cards.forEach(card => {
          const index = Number(card.dataset.fetalIndex);
          card.classList.toggle('is-active',index===fetalIndex);
          card.classList.toggle('is-left',index===fetalIndex+1);
          card.classList.toggle('is-right',index===fetalIndex-1);
        });
        const x=(fetalViewport.clientWidth-active.offsetWidth)/2-active.offsetLeft;
        fetalTrack.style.transform=`translate3d(${x}px,0,0)`;
        $('#fetalStageCounter').textContent=`المرحلة ${fetalIndex+1} من ${fetalStages.length} • الأسبوع ${fetalStages[fetalIndex].weeks}`;
        $('#fetalTrimesterLabel').textContent=fetalStages[fetalIndex].trimester;
        $('#fetalProgressFill').style.width=`${(fetalIndex/(fetalStages.length-1))*100}%`;
        $$('[data-fetal-dot]',fetalDots).forEach(dot=>dot.classList.toggle('active',Number(dot.dataset.fetalDot)===fetalIndex));
      }
      const moveFetalStage = step => { fetalIndex=(fetalIndex+step+fetalStages.length)%fetalStages.length; paintFetalStage(); };
      $('#fetalPrev').addEventListener('click',()=>moveFetalStage(-1));
      $('#fetalNext').addEventListener('click',()=>moveFetalStage(1));
      fetalDots.addEventListener('click',event=>{const dot=event.target.closest('[data-fetal-dot]');if(!dot)return;fetalIndex=Number(dot.dataset.fetalDot);paintFetalStage();});
      let fetalPointerX=null;
      fetalViewport.addEventListener('pointerdown',event=>{fetalPointerX=event.clientX;});
      fetalViewport.addEventListener('pointerup',event=>{if(fetalPointerX===null)return;const delta=event.clientX-fetalPointerX;fetalPointerX=null;if(Math.abs(delta)>48)moveFetalStage(delta>0?-1:1);});
      const pauseFetalTimer=()=>window.clearInterval(fetalTimer);
      const resumeFetalTimer=()=>{pauseFetalTimer();if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)fetalTimer=window.setInterval(()=>moveFetalStage(1),8500);};
      $('#fetalJourney').addEventListener('mouseenter',pauseFetalTimer);
      $('#fetalJourney').addEventListener('mouseleave',resumeFetalTimer);
      $('#fetalJourney').addEventListener('focusin',pauseFetalTimer);
      $('#fetalJourney').addEventListener('focusout',resumeFetalTimer);
      window.addEventListener('resize',paintFetalStage);
      paintFetalStage();resumeFetalTimer();

      // شهادات المراجعات التي زوّدنا بها صاحب الموقع، دون أسماء أو بيانات تعريفية.
      const patientTestimonials = [
        {
          title:'الاستماع والطمأنينة خلال متابعة الحمل',
          text:'كنتُ أدخل عيادة الطبيبة وفي داخلي عشرات الأسئلة ومخاوف لا أستطيع أحيانًا التعبير عنها. لكن أكثر ما كان يريحني هو أسلوب التعامل الهادئ، والاستماع إلى كل ما يشغلني، وشرح الأمور الطبية بطريقة تجعلني أفهم حالتي وأشعر بالاطمئنان. لم تكن الرحلة مجرد متابعة حمل، بل كانت رحلة احتجت فيها إلى من يسمعني ويقدر خوفي. وأجمل ما بقي في ذاكرتي هو الاحترام والرقة والاهتمام بالتفاصيل.',
          category:'متابعة الحمل'
        },
        {
          title:'الاحترام والرقة والاهتمام بالتفاصيل',
          text:'يوم الولادة من الأيام التي لا يمكن أن تنساها أي امرأة. بين الانتظار والدعاء والقلق، تكون النفس في أشد احتياجها إلى الطمأنينة. وما يجعل التجربة أجمل هو أن تجد من يتعامل معها باحترام وهدوء، ويشرح لها ما يحدث، ويجعلها تشعر أنها ليست وحدها.',
          category:'تجربة الولادة'
        },
        {
          title:'الخصوصية والإجابة عن كل سؤال',
          text:'أكثر ما أقدره في الطبيبة هو أن تشعرني أن خصوصيتي محل احترام، وأن أسئلتي مهما كانت بسيطة تستحق الإجابة. فالمرأة في تخصص النساء والتوليد تحتاج إلى طبيبة تجمع بين المعرفة والاحترام والذوق في التعامل.',
          category:'الخصوصية والتواصل'
        },
        {
          title:'الكلمة الطيبة والشرح الواضح',
          text:'إن الكلمة الطيبة والشرح الواضح والاهتمام بالنظافة والخصوصية تفاصيل قد تبدو صغيرة، لكنها تصنع فرقًا كبيرًا في نفس المريضة.',
          category:'العناية والاهتمام'
        },
        {
          title:'الوقوف بجوار الأم في الأيام الصعبة',
          text:'قد ننسى تفاصيل كثيرة من أيام الحمل، لكننا لا ننسى من وقف بجوارنا في الأيام الصعبة. فالطبيبة التي تمنح الأم وقتًا للاستماع، وتتعامل معها برفق، وتضع سلامتها وسلامة طفلها في مقدمة الاهتمام، تترك أثرًا طيبًا لا تمحوه السنوات.',
          category:'رحلة الأمومة'
        }
      ];
      let reviewIndex=0;
      const reviewItems=patientTestimonials;
      const reviewTrack=$('#reviewSlides');
      const reviewViewport=$('#reviewViewport');
      const reviewDots=$('#reviewDots');
      reviewTrack.innerHTML=reviewItems.map((item,index)=>({item,index})).reverse().map(({item,index})=>`
        <article class="review-slide" data-review-index="${index}">
          <div class="review-slide-top"><span class="review-avatar"><svg class="icon"><use href="#i-heart"/></svg></span><span class="review-template-badge">شهادة مشاركة دون اسم</span></div>
          <strong>${escapeHTML(item.title||item.name||'تجربة مراجعة')}</strong>
          <p>${escapeHTML(item.text||'')}</p>
          <div class="review-slide-foot"><span>${escapeHTML(item.category||'تجربة مراجعة')}</span><span>تجربة مشاركة</span></div>
        </article>`).join('');
      reviewDots.innerHTML=reviewItems.map((item,index)=>`<button type="button" data-review-dot="${index}" aria-label="الانتقال إلى بطاقة ${index+1}"></button>`).join('');
      function paintReview(){
        const cards=$$('.review-slide',reviewTrack);
        const active=cards.find(card=>Number(card.dataset.reviewIndex)===reviewIndex);
        if(!active)return;
        cards.forEach(card=>{const i=Number(card.dataset.reviewIndex);card.classList.toggle('is-active',i===reviewIndex);card.classList.toggle('is-left',i===reviewIndex+1);card.classList.toggle('is-right',i===reviewIndex-1);});
        const x=(reviewViewport.clientWidth-active.offsetWidth)/2-active.offsetLeft;
        reviewTrack.style.transform=`translate3d(${x}px,0,0)`;
        $('#reviewMessage').textContent='كلمات من تجارب المراجعات، تسلط الضوء على الاستماع والاحترام والشرح الواضح والاهتمام بالتفاصيل.';
        $('#reviewPrev').disabled=reviewItems.length<2;$('#reviewNext').disabled=reviewItems.length<2;
        $$('[data-review-dot]',reviewDots).forEach(dot=>dot.classList.toggle('active',Number(dot.dataset.reviewDot)===reviewIndex));
      }
      const moveReview=step=>{reviewIndex=(reviewIndex+step+reviewItems.length)%reviewItems.length;paintReview();};
      $('#reviewPrev').addEventListener('click',()=>moveReview(-1));
      $('#reviewNext').addEventListener('click',()=>moveReview(1));
      reviewDots.addEventListener('click',event=>{const dot=event.target.closest('[data-review-dot]');if(!dot)return;reviewIndex=Number(dot.dataset.reviewDot);paintReview();});
      let reviewPointerX=null;
      reviewViewport.addEventListener('pointerdown',event=>{reviewPointerX=event.clientX;});
      reviewViewport.addEventListener('pointerup',event=>{if(reviewPointerX===null)return;const delta=event.clientX-reviewPointerX;reviewPointerX=null;if(Math.abs(delta)>45)moveReview(delta>0?-1:1);});
      window.addEventListener('resize',paintReview);
      paintReview();

      // البحث داخل الأسئلة الطبية مع إبقاء مجموعات المراحل واضحة.
      const faqSearch = $('#faqSearch');
      faqSearch?.addEventListener('input', () => {
        const term = faqSearch.value.trim().toLocaleLowerCase('ar');
        let visibleCount = 0;
        $$('#pregnancyFaqList .faq-group').forEach(group => {
          let groupCount = 0;
          $$('.faq-item', group).forEach(item => {
            const matched = !term || item.textContent.toLocaleLowerCase('ar').includes(term);
            item.hidden = !matched;
            if (matched) groupCount++;
          });
          group.hidden = groupCount === 0;
          visibleCount += groupCount;
        });
        const empty = $('#faqEmpty'); if (empty) empty.hidden = visibleCount !== 0;
      });

      // FAQ accordion
      $$('.faq-question').forEach(button => button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const willOpen = !item.classList.contains('open');
        $$('.faq-item').forEach(other => { other.classList.remove('open'); $('.faq-question',other).setAttribute('aria-expanded','false'); $('.faq-answer',other).style.maxHeight = null; });
        if (willOpen) { item.classList.add('open'); button.setAttribute('aria-expanded','true'); const answer = $('.faq-answer',item); answer.style.maxHeight = answer.scrollHeight + 'px'; }
      }));

      // Share links use sharing endpoints, not unofficial doctor social profiles.
      const pageUrl = encodeURIComponent(window.location.href.startsWith('file:') ? ARTICLE_URL : window.location.href);
      const shareText = encodeURIComponent('الدكتورة أسماء مصطفى رشاد – النساء والتوليد وطب الجنين');
      $('#shareFacebook').href = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
      $('#shareX').href = `https://twitter.com/intent/tweet?url=${pageUrl}&text=${shareText}`;
      $('#shareTelegram').href = `https://t.me/share/url?url=${pageUrl}&text=${shareText}`;
      $('#shareWhatsApp').href = `https://wa.me/?text=${shareText}%20${pageUrl}`;
      ['shareFacebook','shareX','shareTelegram','shareWhatsApp'].forEach(id => { const a = document.getElementById(id); a.target='_blank'; a.rel='noopener'; });
      const toast = $('#toast');
      $('#copyPage').addEventListener('click', async event => {
        event.preventDefault();
        const value = window.location.href.startsWith('file:') ? ARTICLE_URL : window.location.href;
        try { await navigator.clipboard.writeText(value); toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }
        catch { toast.textContent = 'انسخي رابط الصفحة من شريط العنوان'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600); }
      });

      // Gentle reveal effect
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.12});
        $$('.reveal').forEach(el => observer.observe(el));
      } else $$('.reveal').forEach(el => el.classList.add('visible'));
      $('#yearNow').textContent = new Date().getFullYear();
    })();
