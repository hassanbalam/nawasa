/*
 * Nawasa Forum — mobile topic-content extraction compatibility layer
 * Runs before dosrasa.js and normalizes Forumotion mobile markup into
 * the .postbody selector expected by the existing parser.
 */
(function () {
  'use strict';

  if (window.__nawasaMobileTopicContentFix) return;
  window.__nawasaMobileTopicContentFix = true;

  // Remove only previously cached empty topic parses. A failed mobile parse was
  // otherwise stored by the app and could keep showing the same empty screen.
  try {
    var cacheKey = 'nawasa_cultural_forum_v4';
    var cache = JSON.parse(window.localStorage.getItem(cacheKey) || '{}');
    var changed = false;
    Object.keys(cache).forEach(function (key) {
      // Rebuild forum-section listings: older versions could cache numeric
      // topic counters as titles and omit the author on non-standard sections.
      if (key.indexOf('topics_') === 0) {
        delete cache[key];
        changed = true;
        return;
      }
      if (key.indexOf('topic_') !== 0) return;
      var entry = cache[key];
      var posts = entry && entry.data && entry.data.posts;
      if (!Array.isArray(posts) || posts.length === 0) {
        delete cache[key];
        changed = true;
      }
    });
    if (changed) window.localStorage.setItem(cacheKey, JSON.stringify(cache));
  } catch (cacheError) {}

  if (typeof window.fetch !== 'function' || typeof window.DOMParser !== 'function') return;

  var nativeFetch = window.fetch;
  var forumHost = 'nawasa-elbahr.yoo7.com';
  var primarySelectors = '.postbody, .nf-inner, .post-entry';
  var mobileContentSelectors = [
    '.content.message',
    '.message-content',
    '.message-body',
    '.post-content',
    '.post-message',
    '.post_body',
    '.post-body',
    '.post .content',
    '.post_row .content',
    '.post-row .content',
    'article.post .content',
    '[id^="p"] .content'
  ];

  function topicRequest(input) {
    var raw = typeof input === 'string' ? input : (input && input.url) || '';
    if (!raw) return false;
    try {
      var url = new URL(raw, window.location.href);
      return url.hostname.toLowerCase() === forumHost && /^\/t\d+(?:p\d+)?(?:[-/]|$)/i.test(url.pathname);
    } catch (error) {
      return false;
    }
  }

  function forumRequest(input) {
    var raw = typeof input === 'string' ? input : (input && input.url) || '';
    if (!raw) return false;
    try {
      var url = new URL(raw, window.location.href);
      return url.hostname.toLowerCase() === forumHost && /^\/f\d+(?:[-/]|$)/i.test(url.pathname);
    } catch (error) {
      return false;
    }
  }

  function tidyText(value) {
    return String(value || '').replace(/[\u200b-\u200f\u202a-\u202e\ufeff]/g, '')
      .replace(/\s+/g, ' ').trim();
  }

  function isLatestHeadingText(value) {
    return /^(?:(?:آخر|اخر|أحدث|احدث)\s*(?:المساهمات|المشاركات|المواضيع|الموضوعات|مواضيع|موضوعات|الإضافات|الاضافات)(?:\s+(?:المنتدى|في\s+المنتدى))?|آخر\s+النقاشات|(?:latest|recent)\s+(?:topics|posts))$/i.test(tidyText(value));
  }

  function topicPathFromAnchor(anchor) {
    if (!anchor) return '';
    try {
      var url = new URL(anchor.getAttribute('href') || '', 'https://' + forumHost);
      if (url.hostname.toLowerCase() !== forumHost) return '';
      if (!/^\/t\d+(?:p\d+)?(?:[-/]|$)/i.test(url.pathname)) return '';
      return url.pathname + url.search;
    } catch (error) {
      return '';
    }
  }

  function topicTitleFromAnchor(anchor) {
    if (!anchor) return '';
    var titleNode = anchor.querySelector('.topictitle, .topic-title, .topic-title-text, .topic_name');
    var candidates = [
      titleNode && titleNode.textContent,
      anchor.textContent,
      anchor.getAttribute('title'),
      anchor.getAttribute('aria-label')
    ];
    var best = '';
    candidates.forEach(function (candidate, index) {
      var value = tidyText(candidate);
      if (!value || value.length < 4 || value.length > 240) return;
      if (/^\d+(?:[\s|:/-]+\d+)*(?:\s+(?:مثبت|مهم|إعلان|اعلان))?$/i.test(value)) return;
      if (/^(?:الصفحة|صفحة|التالي|السابق|previous|next)\b/i.test(value)) return;
      if (/^(?:ردود|مشاهدات|عدد الردود|عدد المشاهدات)\b/i.test(value)) return;
      if (!/[\p{L}]/u.test(value)) return;
      // Prefer the actual title node and visible anchor text over generic aria labels.
      var score = (index === 0 ? 100 : index === 1 ? 80 : index === 2 ? 35 : 10) + Math.min(value.length, 80) / 100;
      if (!best || score > best.score) best = { text: value, score: score };
    });
    return best ? best.text : '';
  }

  function isLatestContributionsAnchor(anchor) {
    if (!anchor) return false;
    var knownFeedSelector = [
      '#latest-topics', '#latest_topics', '#latestTopics', '#latestTopicsWrap', '#last-topics', '#last_topics',
      '#recent-topics', '#recent_topics', '#latest-posts', '#latest_posts', '#last-posts', '#last_posts',
      '.latest-topics', '.latest_topics', '.latestTopics', '.latest-feed', '.latest-posts', '.latest_posts',
      '.last-topics', '.last_topics', '.recent-topics', '.recent_topics'
    ].join(',');
    if (anchor.closest(knownFeedSelector)) return true;

    var headingSelector = 'h1,h2,h3,h4,h5,h6,.h1,.h2,.h3,.module-title,.block-title,.maintitle,.section-title,.page-title';
    var node = anchor.parentElement;
    for (var depth = 0; node && depth < 9; depth++, node = node.parentElement) {
      var headings = node.querySelectorAll(headingSelector);
      for (var i = 0; i < headings.length; i++) {
        var heading = headings[i];
        if (!isLatestHeadingText(heading.textContent)) continue;

        // Resolve the smallest wrapper that owns this heading plus its feed links.
        // This prevents a page-level wrapper from classifying real section topics
        // as part of the neighbouring global latest-contributions widget.
        var feedScope = heading.parentElement;
        for (var scopeDepth = 0; feedScope && scopeDepth < 7; scopeDepth++, feedScope = feedScope.parentElement) {
          var topicLinks = Array.prototype.slice.call(feedScope.querySelectorAll('a[href]')).filter(function (link) {
            return !!topicPathFromAnchor(link);
          });
          if (topicLinks.length >= 2) {
            if (feedScope.contains(anchor)) return true;
            break;
          }
        }
      }
    }
    return false;
  }

  // بعض قوالب Forumotion تضع وحدة "آخر مواضيع المنتدى" في أعلى صفحة
  // القسم نفسها. نحذف حاوية هذه الوحدة من نسخة HTML التي يقرأها المحلّل،
  // لا من الصفحة الأصلية المعروضة، حتى لا تختلط روابطها بقائمة القسم.
  function stripLatestContributionsWidgets(doc) {
    if (!doc || !doc.querySelectorAll) return;
    var knownFeedSelector = [
      '#latest-topics', '#latest_topics', '#latestTopics', '#latestTopicsWrap', '#last-topics', '#last_topics',
      '#recent-topics', '#recent_topics', '#latest-posts', '#latest_posts', '#last-posts', '#last_posts',
      '.latest-topics', '.latest_topics', '.latestTopics', '.latest-feed', '.latest-posts', '.latest_posts',
      '.last-topics', '.last_topics', '.recent-topics', '.recent_topics'
    ].join(',');
    Array.prototype.slice.call(doc.querySelectorAll(knownFeedSelector)).forEach(function (feed) {
      var feedLinks = Array.prototype.slice.call(feed.querySelectorAll('a[href]')).filter(function (link) {
        return !!topicPathFromAnchor(link);
      });
      if (feedLinks.length && feed.parentNode) feed.parentNode.removeChild(feed);
    });
    var headingSelector = 'h1,h2,h3,h4,h5,h6,.h1,.h2,.h3,.module-title,.block-title,.maintitle,.section-title,.page-title';
    var headings = Array.prototype.slice.call(doc.querySelectorAll(headingSelector));
    headings.forEach(function (heading) {
      if (!isLatestHeadingText(heading.textContent)) return;
      var node = heading.parentElement;
      var chosen = null;
      for (var depth = 0; node && depth < 7; depth++, node = node.parentElement) {
        if (node === doc.body || node === doc.documentElement) break;
        if (node.matches && node.matches('#main-content,#content-container,#wrap,#page-body,#pageBody,#main')) continue;
        var links = Array.prototype.slice.call(node.querySelectorAll('a[href]')).filter(function (link) {
          return !!topicPathFromAnchor(link);
        });
        // The forum-wide widget normally contains seven topic links. A very
        // large wrapper is likely the actual forum list and must be preserved.
        if (links.length >= 3 && links.length <= 16) {
          var forumList = node.querySelector('.forum-category,.forum-title,.catHead,.forabg .forumtitle,.forumline .forumtitle');
          if (!forumList) {
            chosen = node;
            break;
          }
        }
      }
      if (chosen && chosen.parentNode) chosen.parentNode.removeChild(chosen);
    });
  }

  function authorFromRow(row, topicAnchor) {
    if (!row) return '';
    // لا نأخذ اسم آخر من أضاف ردًا؛ المطلوب كاتب الموضوع نفسه.
    var excludedAuthorAreas = '.lastpost, .last-post, .lastpostinfo, .lastpost-info, .lastpost-author, .lastpost_user, .lastpostuser, .last-post-author, .lastpost-avatar, .lastpostby, .lastpost-by, .lastpostdetails';
    var selectors = [
      '.topic-author', '.topic-starter', '.starter', '.topic-poster', '.poster-name',
      '.post-author', '.author', '.username', '.topic-infos .name', '.byline .username',
      'a[href*="/u"]', 'a[href*="mode=viewprofile"]', 'a[href*="u="]'
    ];
    for (var i = 0; i < selectors.length; i++) {
      var nodes = row.querySelectorAll(selectors[i]);
      for (var j = 0; j < nodes.length; j++) {
        var node = nodes[j];
        if (topicAnchor && (node === topicAnchor || node.contains(topicAnchor))) continue;
        if (node.closest && node.closest(excludedAuthorAreas)) continue;
        var text = tidyText(node.getAttribute('data-username') || node.getAttribute('title') || node.textContent);
        if (!text || text.length > 80) continue;
        if (/ملف شخصي|profile|اتصل|رسالة|عدد المساهمات|الإقامة|الاٍقامة|آخر مساهمة|آخر مشاركة/i.test(text)) continue;
        if (/^\d+(?:\s|$)/.test(text) && text.length < 8) continue;
        if (/^(?:عضو|زائر|غير متصل|متصل)$/i.test(text)) continue;
        return text;
      }
    }
    return '';
  }

  function removeUnattributedTopicItem(anchor, row) {
    if (!anchor || !anchor.parentNode) return;
    var rowSelector = 'tr, li, dl, article, .topic-row, .topic-item, .topiclist_row, .mobile_topic, .mobile-topic';
    if (row && row !== anchor.ownerDocument.body && row.matches && row.matches(rowSelector)) {
      var paths = Array.prototype.slice.call(row.querySelectorAll('a[href]')).map(topicPathFromAnchor).filter(Boolean);
      var uniquePaths = Object.create(null);
      paths.forEach(function (path) { uniquePaths[path.replace(/p\d+(?=-|$)/i, '')] = true; });
      if (Object.keys(uniquePaths).length <= 1 && row.parentNode) {
        row.parentNode.removeChild(row);
        return;
      }
    }
    // If the wrapper contains several rows, remove only the unattributed topic link.
    if (anchor.parentNode) anchor.parentNode.removeChild(anchor);
  }

  function closestTopicScope(anchor) {
    var node = anchor && anchor.parentElement;
    var fallback = node;
    var rowSelector = 'tr, li, dl, article, .topic-row, .topic-item, .topiclist_row, .mobile_topic, .mobile-topic';
    for (var depth = 0; node && depth < 9; depth++, node = node.parentElement) {
      var topicLinks = Array.prototype.slice.call(node.querySelectorAll('a[href*="/t"]'));
      var unique = Object.create(null);
      topicLinks.forEach(function (link) {
        var path = topicPathFromAnchor(link);
        if (path) unique[path.replace(/p\d+(?=-|$)/i, '')] = true;
      });
      var count = Object.keys(unique).length;
      if (count > 1) break;
      if (node.matches && node.matches(rowSelector)) fallback = node;
      var hasAuthor = !!authorFromRow(node, anchor);
      if (count === 1 && hasAuthor) return node;
      if (count === 1 && node.matches && node.matches(rowSelector)) return node;
    }
    return fallback || (anchor ? anchor.parentElement : null);
  }

  /*
   * بعض أقسام Forumotion لا تستخدم tr.topic أو li.topic؛ كما تسبق رابط
   * الموضوع أحياناً روابط أرقام الردود. ننشئ قائمة معيارية مخفية في نسخة
   * HTML التي يقرأها المحلّل، وبذلك يحصل المحلّل القديم على العنوان والكاتب
   * من بنية ثابتة من دون تغيير الصفحة الأصلية أو إظهار عناصر مكررة.
   */
  function normalizeForumHTML(source) {
    var doc = new DOMParser().parseFromString(String(source || ''), 'text/html');
    if (!doc || !doc.documentElement || !doc.body) return source;
    if (doc.querySelector('.nawasa-normalized-topics')) return source;

    // Strip the global latest-topics widget before collecting section topic links.
    stripLatestContributionsWidgets(doc);

    var candidateLinks = Array.prototype.slice.call(doc.querySelectorAll(
      '#main-content a[href], #content-container a[href], .topiclist a[href], .forumline a[href], a[href]'
    ));
    var byPath = Object.create(null);

    candidateLinks.forEach(function (anchor, index) {
      if (anchor.closest('header, nav, footer, aside, .post, .postbody, .signature, .breadcrumb, #fa_toolbar, .navbar')) return;
      // استبعاد روابط موجز المنتدى العام أولاً.
      if (isLatestContributionsAnchor(anchor)) return;
      var path = topicPathFromAnchor(anchor);
      if (!path) return;
      var title = topicTitleFromAnchor(anchor);
      if (!title) return;

      // علامة الفصل الحاسمة: موضوعات القسم لها كاتب في صف الموضوع، أما روابط
      // آخر المساهمات السبعة فلا تحمل كاتب الموضوع في صفها؛ لذلك لا تُعرض إطلاقاً.
      var row = closestTopicScope(anchor);
      var author = authorFromRow(row, anchor);
      if (!author) {
        removeUnattributedTopicItem(anchor, row);
        return;
      }

      var score = 0;
      var classes = String(anchor.className || '').toLowerCase();
      if (/topictitle|topic-title/.test(classes)) score += 120;
      if (anchor.closest('h1,h2,h3,.topic-title,.topic-title-container,.topictitle')) score += 80;
      if (title.length > 10) score += 20;
      if (/[\u0600-\u06ff]/.test(title)) score += 12;
      if (anchor.getAttribute('title')) score += 4;
      if (/\d+\s+\d+\s+(?:مثبت|مهم)/.test(title)) score -= 100;
      var key = path.replace(/p\d+(?=-|$)/i, '');
      var current = byPath[key];
      if (!current || score > current.score || (score === current.score && title.length > current.title.length)) {
        byPath[key] = { path: path, title: title, score: score, anchor: anchor, index: index, row: row, author: author };
      }
    });

    var entries = Object.keys(byPath).map(function (key) { return byPath[key]; })
      .filter(function (item) { return item.score > 0 && !!item.author; })
      .sort(function (a, b) { return a.index - b.index; });
    if (!entries.length) return '<!doctype html>\n' + doc.documentElement.outerHTML;

    var list = doc.createElement('ul');
    list.className = 'topics-list nawasa-normalized-topics';
    list.setAttribute('aria-hidden', 'true');
    list.style.cssText = 'display:none!important';

    entries.forEach(function (item) {
      var row = item.row;
      var author = item.author;

      var li = doc.createElement('li');
      li.className = 'topic topic-row nawasa-normalized-topic';

      var link = doc.createElement('a');
      link.className = 'topictitle topic-title';
      link.setAttribute('href', item.path);
      link.textContent = item.title;
      li.appendChild(link);

      if (author) {
        var by = doc.createElement('span');
        by.className = 'topic-author';
        by.textContent = author;
        li.appendChild(by);
      }

      if (row) {
        var replies = row.querySelector('.topic-replies, .replies, .posts, .posts-count');
        var views = row.querySelector('.topic-views, .views, .views-count');
        var excerpt = row.querySelector('.blog_message, .topic-excerpt, .topic-description');
        if (replies) {
          var r = doc.createElement('span');
          r.className = 'topic-replies';
          r.textContent = tidyText(replies.textContent);
          li.appendChild(r);
        }
        if (views) {
          var v = doc.createElement('span');
          v.className = 'topic-views';
          v.textContent = tidyText(views.textContent);
          li.appendChild(v);
        }
        if (excerpt) {
          var x = doc.createElement('span');
          x.className = 'topic-excerpt';
          x.textContent = tidyText(excerpt.textContent).slice(0, 180);
          li.appendChild(x);
        }
      }
      list.appendChild(li);
    });

    doc.body.insertBefore(list, doc.body.firstChild);
    return '<!doctype html>\n' + doc.documentElement.outerHTML;
  }

  function meaningful(node) {
    if (!node) return false;
    if (node.closest('header, nav, footer, aside, .postprofile, .user-info, .signature, .post-actions, .post-buttons, .post-tools')) return false;
    var text = (node.textContent || '').replace(/\s+/g, ' ').trim();
    return text.length >= 3 || !!node.querySelector('img, iframe, video, audio, table, blockquote');
  }

  function normalizeTopicHTML(source) {
    var doc = new DOMParser().parseFromString(String(source || ''), 'text/html');
    if (!doc || !doc.documentElement) return source;

    // Keep desktop markup untouched. The mobile normalization runs only
    // when none of the selectors consumed by the current parser exist.
    if (!doc.querySelector(primarySelectors)) {
      var candidates = [];
      for (var i = 0; i < mobileContentSelectors.length; i++) {
        var nodes = Array.prototype.slice.call(doc.querySelectorAll(mobileContentSelectors[i])).filter(meaningful);
        if (nodes.length) {
          candidates = nodes;
          break;
        }
      }

      // Mark only the first matching content family, not every nested wrapper,
      // to avoid duplicating a post when the mobile template has nested blocks.
      candidates.forEach(function (node) {
        if (!node.classList.contains('postbody')) node.classList.add('postbody');
      });
    }

    // Mobile templates may place the poster's name in a wrapper whose class
    // is not among the desktop Forumotion selectors. Mark that local wrapper
    // as .postprofile so the existing parser associates the correct author
    // with the matching post body instead of using a global/first-page name.
    doc.querySelectorAll(primarySelectors).forEach(function (body) {
      var scan = body.parentElement;
      for (var up = 0; scan && up < 9; up++, scan = scan.parentElement) {
        if (scan.querySelectorAll(primarySelectors).length > 1) break;
        if (scan.querySelector('.postprofile, .postdetails, .poster-profile, .user-profile, .nf-topic-user, .user-ident')) break;
        var links = Array.prototype.slice.call(scan.querySelectorAll(
          'a[href*="/u"], a[href*="mode=viewprofile"], a[href*="u="]'
        ));
        var authorLink = links.find(function (a) {
          return !body.contains(a) && tidyText(a.textContent).length > 0 && tidyText(a.textContent).length < 80;
        });
        if (!authorLink) continue;
        var profile = authorLink.closest(
          '.mobile-user-info, .mobile_user_info, .mobile-post-user, .post-user, .post-author-info, .poster, .poster-name, .username, .user-info, .postprofile'
        ) || authorLink.parentElement;
        if (profile && profile !== body && !body.contains(profile)) {
          profile.classList.add('postprofile');
          authorLink.classList.add('username');
          break;
        }
      }
    });

    // Mobile templates sometimes expose only the document title, not an h1.
    if (!doc.querySelector('.page-title, .main-head h1, h1')) {
      var heading = doc.querySelector('.mobile-topic-title, .topic-title, .post-title, h2.title');
      var titleText = heading ? tidyText(heading.textContent) : '';
      if (!titleText && doc.querySelector('meta[property="og:title"]')) {
        titleText = tidyText(doc.querySelector('meta[property="og:title"]').getAttribute('content'));
      }
      if (!titleText && doc.title) titleText = tidyText(doc.title.split('|')[0]);
      if (titleText) {
        var h1 = doc.createElement('h1');
        h1.className = 'page-title nawasa-normalized-page-title';
        h1.textContent = titleText;
        doc.body.insertBefore(h1, doc.body.firstChild);
      }
    }

    // Mobile templates often lazy-load images through data-* attributes only;
    // the existing renderer expects an img[src] attribute.
    doc.querySelectorAll(primarySelectors + ' img').forEach(function (img) {
      var src = img.getAttribute('src') || img.getAttribute('data-src') ||
                img.getAttribute('data-original') || img.getAttribute('data-lazy-src') || '';
      if (src && !img.hasAttribute('src')) img.setAttribute('src', src);
    });

    return '<!doctype html>\n' + doc.documentElement.outerHTML;
  }

  window.fetch = function () {
    var args = arguments;
    var isTopic = topicRequest(args[0]);
    var isForum = forumRequest(args[0]);
    return nativeFetch.apply(this, args).then(function (response) {
      if ((!isTopic && !isForum) || !response || !response.ok || typeof response.clone !== 'function') return response;
      return response.clone().text().then(function (html) {
        var normalized;
        try {
          normalized = isTopic ? normalizeTopicHTML(html) : normalizeForumHTML(html);
        } catch (error) {
          return response;
        }
        if (normalized === html) return response;
        try {
          var headers = new Headers(response.headers || {});
          headers.delete('content-length');
          headers.delete('content-encoding');
          return new Response(normalized, {
            status: response.status,
            statusText: response.statusText,
            headers: headers
          });
        } catch (error) {
          // fetchHtml() only needs ok/status/text; this lightweight compatible
          // object is a safe fallback on browsers with limited Response support.
          return {
            ok: response.ok,
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
            url: response.url,
            text: function () { return Promise.resolve(normalized); }
          };
        }
      });
    });
  };
})();
