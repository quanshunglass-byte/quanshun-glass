/* Quanshun GA4 with regional analytics cookie consent. */
(function () {
  'use strict';
  if (window.QS_ANALYTICS_INITIALIZED) return;
  window.QS_ANALYTICS_INITIALIZED = true;
  const ID = 'G-D03N2N53CT', KEY = 'qs_analytics_consent_v1';
  const COUNTRY_KEY = 'qs_country_region_v1';
  const COUNTRIES = new Set(["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","YE","YT","ZA","ZM","ZW"]);
  const CONSENT_REGIONS = new Set(['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']);
  const LANG = document.documentElement.lang === 'ar' ? 'ar' : document.documentElement.lang === 'zh' ? 'zh' : 'en';
  const PREFIX = LANG === 'en' ? '' : '/' + LANG;
  const TEXT = {
    en:{title:'Cookies & analytics',body:'We use optional Google Analytics cookies to understand visits, product views and enquiries. You can accept or decline these cookies. Our website works either way.',accept:'Accept cookies',decline:'Decline cookies',privacy:'Privacy Policy',settings:'Cookie settings',blocked:'Your browser privacy or Analytics opt-out setting disables optional analytics.'},
    zh:{title:'Cookie 与网站分析',body:'我们使用可选的 Google Analytics Cookie 了解访问、产品浏览及询价。您可以接受或拒绝这些 Cookie，两种选择均不影响网站使用。',accept:'接受 Cookie',decline:'拒绝 Cookie',privacy:'隐私政策',settings:'Cookie 设置',blocked:'您的浏览器隐私或 Analytics 停用设置已禁用可选分析。'},
    ar:{title:'ملفات تعريف الارتباط والتحليلات',body:'نستخدم ملفات تعريف ارتباط Google Analytics الاختيارية لفهم الزيارات ومشاهدات المنتجات والاستفسارات. يمكنك قبولها أو رفضها، ويعمل الموقع في الحالتين.',accept:'قبول ملفات الارتباط',decline:'رفض ملفات الارتباط',privacy:'سياسة الخصوصية',settings:'إعدادات ملفات الارتباط',blocked:'تعطّل إعدادات الخصوصية أو إيقاف Analytics في متصفحك التحليلات الاختيارية.'}
  }[LANG];
  const browserOptOut = window['ga-disable-' + ID] === true || navigator.globalPrivacyControl === true ||
    [navigator.doNotTrack,window.doNotTrack].some(value => value === '1' || value === 'yes');
  let preference = readPreference(), banner, settings, started = false, pageSent = false;
  let bannerRequested = false;
  window.QS_GA4_ID = ID;
  window.QS_ANALYTICS_ENABLED = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('set','ads_data_redaction',true);

  function readPreference() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved?.value === 'denied') return 'denied';
      if (saved?.value === 'granted' && saved.expires > Date.now()) return 'granted';
    } catch (_) {}
    return null;
  }
  function showBanner() {
    bannerRequested = true;
    if (banner) banner.hidden = false;
  }
  function sendPageEvents() {
    if (!window.QS_ANALYTICS_ENABLED || pageSent || !document.body || document.readyState === 'loading') return;
    pageSent = true;
    let referrer = '';
    try { const r = new URL(document.referrer); referrer = r.origin + r.pathname; } catch (_) {}
    window.gtag('event','page_view',{page_title:document.title,page_location:location.origin + location.pathname,page_referrer:referrer});
    const id = document.body.dataset.productId;
    if (id) window.gtag('event','view_item',{items:[{item_id:id,item_name:document.querySelector('h1')?.textContent.trim() || id}]});
    if (document.body.dataset.page === 'thank-you') {
      try {
        if (sessionStorage.getItem('qs_quote_submitted') === '1') {
          window.gtag('event','generate_lead',{method:'formsubmit'});
          sessionStorage.removeItem('qs_quote_submitted');
        }
      } catch (_) {}
    }
  }
  function start() {
    if (browserOptOut || preference === 'denied') return;
    if (started) {
      if (!window.QS_ANALYTICS_ENABLED) {
        window['ga-disable-' + ID] = false;
        window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
        window.QS_ANALYTICS_ENABLED = true;
        sendPageEvents();
      }
      return;
    }
    started = true;
    window['ga-disable-' + ID] = false;
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    let referrer = '';
    try { const r = new URL(document.referrer); referrer = r.origin + r.pathname; } catch (_) {}
    window.gtag('config',ID,{
      send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
      cookie_domain:location.hostname,cookie_expires:180*24*60*60,cookie_flags:'SameSite=Lax;Secure',
      page_location:location.origin + location.pathname,page_referrer:referrer
    });
    window.QS_ANALYTICS_ENABLED = true;
    const script = document.createElement('script');
    script.id = 'qsGoogleTag'; script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(script);
    sendPageEvents();
  }
  function removeAnalyticsCookies() {
    document.cookie.split(';').map(part => part.split('=')[0].trim()).filter(name => /^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)).forEach(name => {
      ['', '; Domain=' + location.hostname, '; Domain=.' + location.hostname].forEach(domain => {
        document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure' + domain;
      });
    });
  }
  function stop() {
    window.QS_ANALYTICS_ENABLED = false;
    window['ga-disable-' + ID] = true;
    window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    removeAnalyticsCookies();
  }
  function choose(value) {
    if (value === 'granted' && browserOptOut) return;
    preference = value;
    try { localStorage.setItem(KEY,JSON.stringify({value,expires:Date.now()+180*24*60*60*1000})); } catch (_) {}
    bannerRequested = false;
    if (banner) banner.hidden = true;
    settings?.focus({preventScroll:true});
    if (value === 'granted') start();
    else {
      stop();
      if (started) location.reload();
    }
  }
  async function country() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(COUNTRY_KEY));
      if (cached?.expires > Date.now() && COUNTRIES.has(cached.country)) return cached.country;
    } catch (_) {}
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(),2000);
    try {
      const response = await fetch('https://get.geojs.io/v1/ip/country',{
        signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'
      });
      if (!response.ok) return null;
      const code = (await response.text()).trim().toUpperCase();
      if (!COUNTRIES.has(code)) return null;
      try { sessionStorage.setItem(COUNTRY_KEY,JSON.stringify({country:code,expires:Date.now()+10*60*1000})); } catch (_) {}
      return code;
    } catch (_) { return null; }
    finally { clearTimeout(timer); }
  }
  async function resolveRegion() {
    if (browserOptOut || preference === 'denied') return;
    if (preference === 'granted') { start(); return; }
    const code = await country();
    // User action can occur while the lookup is in flight. Never override it.
    if (preference !== null) { if (preference === 'granted') start(); return; }
    if (bannerRequested || !code || CONSENT_REGIONS.has(code)) showBanner();
    else start();
  }
  function mount() {
    banner = document.createElement('section');
    banner.id = 'qsAnalyticsBanner'; banner.className = 'analytics-banner';
    banner.setAttribute('aria-label',TEXT.title); banner.hidden = !bannerRequested;
    banner.innerHTML = '<div><h2></h2><p></p><a></a></div><div class="analytics-actions"><button type="button" data-analytics="decline"></button><button type="button" data-analytics="accept"></button></div>';
    banner.querySelector('h2').textContent = TEXT.title;
    banner.querySelector('p').textContent = browserOptOut ? TEXT.blocked : TEXT.body;
    const privacy = banner.querySelector('a'); privacy.href = PREFIX + '/privacy/'; privacy.textContent = TEXT.privacy;
    const accept = banner.querySelector('[data-analytics="accept"]'); accept.textContent = TEXT.accept;
    accept.disabled = browserOptOut; accept.addEventListener('click',() => choose('granted'));
    const decline = banner.querySelector('[data-analytics="decline"]'); decline.textContent = TEXT.decline;
    decline.addEventListener('click',() => choose('denied'));
    document.body.appendChild(banner);
    settings = document.createElement('button'); settings.type = 'button'; settings.id = 'qsAnalyticsSettings';
    settings.className = 'analytics-settings'; settings.textContent = TEXT.settings;
    settings.addEventListener('click',() => { showBanner(); decline.focus({preventScroll:true}); });
    (document.querySelector('.footer-bottom') || document.body).appendChild(settings);
    sendPageEvents();
  }
  window.addEventListener('storage',event => {
    if (event.key !== KEY && event.key !== null) return;
    preference = readPreference();
    if (preference === 'denied') { stop(); if (banner) banner.hidden = true; }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
  resolveRegion();
})();
