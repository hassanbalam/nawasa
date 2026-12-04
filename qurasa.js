(function () {
    'use strict';
    var root = document.getElementById('nw3dReaderWidget');
    if (!root || root.dataset.nw3dReady === '1') return;
    root.dataset.nw3dReady = '1';

    var stage = document.getElementById('nw3dReaderStage');
    var openBtn = document.getElementById('nw3dReaderOpen');
    var readOpenBtn = document.getElementById('nw3dReadOpen');
    var readingStage = document.getElementById('nw3dReadingStage');
    var readCloseBtn = document.getElementById('nwrClose');
    var readingTitle = document.getElementById('nwrReadingTitle');
    var readingBody = document.getElementById('nwrReadingBody');
    var readingScroll = document.getElementById('nwrReadingScroll');
    var readingStats = document.getElementById('nwrReadingStats');
    var fontDownBtn = document.getElementById('nwrFontDown');
    var fontResetBtn = document.getElementById('nwrFontReset');
    var fontUpBtn = document.getElementById('nwrFontUp');
    var currentReadingFont = 26;
    var previousReadingOverflow = '';
    var closeBtn = document.getElementById('nw3dReaderClose');
    var playBtn = document.getElementById('nw3dPlay');
    var stopBtn = document.getElementById('nw3dStop');
    var prevBtn = document.getElementById('nw3dPrev');
    var nextBtn = document.getElementById('nw3dNext');
    var voiceSelect = document.getElementById('nw3dVoice');
    var rateInput = document.getElementById('nw3dRate');
    var rateValue = document.getElementById('nw3dRateValue');
    var currentText = document.getElementById('nw3dCurrentText');
    var transcript = document.getElementById('nw3dTranscript');
    var statusBox = document.getElementById('nw3dStatus');
    var liveLabel = document.getElementById('nw3dLiveLabel');
    var partLabel = document.getElementById('nw3dPartLabel');
    var progressText = document.getElementById('nw3dProgressText');
    var progressCount = document.getElementById('nw3dProgressCount');
    var progressBar = document.getElementById('nw3dProgressBar');

    var sentences = [];
    var externalChunks = [];
    var sentenceIndex = 0;
    var chunkIndex = 0;
    var voices = [];
    var arabicVoices = [];
    var speaking = false;
    var paused = false;
    var runId = 0;
    var selectedVoice = null;
    var previousHtmlOverflow = '';
    var hasSpeech = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
    var arabicTTS = null;
    var ttsModule = null;
    var ttsLoadPromise = null;
    var audioContext = null;
    var activeAudioSource = null;
    var pendingAudioBuffer = null;
    var piperTTS = null;
    var piperLoadPromise = null;
    var piperVoiceCatalog = [];
    var selectedPiperVoiceId = '';
    var selectedCustomPiperId = '';
    var activePiperAudio = null;
    var activePiperObjectUrl = '';
    var piperGenerating = false;

    /* أصوات عربية إضافية متوافقة مع محرك Piper في المتصفح؛ تُحمّل عند اختيار الصوت فقط. */
    var extraArabicPiperVoices = [
      {
        key: 'sa-dii-int8',
        name: 'دِيّ — صوت نسائي سعودي (جودة عالية مضغوطة)',
        modelUrl: 'https://huggingface.co/csukuangfj/vits-piper-ar_JO-SA_dii-high-int8/resolve/main/ar_JO-SA_dii-high.onnx',
        configUrl: 'https://huggingface.co/csukuangfj/vits-piper-ar_JO-SA_dii-high-int8/resolve/main/ar_JO-SA_dii-high.onnx.json',
        size: 'نحو 18.6 ميجابايت',
        license: 'CC BY-NC-SA 4.0'
      },
      {
        key: 'sa-miro-v2-int8',
        name: 'ميرو V2 — صوت رجالي سعودي (جودة عالية مضغوطة)',
        modelUrl: 'https://huggingface.co/csukuangfj/vits-piper-ar_JO-SA_miro_V2-high-int8/resolve/main/ar_JO-SA_miro_V2-high.onnx',
        configUrl: 'https://huggingface.co/csukuangfj/vits-piper-ar_JO-SA_miro_V2-high-int8/resolve/main/ar_JO-SA_miro_V2-high.onnx.json',
        size: 'نحو 18.6 ميجابايت',
        license: 'CC BY-NC-SA 4.0'
      },
      {
        key: 'ae-emirati-female',
        name: 'الصوت الإماراتي — صوت نسائي (جودة متوسطة)',
        modelUrl: 'https://huggingface.co/vadimbelsky/arabic-emirati-female-piper/resolve/main/arabic-emirati-female-model.onnx',
        configUrl: 'https://huggingface.co/vadimbelsky/arabic-emirati-female-piper/resolve/main/arabic-emirati-female-model.onnx.json',
        size: 'نحو 63.5 ميجابايت',
        license: 'MIT'
      }
    ];
    var customPiperRuntimePromise = null;
    var customPiperPhonemizerPromise = null;
    var customPiperPhonemizer = null;
    var customPiperPhonemeOutput = [];
    var customPiperEngine = null;
    var customPiperEngineKey = '';
    var customPiperEnginePromise = null;
    var customPiperEnginePromiseKey = '';
    var customPiperEngineRequestId = 0;

    function isTopicPage() {
      return /(?:^|\/)t\d+(?:[-/.]|$)/i.test(window.location.pathname) || /[?&]t=\d+/i.test(window.location.search);
    }

    function getSearchRoot() {
      return document.querySelector('#main-content') || document.querySelector('#content-container #main') || document.querySelector('#content-container') || document.querySelector('#main') || document.querySelector('#page-body') || document.body;
    }

    function plainTextFrom(node) {
      var clone = node.cloneNode(true);
      var removeSelectors = [
        'script','style','noscript','iframe','svg','canvas','form','button','input','select','textarea',
        '.postprofile','.profile-icons','.post-options','.post-controls','.post-footer','.postfoot','.post-foot',
        '.signature','.sig-content','.edited-message','.edit-info','.quickmod','.vote','.like-msg','.post-share',
        '.share','.report','.post-report','.pagination','.quote','.quote-content','blockquote','.codebox',
        '.spoiler','.spoiler_content','.mentiontag','.reaction-bar','.fa','.icon'
      ];
      try { clone.querySelectorAll(removeSelectors.join(',')).forEach(function (el) { el.remove(); }); } catch (e) {}
      var value = typeof clone.innerText === 'string' ? clone.innerText : clone.textContent;
      return String(value || '')
        .replace(/\u00a0/g, ' ')
        .replace(/[\t ]+\n/g, '\n')
        .replace(/\n[\t ]+/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .replace(/[ ]{2,}/g, ' ')
        .trim();
    }

    function findContributionNodes() {
      var base = getSearchRoot();
      var selectors = [
        '.postbody .content', '.post-entry .content', '.post-content', '.postbody .postbody-content',
        '.postbody', '.post-entry', '.post_message', '.post-message', '.postbody-content',
        'article.post .content', 'article.post', '[id^="post_"] .content', '[id^="p"] .postbody'
      ];
      for (var s = 0; s < selectors.length; s++) {
        var found = [];
        try { found = Array.prototype.slice.call(base.querySelectorAll(selectors[s])); } catch (e) {}
        found = found.filter(function (node) {
          if (root.contains(node) || (stage && stage.contains(node))) return false;
          var txt = plainTextFrom(node);
          return txt.length >= 35;
        });
        if (found.length) {
          var unique = [];
          found.forEach(function (node) { if (unique.indexOf(node) === -1) unique.push(node); });
          return unique;
        }
      }
      return [];
    }

    function splitSentences(text) {
      var clean = String(text || '').replace(/\r/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
      if (!clean) return [];
      var pieces = [];
      if (window.Intl && typeof Intl.Segmenter === 'function') {
        try {
          var segmenter = new Intl.Segmenter('ar', { granularity: 'sentence' });
          Array.from(segmenter.segment(clean)).forEach(function (item) { if (item.segment.trim()) pieces.push(item.segment.trim()); });
        } catch (e) {}
      }
      if (!pieces.length) pieces = clean.split(/(?<=[.!؟?…؛])\s+|\n+/u).map(function (x) { return x.trim(); }).filter(Boolean);
      var result = [];
      pieces.forEach(function (piece) {
        if (piece.length <= 420) { result.push(piece); return; }
        var clauses = piece.split(/(?<=[،,:؛])\s+/u).filter(Boolean);
        if (clauses.length > 1) {
          var current = '';
          clauses.forEach(function (part) {
            if ((current + ' ' + part).trim().length > 360 && current) { result.push(current.trim()); current = part; }
            else current += (current ? ' ' : '') + part;
          });
          if (current.trim()) result.push(current.trim());
        } else {
          var words = piece.split(/\s+/);
          for (var i = 0; i < words.length; i += 38) result.push(words.slice(i, i + 38).join(' '));
        }
      });
      return result.filter(function (x) { return x && x.length > 1; });
    }

    /* يقسم النص إلى مقاطع مناسبة لمحرك النطق العربي، دون قطع الكلمات قدر الإمكان */
    function buildExternalChunks() {
      externalChunks = [];
      sentences.forEach(function (sentence, index) {
        var words = String(sentence).split(/\s+/);
        var piece = '';
        words.forEach(function (word) {
          if (!word) return;
          if (piece && (piece + ' ' + word).length > 300) {
            externalChunks.push({ text: piece, sentenceIndex: index });
            piece = word;
          } else {
            piece += (piece ? ' ' : '') + word;
          }
        });
        if (piece.trim()) externalChunks.push({ text: piece.trim(), sentenceIndex: index });
      });
    }

    function collectTopicText() {
      var nodes = findContributionNodes();
      var seen = Object.create(null);
      var blocks = [];
      nodes.forEach(function (node) {
        var text = plainTextFrom(node);
        if (text.length < 35 || seen[text]) return;
        seen[text] = true;
        blocks.push(text);
      });
      return blocks.join('\n\n');
    }

    function normalizeTitle(text) {
      return String(text || '').toLowerCase().replace(/[\u064B-\u065F\u0670]/g, '')
        .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    }

    function findTopicHeading() {
      /* نبحث في الصفحة كلها لأن بعض قوالب أحلى منتدى تضع عنوان الموضوع خارج حاوية المساهمات */
      var base = document;
      var expected = normalizeTitle(String(document.title || '').split(/\s+[|–—-]\s+/)[0]);
      var selectors = ['h1.page-title', '.page-title', '.topic-title', '.topic-title-container', 'h1', '#page-body h2'];
      var candidates = [];
      selectors.forEach(function (selector, priority) {
        try {
          Array.prototype.forEach.call(base.querySelectorAll(selector), function (node) {
            if (node.closest('.post, .postbody, .post-entry, article.post') || root.contains(node)) return;
            var label = normalizeTitle(node.innerText || node.textContent);
            if (!label || label.length < 3 || label.length > 180) return;
            var score = 100 - priority * 10;
            if (expected && (label === expected || label.indexOf(expected) === 0 || expected.indexOf(label) === 0)) score += 1000;
            if (node.matches('h1')) score += 30;
            candidates.push({ node: node, score: score });
          });
        } catch (e) {}
      });
      candidates.sort(function (a, b) { return b.score - a.score; });
      if (!candidates.length) return null;
      var heading = candidates[0].node;
      return heading.closest('.topic-title-container, .topic-title, .page-title') || heading;
    }

    function placeButtonUnderTitle() {
      var heading = findTopicHeading();
      if (heading && heading.parentNode) {
        if (root.parentNode !== heading.parentNode || root.previousElementSibling !== heading) {
          heading.parentNode.insertBefore(root, heading.nextSibling);
        }
        root.style.display = 'block';
        root.style.visibility = 'visible';
        root.dataset.nw3dPlaced = 'title';
        return true;
      }
      var nodes = findContributionNodes();
      if (!nodes.length) return false;
      var anchor = nodes[0].closest('article, .post, .post-entry, [id^="post_"], [id^="p"]') || nodes[0].closest('.postbody') || nodes[0];
      if (!anchor || !anchor.parentNode) return false;
      if (root.parentNode !== anchor.parentNode || root.nextElementSibling !== anchor) anchor.parentNode.insertBefore(root, anchor);
      root.style.display = 'block';
      root.style.visibility = 'visible';
      root.dataset.nw3dPlaced = 'fallback';
      return true;
    }

    function renderTranscript() {
      transcript.textContent = '';
      sentences.forEach(function (sentence, index) {
        var item = document.createElement('button');
        item.type = 'button';
        item.className = 'nw3d-sentence';
        item.dataset.index = String(index);
        item.textContent = (index + 1) + '. ' + sentence;
        item.addEventListener('click', function () { startAt(index); });
        transcript.appendChild(item);
      });
    }

    function renderCurrentWords(sentence) {
      currentText.textContent = '';
      var parts = String(sentence || '').match(/\s+|\S+/gu) || [sentence || ''];
      var charPos = 0;
      parts.forEach(function (part) {
        if (/^\s+$/u.test(part)) {
          currentText.appendChild(document.createTextNode(part));
          charPos += part.length;
        } else {
          var span = document.createElement('span');
          span.className = 'nw3d-word';
          span.dataset.start = String(charPos);
          span.dataset.end = String(charPos + part.length);
          span.textContent = part;
          currentText.appendChild(span);
          charPos += part.length;
        }
      });
    }

    function markCurrentWord(charIndex) {
      var words = currentText.querySelectorAll('.nw3d-word');
      var active = false;
      words.forEach(function (word) {
        var start = Number(word.dataset.start || 0);
        var end = Number(word.dataset.end || 0);
        var selected = charIndex >= start && charIndex < end;
        word.classList.toggle('nw3d-word-active', selected);
        if (selected) active = true;
      });
      if (!active && words.length && charIndex >= 0) words[words.length - 1].classList.add('nw3d-word-active');
    }

    function updateProgress() {
      var total = sentences.length || 0;
      var percent = total ? Math.min(100, Math.round(((sentenceIndex + (speaking || paused ? 0.5 : 0)) / total) * 100)) : 0;
      progressBar.style.width = percent + '%';
      progressText.textContent = percent + '%';
      progressCount.textContent = total ? 'المقطع ' + Math.min(sentenceIndex + 1, total) + ' من ' + total : 'بانتظار التشغيل';
      partLabel.textContent = 'المقطع ' + (total ? Math.min(sentenceIndex + 1, total) : 0) + ' من ' + total;
      transcript.querySelectorAll('.nw3d-sentence').forEach(function (el) {
        var selected = Number(el.dataset.index) === sentenceIndex;
        el.classList.toggle('nw3d-selected', selected);
        if (selected && (speaking || paused)) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    }

    function updatePlayButton() {
      if (paused) { playBtn.textContent = '▶'; playBtn.title = 'استئناف'; playBtn.setAttribute('aria-label', 'استئناف القراءة'); }
      else if (speaking) { playBtn.textContent = 'Ⅱ'; playBtn.title = 'إيقاف مؤقت'; playBtn.setAttribute('aria-label', 'إيقاف مؤقت'); }
      else { playBtn.textContent = '▶'; playBtn.title = 'تشغيل'; playBtn.setAttribute('aria-label', 'تشغيل القراءة'); }
      stage.classList.toggle('nw3d-speaking', speaking && !paused);
    }

    function isArabicVoice(voice) {
      return !!voice && /^ar(?:[-_]|$)/i.test(String(voice.lang || '').trim());
    }

    function populateVoices() {
      var oldValue = voiceSelect.value || 'external';
      voices = hasSpeech ? (window.speechSynthesis.getVoices() || []) : [];
      arabicVoices = voices.filter(isArabicVoice);
      voiceSelect.textContent = '';

      var externalOption = document.createElement('option');
      externalOption.value = 'external';
      externalOption.textContent = 'نوسا — صوت عربي فصيح مستقل';
      voiceSelect.appendChild(externalOption);

      if (piperVoiceCatalog.length) {
        var piperGroup = document.createElement('optgroup');
        piperGroup.label = 'أصوات عربية خارجية إضافية — Piper';
        piperVoiceCatalog.forEach(function (voice) {
          var option = document.createElement('option');
          option.value = 'piper:' + voice.key;
          var quality = voice.quality === 'medium' ? 'جودة متوسطة' : (voice.quality === 'low' ? 'جودة منخفضة' : String(voice.quality || 'صوت عربي'));
          option.textContent = (voice.name || voice.key) + ' — ' + quality;
          piperGroup.appendChild(option);
        });
        voiceSelect.appendChild(piperGroup);
      }

      if (extraArabicPiperVoices.length) {
        var extraGroup = document.createElement('optgroup');
        extraGroup.label = 'أصوات عربية خارجية إضافية — نماذج Piper';
        extraArabicPiperVoices.forEach(function (voice) {
          var option = document.createElement('option');
          option.value = 'piperx:' + voice.key;
          option.textContent = voice.name + ' — ' + voice.size;
          extraGroup.appendChild(option);
        });
        voiceSelect.appendChild(extraGroup);
      }

      if (voices.length) {
        var arabicGroup = document.createElement('optgroup');
        arabicGroup.label = 'الأصوات العربية المثبتة في المتصفح';
        voices.forEach(function (voice, index) {
          if (!isArabicVoice(voice)) return;
          var option = document.createElement('option');
          option.value = 'local:' + index;
          option.textContent = (voice.lang || 'ar') + ' — ' + voice.name;
          arabicGroup.appendChild(option);
        });
        if (arabicGroup.children.length) voiceSelect.appendChild(arabicGroup);

        var otherGroup = document.createElement('optgroup');
        otherGroup.label = 'بقية الأصوات المثبتة في المتصفح (قد لا تنطق العربية بدقة)';
        voices.forEach(function (voice, index) {
          if (isArabicVoice(voice)) return;
          var option = document.createElement('option');
          option.value = 'local:' + index;
          option.textContent = (voice.lang || 'لغة غير محددة') + ' — ' + voice.name;
          otherGroup.appendChild(option);
        });
        if (otherGroup.children.length) voiceSelect.appendChild(otherGroup);
      }

      var validOld = oldValue === 'external' || /^local:\d+$/.test(oldValue) && Number(oldValue.split(':')[1]) < voices.length || /^piper:/.test(oldValue) && piperVoiceCatalog.some(function (voice) { return 'piper:' + voice.key === oldValue; }) || /^piperx:/.test(oldValue) && extraArabicPiperVoices.some(function (voice) { return 'piperx:' + voice.key === oldValue; });
      voiceSelect.value = validOld ? oldValue : 'external';
      chooseVoice();
    }

    function releaseExtraPiperEngine() {
      customPiperEngineRequestId += 1;
      if (customPiperEngine && customPiperEngine.session) {
        try { customPiperEngine.session.release(); } catch (error) {}
      }
      customPiperEngine = null;
      customPiperEngineKey = '';
      customPiperEnginePromise = null;
      customPiperEnginePromiseKey = '';
    }

    function chooseVoice() {
      var value = voiceSelect.value || 'external';
      if (value === 'external') {
        releaseExtraPiperEngine();
        selectedVoice = null;
        selectedPiperVoiceId = '';
        selectedCustomPiperId = '';
        return 'external';
      }
      if (value.indexOf('piper:') === 0) {
        releaseExtraPiperEngine();
        selectedVoice = null;
        selectedPiperVoiceId = value.slice(6);
        selectedCustomPiperId = '';
        return selectedPiperVoiceId ? 'piper' : null;
      }
      if (value.indexOf('piperx:') === 0) {
        selectedVoice = null;
        selectedPiperVoiceId = '';
        selectedCustomPiperId = value.slice(7);
        return selectedCustomPiperId ? 'piperx' : null;
      }
      if (value.indexOf('local:') === 0) {
        releaseExtraPiperEngine();
        var index = Number(value.split(':')[1]);
        selectedVoice = voices[index] || null;
        selectedPiperVoiceId = '';
        selectedCustomPiperId = '';
        return selectedVoice ? 'local' : null;
      }
      releaseExtraPiperEngine();
      selectedVoice = null;
      selectedPiperVoiceId = '';
      selectedCustomPiperId = '';
      return null;
    }

    function ensurePiperEngine() {
      if (piperTTS) return Promise.resolve(piperTTS);
      if (piperLoadPromise) return piperLoadPromise;
      setStatus('جارٍ تجهيز قائمة الأصوات العربية الإضافية. لن يُنزّل نموذج الصوت إلا عند اختياره.');
      piperLoadPromise = import('https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm')
        .then(function (module) {
          if (!module || typeof module.predict !== 'function' || typeof module.voices !== 'function') {
            throw new Error('واجهة Piper غير مكتملة.');
          }
          piperTTS = module;
          return module.voices();
        })
        .then(function (catalog) {
          piperVoiceCatalog = (Array.isArray(catalog) ? catalog : []).filter(function (voice) {
            return voice && voice.key && /^ar(?:_|-)/i.test(String(voice.key));
          });
          piperLoadPromise = null;
          populateVoices();
          if (stage.classList.contains('nw3d-open')) {
            setStatus(piperVoiceCatalog.length ? 'أضيفت الأصوات العربية الخارجية إلى القائمة. اختر الصوت الذي تفضله.' : 'لم تُرجع مكتبة Piper أصواتًا عربية متاحة؛ تبقى أصوات نوسا والمتصفح ظاهرة.');
          }
          return piperTTS;
        })
        .catch(function (error) {
          piperLoadPromise = null;
          if (stage.classList.contains('nw3d-open')) setStatus('تعذّر تحميل قائمة Piper الخارجية؛ يمكنك استخدام محرك نوسا أو أصوات المتصفح.');
          throw error;
        });
      return piperLoadPromise;
    }

    /* محرك Piper إضافي للنماذج العربية المجتمعية المستضافة على Hugging Face. */
    var CUSTOM_PIPER_ONNX_BASE = 'https://cdnjs.cloudflare.com/ajax/libs/onnxruntime-web/1.18.0/';
    var CUSTOM_PIPER_PHONEMIZER_BASE = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/';

    function loadReaderScript(url, readyCheck) {
      if (readyCheck && readyCheck()) return Promise.resolve();
      var selector = 'script[data-nw3d-external="' + url.replace(/"/g, '') + '"]';
      var existing = document.querySelector(selector);
      if (existing) {
        return new Promise(function (resolve, reject) {
          if (existing.dataset.loaded === '1' && (!readyCheck || readyCheck())) { resolve(); return; }
          existing.addEventListener('load', function () { if (!readyCheck || readyCheck()) resolve(); else reject(new Error('لم يكتمل تحميل مكتبة الصوت.')); }, { once: true });
          existing.addEventListener('error', function () { reject(new Error('تعذّر تحميل مكتبة الصوت الخارجية.')); }, { once: true });
        });
      }
      return new Promise(function (resolve, reject) {
        var script = document.createElement('script');
        script.src = url;
        script.async = true;
        script.crossOrigin = 'anonymous';
        script.dataset.nw3dExternal = url;
        script.onload = function () {
          script.dataset.loaded = '1';
          if (readyCheck && !readyCheck()) { reject(new Error('لم تظهر واجهة مكتبة الصوت بعد التحميل.')); return; }
          resolve();
        };
        script.onerror = function () { script.remove(); reject(new Error('تعذّر تنزيل مكتبة الصوت الخارجية.')); };
        (document.head || document.documentElement).appendChild(script);
      });
    }

    function ensureCustomPiperRuntime() {
      if (customPiperRuntimePromise) return customPiperRuntimePromise;
      customPiperRuntimePromise = loadReaderScript(
        'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/ort.min.js',
        function () { return !!(window.ort && window.ort.InferenceSession); }
      ).then(function () {
        window.ort.env.wasm.wasmPaths = CUSTOM_PIPER_ONNX_BASE;
        window.ort.env.wasm.numThreads = 1;
        return loadReaderScript(
          CUSTOM_PIPER_PHONEMIZER_BASE + 'piper_phonemize.js',
          function () { return typeof window.createPiperPhonemize === 'function'; }
        );
      }).catch(function (error) {
        customPiperRuntimePromise = null;
        throw error;
      });
      return customPiperRuntimePromise;
    }

    function ensureCustomPiperPhonemizer() {
      if (customPiperPhonemizer) return Promise.resolve(customPiperPhonemizer);
      if (customPiperPhonemizerPromise) return customPiperPhonemizerPromise;
      customPiperPhonemizerPromise = ensureCustomPiperRuntime().then(function () {
        return window.createPiperPhonemize({
          print: function (line) {
            try { customPiperPhonemeOutput.push(JSON.parse(line)); }
            catch (error) { /* تجاهل السطور غير المنسقة بصيغة JSON */ }
          },
          printErr: function (line) { if (window.console && console.warn) console.warn('[Nawasa Piper]', line); },
          locateFile: function (fileName) { return CUSTOM_PIPER_PHONEMIZER_BASE + fileName; }
        });
      }).then(function (module) {
        customPiperPhonemizer = module;
        customPiperPhonemizerPromise = null;
        return module;
      }).catch(function (error) {
        customPiperPhonemizerPromise = null;
        throw error;
      });
      return customPiperPhonemizerPromise;
    }

    function getExtraPiperVoice(key) {
      for (var i = 0; i < extraArabicPiperVoices.length; i++) {
        if (extraArabicPiperVoices[i].key === key) return extraArabicPiperVoices[i];
      }
      return null;
    }

    function fetchReaderAsset(url, asJson) {
      return fetch(url, { mode: 'cors', credentials: 'omit' }).then(function (response) {
        if (!response.ok) throw new Error('تعذّر تنزيل ملف الصوت: ' + response.status);
        return asJson ? response.json() : response.arrayBuffer();
      });
    }

    function ensureExtraPiperEngine(key) {
      if (customPiperEngine && customPiperEngineKey === key) return Promise.resolve(customPiperEngine);
      if (customPiperEnginePromise && customPiperEnginePromiseKey === key) return customPiperEnginePromise;
      var voice = getExtraPiperVoice(key);
      if (!voice) return Promise.reject(new Error('الصوت العربي المطلوب غير موجود.'));
      if (customPiperEngine && customPiperEngine.session) {
        try { customPiperEngine.session.release(); } catch (error) {}
        customPiperEngine = null;
        customPiperEngineKey = '';
      }
      var requestId = ++customPiperEngineRequestId;
      customPiperEnginePromiseKey = key;
      setStatus('جارٍ تجهيز محرك الصوت، ثم تنزيل نموذج «' + voice.name + '» (' + voice.size + ') لأول مرة.');
      var loadPromise = Promise.all([
        ensureCustomPiperPhonemizer(),
        fetchReaderAsset(voice.modelUrl, false),
        fetchReaderAsset(voice.configUrl, true)
      ]).then(function (results) {
        var config = results[2];
        if (!config || !config.phoneme_id_map || !config.espeak) throw new Error('ملف إعدادات الصوت غير مكتمل.');
        return window.ort.InferenceSession.create(results[1], { executionProviders: ['wasm'] }).then(function (session) {
          if (requestId !== customPiperEngineRequestId) {
            try { session.release(); } catch (error) {}
            throw new Error('تم تغيير الصوت قبل اكتمال تحميل النموذج.');
          }
          customPiperEngine = {
            key: key,
            config: config,
            sampleRate: Number(config.audio && config.audio.sample_rate) || 22050,
            session: session
          };
          customPiperEngineKey = key;
          if (requestId === customPiperEngineRequestId) {
            customPiperEnginePromise = null;
            customPiperEnginePromiseKey = '';
          }
          return customPiperEngine;
        });
      }).catch(function (error) {
        if (requestId === customPiperEngineRequestId) {
          customPiperEnginePromise = null;
          customPiperEnginePromiseKey = '';
        }
        throw error;
      });
      customPiperEnginePromise = loadPromise;
      return loadPromise;
    }

    function customPiperWav(samples, sampleRate) {
      var buffer = new ArrayBuffer(44 + samples.length * 2);
      var view = new DataView(buffer);
      function writeText(offset, value) {
        for (var i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i));
      }
      writeText(0, 'RIFF'); view.setUint32(4, 36 + samples.length * 2, true);
      writeText(8, 'WAVE'); writeText(12, 'fmt ');
      view.setUint32(16, 16, true); view.setUint16(20, 1, true);
      view.setUint16(22, 1, true); view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true);
      view.setUint16(34, 16, true); writeText(36, 'data');
      view.setUint32(40, samples.length * 2, true);
      for (var j = 0; j < samples.length; j++) {
        var sample = Math.max(-1, Math.min(1, samples[j]));
        view.setInt16(44 + j * 2, sample < 0 ? sample * 32768 : sample * 32767, true);
      }
      return new Blob([buffer], { type: 'audio/wav' });
    }

    function synthesizeExtraPiper(engine, text) {
      return ensureCustomPiperPhonemizer().then(function (phonemizer) {
        customPiperPhonemeOutput = [];
        var language = String(engine.config.espeak.voice || 'ar');
        var code = phonemizer.callMain([
          '--espeak_data', '/espeak-ng-data',
          '--language', language,
          '--input', JSON.stringify([{ text: String(text || '') }])
        ]);
        if (code !== 0) throw new Error('تعذّر تحويل النص العربي إلى مقاطع صوتية.');
        var result = customPiperPhonemeOutput.filter(function (item) { return item && Array.isArray(item.phoneme_ids); })[0];
        if (!result || !result.phoneme_ids.length) throw new Error('لم ينتج محرك النطق رموزًا صوتية.');
        var ids = result.phoneme_ids;
        var eosArray = engine.config.phoneme_id_map['$'] || [2];
        var eosId = Number(eosArray[0]);
        var sequences = [], current = [];
        ids.forEach(function (id) {
          current.push(Number(id));
          if (Number(id) === eosId) { sequences.push(current); current = []; }
        });
        if (current.length) sequences.push(current);
        if (!sequences.length) throw new Error('المقطع الصوتي فارغ.');
        var inference = engine.config.inference || {};
        var audioParts = [];
        var totalLength = 0;
        var chain = Promise.resolve();
        sequences.forEach(function (sequence, index) {
          chain = chain.then(function () {
            var input = BigInt64Array.from(sequence.map(function (value) { return BigInt(value); }));
            var feeds = {
              input: new window.ort.Tensor('int64', input, [1, input.length]),
              input_lengths: new window.ort.Tensor('int64', BigInt64Array.from([BigInt(input.length)]), [1]),
              scales: new window.ort.Tensor('float32', Float32Array.from([
                Number(inference.noise_scale) || 0.667,
                Number(inference.length_scale) || 1,
                Number(inference.noise_w) || 0.8
              ]), [3])
            };
            return engine.session.run(feeds).then(function (outputs) {
              var output = outputs.output || outputs[Object.keys(outputs)[0]];
              if (!output || !output.data) throw new Error('لم ينتج نموذج الصوت بيانات صالحة.');
              var pcm = output.data instanceof Float32Array ? output.data : Float32Array.from(output.data);
              audioParts.push(pcm); totalLength += pcm.length;
              if (index < sequences.length - 1) {
                var silence = new Float32Array(Math.round(engine.sampleRate * 0.12));
                audioParts.push(silence); totalLength += silence.length;
              }
            });
          });
        });
        return chain.then(function () {
          var merged = new Float32Array(totalLength);
          var offset = 0;
          audioParts.forEach(function (part) { merged.set(part, offset); offset += part.length; });
          return customPiperWav(merged, engine.sampleRate);
        });
      });
    }

    function playExtraPiperCurrent(expectedRun) {
      if (expectedRun !== runId || !sentences.length) return;
      if (sentenceIndex >= sentences.length) { finishReading(expectedRun); return; }
      var voice = getExtraPiperVoice(selectedCustomPiperId);
      if (!voice || piperGenerating) return;
      var sentence = sentences[sentenceIndex];
      renderCurrentWords(sentence);
      liveLabel.textContent = 'الصوت العربي الخارجي';
      speaking = true; paused = false; piperGenerating = true;
      updateProgress(); updatePlayButton();
      setStatus('جارٍ تحميل «' + voice.name + '» أو توليد المقطع الصوتي. قد يستغرق أول تشغيل وقتًا أطول بسبب تنزيل النموذج.');
      ensureExtraPiperEngine(voice.key).then(function (engine) {
        if (expectedRun !== runId) return null;
        return synthesizeExtraPiper(engine, sentence);
      }).then(function (blob) {
        if (expectedRun !== runId || !blob) return;
        piperGenerating = false;
        clearPiperAudio();
        activePiperObjectUrl = URL.createObjectURL(blob);
        activePiperAudio = new Audio(activePiperObjectUrl);
        activePiperAudio.preload = 'auto';
        activePiperAudio.playbackRate = Number(rateInput.value) || 0.7;
        activePiperAudio.preservesPitch = true;
        activePiperAudio.onended = function () {
          if (expectedRun !== runId || paused) return;
          clearPiperAudio(); sentenceIndex += 1; updateProgress(); playExtraPiperCurrent(expectedRun);
        };
        activePiperAudio.onerror = function () {
          if (expectedRun !== runId) return;
          speaking = false; paused = false; updatePlayButton();
          setStatus('تعذّر تشغيل الصوت الخارجي. جرّب صوتًا عربيًا آخر.');
        };
        if (paused) {
          speaking = false;
          liveLabel.textContent = 'الصوت جاهز للاستكمال';
          setStatus('تم تجهيز المقطع الصوتي. اضغط تشغيل للاستماع إليه.');
          updatePlayButton();
          return;
        }
        return activePiperAudio.play().then(function () {
          if (expectedRun !== runId) return;
          speaking = true; paused = false;
          liveLabel.textContent = 'تتم القراءة بالصوت العربي الخارجي';
          setStatus('تتم القراءة بالنموذج العربي المختار.');
          updatePlayButton();
        }).catch(function () {
          if (expectedRun !== runId) return;
          speaking = false; paused = true;
          setStatus('تم توليد الصوت. اضغط تشغيل مرة أخرى للسماح بتشغيله في المتصفح.');
          updatePlayButton();
        });
      }).catch(function (error) {
        if (expectedRun !== runId) return;
        piperGenerating = false; speaking = false; paused = false; updatePlayButton();
        liveLabel.textContent = 'تعذّر توليد الصوت';
        setStatus('تعذّر تشغيل هذا النموذج. تحقق من اتصال الإنترنت وذاكرة الجهاز، أو اختر صوتًا آخر.');
        if (window.console && console.warn) console.warn('[Nawasa extra Arabic voice]', error);
      });
    }

    function setStatus(text) { statusBox.textContent = text; }

    function finishReading(expectedRun) {
      if (expectedRun !== runId) return;
      clearPiperAudio(); piperGenerating = false;
      speaking = false; paused = false;
      liveLabel.textContent = 'اكتملت القراءة';
      renderCurrentWords('انتهت قراءة الموضوع. يمكنك إعادة التشغيل متى شئت.');
      progressBar.style.width = '100%'; progressText.textContent = '100%';
      progressCount.textContent = 'اكتملت القراءة'; partLabel.textContent = 'اكتملت القراءة';
      updatePlayButton();
      setStatus('انتهت قراءة جميع المساهمات بالصوت العربي.');
    }

    function ensureAudioContext() {
      if (!audioContext) {
        var AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        try { audioContext = new AudioContextClass(); } catch (e) { return null; }
      }
      if (audioContext.state === 'suspended') {
        try { audioContext.resume().catch(function () {}); } catch (e) {}
      }
      return audioContext;
    }

    function ensureArabicEngine() {
      if (arabicTTS) return Promise.resolve(arabicTTS);
      if (ttsLoadPromise) return ttsLoadPromise;
      setStatus('جارٍ تحميل محرك نوسا العربي لأول مرة. قد يستغرق التحميل الأول بعض الوقت، وبعدها يُحفظ المحرك مؤقتًا على الجهاز.');
      ttsLoadPromise = import('https://cdn.jsdelivr.net/npm/nabra-tts@0/+esm')
        .then(function (module) {
          if (!module || !module.NabraTTS) throw new Error('لم يتم العثور على وحدة النطق العربية.');
          ttsModule = module.NabraTTS;
          return ttsModule.load({
            dtype: 'fp16',
            onProgress: function (progress) {
              if (!stage.classList.contains('nw3d-open') || !progress) return;
              var loaded = Number(progress.loaded || 0);
              var total = Number(progress.total || 0);
              if (total > 0) {
                var percent = Math.max(0, Math.min(100, Math.round(loaded / total * 100)));
                setStatus('جارٍ تحميل محرك النطق العربي… ' + percent + '%');
              } else {
                setStatus('جارٍ تحميل ملفات محرك النطق العربي…');
              }
            }
          }).catch(function () {
            /* بعض بيئات الاستضافة تمنع Web Workers؛ نجرب وضع التشغيل المتوافق */
            return ttsModule.load({ dtype: 'fp16', worker: false });
          });
        })
        .then(function (engine) {
          arabicTTS = engine;
          ttsLoadPromise = null;
          if (stage.classList.contains('nw3d-open')) setStatus('أصبح محرك نوسا العربي جاهزًا. اضغط تشغيل لبدء القراءة.');
          return arabicTTS;
        })
        .catch(function (error) {
          ttsLoadPromise = null;
          if (stage.classList.contains('nw3d-open')) setStatus('تعذّر تحميل محرك الصوت العربي. تحقق من اتصال الإنترنت أو جرّب تحديث الصفحة.');
          throw error;
        });
      return ttsLoadPromise;
    }

    function startPendingAudio(expectedRun) {
      if (expectedRun !== runId || paused || !pendingAudioBuffer || !audioContext) return;
      var buffer = pendingAudioBuffer;
      pendingAudioBuffer = null;
      try {
        var source = audioContext.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContext.destination);
        activeAudioSource = source;
        source.onended = function () {
          if (expectedRun !== runId || paused) return;
          activeAudioSource = null;
          chunkIndex += 1;
          playExternalChunk(expectedRun);
        };
        if (audioContext.state === 'suspended') audioContext.resume().catch(function () {});
        source.start(0);
      } catch (error) {
        speaking = false; paused = false; updatePlayButton();
        setStatus('تعذّر تشغيل المقطع الصوتي. أعد الضغط على تشغيل.');
      }
    }

    function playExternalChunk(expectedRun) {
      if (expectedRun !== runId) return;
      if (chunkIndex >= externalChunks.length) { finishReading(expectedRun); return; }
      if (!arabicTTS) {
        speaking = false; paused = false; updatePlayButton();
        setStatus('محرك النطق العربي ما زال قيد التحميل. انتظر حتى تظهر رسالة الجاهزية ثم اضغط تشغيل.');
        ensureArabicEngine().catch(function () {});
        return;
      }
      var context = ensureAudioContext();
      if (!context) {
        speaking = false; paused = false; updatePlayButton();
        setStatus('هذا المتصفح لا يدعم تشغيل الصوت المطلوب. استخدم إصدارًا حديثًا من Chrome أو Edge.');
        return;
      }
      var chunk = externalChunks[chunkIndex];
      sentenceIndex = chunk.sentenceIndex;
      renderCurrentWords(chunk.text);
      liveLabel.textContent = 'محرك نوسا العربي يعمل';
      speaking = true; paused = false;
      updateProgress(); updatePlayButton();
      setStatus('يحوّل محرك نوسا النص إلى صوت عربي…');

      var speed = Number(rateInput.value) || 0.7;
      arabicTTS.generate(chunk.text, { speed: speed })
        .then(function (result) {
          if (expectedRun !== runId) return;
          var pcm = result && result.audio;
          var sampleRate = Number(result && result.sampleRate) || 24000;
          if (!pcm || !pcm.length) throw new Error('لم ينتج محرك النطق بيانات صوتية.');
          var buffer = context.createBuffer(1, pcm.length, sampleRate);
          if (typeof buffer.copyToChannel === 'function') buffer.copyToChannel(pcm, 0);
          else buffer.getChannelData(0).set(pcm);
          pendingAudioBuffer = buffer;
          if (!paused) startPendingAudio(expectedRun);
        })
        .catch(function (error) {
          if (expectedRun !== runId) return;
          speaking = false; paused = false; updatePlayButton();
          liveLabel.textContent = 'تعذّر توليد الصوت';
          setStatus('تعذّر توليد هذا المقطع باللغة العربية. جرّب إعادة تشغيله أو خفّض طول المقطع بتحديث الصفحة.');
        });
    }

    function speakLocalCurrent(expectedRun) {
      if (!hasSpeech || expectedRun !== runId || !sentences.length) return;
      if (sentenceIndex >= sentences.length) { finishReading(expectedRun); return; }
      if (!isArabicVoice(selectedVoice)) {
        setStatus('تنبيه: الصوت المختار ليس عربيًا (' + String(selectedVoice.lang || 'لغة غير محددة') + ')؛ قد ينطق النص العربي بلكنة غير دقيقة. اختر صوتًا يبدأ رمزه بـ ar للحصول على نطق عربي أفضل.');
      }
      var sentence = sentences[sentenceIndex];
      renderCurrentWords(sentence);
      liveLabel.textContent = 'تتم القراءة الآن';
      speaking = true; paused = false;
      updateProgress(); updatePlayButton();
      var utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = selectedVoice.lang || 'ar-EG';
      utterance.voice = selectedVoice;
      utterance.rate = Number(rateInput.value) || 0.7;
      utterance.pitch = 1;
      utterance.onboundary = function (event) {
        if (expectedRun === runId && typeof event.charIndex === 'number') markCurrentWord(event.charIndex);
      };
      utterance.onend = function () {
        if (expectedRun !== runId || paused) return;
        sentenceIndex += 1;
        updateProgress();
        speakLocalCurrent(expectedRun);
      };
      utterance.onerror = function (event) {
        if (expectedRun !== runId || event.error === 'canceled' || event.error === 'interrupted') return;
        speaking = false; paused = false; updatePlayButton();
        setStatus('تعذّر إكمال النطق بهذا الصوت المحلي. اختر صوتًا عربيًا آخر أو استخدم محرك نوسا العربي.');
      };
      try { window.speechSynthesis.speak(utterance); }
      catch (error) {
        speaking = false; updatePlayButton();
        setStatus('المتصفح لم يتمكن من تشغيل الصوت المحلي. اختر محرك نوسا العربي.');
      }
    }

    function clearPiperAudio() {
      if (activePiperAudio) {
        try { activePiperAudio.onended = null; activePiperAudio.onerror = null; activePiperAudio.pause(); activePiperAudio.removeAttribute('src'); activePiperAudio.load(); } catch (e) {}
        activePiperAudio = null;
      }
      if (activePiperObjectUrl) {
        try { URL.revokeObjectURL(activePiperObjectUrl); } catch (e) {}
        activePiperObjectUrl = '';
      }
    }

    function playPiperCurrent(expectedRun) {
      if (expectedRun !== runId || !sentences.length) return;
      if (sentenceIndex >= sentences.length) { finishReading(expectedRun); return; }
      var voiceId = selectedPiperVoiceId;
      if (!voiceId) { setStatus('اختر صوتًا عربيًا من مجموعة Piper أولًا.'); return; }
      if (piperGenerating) return;
      var sentence = sentences[sentenceIndex];
      renderCurrentWords(sentence);
      liveLabel.textContent = 'الصوت العربي الخارجي';
      speaking = true; paused = false;
      piperGenerating = true;
      updateProgress(); updatePlayButton();
      setStatus('جارٍ تجهيز الصوت العربي الخارجي. قد يستغرق التنزيل الأول وقتًا، ثم يُحفظ النموذج على الجهاز.');

      ensurePiperEngine().then(function (engine) {
        if (expectedRun !== runId) return null;
        return engine.predict({ text: sentence, voiceId: voiceId }, function (progress) {
          if (expectedRun !== runId || !progress) return;
          var loaded = Number(progress.loaded || 0), total = Number(progress.total || 0);
          if (total > 0) setStatus('جارٍ تنزيل نموذج الصوت العربي… ' + Math.round(loaded / total * 100) + '%');
        });
      }).then(function (blob) {
        if (expectedRun !== runId || !blob) return;
        piperGenerating = false;
        clearPiperAudio();
        activePiperObjectUrl = URL.createObjectURL(blob);
        activePiperAudio = new Audio(activePiperObjectUrl);
        activePiperAudio.preload = 'auto';
        activePiperAudio.playbackRate = Number(rateInput.value) || 0.7;
        activePiperAudio.preservesPitch = true;
        activePiperAudio.webkitPreservesPitch = true;
        activePiperAudio.mozPreservesPitch = true;
        activePiperAudio.onended = function () {
          if (expectedRun !== runId || paused) return;
          clearPiperAudio();
          sentenceIndex += 1;
          updateProgress();
          playPiperCurrent(expectedRun);
        };
        activePiperAudio.onerror = function () {
          if (expectedRun !== runId) return;
          speaking = false; paused = false; updatePlayButton();
          setStatus('تعذّر تشغيل ملف الصوت الخارجي. جرّب اختيار صوت آخر أو استخدم محرك نوسا.');
        };
        if (paused) {
          speaking = false;
          liveLabel.textContent = 'الصوت جاهز للاستكمال';
          setStatus('تم تجهيز المقطع الصوتي. اضغط تشغيل للاستماع إليه.');
          updatePlayButton();
          return;
        }
        return activePiperAudio.play().then(function () {
          if (expectedRun !== runId) return;
          speaking = true; paused = false;
          liveLabel.textContent = 'تتم القراءة بالصوت العربي الخارجي';
          setStatus('يقرأ Piper النص العربي بالصوت المختار.');
          updatePlayButton();
        }).catch(function () {
          if (expectedRun !== runId) return;
          speaking = false; paused = true;
          liveLabel.textContent = 'الصوت جاهز للتشغيل';
          setStatus('تم توليد الصوت. اضغط تشغيل مرة أخرى للسماح بتشغيله في المتصفح.');
          updatePlayButton();
        });
      }).catch(function (error) {
        if (expectedRun !== runId) return;
        piperGenerating = false;
        speaking = false; paused = false; updatePlayButton();
        liveLabel.textContent = 'تعذّر توليد الصوت';
        setStatus('تعذّر إنشاء الصوت بهذا النموذج. جرّب صوت Piper الآخر أو استخدم محرك نوسا العربي.');
      });
    }

    function startAt(index) {
      var source = chooseVoice();
      if (!sentences.length) return;
      if (!source) { setStatus('مصدر الصوت المحدد غير متاح. اختر محرك نوسا أو صوتًا مثبتًا أو صوت Piper.'); return; }
      runId += 1;
      var thisRun = runId;
      if (hasSpeech) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      if (activeAudioSource) {
        try { activeAudioSource.onended = null; activeAudioSource.stop(); } catch (e) {}
        activeAudioSource = null;
      }
      clearPiperAudio();
      piperGenerating = false;
      pendingAudioBuffer = null;
      sentenceIndex = Math.max(0, Math.min(index, sentences.length - 1));
      speaking = false; paused = false;
      if (source === 'external') {
        if (!externalChunks.length) buildExternalChunks();
        chunkIndex = externalChunks.findIndex(function (item) { return item.sentenceIndex >= sentenceIndex; });
        if (chunkIndex < 0) chunkIndex = 0;
        ensureAudioContext();
        if (!arabicTTS) {
          setStatus('محرك نوسا العربي لم يكتمل تحميله بعد. انتظر رسالة الجاهزية ثم اضغط تشغيل.');
          ensureArabicEngine().catch(function () {});
          updatePlayButton();
          return;
        }
        playExternalChunk(thisRun);
      } else if (source === 'piper') {
        playPiperCurrent(thisRun);
      } else if (source === 'piperx') {
        playExtraPiperCurrent(thisRun);
      } else {
        speakLocalCurrent(thisRun);
      }
    }

    function togglePlayback() {
      var source = chooseVoice();
      if (!source) { setStatus('مصدر الصوت غير متاح. اختر محرك نوسا أو صوتًا من القائمة.'); return; }
      if (!sentences.length) { setStatus('لم أتمكن من العثور على نص المساهمات في هذه الصفحة.'); return; }
      if (speaking && !paused) {
        if (source === 'external' && audioContext) {
          try { audioContext.suspend(); } catch (e) {}
        } else if ((source === 'piper' || source === 'piperx') && activePiperAudio) {
          try { activePiperAudio.pause(); } catch (e) {}
        } else if (source === 'local' && hasSpeech) {
          try { window.speechSynthesis.pause(); } catch (e) {}
        }
        paused = true; speaking = false;
        liveLabel.textContent = 'القراءة متوقفة مؤقتًا';
        setStatus('تم إيقاف القراءة مؤقتًا. اضغط تشغيل للاستكمال.');
        updatePlayButton(); updateProgress();
      } else if (paused) {
        if (source === 'external') {
          if (audioContext && audioContext.state === 'suspended') audioContext.resume().catch(function () {});
          paused = false; speaking = true;
          if (pendingAudioBuffer) startPendingAudio(runId);
        } else if (source === 'piper' || source === 'piperx') {
          paused = false; speaking = !!activePiperAudio || piperGenerating;
          if (activePiperAudio) {
            activePiperAudio.play().then(function () {
              if (stage.classList.contains('nw3d-open')) setStatus('استؤنفت القراءة بالصوت العربي الخارجي.');
            }).catch(function () {
              speaking = false; paused = true;
              setStatus('اضغط تشغيل مرة أخرى للسماح بتشغيل الصوت.');
              updatePlayButton();
            });
          } else if (!piperGenerating) {
            if (source === 'piperx') playExtraPiperCurrent(runId);
            else playPiperCurrent(runId);
          }
        } else if (source === 'local' && hasSpeech) {
          try { window.speechSynthesis.resume(); paused = false; speaking = true; }
          catch (e) { startAt(sentenceIndex); return; }
        }
        liveLabel.textContent = 'تتم القراءة الآن';
        setStatus('استؤنفت القراءة بالصوت المختار.');
        updatePlayButton(); updateProgress();
      } else {
        startAt(sentenceIndex < sentences.length ? sentenceIndex : 0);
      }
    }

    function stopPlayback() {
      runId += 1;
      if (hasSpeech) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      if (activeAudioSource) {
        try { activeAudioSource.onended = null; activeAudioSource.stop(); } catch (e) {}
        activeAudioSource = null;
      }
      pendingAudioBuffer = null;
      clearPiperAudio(); piperGenerating = false;
      if (audioContext && audioContext.state === 'running') {
        try { audioContext.suspend(); } catch (e) {}
      }
      speaking = false; paused = false;
      liveLabel.textContent = 'تم إيقاف القراءة';
      updatePlayButton(); updateProgress();
      setStatus('تم إيقاف القراءة. يمكنك بدء التشغيل من جديد.');
    }

    function getReadableTopicTitle() {
      var heading = findTopicHeading();
      var title = heading ? String(heading.innerText || heading.textContent || '').trim() : '';
      title = title.replace(/\s+/g, ' ');
      if (!title || title.length > 220) title = String(document.title || 'قراءة الموضوع').split(/\s+[|–—-]\s+/)[0].trim();
      return title || 'قراءة الموضوع';
    }

    function renderReadingBody(text) {
      readingBody.textContent = '';
      var clean = String(text || '').replace(/\r/g, '').trim();
      var paragraphs = clean.split(/\n\s*\n+/).map(function (part) { return part.trim(); }).filter(Boolean);
      if (!paragraphs.length && clean) paragraphs = [clean];
      paragraphs.forEach(function (paragraph) {
        var p = document.createElement('p');
        var lines = paragraph.split(/\n/);
        lines.forEach(function (line, index) {
          if (index) p.appendChild(document.createElement('br'));
          p.appendChild(document.createTextNode(line));
        });
        readingBody.appendChild(p);
      });
      if (!paragraphs.length) {
        var empty = document.createElement('p');
        empty.textContent = 'لم يتم العثور على نص الموضوع. حاول تحديث الصفحة ثم فتح نافذة القراءة مرة أخرى.';
        readingBody.appendChild(empty);
      }
      var wordCount = clean ? clean.split(/\s+/).filter(Boolean).length : 0;
      readingStats.textContent = wordCount ? 'عدد الكلمات التقريبي: ' + wordCount.toLocaleString('ar-EG') + ' كلمة' : 'لا يوجد نص متاح للعرض';
    }

    function setReadingFont(nextSize) {
      currentReadingFont = Math.max(20, Math.min(36, nextSize));
      readingBody.style.fontSize = currentReadingFont + 'px';
    }

    function openReadingWindow() {
      var allText = collectTopicText();
      readingTitle.textContent = getReadableTopicTitle();
      renderReadingBody(allText);
      currentReadingFont = window.innerWidth <= 560 ? 22 : 26;
      setReadingFont(currentReadingFont);
      readingScroll.scrollTop = 0;
      readingStage.classList.add('nwr-open');
      readingStage.setAttribute('aria-hidden', 'false');
      previousReadingOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      readCloseBtn.focus();
    }

    function closeReadingWindow() {
      readingStage.classList.remove('nwr-open');
      readingStage.setAttribute('aria-hidden', 'true');
      document.documentElement.style.overflow = previousReadingOverflow;
      readOpenBtn.focus();
    }

    function openPlayer() {
      var allText = collectTopicText();
      sentences = splitSentences(allText);
      buildExternalChunks();
      sentenceIndex = 0; chunkIndex = 0;
      if (!sentences.length) {
        setStatus('لم أتمكن من التقاط نص المساهمات. حدّث الصفحة، أو راجع موضع عنصر القارئ.');
        currentText.textContent = 'تعذّر العثور على نص الموضوع.';
        transcript.textContent = 'لم يتم العثور على نص قابل للقراءة.';
      } else {
        renderTranscript();
        renderCurrentWords('أصبح الموضوع جاهزًا للاستماع. اضغط تشغيل.');
        liveLabel.textContent = 'جاهز للقراءة';
        progressBar.style.width = '0%'; progressText.textContent = '0%';
        progressCount.textContent = 'تم تجهيز ' + sentences.length + ' مقطعًا';
        partLabel.textContent = 'المقطع 0 من ' + sentences.length;
        setStatus('تم التقاط نص المساهمات. سيُستخدم محرك نوسا العربي تلقائيًا وبسرعة بطيئة.');
      }
      populateVoices();
      stage.classList.add('nw3d-open');
      stage.setAttribute('aria-hidden', 'false');
      if (chooseVoice() === 'external') {
        if (arabicTTS) setStatus('محرك نوسا العربي جاهز. اضغط تشغيل لبدء القراءة.');
        else ensureArabicEngine().catch(function () {});
      }
      ensurePiperEngine().catch(function () {});
      previousHtmlOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closePlayer() {
      stopPlayback();
      stage.classList.remove('nw3d-open');
      stage.setAttribute('aria-hidden', 'true');
      document.documentElement.style.overflow = previousHtmlOverflow;
      openBtn.focus();
    }

    openBtn.addEventListener('click', openPlayer);
    readOpenBtn.addEventListener('click', openReadingWindow);
    readCloseBtn.addEventListener('click', closeReadingWindow);
    readingStage.addEventListener('click', function (event) { if (event.target && event.target.getAttribute('data-nwr-close') === '1') closeReadingWindow(); });
    fontDownBtn.addEventListener('click', function () { setReadingFont(currentReadingFont - 2); });
    fontResetBtn.addEventListener('click', function () { setReadingFont(window.innerWidth <= 560 ? 22 : 26); });
    fontUpBtn.addEventListener('click', function () { setReadingFont(currentReadingFont + 2); });
    closeBtn.addEventListener('click', closePlayer);
    stage.addEventListener('click', function (event) { if (event.target && event.target.getAttribute('data-nw3d-close') === '1') closePlayer(); });
    playBtn.addEventListener('click', togglePlayback);
    stopBtn.addEventListener('click', stopPlayback);
    prevBtn.addEventListener('click', function () { if (sentences.length) startAt(Math.max(0, sentenceIndex - 1)); });
    nextBtn.addEventListener('click', function () { if (sentences.length) startAt(Math.min(sentences.length - 1, sentenceIndex + 1)); });
    voiceSelect.addEventListener('change', function () { if (speaking || paused) startAt(sentenceIndex); else { chooseVoice(); setStatus('تم اختيار مصدر الصوت. اضغط تشغيل للاستماع.'); } });
    rateInput.addEventListener('input', function () {
      rateValue.textContent = Number(rateInput.value).toFixed(2) + '×';
      if (speaking || paused) {
        startAt(sentenceIndex);
      }
    });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') { if (readingStage.classList.contains('nwr-open')) closeReadingWindow(); else if (stage.classList.contains('nw3d-open')) closePlayer(); } });

    if (hasSpeech) {
      populateVoices();
      if (typeof window.speechSynthesis.addEventListener === 'function') window.speechSynthesis.addEventListener('voiceschanged', populateVoices);
      else window.speechSynthesis.onvoiceschanged = populateVoices;
    } else {
      populateVoices();
    }

    if (!isTopicPage()) { root.style.display = 'none'; return; }
    root.style.display = 'block';
    root.style.visibility = 'hidden';

    /* انقل نافذة المشغل إلى body حتى لا تقصّها أعمدة المنتدى */
    if (stage.parentNode !== document.body) document.body.appendChild(stage);
    if (readingStage.parentNode !== document.body) document.body.appendChild(readingStage);

    var attempts = 0;
    var placementObserver = null;
    function tryPlacement() {
      if (placeButtonUnderTitle()) {
        if (placementObserver) placementObserver.disconnect();
        return;
      }
      attempts += 1;
      if (attempts < 55) window.setTimeout(tryPlacement, 400);
      else { root.style.visibility = 'visible'; }
    }
    if (window.MutationObserver && document.body) {
      placementObserver = new MutationObserver(function () {
        if (placeButtonUnderTitle()) placementObserver.disconnect();
      });
      placementObserver.observe(document.body, { childList: true, subtree: true });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tryPlacement, { once: true });
    else window.setTimeout(tryPlacement, 80);
  })();
