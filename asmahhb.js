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
  </script>

  <script>
  (() => {
    'use strict';
    const forumBase = 'https://nawasa-elbahr.yoo7.com';
    const whatsappDoctor = '201021474053';
    const $ = (selector, root=document) => root.querySelector(selector);
    const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
    const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const plain = value => { const box=document.createElement('div'); box.innerHTML=String(value||''); return (box.textContent||'').replace(/\s+/g,' ').trim(); };
    const safeURL = value => { try { const u=new URL(value,forumBase); return ['http:','https:'].includes(u.protocol)?u.href:forumBase+'/forum'; } catch { return forumBase+'/forum'; } };
    // بوصلة أقسام الصفحة: تحسب التقدم من موضع خط القراءة أسفل الهيدر داخل القسم الفعلي.
    const pageSections=$$('main section[id]');
    const currentSectionName=$('#currentSectionName');
    const sectionPrev=$('#sectionPrev'),sectionNext=$('#sectionNext'),sectionTop=$('#sectionTop');
    const sectionProgressRing=$('#sectionProgressRing');
    const sectionProgressValue=$('#sectionProgressValue');
    const sectionProgressBar=$('#sectionProgressBar');
    const siteHeader=$('.site-header');
    let activePageSection=0;
    let sectionProgressTick=0;

    const labelForSection=section=>{
      const heading=section?.querySelector('.section-head h2, .hero-copy h1, h2, h1');
      return (heading?.textContent||section?.id||'قسم الصفحة').replace(/\s+/g,' ').trim().slice(0,58);
    };
    const getReadingPosition=()=>{
      const headerBottom=siteHeader ? Math.max(0,siteHeader.getBoundingClientRect().bottom) : 82;
      // خط القراءة يمر مباشرة أسفل الهيدر الثابت، لذلك يرتبط موضع النسبة بمكان القسم الحقيقي.
      return window.scrollY + headerBottom + 18;
    };
    const getSectionDocumentBounds=section=>{
      const rect=section.getBoundingClientRect();
      const top=window.scrollY+rect.top;
      const height=Math.max(1,Math.max(rect.height,section.scrollHeight||0));
      return {top,bottom:top+height,height};
    };
    const paintSectionNavigator=()=>{
      if(!pageSections.length)return;
      const readingPosition=getReadingPosition();
      let nextIndex=0;
      for(let i=0;i<pageSections.length;i++){
        const bounds=getSectionDocumentBounds(pageSections[i]);
        if(readingPosition>=bounds.top) nextIndex=i;
        else break;
      }
      activePageSection=Math.max(0,Math.min(pageSections.length-1,nextIndex));
      const active=pageSections[activePageSection];
      const bounds=getSectionDocumentBounds(active);
      const progress=Math.max(0,Math.min(100,Math.round(((readingPosition-bounds.top)/bounds.height)*100)));

      if(currentSectionName)currentSectionName.textContent=labelForSection(active);
      if(sectionPrev)sectionPrev.disabled=activePageSection<=0;
      if(sectionNext)sectionNext.disabled=activePageSection>=pageSections.length-1;
      $$('#navLinks a').forEach(link=>{
        const isActive=link.getAttribute('href')==='#'+active.id;
        if(isActive)link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
      if(sectionProgressRing){
        sectionProgressRing.style.setProperty('--section-progress',progress+'%');
        sectionProgressRing.setAttribute('aria-label','التقدم داخل قسم '+labelForSection(active)+': '+progress+'٪');
        sectionProgressRing.setAttribute('aria-valuenow',String(progress));
      }
      if(sectionProgressValue)sectionProgressValue.textContent=progress+'%';
      if(sectionProgressBar)sectionProgressBar.style.width=progress+'%';
    };
    const scheduleSectionPaint=()=>{
      if(sectionProgressTick)return;
      sectionProgressTick=requestAnimationFrame(()=>{
        sectionProgressTick=0;
        paintSectionNavigator();
      });
    };
    const movePageSection=step=>{
      if(!pageSections.length)return;
      // حدّث القسم من موقع التمرير قبل احتساب السابق أو التالي.
      paintSectionNavigator();
      const targetIndex=Math.max(0,Math.min(pageSections.length-1,activePageSection+step));
      const target=pageSections[targetIndex];
      if(!target)return;
      const headerBottom=siteHeader ? Math.max(0,siteHeader.getBoundingClientRect().bottom) : 82;
      const targetTop=window.scrollY+target.getBoundingClientRect().top-headerBottom-18;
      window.scrollTo({top:Math.max(0,targetTop),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
      activePageSection=targetIndex;
      if(currentSectionName)currentSectionName.textContent=labelForSection(target);
      if(sectionPrev)sectionPrev.disabled=activePageSection<=0;
      if(sectionNext)sectionNext.disabled=activePageSection>=pageSections.length-1;
      scheduleSectionPaint();
    };
    sectionPrev?.addEventListener('click',()=>movePageSection(-1));
    sectionNext?.addEventListener('click',()=>movePageSection(1));
    sectionTop?.addEventListener('click',()=>{
      const first=pageSections[0];
      if(first){
        const headerBottom=siteHeader ? Math.max(0,siteHeader.getBoundingClientRect().bottom) : 82;
        const top=window.scrollY+first.getBoundingClientRect().top-headerBottom-18;
        window.scrollTo({top:Math.max(0,top),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
      }else window.scrollTo({top:0,behavior:'smooth'});
      activePageSection=0;
      scheduleSectionPaint();
    });
    window.addEventListener('scroll',scheduleSectionPaint,{passive:true});
    window.addEventListener('resize',scheduleSectionPaint,{passive:true});
    window.addEventListener('hashchange',scheduleSectionPaint);
    if('ResizeObserver' in window && pageSections.length){
      const sectionResizeObserver=new ResizeObserver(scheduleSectionPaint);
      pageSections.forEach(section=>sectionResizeObserver.observe(section));
    }
    paintSectionNavigator();

    // إظهار/إخفاء بوصلة التصفح مع إبقاء زر صغير لإعادتها.
    const sectionNavigatorShell=$('#sectionNavigator');
    const sectionNavigatorToggle=$('#sectionNavigatorToggle');
    const setSectionNavigatorCollapsed=collapsed=>{
      if(!sectionNavigatorShell||!sectionNavigatorToggle)return;
      sectionNavigatorShell.classList.toggle('is-collapsed',collapsed);
      sectionNavigatorToggle.setAttribute('aria-expanded',String(!collapsed));
      const label=collapsed?'إظهار المؤشر':'إخفاء المؤشر';
      const action=collapsed?'إظهار مؤشر تحريك الصفحة':'إخفاء مؤشر تحريك الصفحة';
      sectionNavigatorToggle.setAttribute('aria-label',action);
      sectionNavigatorToggle.title=action;
      sectionNavigatorToggle.innerHTML=collapsed
        ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><span>'+label+'</span>'
        : '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3 21 21"/><path d="M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg><span>'+label+'</span>';
    };
    sectionNavigatorToggle?.addEventListener('click',()=>{
      const collapsed=!sectionNavigatorShell.classList.contains('is-collapsed');
      setSectionNavigatorCollapsed(collapsed);
    });

    const extraModalIds = ['forumCategoryModal','forumTopicModal','forumCategorySearchModal','forumSearchModal','prescriptionModal','doctorFacebookModal'];
    const extraModalMotion = new WeakMap();
    function showExtraModal(id){
      const modal=document.getElementById(id);if(!modal)return;
      const prior=extraModalMotion.get(modal);if(prior?.timer)clearTimeout(prior.timer);
      const token=(prior?.token||0)+1;extraModalMotion.set(modal,{token,timer:null});
      modal.hidden=false;modal.setAttribute('aria-hidden','false');
      document.body.classList.add('modal-open');
      requestAnimationFrame(()=>{
        const current=extraModalMotion.get(modal);
        if(!current||current.token!==token||modal.hidden)return;
        modal.classList.add('show');
        modal.querySelector('[role="dialog"]')?.focus({preventScroll:true});
      });
    }
    function hideExtraModal(id){
      const modal=document.getElementById(id);if(!modal)return;
      const prior=extraModalMotion.get(modal);if(prior?.timer)clearTimeout(prior.timer);
      const token=(prior?.token||0)+1;modal.classList.remove('show');
      modal.setAttribute('aria-hidden','true');
      const timer=setTimeout(()=>{
        const current=extraModalMotion.get(modal);
        if(!current||current.token!==token||modal.classList.contains('show'))return;
        modal.hidden=true;
        if(id==='doctorFacebookModal'){
          const frame=document.getElementById('doctorFacebookFrame');
          if(frame)frame.src='about:blank';
        }
        if(!document.querySelector('.medical-modal.show'))document.body.classList.remove('modal-open');
        extraModalMotion.set(modal,{token,timer:null});
      },340);
      extraModalMotion.set(modal,{token,timer});
    }
    $$('[data-close-extra]').forEach(el=>el.addEventListener('click',()=>hideExtraModal(el.getAttribute('data-close-extra'))));
    // نافذة الحسابات: تحاول تضمين موجز فيسبوك وتوفر رابطًا مباشرًا عند منع التضمين.
    $$('[data-doctor-facebook]').forEach(button=>button.addEventListener('click',()=>{
      const profile=button.getAttribute('data-doctor-facebook');
      const title=button.getAttribute('data-doctor-facebook-title')||'حساب الدكتورة على فيسبوك';
      const frame=$('#doctorFacebookFrame'),external=$('#doctorFacebookExternal'),heading=$('#doctorFacebookTitle');
      if(!profile||!frame||!external)return;
      heading.textContent=title;
      external.href=profile;
      const embed='https://www.facebook.com/plugins/page.php?href='+encodeURIComponent(profile)+'&tabs=timeline&width=680&height=590&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true';
      frame.src=embed;
      showExtraModal('doctorFacebookModal');
    }));

    document.addEventListener('keydown',e=>{if(e.key==='Escape')extraModalIds.forEach(id=>{const m=document.getElementById(id);if(m?.classList.contains('show'))hideExtraModal(id);});});

    // بيانات الأقسام: كل رقم هو معرّف منتدى Forumotion الذي تُبنى منه تغذية RSS.
    const categoryGroups = [
      {name:'المنتديات العامة',icon:'💬',items:[[1,'المنتدى الإسلامي','☪️'],[11,'المنتدى العام','🌐'],[54,'قهوة المنتدى','☕'],[40,'فضفضة','💭'],[63,'فرشة جرايد','🗞️'],[65,'أ.ح.أ','📌']]},
      {name:'نوسا البحر وأهلها',icon:'🏡',items:[[16,'أخبار نوسا البحر','📰'],[10,'منتدى التعارف والإهداءات','🤝'],[27,'صور نوسا البحر','📷'],[32,'قضايا ومشاكل نوسا البحر','⚖️'],[29,'أبناؤنا في الخارج','✈️'],[31,'أعلام نوسا البحر','🏅'],[19,'منتدى الذكريات','🕰️']]},
      {name:'الثقافة والإبداع',icon:'📚',items:[[5,'منتدى الإبداع','✒️'],[6,'المنتدى السياسي','🏛️'],[17,'المنتدى العلمي','🔬'],[18,'ثقافة كاتم الصوت (مقالات)','📖'],[23,'المكتبة الشاملة','📚'],[28,'مرتفعات أو سوناتا الكلام','🎼'],[64,'فقاعات أو كوكب بحجم خيالنا','🪐']]},
      {name:'الفنون والسينما والموسيقى',icon:'🎭',items:[[2,'منتدى السينما','🎬'],[41,'أفلام الزمن الجميل','📽️'],[44,'منتدى المسرح','🎭'],[43,'منتدى الدراما الأجنبية','🌍'],[30,'منتدى الأفلام الوثائقية','🎞️'],[25,'برامج تلفزيونية ولقاءات','📺'],[24,'منتدى الدراما','🎭'],[33,'منتدى أفلام الكارتون','🐭'],[3,'منتدى الأغاني والفيديو كليب','🎵'],[42,'منتدى الأغاني الدينية','🕌'],[58,'Lyrics كلمات الأغاني','🎤'],[62,'YouTube','▶️']]},
      {name:'الرياضة',icon:'⚽',items:[[15,'منتدى الساحرة المستديرة','⚽'],[7,'منتدى المصارعة الحرة','🤼']]},
      {name:'الكمبيوتر والتقنية',icon:'💻',items:[[4,'منتدى الكمبيوتر وبرامجه','💻'],[47,'منتدى القراصنة','🛡️'],[12,'منتدى الألعاب','🎮'],[69,'لغات الكمبيوتر والبرمجة','⌨️']]},
      {name:'عالم المرأة والأسرة',icon:'🌷',items:[[55,'هو وهي','💞'],[53,'عالم آدم','👔'],[56,'عالمها الخاص','🌷'],[57,'آه يا قلبي','💗']]},
      {name:'أقسام متنوعة',icon:'🧩',items:[[61,'الألعاب الكتابية','🧩'],[60,'ما وراء الطبيعة','🌙'],[59,'جراج نوسا البحر – السيارات','🚗'],[68,'منتدى الصيانة المنزلية','🧰'],[14,'منتدى الديكور المنزلي','🛋️'],[13,'منتدى الطبخ والطهي','🍲'],[22,'المنتدى الطبي','🩺'],[8,'منتدى الكوميديا','😂'],[9,'منتدى الأبراج','♈'],[45,'منتدى الستالايت','📡']]},
      {name:'الصور والتصميم',icon:'🖼️',items:[[34,'منتدى الصور والفوتوشوب والجرافكس','🎨'],[36,'منتدى الصور الإسلامية','🕌'],[35,'منتدى صور الحب','💝'],[37,'منتدى الصور التاريخية','🏺'],[38,'منتدى الصور المضحكة والكاريكاتير','😄']]},
      {name:'الجوال والاتصالات',icon:'📱',items:[[39,'أدب جوال','📜'],[20,'منتدى برامج الجوال','📱'],[21,'رسائل ونغمات وثيمات للجوال','🔔']]},
      {name:'التعليم والمراحل الدراسية',icon:'🎓',items:[[46,'المنتدى التعليمي','🎓'],[50,'المرحلة الابتدائية','✏️'],[51,'المرحلة الإعدادية','📐'],[52,'المرحلة الثانوية','🧪']]},
      {name:'خدمات المنتدى',icon:'🛠️',items:[[26,'منتدى الشكاوى والاقتراحات','🛠️'],[48,'منتدى الإعلانات','📢']]}
    ];
    const forumCategoryGroups=$('#forumCategoryGroups');
    let categoryFlat=[];
    function renderCategoryGroups(){
      categoryFlat=categoryGroups.flatMap(group=>group.items.map(item=>({id:item[0],name:item[1],icon:item[2],group:group.name})));
      forumCategoryGroups.innerHTML=categoryGroups.map(group=>`<section class="forum-category-group" data-category-group="${escapeHTML(group.name)}"><h3><span>${group.icon}</span>${escapeHTML(group.name)}</h3><div class="forum-category-grid">${group.items.map(([id,name,icon])=>`<button class="forum-category-card" type="button" data-forum-id="${id}" data-forum-name="${escapeHTML(name)}"><span class="forum-category-icon">${icon}</span><span><strong>${escapeHTML(name)}</strong><small>RSS / F${id}</small></span></button>`).join('')}</div></section>`).join('');
    }
    renderCategoryGroups();
    function filterCategories(q){const query=q.trim().toLocaleLowerCase('ar');$$('.forum-category-group',forumCategoryGroups).forEach(group=>{let visible=0;$$('.forum-category-card',group).forEach(card=>{const hit=!query||card.textContent.toLocaleLowerCase('ar').includes(query);card.hidden=!hit;if(hit)visible++;});group.hidden=visible===0;});}
    const forumCategorySearchModalBody=$('#forumCategorySearchModalBody');
    const forumCategorySearchModalTitle=$('#forumCategorySearchModalTitle');
    let categorySearchSequence=0,categorySearchItems=[];
    function normalizeForumText(value){return String(value||'').toLocaleLowerCase('ar').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[ًٌٍَُِّْـ]/g,'').replace(/\s+/g,' ').trim();}
    function categorySearchDirectURL(query){return `${forumBase}/search?mode=searchbox&search_keywords=${encodeURIComponent(query)}&show_results=topics`;}
    function renderCategoryTopicResults(items,query,networkFailed=false){
      categorySearchItems=items;
      if(!forumCategorySearchModalBody)return;
      const directSearch=categorySearchDirectURL(query);
      const directLink=`<a class="forum-search-direct" href="${directSearch}" target="_blank" rel="noopener noreferrer">فتح نتائج البحث الأصلية في منتدى نوسا البحر عن «${escapeHTML(query)}» ↗</a>`;
      const intro=`<div class="forum-search-modal-intro"><span class="search-mark"><svg class="icon"><use href="#i-search"/></svg></span><span><strong>نتائج البحث عن: ${escapeHTML(query)}</strong>البحث في عناوين الموضوعات المتاحة داخل أقسام منتدى نوسا البحر.</span></div>`;
      if(!items.length){
        forumCategorySearchModalBody.innerHTML=`${intro}<div class="forum-category-search-empty"><strong>${networkFailed?'تعذّر استخراج النتائج تلقائيًا':'لم نعثر على موضوعات مطابقة في الموجز المتاح'}</strong>${networkFailed?'قد تمنع خدمة الوسيط قراءة صفحة نتائج المنتدى من المتصفح.':'قد تكون الموضوعات الأقدم غير موجودة في موجز RSS الحالي.'}<br/>يمكنكِ فتح محرك البحث الأصلي للمنتدى لعرض النتائج الكاملة.</div>${directLink}`;
        return;
      }
      forumCategorySearchModalBody.innerHTML=`${intro}<div class="forum-search-result-list">${items.map((item,index)=>`<article class="forum-feed-topic"><span class="forum-topic-icon">📄</span><span><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.category||'نتيجة من بحث المنتدى')} · ${escapeHTML(formatDate(item.date))}</small></span><button class="forum-topic-open" type="button" data-category-search-topic="${index}">قراءة الموضوع</button></article>`).join('')}</div>${directLink}`;
    }
    async function searchTopicsFromCategoryBox(query){
      const q=String(query||'').trim();
      if(q.length<2){
        showExtraModal('forumCategorySearchModal');
        forumCategorySearchModalTitle.textContent='البحث في أقسام منتدى نوسا البحر';
        forumCategorySearchModalBody.innerHTML='<div class="forum-category-search-empty"><strong>اكتبي كلمتين أو حرفين على الأقل</strong>ثم اضغطي زر «بحث الموضوعات» لعرض عناوين الموضوعات المطابقة.</div>';
        return;
      }
      const currentSequence=++categorySearchSequence;
      const forumSearch=categorySearchDirectURL(q);
      forumCategorySearchModalTitle.textContent=`نتائج البحث: ${q}`;
      forumCategorySearchModalBody.innerHTML=`<div class="forum-modal-loading"><b>جارٍ البحث عن «${escapeHTML(q)}»…</b>يتم فحص نتائج المنتدى وموجزات الأقسام التي سبق تحميلها.</div>`;
      showExtraModal('forumCategorySearchModal');

      const normalized=normalizeForumText(q);
      const local=[];
      categoryFlat.forEach(category=>{
        const feed=sectionFeedCache.get(category.id)||[];
        feed.forEach(item=>{
          const haystack=normalizeForumText(`${item.title||''} ${item.excerpt||''}`);
          if(haystack.includes(normalized))local.push({...item,category:category.name});
        });
      });

      let remote=[],remoteSearchFailed=false;
      const controller=new AbortController();
      const requestTimer=setTimeout(()=>controller.abort(),16000);
      try{
        const response=await fetch(`https://proxy.cors.dev/${forumSearch}`,{signal:controller.signal,cache:'no-store',headers:{'Accept':'text/html,application/xhtml+xml'}});
        if(!response.ok)throw new Error('forum search unavailable');
        const html=await response.text();
        const parsed=new DOMParser().parseFromString(html,'text/html');
        const anchors=Array.from(parsed.querySelectorAll('a.topictitle, a.topic-title, a[href*="/t"]'));
        const seen=new Set();
        anchors.forEach(anchor=>{
          const link=safeURL(anchor.getAttribute('href')||anchor.href);
          let path='';try{path=new URL(link).pathname;}catch(ignore){}
          const title=plain(anchor.getAttribute('title')||anchor.textContent||'');
          const key=path.toLowerCase();
          if(title.length<4||!/^\/t\d+/i.test(path)||seen.has(key))return;
          seen.add(key);
          const row=anchor.closest('tr,.topiclist dl,.row,.topic-row,.search-result')||anchor.parentElement;
          const rowText=plain(row?.textContent||'');
          const category=categoryFlat.find(c=>rowText.includes(c.name))?.name||'نتيجة بحث المنتدى';
          remote.push({title,link,date:'',author:'منتدى نوسا البحر',content:'',excerpt:'',category});
        });
      }catch(error){remoteSearchFailed=true;}
      finally{clearTimeout(requestTimer);}
      if(currentSequence!==categorySearchSequence)return;

      const merged=new Map();
      [...remote,...local].forEach(item=>{
        let key=item.link||item.title;
        try{key=new URL(item.link).pathname.toLowerCase();}catch(ignore){key=normalizeForumText(item.title);}
        if(!merged.has(key))merged.set(key,item);
      });
      const matching=Array.from(merged.values()).slice(0,40);
      renderCategoryTopicResults(matching,q,remoteSearchFailed);
    }
    const forumCategoryFilter=$('#forumCategoryFilter');
    const runCategorySearch=()=>searchTopicsFromCategoryBox(forumCategoryFilter?.value||'');
    forumCategoryFilter?.addEventListener('input',e=>{
      filterCategories(e.target.value);
      // عند البحث بعنوان موضوع لا نخفي الدليل كله إن لم يطابق الاسم أي قسم.
      if(!$$('.forum-category-card:not([hidden])',forumCategoryGroups).length)filterCategories('');
    });
    forumCategoryFilter?.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();runCategorySearch();}});
    $('#forumCategorySearchButton')?.addEventListener('click',runCategorySearch);
    forumCategorySearchModalBody?.addEventListener('click',event=>{
      const button=event.target.closest('[data-category-search-topic]');if(!button)return;
      const item=categorySearchItems[Number(button.dataset.categorySearchTopic)];
      if(item)openForumTopic(item,item.category||'بحث أقسام المنتدى');
    });
    $('#openForumDirectory')?.addEventListener('click',()=>{filterCategories('');$('#forumCategoryFilter').value='';document.querySelector('#forum-discovery').scrollIntoView({behavior:'smooth'});});

    async function fetchXmlFeed(url){
      const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),15000);
      try{
        const response=await fetch(`https://proxy.cors.dev/${url}`,{signal:controller.signal,cache:'no-store',headers:{'Accept':'application/rss+xml, application/atom+xml, application/xml, text/xml'}});
        if(!response.ok)throw new Error('RSS proxy '+response.status);
        const text=await response.text();const xml=new DOMParser().parseFromString(text,'text/xml');if(xml.querySelector('parsererror'))throw new Error('RSS parse error');
        const nodes=Array.from(xml.getElementsByTagName('item')).length?Array.from(xml.getElementsByTagName('item')):Array.from(xml.getElementsByTagName('entry'));
        const byName=(node,names)=>{for(const n of names){const el=Array.from(node.getElementsByTagName('*')).find(x=>(x.localName||x.nodeName.split(':').pop()).toLowerCase()===n.toLowerCase());if(el)return el;}return null;};
        return nodes.map(node=>{const link=byName(node,['link']);const title=byName(node,['title']);const desc=byName(node,['description','summary']);const content=byName(node,['encoded','content','description','summary']);const date=byName(node,['pubDate','published','updated']);const auth=byName(node,['creator','author']);return{title:plain(title?.textContent||'موضوع من المنتدى'),link:safeURL(link?.getAttribute('href')||link?.textContent||byName(node,['guid'])?.textContent||''),date:date?.textContent||'',author:plain(auth?.textContent||'منتدى نوسا البحر'),content:content?.textContent||desc?.textContent||'',excerpt:plain(desc?.textContent||content?.textContent||'').slice(0,420)};}).filter(x=>x.title&&x.link);
      }finally{clearTimeout(timer);}
    }
    async function fetchRss2Json(url){
      const response=await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`,{cache:'no-store'});if(!response.ok)throw new Error('RSS conversion failed');const json=await response.json();if(json.status!=='ok'||!Array.isArray(json.items))throw new Error(json.message||'RSS empty');return json.items.map(item=>({title:plain(item.title),link:safeURL(item.link||item.guid),date:item.pubDate||'',author:plain(item.author||item.creator||''),content:item.content||item.description||'',excerpt:plain(item.description||item.content||'').slice(0,420)})).filter(x=>x.title&&x.link);
    }
    const sectionFeedCache = new Map();
    async function loadSectionFeed(id){
      if(sectionFeedCache.has(id)) return sectionFeedCache.get(id);
      const url=`${forumBase}/feed/?f=${id}`;let items=[];
      try{items=await fetchXmlFeed(url);}catch(e){try{items=await fetchRss2Json(url);}catch(ignore){items=[];}}
      if(items.length<21){
        try{
          const offsets=[0,20];
          const pages=await Promise.all(offsets.map(async offset=>{const page=`${forumBase}/f${id}?start=${offset}`;const r=await fetch(`https://proxy.cors.dev/${page}`,{cache:'no-store'});if(!r.ok)throw new Error('listing');return r.text();}));
          const extra=new Map();pages.forEach(html=>{const doc=new DOMParser().parseFromString(html,'text/html');Array.from(doc.querySelectorAll('a[href*="/t"]')).forEach(a=>{const title=plain(a.textContent);const link=safeURL(a.href);if(title.length>5&&/\/t\d+/i.test(new URL(link).pathname)&&!items.some(x=>x.link===link))extra.set(link,{title,link,date:'',author:'منتدى نوسا البحر',content:'',excerpt:''});});});
          items=items.concat(Array.from(extra.values())).slice(0,40);
        }catch(ignore){}
      }
      sectionFeedCache.set(id,items);
      return items;
    }
    const formatDate=value=>{if(!value)return 'موضوع من المنتدى';const d=new Date(value);return Number.isNaN(d.getTime())?'موضوع من المنتدى':new Intl.DateTimeFormat('ar-EG',{year:'numeric',month:'short',day:'numeric'}).format(d);};
    let activeSectionItems=[];let activeSectionName='';
    async function openCategoryFeed(id,name){
      activeSectionName=name;const title=$('#forumCategoryModalTitle');const body=$('#forumCategoryModalBody');title.textContent=`${name} — موجز الموضوعات`;
      body.innerHTML='<div class="forum-modal-loading"><b>جارٍ تحميل موجز القسم…</b>يتم جلب أحدث العناوين المتاحة من RSS.</div>';showExtraModal('forumCategoryModal');
      try{
        activeSectionItems=await loadSectionFeed(id);
        if(!activeSectionItems.length){body.innerHTML=`<div class="forum-modal-empty">لم يُرجع موجز RSS موضوعات لهذا القسم في الوقت الحالي.<br><a href="${forumBase}/f${id}" target="_blank" rel="noopener noreferrer">افتحي القسم الأصلي</a></div>`;return;}
        body.innerHTML=`<div class="forum-feed-list">${activeSectionItems.map((item,index)=>`<article class="forum-feed-topic"><span class="forum-topic-icon">📄</span><span><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(formatDate(item.date))} · ${escapeHTML(item.author||name)}</small></span><button class="forum-topic-open" type="button" data-open-section-topic="${index}">قراءة</button></article>`).join('')}</div><p class="forum-cats-note">يعرض هذا الموجز الموضوعات التي يتيحها RSS للقسم؛ وقد تكون بعض المعاينات مختصرة.</p>`;
      }catch(error){body.innerHTML=`<div class="forum-modal-empty">تعذّر الاتصال بتغذية RSS لهذا القسم من المتصفح. يمكنك فتح القسم الأصلي مباشرة.<br><a href="${forumBase}/f${id}" target="_blank" rel="noopener noreferrer">فتح ${escapeHTML(name)}</a></div>`;}
    }
    forumCategoryGroups?.addEventListener('click',event=>{const btn=event.target.closest('[data-forum-id]');if(btn)openCategoryFeed(Number(btn.dataset.forumId),btn.dataset.forumName);});
    $('#forumCategoryModalBody')?.addEventListener('click',event=>{const button=event.target.closest('[data-open-section-topic]');if(!button)return;const item=activeSectionItems[Number(button.dataset.openSectionTopic)];if(item)openForumTopic(item,activeSectionName);});

    function cleanArticleHTML(source){
      const template=document.createElement('template');template.innerHTML=String(source||'');
      template.content.querySelectorAll('script,style,iframe,object,embed,form,button,input,textarea,select,nav,header,footer,aside,meta,link,base,svg,math,video,audio,canvas,dialog').forEach(node=>node.remove());
      template.content.querySelectorAll('*').forEach(node=>{
        Array.from(node.attributes).forEach(attr=>{const n=attr.name.toLowerCase(),v=attr.value.trim();if(n.startsWith('on')||['style','class','id','srcdoc','formaction'].includes(n))node.removeAttribute(attr.name);if(['href','src','xlink:href'].includes(n)&&/^(javascript|vbscript|data):/i.test(v))node.removeAttribute(attr.name);});
        if(node.tagName==='A'){node.setAttribute('target','_blank');node.setAttribute('rel','noopener noreferrer');}
        if(node.tagName==='IMG'){node.setAttribute('loading','lazy');node.setAttribute('alt',node.getAttribute('alt')||'صورة من موضوع المنتدى');}
      });
      return template.innerHTML;
    }
    function extractForumPost(html){
      const parsed=new DOMParser().parseFromString(html,'text/html');
      const selectors=['.postbody .content','.postbody .content div','div.postbody','.post-entry','.post-content','.topic-content','#main-content .content'];
      let element=null;for(const selector of selectors){const candidate=parsed.querySelector(selector);if(candidate&&plain(candidate.textContent).length>120){element=candidate;break;}}
      if(!element)return '';
      const clone=element.cloneNode(true);
      clone.querySelectorAll('.signature,.postprofile,.post-options,.post-foot,.postbody-head,.post-date,.profile-icons,.fa,.likes-bar,.report-button').forEach(n=>n.remove());
      return clone.innerHTML;
    }
    async function openForumTopic(item,categoryName){
      $('#forumTopicTitle').textContent=item.title;$('#forumTopicMeta').textContent=`${categoryName||'منتدى نوسا البحر'} · ${formatDate(item.date)} · ${item.author||'عضو بالمنتدى'}`;
      $('#forumTopicOriginal').href=item.link;$('#forumTopicContent').innerHTML=cleanArticleHTML(item.content||item.excerpt)||'<p>جارٍ محاولة جلب النص من صفحة الموضوع الأصلية…</p>';
      $('#forumTopicDisclaimer').textContent='النص المعروض مقتطف من موجز المنتدى أو من جزء المحتوى المتاح؛ افتحي المصدر الأصلي عند وجود صور أو أجزاء لم يعرضها RSS.';
      hideExtraModal('forumCategoryModal');
      hideExtraModal('forumCategorySearchModal');
      hideExtraModal('forumSearchModal');
      showExtraModal('forumTopicModal');
      const currentLink=item.link;
      try{
        const response=await fetch(`https://proxy.cors.dev/${currentLink}`,{cache:'no-store'});if(!response.ok)throw new Error('topic proxy');const html=await response.text();const post=extractForumPost(html);if(post&&$('#forumTopicOriginal').href===currentLink&&plain(post).length>plain($('#forumTopicContent').textContent).length){$('#forumTopicContent').innerHTML=cleanArticleHTML(post);$('#forumTopicDisclaimer').textContent='تم استخراج النص الأطول المتاح من صفحة المنتدى؛ أزيلت عناصر الهيدر والفوتر والقوائم من نافذة القراءة.';}
      }catch(e){/* يبقى نص RSS وزر المصدر الأصلي متاحين */}
    }

    // البحث: نتائج المنتدى أولًا، ثم روابط بحث للمراجع الطبية العالمية.
    const externalSearches=[
      ['PubMed','🧬','قاعدة أبحاث طبية ومقالات علمية','https://pubmed.ncbi.nlm.nih.gov/?term='],
      ['World Health Organization','🌐','منظمة الصحة العالمية – موضوعات وإرشادات','https://www.who.int/search?query='],
      ['NHS','🏥','معلومات صحية وخدمات طبية','https://www.nhs.uk/search/results?q='],
      ['Mayo Clinic','🩺','مقالات طبية ومعلومات المرضى','https://www.mayoclinic.org/search/search-results?q='],
      ['Cleveland Clinic','💗','معلومات تخصصية عن صحة المرأة والحمل','https://my.clevelandclinic.org/search?q='],
      ['ACOG','👩‍⚕️','الكلية الأمريكية لأطباء النساء والتوليد','https://www.acog.org/search#q='],
      ['MedlinePlus','📘','مكتبة الطب الوطنية الأمريكية – معلومات المرضى','https://medlineplus.gov/search/?q='],
      ['Google Scholar','🎓','محرك بحث للأوراق والأبحاث الأكاديمية','https://scholar.google.com/scholar?q='],
      ['CDC','🧫','مراكز مكافحة الأمراض والوقاية منها','https://search.cdc.gov/search/?query=']
    ];
    const searchForm=$('#unifiedSearchForm');
    searchForm?.addEventListener('submit',async event=>{
      event.preventDefault();const q=$('#unifiedSearchInput').value.trim();if(!q)return;
      const results=$('#unifiedSearchResults');const encoded=encodeURIComponent(q);const forumSearch=`${forumBase}/search?mode=searchbox&search_keywords=${encoded}&show_results=topics`;
      results.innerHTML=`<div class="forum-results-native"><h3>منتدى نوسا البحر — البحث الرئيسي</h3><p class="forum-modal-loading">جارٍ البحث عن «${escapeHTML(q)}» في المنتدى…</p><a href="${forumSearch}" target="_blank" rel="noopener noreferrer">فتح نتائج البحث في منتدى نوسا البحر <small>النتائج الكاملة في محرك بحث المنتدى</small></a></div>${externalSearches.map(([name,icon,desc,url])=>`<article class="search-result-card"><span class="search-result-icon">${icon}</span><strong>${escapeHTML(name)}</strong><p>${escapeHTML(desc)}</p><a href="${url+encoded}" target="_blank" rel="noopener noreferrer">البحث عن هذه العبارة</a></article>`).join('')}`;
      showExtraModal('forumSearchModal');$('#forumSearchModalTitle').textContent=`نتائج البحث: ${q}`;$('#forumSearchModalBody').innerHTML=`<div class="forum-modal-loading"><b>البحث في منتدى نوسا البحر أولًا</b>إن تعذّر استخراج النتائج تلقائيًا، استخدمي رابط بحث المنتدى أدناه.</div><a class="btn btn-primary" style="margin-bottom:14px" href="${forumSearch}" target="_blank" rel="noopener noreferrer">فتح نتائج المنتدى عن «${escapeHTML(q)}»</a><div class="forum-feed-list">${externalSearches.map(([name,icon,desc,url])=>`<article class="forum-feed-topic"><span class="forum-topic-icon">${icon}</span><span><strong>${escapeHTML(name)}</strong><small>${escapeHTML(desc)}</small></span><a class="forum-topic-open" href="${url+encoded}" target="_blank" rel="noopener noreferrer">بحث</a></article>`).join('')}</div>`;
      try{
        const response=await fetch(`https://proxy.cors.dev/${forumSearch}`,{cache:'no-store'});if(!response.ok)throw new Error('search unavailable');const html=await response.text();const parsed=new DOMParser().parseFromString(html,'text/html');const topicLinks=Array.from(parsed.querySelectorAll('a[href*="/t"]')).map(a=>({title:plain(a.textContent),href:safeURL(a.href)})).filter((x,i,arr)=>x.title.length>5&&arr.findIndex(y=>y.href===x.href)===i).slice(0,30);
        const target=$('#forumSearchModalBody');if(topicLinks.length&&target){const list=document.createElement('div');list.className='forum-results-native';list.innerHTML='<h3>موضوعات عُثر عليها في المنتدى</h3>'+topicLinks.map(x=>`<a href="${escapeHTML(x.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(x.title)}<small>فتح الموضوع الأصلي في منتدى نوسا البحر</small></a>`).join('');target.insertBefore(list,target.children[1]||null);}
      }catch(e){/* direct official search link remains available */}
    });

    // محاكاة السونار التعليمية ذات المراحل العشر.
    const simulationStages=[
      {weeks:'3–5',name:'البدايات الأولى',text:'تبدأ الخلايا في الانقسام، وتتجه الكيسة الأريمية نحو الانغراس في بطانة الرحم، ثم تبدأ البنى الأولى بالتشكل.',facts:[['التطور','انقسامات خلوية وانغراس'],['الفترة','الثلث الأول']],note:'البدايات الدقيقة لا تُقاس بهذه الرسمة.'},
      {weeks:'6–8',name:'تشكّل البنية الأساسية',text:'تظهر البدايات الأولى للأطراف وتتطور الأنبوبة العصبية والبنى الأساسية لأعضاء الجسم.',facts:[['التطور','بدايات الأطراف والأعضاء'],['المتابعة','بحسب توقيت الفحص']],note:'القياسات الحقيقية تُراجع مع الطبيبة.'},
      {weeks:'9–12',name:'ملامح الجنين تتضح',text:'تتضح ملامح الوجه والأطراف، وتواصل الأجهزة والأعضاء الأساسية تطورها ونضجها.',facts:[['التطور','تطور الملامح والأعضاء'],['المرحلة','نهاية الثلث الأول']],note:'لا يمكن تقدير سلامة الأعضاء من هذه المحاكاة.'},
      {weeks:'13–16',name:'الحركة والتناسق الأولي',text:'تزداد حركة الأطراف ويستطيع الجنين تحريك الرأس واليدين، وتتطور ملامح الوجه.',facts:[['التطور','حركة وتناسق متزايد'],['المتابعة','تقييم فردي']],note:'قد لا تشعر الأم بالحركة بعد.'},
      {weeks:'17–20',name:'حركات أكثر وضوحًا',text:'قد تبدأ الأم بالشعور بحركة الجنين خلال هذه الفترة، ويختلف التوقيت من حمل إلى آخر.',facts:[['التطور','نشاط وحركة'],['الملاحظة','توقيت الإحساس متباين']],note:'أي تغير مقلق في الحركة لاحقًا يستلزم المشورة.'},
      {weeks:'21–24',name:'تطور الحواس والرئتين',text:'تتطور الحواس والجهاز العصبي وتستمر الرئتان في النمو، ولا تكونان مكتملتي النضج بعد.',facts:[['التطور','الجهاز العصبي والرئتان'],['المرحلة','الثلث الثاني']],note:'الولادة المبكرة تحتاج تقييمًا طبيًا متخصصًا.'},
      {weeks:'25–28',name:'مراحل من النضج',text:'يواصل الجهاز العصبي والرئتان النضج، وقد يبدأ الجنين بفتح عينيه والاستجابة للمؤثرات.',facts:[['التطور','تطور الحواس'],['المتابعة','مراجعة نمو الجنين']],note:'لا تُستنتج القياسات من الرسم.'},
      {weeks:'29–32',name:'نمو الدماغ واكتساب الوزن',text:'يتواصل نمو الدماغ واكتساب الوزن وتقل شفافية الجلد مع زيادة النسيج الدهني.',facts:[['التطور','نمو الدماغ والوزن'],['المتابعة','تقييم القياسات بالسونار']],note:'تُفسر القياسات وفق منحنيات النمو.'},
      {weeks:'33–36',name:'الاستعداد للمرحلة الأخيرة',text:'تستمر الأعضاء في النضج ويزداد الوزن، وقد يتجه الجنين إلى وضعية الرأس لأسفل.',facts:[['التطور','الاستعداد للولادة'],['الملاحظة','وضعية الجنين تتغير']],note:'وضع الجنين يتأكد بالفحص.'},
      {weeks:'37–40',name:'اكتمال الحمل والاستعداد للقاء',text:'يستمر نضج الأعضاء واكتساب الوزن وتتابع الطبيبة وضع الأم والجنين حتى الولادة.',facts:[['التطور','استمرار النضج'],['المتابعة','تحديد خطة الولادة']],note:'توقيت الولادة يحدده التقييم الطبي.'}
    ];
    const stagePrescriptionDetails=[
      {growth:[['التغيرات المبكرة','تسير الخلايا في انقسامات متتابعة وتبدأ مراحل الانغراس وتكوين البدايات الجنينية.'],['اختلاف التوقيت','قد لا تظهر كل العلامات في فحص مبكر جدًا؛ ويُفسر ذلك مع تاريخ الدورة والتحاليل.'],['ما ينبغي تذكره','الرسم هنا رمزي ولا يحدد مكان الحمل أو سلامته.']],scan:[['هدف الفحص','قد يركز الفحص المبكر على تحديد موضع الحمل وتقدير عمره بحسب توقيت التصوير.'],['عند عدم وضوح الصورة','قد تقترح الطبيبة إعادة التصوير أو تحاليل متتابعة وفق الحالة.'],['قراءة النتيجة','لا يُحكم على تطور الحمل من صورة منفردة أو من هذه المحاكاة.']],care:[['التحضير للزيارة','دوّني تاريخ آخر دورة وأي نتائج تحاليل أو أدوية تستخدمينها.'],['المتابعة','اتّبعي الموعد الذي تحدده الطبيبة لتأكيد عمر الحمل وخطة المتابعة.'],['متى تطلبين المساعدة','الألم الشديد أو النزيف الغزير أو الإغماء يستلزم تقييمًا عاجلًا.']]},
      {growth:[['تكوين البنى','تتضح بعض البنى المبكرة وتتطور بدايات الجهاز العصبي والأطراف.'],['النشاط القلبي','قد يظهر النشاط القلبي بالسونار بحسب عمر الحمل ونوع الجهاز وجودة الصورة.'],['التباين الطبيعي','تختلف القياسات وموعد ظهور العلامات؛ وتُقارن بالتواريخ والفحوص.']],scan:[['موضع الحمل','يقيّم المختص موضع الحمل وعدد الأجنة عند إمكان الرؤية.'],['العمر الحملي','تُستخدم قياسات مبكرة مناسبة لتقدير العمر عند الحاجة.'],['النشاط القلبي','يفسر الطبيب ما يظهر وفق عمر الحمل ومعايير الفحص، وليس من الرسم هنا.']],care:[['الأدوية والمكملات','راجعي الطبيبة بشأن الأدوية والمكملات المناسبة ولا تبدئي أو توقفي علاجًا بنفسك.'],['الأعراض','أخبري الطبيبة عن الألم أو النزيف أو القيء الشديد أو أي عرض جديد.'],['الوثائق','احتفظي بتواريخ الدورة والنتائج السابقة لتسهيل المقارنة.']]},
      {growth:[['الملامح','تتضح ملامح الوجه والأطراف تدريجيًا وتستمر الأعضاء في التطور.'],['الحركة','تحدث حركات جنينية لكنها قد لا تكون محسوسة للأم في هذه الفترة.'],['التقييم','يربط المختص النمو بعمر الحمل وقياسات الفحص.']],scan:[['تقدير العمر','قد تُستخدم قياسات مناسبة لتأكيد أو مراجعة عمر الحمل.'],['عدد الأجنة','يحدد الفحص عدد الأجنة ويقيّم ما يلزم بحسب الحالة.'],['الفحوص الإضافية','ناقشي خيارات فحوص التحري المتاحة وتوقيتها مع الطبيبة.']],care:[['الزيارة الدورية','راجعي خطة المتابعة والفحوص المناسبة لعمر الحمل.'],['التغذية','اتبعي إرشادات غذائية متوازنة تناسب حالتك الصحية.'],['الأدوية','استشيري الطبيبة قبل أي دواء أو مكمل جديد.']]},
      {growth:[['الحركة والتناسق','تزداد حركة الأطراف ويتحسن تناسقها مع استمرار نمو الجهاز العصبي.'],['ملامح الوجه','تواصل ملامح الوجه والأطراف التغير والنضج.'],['إحساس الأم','قد لا تشعر بعض الحوامل بالحركة بعد؛ ويختلف توقيت الإحساس.']],scan:[['النمو العام','يتابع الفحص القياسات المناسبة وملامح النمو وفق دواعيه.'],['المشيمة والسائل','يمكن تقييم موضع المشيمة والسائل الأمنيوسي عندما يكون ذلك مطلوبًا.'],['المقارنة','تُفسر النتائج بحسب عمر الحمل والفحوص السابقة.']],care:[['متابعة الأعراض','أبلغي الطبيبة عن أي ألم أو نزيف أو أعراض غير معتادة.'],['الاستعداد للفحص','احضري التقارير السابقة وأسئلتك حول الفحوص القادمة.'],['الحركة','لا تعتمدي على الإحساس بالحركة وحده لتقييم سلامة الحمل في هذه المرحلة.']]},
      {growth:[['نشاط الجنين','تزداد فترات الحركة والنشاط، وقد يبدأ الإحساس بالحركة خلال هذه الفترة.'],['اختلاف الإحساس','يتأثر توقيت الإحساس بعوامل متعددة ويختلف بين الحوامل.'],['النمو المستمر','تواصل الأعضاء والحواس والجهاز العصبي تطورها.']],scan:[['فحص التشريح','قد يُرتب فحص تفصيلي لتقييم بنية الأعضاء في التوقيت الذي تحدده الطبيبة.'],['القياسات','تُراجع القياسات وموقع المشيمة والسائل وفق بروتوكول الفحص.'],['حدود الفحص','بعض التفاصيل قد لا تكون واضحة دائمًا، وقد يلزم استكمال التقييم.']],care:[['تسجيل الملاحظات','دوّني أسئلتك عن الحركة ونتائج الفحص لمناقشتها في الزيارة.'],['المواعيد','التزمي بموعد الفحص التفصيلي إذا أوصت به الطبيبة.'],['المشورة','أي قلق بشأن الأعراض أو النتائج يستحق التواصل مع الفريق الطبي.']]},
      {growth:[['الحواس والجهاز العصبي','تستمر الحواس والجهاز العصبي في التطور مع نمو الجسم.'],['الرئتان','تتواصل مراحل نمو الرئتين ولا يعني ذلك اكتمال نضجهما.'],['الحركة','قد تصبح أنماط النشاط أوضح مع اختلافها من وقت لآخر.']],scan:[['البنية والنمو','قد يتابع المختص النمو وبعض البنى بحسب سبب الفحص.'],['السائل والمشيمة','تُراجع كمية السائل وموقع المشيمة عند وجود داعٍ طبي.'],['التقييم المتكامل','تُقرأ نتيجة السونار مع حالة الأم وتاريخ الحمل.']],care:[['متابعة الحركة','ناقشي مع الطبيبة كيفية ملاحظة نمط حركة الجنين في الأسابيع التالية.'],['الولادة المبكرة','التقلصات المنتظمة أو نزول السائل أو النزيف تستدعي تواصلًا عاجلًا.'],['الفحوص','اسألي عن الفحوص التي حان موعدها وفق خطتك.']]},
      {growth:[['تطور الحواس','تتقدم مراحل نضج الحواس والجهاز العصبي، ويستمر نمو الأعضاء.'],['الحركة','قد تكون الحركات أوضح، لكن طبيعتها تختلف بين الأجنة.'],['النمو','تتابع الطبيبة النمو بحسب القياسات والسياق السريري.']],scan:[['متابعة النمو','قد تُطلب قياسات النمو إذا كانت هناك دوافع سريرية أو ضمن خطة المتابعة.'],['تقييم إضافي','تحدد الطبيبة الحاجة إلى إعادة الفحص أو فحوص أخرى.'],['النتيجة','لا تستنتج سلامة الجنين من الرسمة التوضيحية أو مؤشر اللعبة.']],care:[['فحوص هذه الفترة','ناقشي مواعيد فحوص سكر الحمل وفقر الدم وغيرها حسب بروتوكول الطبيبة.'],['الحركة','اتبعي إرشادات الطبيبة بشأن نمط حركة الجنين واطلبي المشورة عند نقصها أو تغيرها.'],['ضغط الدم','احضري قياساتك وتقاريرك وأبلغي عن الصداع الشديد أو اضطراب الرؤية أو التورم المفاجئ.']]},
      {growth:[['نمو الدماغ','يستمر الدماغ والجهاز العصبي في التطور خلال هذه المرحلة.'],['اكتساب الوزن','يزداد الوزن تدريجيًا، وتُفسر القياسات على منحنيات النمو المناسبة.'],['وضعية الجنين','قد تتغير الوضعية ولا تكون نهائية بالضرورة في هذه الأسابيع.']],scan:[['قياسات النمو','تُراجع قياسات الرأس والبطن وعظم الفخذ عند إجراء الفحص.'],['السائل والمشيمة','قد يقيّم المختص السائل وموقع المشيمة حسب دواعي الفحص.'],['المقارنة الزمنية','تُفيد مقارنة النتائج السابقة في تقييم مسار النمو.']],care:[['نمط الحركة','انتبهي لأي انخفاض أو تغير ملحوظ في حركة الجنين واطلبي تقييمًا دون تأخير.'],['صحة الأم','تابعي ضغط الدم والأعراض والمواعيد حسب خطة الطبيبة.'],['التحضير','ابدئي مناقشة تفضيلات الولادة والدعم المتاح مع الفريق الطبي.']]},
      {growth:[['النضج المستمر','تستمر الأعضاء في النضج ويزداد الوزن مع اقتراب نهاية الحمل.'],['الوضعية','قد يستقر الجنين في وضعية الرأس لأسفل، لكن التأكد يكون بالتقييم الطبي.'],['الاستعداد','تراجع الطبيبة نمو الجنين ووضعه وحالة الأم معًا.']],scan:[['وضعية الجنين','قد يُستخدم الفحص لتحديد وضعية الجنين إذا لم تكن واضحة بالفحص السريري.'],['النمو والسائل','تُقيّم القياسات والسائل والمشيمة عند الحاجة.'],['خطة المتابعة','تُحدد الحاجة إلى مراقبة أو إعادة فحص وفق الحالة.']],care:[['خطة الولادة','ناقشي مكان الولادة وخيارات تسكين الألم ومتى تتوجهين للمستشفى.'],['علامات تستدعي الاتصال','نزول السائل أو النزيف أو الصداع الشديد أو نقص الحركة يستلزم التواصل العاجل.'],['الاستعداد العملي','جهزي التقارير والأدوية وقائمة التواصل مع فريق الرعاية.']]},
      {growth:[['اكتمال الحمل','يواصل الجنين نضج الأعضاء والاستعداد للانتقال بعد الولادة.'],['الوزن والحجم','تُقدّر القياسات طبيًا ولا يمكن تحديدها من الرسم أو من وزن الأم وحده.'],['توقيت الولادة','يُقرر وفق عمر الحمل وحالة الأم والجنين والإرشادات الطبية.']],scan:[['الوضعية والقياسات','قد يراجع المختص وضع الجنين والنمو والسائل والمشيمة بحسب الحاجة.'],['المراقبة','تحدد الطبيبة الحاجة إلى اختبارات إضافية وفق الأعراض وعوامل الخطورة.'],['حدود المحاكاة','لا تعرض اللعبة نبضًا أو قياسات أو تشخيصًا فعليًا.']],care:[['حركة الجنين','استمري في الانتباه إلى نمط الحركة؛ أي انخفاض ملحوظ يستلزم تقييمًا فوريًا.'],['موعد التوجه','اتبعي تعليمات المستشفى بشأن بدء المخاض أو نزول الماء أو النزيف.'],['بعد الولادة','اسألي عن الرضاعة والمتابعة بعد الولادة والعلامات التي تتطلب مراجعة.']]}
    ];

    const stageSelect=$('#gameStageSelect');let simIndex=0;let scanProgress=0;let soundOn=false;let audioContext=null;
    if(stageSelect)stageSelect.innerHTML=simulationStages.map((x,i)=>`<option value="${i}">الأسبوع ${x.weeks} — ${x.name}</option>`).join('');
    function fetalIllustrationForStage(i){
      const drawings=[
        `<g class="fetal-body"><ellipse cx="59" cy="61" rx="17" ry="20" fill="#e9dce5" stroke="#fff" stroke-width="2"/><path d="M56 75c-13 7-15 19-6 25 9 7 21 1 22-8 1-7-5-12-12-17Z" fill="#d7c4d3" stroke="#fff" stroke-width="2"/><circle cx="54" cy="48" r="13" fill="#f7f0f5"/><path d="M45 61q-13 9-7 19" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`,
        `<g class="fetal-body"><circle cx="47" cy="42" r="19" fill="#eee7ee" stroke="#fff" stroke-width="2"/><path d="M58 55c24 1 31 19 20 34-8 11-21 12-26 22-4 8 3 12 10 8 8-4 13-13 19-19 13-13 10-31-3-43-6-6-13-8-20-8Z" fill="#d9cbd9" stroke="#fff" stroke-width="2"/><path d="M67 69q-16 6-18 20m22 8q-11-1-16 11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`,
        `<g class="fetal-body"><circle cx="45" cy="39" r="23" fill="#f1eaf0" stroke="#fff" stroke-width="2"/><path d="M58 53c25 0 34 19 22 37-7 10-20 13-24 24-3 8 4 11 11 7 11-7 14-18 22-25 12-12 7-32-8-41-7-4-14-5-23-2Z" fill="#d8c7d8" stroke="#fff" stroke-width="2"/><path d="M70 70q-12-10-19-3m26 29q-12-2-19 8m-18-42q-10 8-5 18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`,
        `<g class="fetal-body"><circle cx="42" cy="36" r="24" fill="#f3edf2" stroke="#fff" stroke-width="2"/><path d="M58 52q31 4 31 30 0 17-17 23-9 5-10 14-1 8 8 7 13-2 19-15 9-19 4-36-7-22-35-23Z" fill="#d8c7d8" stroke="#fff" stroke-width="2"/><path d="M62 69q-18-7-25 8m34 3q-13 7-16 21m-10-29q-9 12-1 21" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M34 34q7 5 14 0" stroke="#a58b9f" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,
        `<g class="fetal-body"><circle cx="41" cy="35" r="24" fill="#f2edf2" stroke="#fff" stroke-width="2"/><path d="M58 51q27 4 32 27 4 18-13 27-11 6-11 15 0 8 10 6 14-4 19-20 8-27-5-44-11-15-32-11Z" fill="#d5c5d6" stroke="#fff" stroke-width="2"/><path d="M64 64q-18-10-28 5m40 5q-14 3-20 18m-11-18q-10 10-2 20m29 13q8 10 18 5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M33 34q7 5 14 0" stroke="#a58b9f" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,
        `<g class="fetal-body"><circle cx="37" cy="35" r="25" fill="#f3edf2" stroke="#fff" stroke-width="2"/><path d="M55 51q33-1 39 29 4 19-16 29-13 7-11 18 1 8 11 5 17-5 21-24 5-28-12-47-13-14-32-10Z" fill="#d3c2d4" stroke="#fff" stroke-width="2"/><path d="M58 65q-19-11-31 5m47 7q-16 2-22 19m-15-21q-10 12-2 22m43 8q12 11 21 1" fill="none" stroke="#fff" stroke-width="3.7" stroke-linecap="round"/><path d="M29 34q7 5 14 0" stroke="#a58b9f" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="47" cy="40" r="2" fill="#9a7c92"/></g>`,
        `<g class="fetal-body"><circle cx="35" cy="33" r="25" fill="#f3edf2" stroke="#fff" stroke-width="2"/><path d="M53 49q35-2 43 28 7 23-17 34-14 7-11 18 2 8 12 4 18-6 21-28 3-29-17-47-13-12-31-9Z" fill="#d1c0d1" stroke="#fff" stroke-width="2"/><path d="M55 61q-19-12-33 5m51 8q-18 0-25 18m-17-19q-11 13-1 23m47 8q14 11 23-1" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M26 32q8 6 16 0" stroke="#a58b9f" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="45" cy="39" r="2" fill="#9a7c92"/><path d="M63 81q8 7 15 2" stroke="#b8a2b5" stroke-width="2" fill="none"/></g>`,
        `<g class="fetal-body"><circle cx="34" cy="32" r="26" fill="#f5eff4" stroke="#fff" stroke-width="2"/><path d="M53 48q38-1 46 32 4 21-18 33-15 8-12 18 3 8 13 3 20-8 21-31 0-31-20-47-13-12-30-8Z" fill="#d2c1d3" stroke="#fff" stroke-width="2"/><path d="M53 60q-19-13-34 5m56 8q-18 2-25 20m-18-20q-11 14-1 24m49 7q14 11 24-2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M25 31q8 6 16 0" stroke="#a58b9f" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="45" cy="39" r="2" fill="#9a7c92"/><path d="M72 82q11 8 18 1" stroke="#b8a2b5" stroke-width="2" fill="none"/></g>`,
        `<g class="fetal-body"><circle cx="34" cy="31" r="27" fill="#f4eef3" stroke="#fff" stroke-width="2"/><path d="M55 48q38 3 43 37 2 21-21 31-14 7-11 18 2 8 13 4 20-8 22-31 2-31-18-48-13-13-28-11Z" fill="#cfbed1" stroke="#fff" stroke-width="2"/><path d="M54 59q-19-14-35 5m58 10q-20 1-26 20m-18-21q-12 14-1 24m49 9q14 12 25-2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M25 30q8 6 16 0" stroke="#a58b9f" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="45" cy="38" r="2" fill="#9a7c92"/><path d="M73 83q10 8 19 0" stroke="#b8a2b5" stroke-width="2" fill="none"/></g>`,
        `<g class="fetal-body"><circle cx="38" cy="34" r="28" fill="#f5eff4" stroke="#fff" stroke-width="2"/><path d="M57 52q34 1 40 31 4 21-18 32-15 8-11 19 3 8 14 3 18-8 21-30 3-30-17-47-13-12-29-8Z" fill="#cdbbd0" stroke="#fff" stroke-width="2"/><path d="M57 62q-19-13-34 5m56 10q-19 1-25 20m-18-21q-12 13-1 24m48 9q13 11 24-1" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M28 33q8 6 17 0" stroke="#a58b9f" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="47" cy="40" r="2" fill="#9a7c92"/><path d="M75 86q10 7 18 0" stroke="#b8a2b5" stroke-width="2" fill="none"/></g>`
      ];
      const body=drawings[Math.max(0,Math.min(drawings.length-1,i))];
      const poses=['translate(0 5) scale(.84)','rotate(-11 60 60)','rotate(-7 60 60)','rotate(5 60 60)','rotate(11 60 60)','translate(3 0) scale(1.02)','rotate(16 60 60)','translate(4 4) rotate(24 60 60)','rotate(165 60 60)','rotate(180 60 60)'];
      return `<defs><radialGradient id="fetalGlow${i}" cx="34%" cy="25%"><stop stop-color="#fff"/><stop offset=".55" stop-color="#eee7ef"/><stop offset="1" stop-color="#b9a8bb"/></radialGradient></defs><ellipse cx="60" cy="108" rx="37" ry="5" fill="#fff" opacity=".13"/><g transform="${poses[i]}">${body}</g><path d="M12 62q8-20 19-26m72 45q8-12 5-25" fill="none" stroke="#fff" stroke-width="1.2" opacity=".24"/>`;
    }
        let doctorTalkTimer=null;
    function doctorSay(message,withVoice=false){
      const bubble=$('#simDoctorChat'),text=$('#simDoctorMessage');if(!bubble||!text)return;
      text.textContent=message;
      scene?.classList.add('doctor-speaking');
      clearTimeout(doctorTalkTimer);doctorTalkTimer=setTimeout(()=>scene?.classList.remove('doctor-speaking'),4200);
      if(withVoice&&soundOn&&'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window){
        try{window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(message);utterance.lang='ar-EG';utterance.rate=.88;utterance.pitch=1.03;const voices=window.speechSynthesis.getVoices();const arabic=voices.find(v=>/^ar([-_]|$)/i.test(v.lang));if(arabic)utterance.voice=arabic;window.speechSynthesis.speak(utterance);}catch(error){}
      }
    }
    function renderSimulation(){
      const st=simulationStages[simIndex];
      $('#gameStageName').textContent=st.name;$('#gameStageText').textContent=st.text;$('#gameWeekLabel').textContent=`الأسبوع ${st.weeks}`;$('#gameMonitorWeek').textContent=`WEEK ${st.weeks.split('–')[0]}`;$('#gameProgress').style.width=`${(simIndex+1)/simulationStages.length*100}%`;
      $('#gameFacts').innerHTML=st.facts.map(([a,b])=>`<div class="sim-fact"><b>${escapeHTML(a)}</b>${escapeHTML(b)}</div>`).join('');
      const illustration=fetalIllustrationForStage(simIndex);
      $('#simFetusShape').innerHTML=illustration;$('#gameMonitorFetus').innerHTML=illustration;
      $('#gameInstruction').textContent=scanProgress?`اكتمل المسح التعليمي ${scanProgress} من 3. حرّكي المسبار مرة أخرى أو اختاري مرحلة أخرى.`:'اسحبي المسبار فوق منطقة بطن الأم لتفعيل الحركة والانتقال بين المعلومات التعليمية.';
      stageSelect.value=String(simIndex);
      const growthLink=$('.sim-info-link[data-prescription="growth"]');
      const scanLink=$('.sim-info-link[data-prescription="scan"]');
      const careLink=$('.sim-info-link[data-prescription="care"]');
      if(growthLink)growthLink.textContent=`تفاصيل النمو • ${st.weeks}`;
      if(scanLink)scanLink.textContent=`فحوص هذه المرحلة • ${st.weeks}`;
      if(careLink)careLink.textContent=`إرشادات المتابعة • ${st.weeks}`;
      $$('.sim-info-link').forEach(link=>link.dataset.currentStage=String(simIndex));
      doctorSay(`في الأسبوع ${st.weeks}: ${st.name}. ${st.text} تذكري أن هذه صورة تعليمية وليست فحصًا حقيقيًا.`,false);
    }
    function playClinicSound(type='tick'){
      if(!soundOn)return;try{audioContext=audioContext||new(window.AudioContext||window.webkitAudioContext)();if(audioContext.state==='suspended')audioContext.resume();const osc=audioContext.createOscillator(),gain=audioContext.createGain();osc.type='sine';osc.frequency.value=type==='success'?740:520;gain.gain.setValueAtTime(.0001,audioContext.currentTime);gain.gain.exponentialRampToValueAtTime(.06,audioContext.currentTime+.025);gain.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+.2);osc.connect(gain);gain.connect(audioContext.destination);osc.start();osc.stop(audioContext.currentTime+.22);}catch(e){}
    }
    stageSelect?.addEventListener('change',()=>{simIndex=Number(stageSelect.value)||0;scanProgress=0;renderSimulation();playClinicSound('success');doctorSay(`اخترتِ ${simulationStages[simIndex].name}. ${simulationStages[simIndex].text}`,true);});
    $('#gameSoundToggle')?.addEventListener('click',()=>{soundOn=!soundOn;const btn=$('#gameSoundToggle');btn.textContent=soundOn?'♫ الأصوات مفعّلة':'♬ تشغيل الأصوات';btn.setAttribute('aria-pressed',String(soundOn));if(soundOn)playClinicSound('success');});
    $('#gameReset')?.addEventListener('click',()=>{simIndex=0;scanProgress=0;renderSimulation();scene?.classList.remove('is-scanning');const probe=$('#simProbe');probe.style.left='';probe.style.right='38%';probe.style.top='59%';playClinicSound('tick');doctorSay('أعدنا المحاكاة إلى البداية. اختاري المرحلة وابدئي المسح من جديد.',true);});
    const probe=$('#simProbe'),scene=$('#simScene'),belly=$('#patientBellyHit');let probePointer=null;
    function testProbeOverBelly(){const pr=probe.getBoundingClientRect(),br=belly.getBoundingClientRect();const cx=pr.left+pr.width/2,cy=pr.top+pr.height/2;return cx>=br.left-18&&cx<=br.right+18&&cy>=br.top-18&&cy<=br.bottom+18;}
    probe?.addEventListener('pointerdown',event=>{probePointer=event.pointerId;probe.setPointerCapture(event.pointerId);probe.dataset.startX=String(event.clientX);probe.dataset.startY=String(event.clientY);});
    probe?.addEventListener('pointermove',event=>{if(probePointer!==event.pointerId)return;const r=scene.getBoundingClientRect();const x=Math.max(4,Math.min(94,(event.clientX-r.left)/r.width*100));const y=Math.max(6,Math.min(91,(event.clientY-r.top)/r.height*100));probe.style.right='auto';probe.style.left=`${x}%`;probe.style.top=`${y}%`;});
    probe?.addEventListener('pointerup',event=>{
      if(probePointer!==event.pointerId)return;probePointer=null;
      if(testProbeOverBelly()){
        scanProgress++;scene?.classList.add('is-scanning');playClinicSound('success');
        const st=simulationStages[simIndex];
        $('#gameInstruction').textContent='أحسنتِ! التقط المسبار موضع المسح في المشهد التعليمي، وتظهر الآن هيئة توضيحية للمرحلة المختارة.';
        doctorSay(scanProgress>=3?'رائع! اكتملت جولة المسح التعليمية. سننتقل الآن إلى المرحلة التالية من رحلة النمو.':`أحسنتِ! في هذه المرحلة نلاحظ: ${st.facts[0][1]}. تابعي تحريك المسبار لإكمال الجولة.`,true);
        setTimeout(()=>scene?.classList.remove('is-scanning'),1500);
        if(scanProgress>=3){scanProgress=0;simIndex=(simIndex+1)%simulationStages.length;renderSimulation();$('#gameInstruction').textContent='اكتملت المحطة التعليمية وانتقلت المحاكاة إلى المرحلة التالية.';doctorSay(`وصلنا إلى المرحلة التالية: ${simulationStages[simIndex].name}. ${simulationStages[simIndex].text}`,true);}
        else $('#gameInstruction').textContent=`تم رصد موضع المسبار داخل المشهد ${scanProgress}/3. تابعي الحركة لعرض المرحلة التالية.`;
      }else{playClinicSound('tick');$('#gameInstruction').textContent='حرّكي رأس المسبار باتجاه منطقة بطن الأم المحددة في الرسم، ثم اتركيه هناك.';doctorSay('قرّبي المسبار من منطقة البطن المضيئة، ثم اتركيه لبدء المسح.',false);}
    });
    probe?.addEventListener('pointercancel',()=>{probePointer=null;});
    renderSimulation();

    const prescriptionTemplates={
      growth:{title:'تفاصيل نمو الجنين',intro:'ملخص تثقيفي للتغيرات الشائعة في هذه المحطة من الحمل.'},
      scan:{title:'فحوص السونار في هذه المرحلة',intro:'تختلف أهداف التصوير بحسب عمر الحمل والتاريخ الصحي وسبب طلب الفحص.'},
      care:{title:'إرشادات المتابعة والرعاية',intro:'تُفصّل خطة الرعاية مع الطبيبة وفق حالة الأم والجنين ونتائج الفحوص.'}
    };
    function openStagePrescription(key){
      const template=prescriptionTemplates[key];
      const stage=simulationStages[simIndex];
      const details=stagePrescriptionDetails[simIndex]?.[key];
      if(!template||!stage||!details)return;
      const title=`${template.title} — ${stage.name}`;
      const intro=`${template.intro} المحطة الحالية: الأسبوع ${stage.weeks} (${stage.name}). ${stage.text}`;
      const facts=[['عمر الحمل',`الأسبوع ${stage.weeks}`],...stage.facts,...details];
      const note=`${stage.note} ${key==='care'?'أي أعراض شديدة أو مقلقة تستدعي التواصل مع جهة الرعاية الطبية دون انتظار.':'تُفسر المعلومات والقياسات الحقيقية بواسطة الطبيبة؛ ولا تمثل المحاكاة فحصًا أو تشخيصًا.'}`;
      $('#prescriptionBody').innerHTML=`<h3 id="prescriptionTitle">${escapeHTML(title)}</h3><p>${escapeHTML(intro)}</p><div class="prescription-facts">${facts.map(([a,b])=>`<span><b>${escapeHTML(a)}:</b> ${escapeHTML(b)}</span>`).join('')}</div><div class="prescription-note">${escapeHTML(note)}</div>`;
      showExtraModal('prescriptionModal');
      playClinicSound('success');
      doctorSay(`سأوضح لكِ الآن: ${title}. ${intro}`,true);
    }
    $$('[data-prescription]').forEach(btn=>btn.addEventListener('click',()=>openStagePrescription(btn.dataset.prescription)));

    // نموذج بيانات المريضة: يفتح واتساب برسالة جاهزة للمراجعة ولا يرسل آليًا.
    $('#patientIntakeForm')?.addEventListener('submit',event=>{
      event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;
      const fields=[['الاسم بالكامل',$('#patientName').value],['رقم الهاتف',$('#patientPhone').value],['العمر',$('#patientAge').value],['محل الإقامة',$('#patientAddress').value],['الوزن الحالي (كجم)',$('#patientWeight').value],['الطول (سم)',$('#patientHeight').value],['ضغط الدم',$('#patientBP').value],['نوع الحمل',$('#patientPregnancyType').value],['العيادة المفضلة',$('#patientClinic').value],['فصيلة الدم',$('#patientBlood').value],['عمر الحمل',$('#patientWeeks').value?`${$('#patientWeeks').value} أسبوع و${$('#patientDays').value||0} يوم`:'غير محدد'],['آخر دورة شهرية',$('#patientLmp').value],['موعد الولادة المتوقع',$('#patientDue').value],['عدد مرات الحمل السابقة',$('#patientPregnancies').value],['عدد مرات الولادة السابقة',$('#patientBirths').value],['عدد مرات الإجهاض أو فقد الحمل',$('#patientLosses').value],['عدد الولادات القيصرية السابقة',$('#patientCsections').value],['الأعراض أو سبب التواصل',$('#patientSymptoms').value],['التاريخ المرضي والعمليات',$('#patientHistory').value],['الأدوية والحساسية',$('#patientMeds').value],['ملاحظات إضافية',$('#patientNotes').value]];
      const lines=['طلب متابعة / بيانات مريضة – د. أسماء مصطفى رشاد','--------------------------------',...fields.filter(([k,v])=>String(v||'').trim()).map(([k,v])=>`${k}: ${String(v).trim()}`),'--------------------------------','تم إعداد هذه الرسالة من نموذج الموقع، وأرغب في مراجعة البيانات والتواصل مع العيادة.'];
      const url=`https://wa.me/${whatsappDoctor}?text=${encodeURIComponent(lines.join('\n'))}`;window.open(url,'_blank','noopener,noreferrer');
    });
  })();
