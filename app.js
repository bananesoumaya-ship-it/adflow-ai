
/* AdFlow AI — local-first, approval-gated multi-platform advertising workspace.
   No ad publishing or payments are performed by this application. */
(() => {
  'use strict';
  const account=sessionStorage.getItem('adflow_account')||'guest';
  const scopedStorage={getItem:k=>localStorage.getItem(account+':'+k),setItem:(k,v)=>localStorage.setItem(account+':'+k,v),removeItem:k=>localStorage.removeItem(account+':'+k)};
  const STORAGE = 'adflow_ai_campaigns_v1';
  const DRAFT = 'adflow_ai_form_v1';
  const PREF = 'adflow_ai_lang_v1';
  const authHeaders=()=>{const v=sessionStorage.getItem('adflow_access_token')||'';return v?{Authorization:'Bearer '+v}:{};};
  const post=async(url,payload)=>{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',...authHeaders()},body:JSON.stringify(payload)});let d={};try{d=await r.json();}catch{}if(!r.ok)throw Error(d.error||('HTTP '+r.status));return d;};
  const qs = (s,root=document) => root.querySelector(s);
  const safe = value => String(value ?? '').replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const id = () => (globalThis.crypto?.randomUUID?.() || `c_${Date.now()}_${Math.random().toString(36).slice(2)}`);
  const read = (key,fallback) => {try {const x=JSON.parse(scopedStorage.getItem(key)); return x ?? fallback;} catch {return fallback;}};
  let storageFailed=false;
  function storageWarning(){return storageFailed?`<div class="info-banner" role="alert">${rtl()?'تعذّر الحفظ فالمتصفح. التغييرات الحالية ممكن تضيع عند إغلاق الصفحة؛ صدّر الحملات والمهام قبل الخروج.':'Browser storage failed. Current changes may be lost on closing; export campaigns and tasks before leaving.'}</div>`:'';}
  const save = (key,val) => {try {scopedStorage.setItem(key,JSON.stringify(val));return true;}catch {storageFailed=true;toast('تعذّر الحفظ. صدّر بياناتك قبل إغلاق الصفحة.');const n=qs('#storage-warning');if(n)n.innerHTML=storageWarning();return false;}};
  const I = {
    layout:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',megaphone:'<path d="m3 11 18-5v12L3 13v-2ZM7 14l1 6h4l-1-5"/><path d="M21 9a3 3 0 0 1 0 6"/>',
    spark:'<path d="m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3ZM20 19l1 2m-2-1h2M4 19l1 2m-2-1h2"/>',
    layers:'<path d="m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5"/>',
    history:'<path d="M3 12a9 9 0 1 0 2-5M3 3v6h6M12 7v5l3 2"/>',
    plug:'<path d="M7 2v5M17 2v5M5 7h14v4a7 7 0 0 1-14 0V7ZM12 18v4"/>',
    chart:'<path d="M4 20V11M10 20V4M16 20v-7M22 20V8"/>',
    check:'<path d="m5 12 5 5L20 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    arrow:'<path d="M5 12h14m-7-7 7 7-7 7"/>',download:'<path d="M12 3v12m-4-4 4 4 4-4M4 17v3h16v-3"/>',
    copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7h.01"/>',
    external:'<path d="M13 5h6v6M19 5l-9 9"/><path d="M19 13v6H5V5h6"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
    bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z"/>',
    trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    lock:'<rect x="5" y="10" width="14" height="12" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M17 15a5 5 0 0 1 4 5"/>',
    settings:'<path d="M12 2v3m0 14v3M4.9 4.9l2.1 2.1m10 10 2.1 2.1M2 12h3m14 0h3M4.9 19.1 7 17m10-10 2.1-2.1"/><circle cx="12" cy="12" r="5"/>',
    alert:'<path d="m12 3 10 18H2L12 3ZM12 9v5M12 17h.01"/>'
  };
  const ico=(name,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name]||I.spark}</svg>`;
  const PLATFORMS=[
    {id:'facebook',name:'Facebook',short:'f',category:'Social Feed',format:'Feed • Stories • Reels',color:'#72acff',bg:'#16305f',allocation:17},
    {id:'instagram',name:'Instagram',short:'◎',category:'Visual & Reels',format:'Reels • Stories • Feed',color:'#ffc0de',bg:'#51334d',allocation:18},
    {id:'tiktok',name:'TikTok',short:'♪',category:'Short-form Video',format:'Vertical video 9:16',color:'#79f5e4',bg:'#19414d',allocation:18},
    {id:'google',name:'Google Ads',short:'G',category:'Search Intent',format:'Responsive Search Ad',color:'#fbd279',bg:'#463c25',allocation:20},
    {id:'youtube',name:'YouTube',short:'▶',category:'Video',format:'Shorts • In-stream',color:'#ff9e9e',bg:'#4d252c',allocation:11},
    {id:'snapchat',name:'Snapchat',short:'S',category:'Stories',format:'Story • Spotlight',color:'#fae777',bg:'#4b4422',allocation:7},
    {id:'linkedin',name:'LinkedIn',short:'in',category:'B2B Ads',format:'Sponsored Content',color:'#9ecbff',bg:'#193a55',allocation:3},
    {id:'pinterest',name:'Pinterest',short:'P',category:'Discovery',format:'Promoted Pins',color:'#ffa6af',bg:'#522831',allocation:4},
    {id:'x',name:'X / Twitter',short:'𝕏',category:'Social Reach',format:'Promoted Posts',color:'#efefff',bg:'#303644',allocation:2}
  ];
  const T={
    ar:{nav_main:'القائمة الرئيسية',dashboard:'لوحة التحكم',create:'حملة جديدة',campaigns:'الحملات',analytics:'التحليلات',connections:'الربط والمنصات',workspace:'مكان العمل',tagline:'وكيل الإعلانات متعدد المنصات',overview:'نظرة عامة',create_campaign:'أنشئ حملة إعلانية',dashboardTitle:'وكيل إعلاني واحد. جميع المنصات.',dashboardSub:'جهّز استراتيجية وإعلانات لكل منصة بضغطة واحدة، راجع كل شيء قبل النشر.',heroTitle:'من فكرة واحدة إلى حملة إعلانية على 9 منصات',heroSub:'عطينا معلومات المنتج والجمهور والميزانية. الوكيل كيحضّر النصوص والسكريبتات والتوزيع الإعلاني؛ النشر يحتاج ربط الحسابات وموافقتك.',start:'بدا حملة جديدة',drafts:'الحملات المحضّرة',platformCount:'المنصات المدعومة',pending:'تنتظر الموافقة',published:'إعلانات منشورة',notConnected:'لا توجد بيانات نشر فعلية',recent:'آخر الحملات',platformStatus:'حالة المنصات',noCampaigns:'مازال ماصاوبتي حتى حملة',noCampaignsSub:'بدا أول حملة باش تشوف مسودات جميع المنصات هنا.',createTitle:'بني حملتك الإعلانية',createSub:'عمّر معلومات المنتوج واختار المنصات، والباقي كيجهّزو الوكيل.',details:'تفاصيل المشروع',platforms:'اختار المنصات',platformsSub:'يمكنك اختيار الكل أو حسب الهدف',media:'صور المنتج',mediaSub:'اختياري — مرجع للتصميم، لا يتم توليد صورة تلقائياً',strategy:'إعدادات الاستراتيجية',oneclick:'حضّر الإعلانات بضغطة واحدة',review:'مراجعة النتائج',connect:'ربط الحسابات',offline:'قوالب محلية',yes:'نعم',no:'لا',total:'المجموع',resultTitle:'حملتك واجدة للمراجعة',resultsSub:'مسودات إعلانية قابلة للتعديل والنسخ والتصدير. لا يوجد نشر أو إنفاق تلقائي.',exportJson:'JSON',exportCsv:'CSV',copyAll:'نسخ الكل',format:'صيغة الإعلان',title:'العنوان الإعلاني',adCopy:'النص الإعلاني',cta:'دعوة لاتخاذ إجراء',script:'سكريبت فيديو / فكرة المحتوى',audience:'استهداف مقترح',keywords:'كلمات مفتاحية / هاشتاغات',creative:'توجيه إبداعي',budget:'الميزانية',perDay:'يومياً',campaignApproved:'تمت الموافقة داخلياً فقط',approve:'موافقة على المسودات',noPublish:'النشر المباشر غير متاح قبل ربط الحسابات الإعلانية الرسمية',campaignHistory:'مكتبة الحملات',historySub:'مسوداتك محفوظة محلياً في هذا المتصفح فقط.',open:'فتح',delete:'حذف',analyticsTitle:'تحليلات مكان العمل',analyticsSub:'هذا القسم يحلل المسودات فقط، وليس نتائج الإعلانات في المنصات.',platformMix:'توزيع المسودات حسب المنصة',noMetrics:'بيانات الأداء الحقيقي غير متوفرة',noMetricsDesc:'لإظهار النقرات والنتائج والإنفاق الحقيقي خاص الربط الآمن بـ APIs ديال المنصات.',connectionsTitle:'إدارة المنصات والربط',connectionsSub:'الربط الفعلي كيحتاج حسابات الإعلانات والصلاحيات وواجهات APIs الرسمية.',disconnected:'غير مربوط',connectionNote:'كل المنصات حالياً في وضع المسودات، لا نشر ولا صرف ميزانية.',securityTitle:'كيفاش نفعّل النشر الحقيقي؟',requirements:'متطلبات التشغيل',stepOne:'ربط حساب إعلاني لكل منصة عبر OAuth / API الرسمي',stepTwo:'صلاحيات إنشاء الحملات ورفع المواد الإعلانية حسب كل منصة',stepThree:'التحقق من السياسة الإعلانية والصفحة المقصودة والميزانية',stepFour:'مراجعة بشرية وموافقة صريحة قبل أي نشر أو إنفاق',stepFive:'تخزين التوكنات في خادم آمن، ماشي فالمتصفح',legal:'الموقع ما كيرسلش إعلانات ولا كيصرف فلوس. زر واحد يحضّر المسودات؛ النشر الجماعي الفعلي يحتاج تكاملات API معتمدة.',modeLocal:'وضع التصميم المحلي',modeAI:'AI متصل',eraseConfirm:'واش متأكد بغيتي تمسح هاد الحملة؟',ready:'واجهة مستقلة وسريعة',help:'بدون نشر أو إنفاق تلقائي',empty:'ما كاين حتى بيانات حتى الآن',all:'الكل',actions:'الإجراءات'},
    en:{nav_main:'MAIN MENU',dashboard:'Dashboard',create:'New campaign',campaigns:'Campaigns',analytics:'Analytics',connections:'Integrations',workspace:'Workspace',tagline:'Multi-platform advertising agent',overview:'Overview',create_campaign:'Create a campaign',dashboardTitle:'One ads agent. Every platform.',dashboardSub:'Plan and draft campaigns for multiple channels in one click. Review before publishing.',heroTitle:'One idea. Ads for 9 platforms.',heroSub:'Provide your product, audience and budget. Get platform-specific copy, scripts and budget plans. Publishing requires connected ad accounts and your approval.',start:'Create campaign',drafts:'Campaign drafts',platformCount:'Supported platforms',pending:'Awaiting approval',published:'Published ads',notConnected:'No live publishing data',recent:'Recent campaigns',platformStatus:'Platform status',noCampaigns:'No campaigns yet',noCampaignsSub:'Start your first campaign to generate drafts for every platform.',createTitle:'Build your campaign',createSub:'Fill in product details, select platforms, and prepare your ads.',details:'Project details',platforms:'Select platforms',platformsSub:'Choose all or a focused group',media:'Product image',mediaSub:'Optional creative reference; no automatic image generation',strategy:'Campaign strategy',oneclick:'Prepare all platform ads in one click',review:'Review drafts',connect:'Connect accounts',offline:'Local templates',yes:'Yes',no:'No',total:'Total',resultTitle:'Your drafts are ready to review',resultsSub:'Editable, copyable and exportable ad drafts. Nothing has been published or charged.',exportJson:'JSON',exportCsv:'CSV',copyAll:'Copy all',format:'Ad format',title:'Headline',adCopy:'Ad copy',cta:'Call to action',script:'Video script / content idea',audience:'Suggested audience',keywords:'Keywords / hashtags',creative:'Creative direction',budget:'Budget',perDay:'per day',campaignApproved:'Drafts approved internally only',approve:'Approve drafts',noPublish:'Direct publishing needs official ad-platform integrations',campaignHistory:'Campaign library',historySub:'Drafts are cached in this browser and synced to your account; check save status.',open:'Open',delete:'Delete',analyticsTitle:'Workspace analytics',analyticsSub:'Only draft activity is analyzed here—not live ad results.',platformMix:'Drafts by platform',noMetrics:'Live performance data unavailable',noMetricsDesc:'To show real clicks, conversions and spend, connect each platform securely through its official API.',connectionsTitle:'Platform integrations',connectionsSub:'Real publishing requires your ad accounts, permissions, and each platform’s official API.',disconnected:'Not connected',connectionNote:'All platforms are in draft mode; no publishing or spend.',securityTitle:'Requirements for live publishing',requirements:'Launch checklist',stepOne:'Connect each ad account using its official OAuth / API',stepTwo:'Obtain campaign creation and asset upload permissions',stepThree:'Validate ad policy, landing pages and budget',stepFour:'Require explicit human approval before any publishing or spend',stepFive:'Keep tokens on a secure server, never in the browser',legal:'This app does not publish ads or spend money. One click prepares drafts; true bulk publishing needs approved platform API integrations.',modeLocal:'Local planning mode',modeAI:'AI enabled',eraseConfirm:'Delete this campaign?',ready:'Fast, standalone workspace',help:'No automatic ad publishing or spend',empty:'No data yet',all:'All',actions:'Actions'}
  };
  const defaultForm={brand:'',product:'',url:'',offer:'',audience:'',market:'Morocco',goal:'sales',budget:'600',currency:'MAD',days:'7',tone:'energetic',contentLanguage:'darija',extra:'',platforms:['facebook','instagram','tiktok','google','youtube']};
  function normalizeForm(raw){const f={...defaultForm};if(raw&&typeof raw==='object'){for(const key of Object.keys(f)){if(key==='platforms'){if(Array.isArray(raw.platforms))f.platforms=[...new Set(raw.platforms.filter(p=>PLATFORMS.some(x=>x.id===p)))];}else if(['string','number'].includes(typeof raw[key]))f[key]=String(raw[key]);}}return f;}
  const st={
    page:'dashboard',intelligenceBusy:false,chatBusy:false,lang:read(PREF,'ar'),form:read(DRAFT,{
      brand:'',product:'',url:'',offer:'',audience:'',market:'Morocco',goal:'sales',budget:'600',currency:'MAD',days:'7',tone:'energetic',contentLanguage:'darija',extra:'',platforms:['facebook','instagram','tiktok','google','youtube']
    }),campaigns:read(STORAGE,[]),campaign:null,resultTab:'',historyFilter:'all',fileName:'',fileUrl:null,assetId:null,assetDisplayUrl:null,creativeBusy:false,meta:null,metaPlan:null,metrics:null,loading:false,modal:null,serverMode:'local'
  };
  st.form=normalizeForm(st.form);st.lang=['ar','en'].includes(st.lang)?st.lang:'ar';
  if(!Array.isArray(st.form.platforms))st.form.platforms=PLATFORMS.slice(0,5).map(p=>p.id);
  if(!Array.isArray(st.campaigns))st.campaigns=[];
  T.ar.intelligence='مختبر الذكاء'; T.en.intelligence='AI Intelligence';
  const t = k => T[st.lang][k] || k;
  const rtl=()=>st.lang==='ar';
  const dateFmt=d=>!Number.isFinite(new Date(d).getTime())?'—':new Intl.DateTimeFormat(st.lang==='ar'?'ar-MA':'en-GB',{day:'numeric',month:'short',year:'numeric'}).format(new Date(d));
  const fmtMoney=(n,c)=>`${new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n||0)} ${safe(c||'MAD')}`;
  const button=(action,label,klass='',extra='')=>`<button type="button" class="btn ${klass}" data-action="${action}" ${extra}>${label}</button>`;
  const nav=[['dashboard','layout'],['studio','calendar'],['builder','plus'],['intelligence','spark'],['campaigns','megaphone'],['analytics','chart'],['connections','plug']];
  const activeName=()=>({studio:rtl()?'استوديو التنظيم':'Planning studio',dashboard:t('dashboard'),builder:t('create'),campaigns:t('campaigns'),analytics:t('analytics'),connections:t('connections'),intelligence:t('intelligence'),results:t('review')})[st.page];
  const logo=p=>`<span class="platform-logo" style="--pcolor:${p.color};--pbg:${p.bg}">${safe(p.short)}</span>`;
  function shell(){
    document.body.classList.toggle('en',!rtl());
    document.documentElement.lang=rtl()?'ar':'en';document.documentElement.dir=rtl()?'rtl':'ltr';
    qs('#app').innerHTML=`<div class="app-shell"><aside class="sidebar">
      <div class="brand"><span class="brand-mark">${ico('spark',22)}</span><div><div class="brand-name">AdFlow<span> AI</span></div><div class="brand-sub">CAMPAIGN INTELLIGENCE</div></div></div>
      <div><div class="side-section-title">${t('nav_main')}</div>${nav.map(([key,ic])=>`<button class="nav-item ${st.page===key?'active':''}" data-action="page" data-page="${key}">${ico(ic)} <span>${t(key==='builder'?'create':key==='connections'?'connections':key)}</span></button>`).join('')}</div>
      <div class="side-end"><div class="side-notice"><span class="little-icon">${ico('shield')}</span><strong>Approval-first workflow</strong><p>${t('help')}. ${rtl()?'أي إجراء حقيقي يتطلب موافقتك.':'Real actions require your approval.'}</p></div></div>
    </aside><main class="main"><div class="topbar"><div class="crumb">${ico('layout',15)} <span>${t('workspace')}</span><span> / </span><strong style="color:#b5c6df">${activeName()}</strong></div>
      <div class="top-actions"><span class="mode-pill" id="mode-pill">${st.serverMode==='ai'?t('modeAI'):t('modeLocal')}</span><button class="lang-btn" data-action="language" title="Change interface language">${rtl()?'EN':'دارجة'}</button><div class="avatar">AI</div></div></div>
      <div id="storage-warning">${storageWarning()}</div><div id="page">${renderPage()}${st.page==='analytics'?profitPlanner():''}</div><div class="footer-note">AdFlow AI · Approval-first · Local-first · No automatic publishing or spending</div></main>
      <nav class="mobile-bottom" aria-label="Main navigation">${nav.map(([key,ic])=>`<button data-action="page" data-page="${key}" class="mobile-nav ${st.page===key?'active':''} ${key==='builder'?'primary':''}">${ico(ic)}<span>${t(key==='builder'?'create':key)}</span></button>`).join('')}</nav></div>
      ${st.modal?modalHTML():''}`;
  }
  function pageHead(eyebrow,title,desc,action=''){return `<header class="page-head"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p class="subtitle">${desc}</p></div>${action}</header>`;}
  function renderPage(){switch(st.page){case 'studio':return renderStudio();case 'builder':return renderBuilder();case 'results':return renderResults();case 'campaigns':return renderCampaigns();case 'intelligence':return renderIntelligence();case 'analytics':return renderAnalytics();case 'connections':return renderConnections();default:return renderDashboard();}}
  function renderDashboard(){
    const n=st.campaigns.length;const pending=st.campaigns.filter(x=>!x.approved).length;
    return `${pageHead('CONTROL CENTER',t('dashboardTitle'),t('dashboardSub'),button('page',`${ico('plus')} ${t('create')}`,'primary','data-page="builder"'))}
      <section class="hero"><div class="copy"><span class="tiny-tag">${ico('spark',13)} AI-POWERED CAMPAIGN WORKSPACE</span><h2>${t('heroTitle')}</h2><p>${t('heroSub')}</p>${button('page',`${ico('bolt')} ${t('start')}`,'primary large','data-page="builder"')} ${button('page',`${ico('spark')} ${t('intelligence')}`,'soft large','data-page="intelligence"')}</div>
      <div class="hero-art"><div class="orb"></div><div class="orbit-dot one">G</div><div class="orbit-dot two">♪</div><div class="orbit-dot three">f</div></div></section>
      <div class="kpi-grid">
        ${kpi(t('drafts'),n,'layers','',rtl()?'محفوظة في متصفحك':'In your browser')}
        ${kpi(t('platformCount'),PLATFORMS.length,'globe','mint',rtl()?'مسودات مخصصة':'Custom ad drafts')}
        ${kpi(t('pending'),pending,'clock','amber',rtl()?'بدون نشر آلي':'No auto-publishing')}
        ${kpi(t('published'),'—','chart','pink',t('notConnected'))}
      </div>
      <div class="split"><section class="card card-padding"><div class="section-title"><h3>${t('recent')}</h3>${n?`<button class="copy-mini" data-action="page" data-page="campaigns">${t('all')} ${ico('arrow',13)}</button>`:''}</div>
        ${n?st.campaigns.slice(0,4).map(c=>campaignRow(c)).join(''):`<div class="empty"><div class="empty-ico">${ico('megaphone',22)}</div><h4>${t('noCampaigns')}</h4><p>${t('noCampaignsSub')}</p>${button('page',`${ico('plus')} ${t('start')}`,'soft small','data-page="builder"')}</div>`}</section>
      <section class="card card-padding"><div class="section-title"><h3>${t('platformStatus')}</h3><span>9 ${rtl()?'منصات':'channels'}</span></div><div class="status-list">${PLATFORMS.slice(0,6).map(p=>`<div class="status-row">${logo(p)}<div><strong>${p.name}</strong><p>${p.format}</p></div><span class="status-badge">${t('disconnected')}</span></div>`).join('')}</div></section></div>`;
  }
  function kpi(label,val,ic,variant,foot){return `<div class="card kpi"><div class="kpi-top"><span>${label}</span><span class="ki ${variant}">${ico(ic,18)}</span></div><div class="kpi-value">${val}</div><div class="kpi-foot">${foot}</div></div>`;}
  function field(name,label,placeholder,kind='text',other=''){
    return `<div class="field ${other.includes('full')?'full':''}"><label for="f-${name}">${label}</label>${kind==='textarea'?`<textarea id="f-${name}" data-field="${name}" placeholder="${placeholder}">${safe(st.form[name])}</textarea>`:`<input id="f-${name}" data-field="${name}" ${kind==='number'?'type="number" min="1"':'type="text"'} value="${safe(st.form[name])}" placeholder="${placeholder}" ${name==='budget'?'inputmode="decimal"':''}/>`}</div>`;
  }
  function selectField(name,label,choices){return `<div class="field"><label for="f-${name}">${label}</label><select id="f-${name}" data-field="${name}">${choices.map(([val,label])=>`<option value="${safe(val)}" ${st.form[name]===val?'selected':''}>${safe(label)}</option>`).join('')}</select></div>`;}
  function renderBuilder(){
    const ar=rtl();const f=st.form;
    return `${pageHead('CAMPAIGN STUDIO',t('createTitle'),t('createSub'))}${brandProfiles()}<div class="stepper"><span class="step-pill active"><span class="num">1</span>${ar?'معلومات الحملة':'Campaign details'}</span><span class="step-pill active"><span class="num">2</span>${ar?'اختيار المنصات':'Choose platforms'}</span><span class="step-pill"><span class="num">3</span>${t('review')}</span></div>
      <div class="builder-grid"><div class="card"><div class="card-padding"><div class="card-heading"><div><h3>${t('details')}</h3><p>${ar?'عطينا تفاصيل دقيقة باش تكون المسودات مناسبة':'Provide details for relevant drafts'}</p></div>${ico('file',20)}</div>
      <div class="form-grid">
        ${field('brand',ar?'اسم البراند / المشروع *':'Brand / business name *',ar?'مثلاً: Atlas Shop':'Example: Atlas Shop')}
        ${field('product',ar?'شنو كتبيع؟ *':'Product / service *',ar?'مثلاً: حقيبة نسائية فخمة':'Example: Premium handbag')}
        ${field('url',ar?'رابط المنتج / الموقع':'Website / landing page','https://example.com')}
        ${field('offer',ar?'العرض أو الثمن':'Offer / price',ar?'مثلاً: تخفيض 20% أو 199 درهم':'Example: 20% off or $39')}
        ${field('audience',ar?'الجمهور المستهدف':'Target audience',ar?'مثلاً: شباب مهتمين بالأزياء':'Example: people interested in fashion')}
        ${field('market',ar?'البلد أو السوق':'Country / market','Morocco')}
        ${selectField('goal',ar?'هدف الحملة':'Campaign goal',[['sales',ar?'المبيعات':'Sales'],['leads',ar?'العملاء المحتملين':'Lead generation'],['traffic',ar?'زيارات الموقع':'Website traffic'],['awareness',ar?'التعريف بالبراند':'Brand awareness']])}
        ${selectField('tone',ar?'أسلوب الإعلان':'Ad tone',[['energetic',ar?'حماسي ومقنع':'Energetic & bold'],['premium',ar?'فاخر وراقي':'Premium & polished'],['friendly',ar?'ودي وبسيط':'Friendly & casual'],['professional',ar?'مهني ومباشر':'Professional & direct']])}
        ${field('budget',ar?'الميزانية الإجمالية *':'Total budget *','600','number')}
        ${selectField('currency',ar?'العملة':'Currency',[['MAD','MAD — درهم'],['EUR','EUR — €'],['USD','USD — $'],['SAR','SAR — ﷼']])}
        ${field('days',ar?'مدة الحملة بالأيام':'Campaign length (days)','7','number')}
        ${selectField('contentLanguage',ar?'لغة نصوص الإعلانات':'Ad language',[['darija','الدارجة المغربية'],['arabic','العربية الفصحى'],['english','English']])}
        ${field('extra',ar?'تعليمات إضافية':'Additional instructions',ar?'نقاط تميز المنتج، الشحن، معلومات مهمة...':'Unique selling points, shipping, notes...','textarea','full')}
      </div></div><div class="main-cta"><div><strong>${ico('shield',13)} ${ar?'الحملات كتبقى مسودات حتى توافق':'Campaigns remain drafts until you approve'}</strong><small>${t('noPublish')}</small></div>${button('generate',`${ico('spark')} ${t('oneclick')}`,'primary large',st.loading?'disabled':'')}</div></div>
      <aside class="aside-stack"><section class="card card-padding"><div class="card-heading"><div><h3>${t('platforms')}</h3><p>${t('platformsSub')}</p></div><span class="status-badge ready" id="platform-count">${f.platforms.length}/9</span></div>
        <div class="filters"><button class="filter" data-action="select-all">${ar?'اختار الكل':'Select all'}</button><button class="filter" data-action="select-main">${ar?'الأشهر فقط':'Popular'}</button></div>
        <div class="platform-choices">${PLATFORMS.map(p=>`<button type="button" class="platform-choice ${f.platforms.includes(p.id)?'selected':''}" data-action="toggle-platform" data-platform="${p.id}" aria-pressed="${f.platforms.includes(p.id)}">${logo(p)}<span style="min-width:0"><strong>${p.name}</strong><small>${p.category}</small></span><span class="tick">${f.platforms.includes(p.id)?'✓':''}</span></button>`).join('')}</div>
        <div class="field-hint">${ico('info',13)} ${ar?'توزيع الميزانية اقتراح قابل للتعديل':'Budget allocation is a suggested starting point'}</div></section>
      <section class="card card-padding"><div class="card-heading"><div><h3>${t('media')}</h3><p>${t('mediaSub')}</p></div>${ico('image',19)}</div><label class="upload-drop">${ico('image',25)}<strong>${st.fileName?safe(st.fileName):(ar?'اضغط لاختيار صورة':'Choose an image')}</strong><small>PNG, JPG, WEBP · max 3 MB</small><input id="asset-file" type="file" accept="image/png,image/jpeg,image/webp" aria-label="Upload product image" />${st.fileUrl?`<img class="upload-preview" alt="Product image preview" src="${st.fileUrl}"/>`:''}</label></section>
      <div class="agent-alert"><strong>${ico('spark',13)} ${ar?'كيفاش كيخدم الوكيل؟':'How the agent works'}</strong><div>${ar?'كيحضّر عناوين ونصوص وسكريبتات وأفكار استهداف لكل منصة. إذا ربطتي خادم AI بالمفتاح ديالك، كيستعمل نموذج ذكاء اصطناعي؛ وإلا كيصايب قوالب محلية واضحة.':'The agent prepares ads, scripts and targeting ideas for each selected channel. With your configured AI backend it generates model output; otherwise it uses transparent local templates.'}</div></div></aside></div>`;
  }
  function compileLocal(form, platforms){
    const brand=form.brand.trim(),product=form.product.trim(),offer=form.offer.trim(),target=form.audience.trim()||'الجمهور المهتم بهذا النوع من المنتجات',market=form.market.trim()||'Morocco',url=form.url.trim(),extra=form.extra.trim(),lang=form.contentLanguage;
    const en=lang==='english',ms=lang==='arabic',prefix=en?'Discover':ms?'اكتشف':'اكتاشف',now=en?'today':ms?'اليوم':'دابا',direct=en?'See details':ms?'اكتشف المزيد':'شوف التفاصيل';
    const tones={premium:en?'Designed with care, made to stand out.':ms?'تجربة راقية تجمع بين الجودة والتفاصيل.':'جودة وتفاصيل كيبانو من أول نظرة.',friendly:en?'Simple, useful, made for your everyday.':ms?'تفاصيل جميلة تناسب يومك.':'ساهل، زوين، ومناسب ليك.',professional:en?'Clear value, practical benefits and an easy next step.':ms?'قيمة واضحة وفوائد عملية واختيار سهل.':'جودة واضحة واختيار عملي.',energetic:en?'A fresh choice worth checking out!':ms?'اختيار جديد يستحق التجربة!':'واش واجد تجرب حاجة مختلفة؟'};
    const opening=tones[form.tone]||tones.energetic;
    const title=en?`${prefix} ${product} | ${brand}`:ms?`${prefix} ${product} من ${brand}`:`${prefix} ${product} مع ${brand}`;
    const sales= en?`Take a closer look at ${product}. ${opening}${offer?` ${offer}.`:''} Find out whether it fits your needs.`:ms?`${opening} ${prefix} ${product} من ${brand}.${offer?` ${offer}.`:''} اطّلع على التفاصيل قبل الطلب.`:`${opening} ${prefix} ${product} مع ${brand}.${offer?` ${offer}.`:''} دخل وشوف واش مناسب ليك.`;
    const goals={sales:en?'Explore the product':ms?'تصفح المنتج':'شوف المنتوج',leads:en?'Request information':ms?'اطلب معلومات':'طلب معلومات',traffic:direct,awareness:en?'Discover our brand':ms?'تعرّف على العلامة':'تعرّف علينا'};
    const action=goals[form.goal]||direct;
    const formats={facebook:en?'Feed post + Story':ms?'منشور + قصة':'بوست + ستوري',instagram:'Reels 9:16 + Stories',tiktok:'Vertical 9:16 · 15–25s',google:'Responsive Search Ad',youtube:'Shorts 9:16 · 15–30s',snapchat:'Story 9:16 · 10–15s',linkedin:'Sponsored Feed',pinterest:'Promoted Pin 2:3',x:'Promoted Post'};
    const angle={facebook:en?'Start with a relatable problem and show the product as one possible solution.':ms?'ابدأ بمشكلة مألوفة واعرض المنتج كحل محتمل.':'بدا بمشكل كيعرفوه الناس، ومن بعد بيّن المنتوج.',instagram:en?'Lead with a high-quality close-up and a quick product reveal.':ms?'ابدأ بلقطة قريبة أنيقة ثم أظهر المنتج بسرعة.':'بدا بلقطة زوينة وقريبة ومن بعد دير reveal ديال المنتوج.',tiktok:en?'Open with a surprising visual in the first 2 seconds.':ms?'ابدأ بلقطة مفاجئة خلال أول ثانيتين.':'دير hook بصري قوي فأول جوج ثواني.',google:en?'Use clear search-intent keywords. Avoid unsupported price or ranking claims.':ms?'استعمل كلمات بحث دقيقة دون وعود أو تصنيفات غير موثقة.':'استعمل كلمات البحث المباشرة وما تزعمش شي حاجة بلا دليل.',youtube:en?'Show a quick before/after scenario without misleading claims.':ms?'اعرض موقفاً عملياً قبل الاستخدام وبعده دون مبالغة.':'وري الاستعمال بطريقة واضحة بلا مبالغة.',snapchat:en?'Use a fast story, selfie-style footage and large captions.':ms?'قصة سريعة بلقطات عمودية وكتابة واضحة.':'ستوري سريع وتصوير عمودي وكلمات كبار.',linkedin:en?'Focus on the practical benefit and professional relevance.':ms?'ركز على المنفعة العملية والجمهور المهني.':'ركز على الفائدة العملية بأسلوب مهني.',pinterest:en?'Use a clean product photo and short benefit-led overlay.':ms?'استخدم صورة منتج واضحة بعنوان قصير عن فائدته.':'صورة واضحة مع عنوان قصير ومفهوم.',x:en?'Make the message concise and invite an honest question.':ms?'نص قصير يحفز الفضول ويقود للتفاصيل.':'نص قصير يدير الفضول ويخلي الناس يكتاشفو.'};
    const hashtagBase=brand.replace(/[^\p{L}\p{N}_]/gu,'')||'brand';
    const all=platforms.map(pid=>{
      const p=PLATFORMS.find(x=>x.id===pid);if(!p)return null;
      let headline=title; let copy=sales; let script=''; let keywords=[];
      if(pid==='google'){
        headline=en?`${product} | ${brand}`:ms?`${product} | ${brand}`:`${product} | ${brand}`;
        copy=en?`Learn more about ${product} by ${brand}.${offer?' '+offer+'.':''} Explore the details and decide if it is right for you.`:ms?`تعرّف على ${product} من ${brand}.${offer?' '+offer+'.':''} اكتشف التفاصيل.`:`شوف ${product} من ${brand}.${offer?' '+offer+'.':''} اكتشف التفاصيل.`;
        keywords=[product,brand,`${product} ${market}`,en?`buy ${product}`:`${product} ${market}`];
      } else if(pid==='tiktok'||pid==='youtube'||pid==='snapchat'||pid==='instagram'){
        copy= en?`POV: You've just found ${product}. ${opening}${offer?' '+offer+'.':''} ${action}.`:ms?`تخيّل أنك اكتشفت ${product}. ${opening}${offer?' '+offer+'.':''} ${action}.`:`POV: لقيتي ${product}! ${opening}${offer?' '+offer+'.':''} ${action}.`;
        script=en?`0–3s: Show an attention-grabbing close-up of ${product}.\n3–9s: Demonstrate a real, visible product feature.\n9–17s: Explain one benefit without exaggeration.\n17–22s: Show brand ${brand} and CTA: ${action}.`:ms?`0–3 ث: لقطة سريعة وجذابة لـ ${product}.\n3–9 ث: عرض ميزة حقيقية للمنتج.\n9–17 ث: توضيح الفائدة دون مبالغة.\n17–22 ث: شعار ${brand} والدعوة: ${action}.`:`0–3 ثواني: لقطة قوية لـ ${product}.\n3–9 ثواني: ورّي ميزة حقيقية ديال المنتوج.\n9–17 ثانية: شرح مختصر للفائدة بلا مبالغة.\n17–22 ثانية: لوغو ${brand} ونداء: ${action}.`;
      } else if(pid==='linkedin'){
        copy=en?`${brand} presents ${product}. A practical option worth considering. ${action}.`:ms?`تقدم ${brand} منتج ${product}. تعرّف على الخصائص والاستخدامات. ${action}.`:`${brand} كتقدم ${product}. اكتاشف الفوائد والتفاصيل. ${action}.`;
      } else if(pid==='x'){
        copy=en?`${product} by ${brand}. ${offer?offer+'. ':''}${action}.`:ms?`${product} من ${brand}. ${offer?offer+'. ':''}${action}.`:`${product} من ${brand}. ${offer?offer+'. ':''}${action}.`;
      }
      if(pid!=='google') keywords=[`#${hashtagBase}`,`#${product.replace(/[^\p{L}\p{N}_]/gu,'')||'product'}`, '#'+(en?'newfind':ms?'تسوق':'تسوق')];
      return {platform:pid,name:p.name,format:formats[pid]||p.format,headline,copy,cta:action,script:script|| (en?'Show a clear product visual, its real benefits and a direct call to action.':ms?'عرض منتج واضح مع الفوائد الحقيقية والدعوة المناسبة.':'وري المنتوج والفوائد الحقيقية وختم بدعوة واضحة.'),creative:angle[pid]+(extra?` ${en?'Additional brief:':ms?'ملاحظات إضافية:':'ملاحظات:'} ${extra}`:''),targeting:en?`${target}; region: ${market}. Start broad, then refine using real campaign data.`:ms?`${target}؛ المنطقة: ${market}. اضبط الاستهداف بعد الاطلاع على البيانات الحقيقية.`:`${target}؛ السوق: ${market}. بدّل الاستهداف حسب النتائج الفعلية.`,keywords,landingPage:url,allocation:0,dailyBudget:0,totalBudget:0};
    }).filter(Boolean);
    const sum=all.reduce((s,c)=>s+(PLATFORMS.find(p=>p.id===c.platform)?.allocation||1),0);
    const total=Number(form.budget)||0,days=Math.max(1,Number(form.days)||1);
    const cents=Math.round(total*100);
    const shares=all.map(c=>cents*(PLATFORMS.find(p=>p.id===c.platform)?.allocation||1)/sum);
    const amounts=shares.map(n=>Math.floor(n));let remaining=cents-amounts.reduce((a,b)=>a+b,0);
    shares.map((n,i)=>({i,f:n-amounts[i]})).sort((a,b)=>b.f-a.f).forEach(({i})=>{if(remaining>0){amounts[i]++;remaining--;}});
    all.forEach((c,i)=>{c.totalBudget=amounts[i]/100;c.dailyBudget=Math.round(c.totalBudget/days*100)/100;c.allocation=total?Math.round(c.totalBudget/total*100):0;});
    return all;
  }
  const payloadForm = ()=>({ ...st.form,platforms:st.form.platforms.slice(),assetName:st.fileName||''});
  function validWebUrl(value){try{const u=new URL(value);return ['http:','https:'].includes(u.protocol)&&!!u.hostname&&!u.username&&!u.password;}catch{return false;}}
  async function generate(){
    if(st.loading)return;
    if(st.campaigns.length>=500)return toast(rtl()?'الحد الأقصى 500 حملة. صدّر واحذف الحملات القديمة.':'Maximum 500 campaigns. Export and remove older drafts.');
    const f=st.form;
    if(!f.brand.trim()||!f.product.trim())return toast(rtl()?'دخل اسم المشروع والمنتج أولاً.':'Enter a brand and product first.');
    if(!f.platforms.length)return toast(rtl()?'اختار منصة إعلانية وحدة على الأقل.':'Select at least one platform.');
    if(!Number.isFinite(Number(f.budget))||Number(f.budget)<0.01||Number(f.budget)>1e9||!Number.isInteger(Number(f.days))||Number(f.days)<1||Number(f.days)>365)return toast(rtl()?'دخل ميزانية بين 0.01 ومليار، ومدة صحيحة بين 1 و365 يوم.':'Enter a budget from 0.01 to 1 billion and a whole-number duration (1–365 days).');
    if(f.url.trim()&&!validWebUrl(f.url.trim()))return toast(rtl()?'الرابط خاصو يبدا بـ https:// أو http://':'Use a valid http(s) website URL.');
    st.loading=true;shell();
    let cards,mode='local',detail='';
    try{
      if(st.serverMode==='ai' && (location.protocol==='http:'||location.protocol==='https:')){
        const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),30000);
        try{
          const token=sessionStorage.getItem('adflow_access_token')||'';
          const r=await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json',...(token?{'Authorization':'Bearer '+token}:{})},body:JSON.stringify({form:payloadForm(),platforms:f.platforms}),signal:controller.signal});
          if(r.ok){const data=await r.json();if(Array.isArray(data.cards)&&data.cards.length===f.platforms.length&&new Set(data.cards.map(c=>c.platform)).size===f.platforms.length&&data.cards.every(c=>f.platforms.includes(c.platform)&&['headline','copy','cta','script','creative','targeting'].every(k=>typeof c[k]==='string')&&Array.isArray(c.keywords)&&Number.isFinite(c.totalBudget)&&c.totalBudget>=0)){cards=data.cards;mode='ai';detail=data.model||'';}}
        }finally{clearTimeout(timeout);}
      }
    }catch(err){console.info('AI backend unavailable; using local ad templates.',err?.message||'');}
    if(!cards){cards=compileLocal(f,f.platforms);mode='local';}
    const campaign={assetId:st.assetId||null,id:id(),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),form:payloadForm(),cards,mode,model:detail,approved:false,status:'draft'};
    st.campaigns.unshift(campaign);save(STORAGE,st.campaigns);st.campaign=campaign;st.resultTab=cards[0]?.platform||'';st.page='results';st.loading=false;window.scrollTo(0,0);shell();
    toast(mode==='ai'?(rtl()?'الحملة تصايبات باستعمال نموذج AI، راجعها قبل الاستعمال.':'AI-generated campaign ready for review.'):(rtl()?'مسودات محلية واجدة — تشغيل AI الحقيقي يحتاج إعداد الخادم والمفتاح.':'Local drafts ready — configure an AI server to use the model.'));
  }
  function renderResults(){
    const c=st.campaign;if(!c||!c.cards?.length)return `<div class="empty"><h4>${t('noCampaigns')}</h4>${button('page',t('start'),'primary','data-page="builder"')}</div>`;
    if(!c.cards.find(p=>p.platform===st.resultTab))st.resultTab=c.cards[0].platform;
    const v=c.cards.find(p=>p.platform===st.resultTab),p=PLATFORMS.find(p=>p.id===v.platform)||PLATFORMS[0],ar=rtl();
    return `${pageHead('CREATIVE OUTPUT',t('resultTitle'),t('resultsSub'),button('page',`${ico('plus')} ${t('create')}`,'ghost','data-page="builder"'))}
      <div class="result-overview"><div><h3>${safe(c.form.brand)} <span style="color:#b5a5ff;font-size:12px">· ${safe(c.form.product)}</span></h3><p>${c.cards.length} ${ar?'منصات':'platforms'} · ${fmtMoney(c.form.budget,c.form.currency)} · ${safe(c.form.days)} ${ar?'أيام':'days'} · ${dateFmt(c.createdAt)}</p><p style="margin-top:6px;color:${c.mode==='ai'?'#87ebc4':'#f7c788'}">${c.mode==='ai'?'✦ AI GENERATED':'◇ LOCAL TEMPLATES'} · ${c.approved?t('campaignApproved'):(ar?'في انتظار المراجعة':'Awaiting review')}</p></div>
      <div class="result-tools">${button('export-text',rtl()?'ملف النصوص TXT':'All copy TXT','small')}${button('export-json',`${ico('download')} ${t('exportJson')}`,'small')}${button('export-csv',`${ico('download')} ${t('exportCsv')}`,'small')}${button('print-campaign',rtl()?'طباعة / PDF':'Print / PDF','small')}${button('copy-all',`${ico('copy')} ${t('copyAll')}`,'small')}</div></div>
      <div class="results-layout"><nav class="card results-list" aria-label="Ad platforms">${c.cards.map(k=>{const platform=PLATFORMS.find(x=>x.id===k.platform);return `<button class="platform-tab ${st.resultTab===k.platform?'active':''}" data-action="result-tab" data-platform="${k.platform}">${logo(platform||p)}<strong>${safe(k.name)}</strong><span class="status-dot"></span></button>`;}).join('')}</nav>
      <article class="card result-panel"><div class="result-panel-header">${logo(p)}<div><h3>${safe(v.name)}</h3><p>${safe(v.format)}</p></div><span class="status-badge" style="margin-inline-start:auto">${ar?'مسودة':'Draft'}</span></div>
      <div class="mini-grid"><div class="mini-stat"><strong>${fmtMoney(v.totalBudget,c.form.currency)}</strong><small>${ar?'ميزانية مقترحة':'Suggested budget'}</small></div><div class="mini-stat"><strong>${fmtMoney(v.dailyBudget,c.form.currency)}</strong><small>${t('perDay')}</small></div><div class="mini-stat"><strong>${safe(v.allocation)}%</strong><small>${ar?'من الميزانية':'Budget share'}</small></div></div>
      ${resultBlock('title',t('title'),v.headline)}${resultBlock('copy',t('adCopy'),v.copy)}${resultBlock('cta',t('cta'),v.cta)}${resultBlock('script',t('script'),v.script)}${resultBlock('creative',t('creative'),v.creative)}${resultBlock('targeting',t('audience'),v.targeting)}
      ${resultBlock('keywords',t('keywords'),(v.keywords||[]).join('  ·  '))}${v.landingPage?resultBlock('landingPage',ar?'رابط صفحة المنتج':'Landing page',v.landingPage):''}
      <div class="info-banner" style="margin:14px 0 0">${ico('shield',15)} <strong>${t('noPublish')}.</strong> ${ar?'الميزانيات هنا مجرد اقتراحات، ما وقع حتى صرف.':'Budget allocation is a proposal; no money was spent.'}</div>
      <div class="result-tools" style="margin-top:16px">${button('approve',`${ico('check')} ${c.approved?(ar?'المسودات مراجعَة':'Drafts reviewed') : t('approve')}`,'soft',c.approved?'disabled':'')}${button('page',`${ico('plug')} ${t('connect')}`,'ghost','data-page="connections"')}</div></article></div>
      ${budgetEditor(c)}${campaignChecks(c)}${adPreview(c,v)}${creativeStudio(c,v,ar)}${metaDraftStudio(c,ar)}`;
  }
  async function fileDataUrl(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);});}
  async function hydrateAsset(c){
    if(!c?.assetId || location.protocol==='file:')return;
    if(st.assetDisplayUrl)URL.revokeObjectURL(st.assetDisplayUrl);
    try{const r=await fetch('/assets/'+encodeURIComponent(c.assetId),{headers:authHeaders()});if(!r.ok)throw Error('Asset not found');st.assetDisplayUrl=URL.createObjectURL(await r.blob());if(st.campaign?.id===c.id)shell();}
    catch{st.assetDisplayUrl=null;}
  }
  function creativeStudio(c,v,ar){
    return `<section class="card card-padding studio-card"><div class="card-heading"><div><h3>${ar?'🎨 ستوديو الإعلانات بالذكاء الاصطناعي':'🎨 AI Creative Studio'}</h3><p>${ar?'صايب صورة إشهارية أصلية للمنصة المختارة؛ كيتطلب مفتاح AI في الخادم':'Generate an original ad image for the selected platform; needs an AI API key'}</p></div>${ico('image',19)}</div>
      <div class="studio-layout"><div><div class="field"><label>${ar?'وصف الصورة / الاتجاه البصري':'Image creative brief'}</label><textarea id="image-prompt" rows="3" placeholder="${ar?'تصوير منتوج احترافي، إضاءة سينمائية، خلفية نظيفة':'Premium studio product photo, clean background'}">${safe(`${c.form.product} — ${v.creative}`.slice(0,900))}</textarea></div>
      <div class="result-tools">${button('create-image',`${ico('spark')} ${ar?'توليد صورة AI':'Generate AI image'}`,'primary',st.creativeBusy?'disabled':'')}${st.assetDisplayUrl?button('download-image',`${ico('download')} ${ar?'تحميل الصورة':'Download image'}`,'soft'):''}</div>
      <p class="small-note">${ar?'الصورة كتتولد عبر مزوّد AI مدفوع إذا كان الخادم مهيأ. ما كاين لا فيديو تلقائي لا نشر إعلاني.':'Image generation uses your configured paid AI provider. Video output and ad publishing are not automatic.'}</p></div>
      <div class="creative-preview">${st.assetDisplayUrl?`<img src="${st.assetDisplayUrl}" alt="Generated or uploaded campaign artwork"/>`:`<div class="preview-placeholder">${ico('image',35)}<span>${ar?'مازال ما كاينة صورة محفوظة':'No stored creative yet'}</span></div>`}</div></div></section>`;
  }
  function metaDraftStudio(c,ar){
    if(!c.cards.some(x=>['facebook','instagram'].includes(x.platform)))return '';
    const preview=st.metaPlan;const conf=st.meta?.configured, enabled=st.meta?.draftCreationEnabled;
    return `<section class="card card-padding studio-card"><div class="card-heading"><div><h3>${ar?'Meta Ads — إعداد مسودات متوقفة':'Meta Ads — PAUSED draft workflow'}</h3><p>${ar?'إنشاء مسودة حقيقية على حسابك الإعلاني بدون تشغيلها؛ يحتاج الربط والمراجعة':'Optional real Meta ad-account draft creation; always PAUSED and manually reviewed'}</p></div>${ico('shield',21)}</div>
      <div class="info-banner"><strong>${ar?'حالة الربط:':'Integration:'} ${conf?(enabled?'Configured · Draft feature enabled':'Configured · Feature disabled'):(ar?'غير مهيّأ':'Not configured')}</strong><div>${ar?'ما غاديش يتم التشغيل أو صرف الميزانية. تأكّد من حسابك التجاري ومن سياسة الإعلانات قبل أي إطلاق.':'No activation or spending. Verify your account and ad policy before any later launch.'}</div></div>
      <div class="field" style="max-width:240px"><label>${ar?'كود البلد (ISO)':'Country code (ISO)'}</label><input id="meta-country" maxlength="2" value="MA" placeholder="MA" autocapitalize="characters"/></div>
      <div class="result-tools">${button('meta-preflight',`${ico('shield')} ${ar?'فحص إنشاء مسودة Meta':'Preflight Meta draft'}`,'soft',!c.approved?'disabled':'')}</div>
      ${!c.approved?`<p class="small-note">${ar?'خاصك تراجع المسودات وتوافق عليها أولاً.':'Review and approve the ad drafts before preflight.'}</p>`:''}
      ${preview?`<div class="meta-summary"><strong>${ar?'ملخص الأمر الخارجي':'External action preview'}</strong><p>${safe(preview.platforms.join(' + '))} · ${safe(preview.country)} · ${safe(preview.currency)} · ${safe(preview.budgetMinor/100)}/${ar?'اليوم':'day'} · ${safe(preview.url)}</p><p>${ar?'سيُنشئ حملة ومجموعة إعلانات وإعلاناً في حالة PAUSED فقط.':'Will create campaign, ad set, creative and ad in PAUSED status only.'}</p><div class="field"><label>${ar?'اكتب حرفياً لتأكيد الإنشاء':'Type exactly to confirm creation'}: <code>CREATE PAUSED DRAFT</code></label><input id="meta-confirm" autocomplete="off" placeholder="CREATE PAUSED DRAFT"/></div>${button('meta-create-paused',`${ico('shield')} ${ar?'إنشاء مسودة متوقفة على Meta':'Create PAUSED draft on Meta'}`,'primary')}</div>`:''}
      ${c.metaResult?`<div class="agent-alert">${ar?'آخر استجابة من Meta:':'Last Meta response:'} <code>${safe(JSON.stringify(c.metaResult).slice(0,1600))}</code></div>`:''}</section>`;
  }
  function resultBlock(key,label,value){const editable=!['landingPage'].includes(key);return `<div class="result-block"><div class="block-label"><span>${safe(label)} ${editable?`<small style="font-weight:400;color:#6f80a2">· ${rtl()?'قابل للتعديل':'click to edit'}</small>`:''}</span><button class="copy-mini" data-action="copy-field" data-field="${key}">${ico('copy',13)} ${rtl()?'نسخ':'Copy'}</button></div><p ${editable?`contenteditable="true" role="textbox" aria-label="${safe(label)}" data-edit-field="${key}" spellcheck="true"`:''}>${safe(value||'—')}</p></div>`;}
  function campaignRow(c){return `<div class="campaign-row"><div class="campaign-icon">${ico('megaphone',19)}</div><div class="campaign-info"><strong>${safe(c.form?.brand||'Campaign')} · ${safe(c.form?.product||'')}</strong><small>${dateFmt(c.createdAt)} · ${c.cards?.length||0} ${rtl()?'منصات':'channels'} · ${c.mode==='ai'?'AI':'Local templates'}</small></div><button class="btn small ghost" data-action="open-campaign" data-id="${safe(c.id)}">${t('open')} ${ico('arrow',13)}</button></div>`;}
  function renderCampaigns(){
    const list=st.campaigns.filter(c=>(st.historyFilter==='all'||(st.historyFilter==='approved'?c.approved:!c.approved))&&(`${c.form.brand} ${c.form.product}`).toLowerCase().includes(searchQuery.toLowerCase())).sort((a,b)=>sortOrder==='oldest'?new Date(a.createdAt)-new Date(b.createdAt):new Date(b.createdAt)-new Date(a.createdAt));
    return `${pageHead('CAMPAIGN LIBRARY',t('campaignHistory'),t('historySub'),button('page',`${ico('plus')} ${t('create')}`,'primary','data-page="builder"'))}
      ${workspaceTools()}<div class="filters">${[['all',t('all')],['draft',rtl()?'تحتاج مراجعة':'To review'],['approved',rtl()?'تمت مراجعتها':'Reviewed']].map(([k,label])=>`<button class="filter ${st.historyFilter===k?'active':''}" data-action="history-filter" data-value="${k}">${label}</button>`).join('')}</div>
      <div class="card card-padding">${list.length?list.map(c=>`<div class="campaign-row"><div class="campaign-icon">${ico('file',19)}</div><div class="campaign-info"><strong>${safe(c.form.brand)} · ${safe(c.form.product)}</strong><small>${dateFmt(c.createdAt)} · ${c.cards.length} platforms · ${fmtMoney(c.form.budget,c.form.currency)} · ${c.approved?'✓ Reviewed':'◌ Draft'}</small></div><button class="btn small ghost" data-action="open-campaign" data-id="${safe(c.id)}">${t('open')}</button><button class="btn small" data-action="duplicate" data-id="${safe(c.id)}">${rtl()?'نسخ':'Duplicate'}</button><button aria-label="Delete campaign" class="btn small danger" data-action="delete-campaign" data-id="${safe(c.id)}">${ico('trash',14)}</button></div>`).join(''):`<div class="empty"><div class="empty-ico">${ico('history',23)}</div><h4>${t('noCampaigns')}</h4><p>${t('noCampaignsSub')}</p>${button('page',t('start'),'primary small','data-page="builder"')}</div>`}</div>`;
  }
  function renderAnalytics(){
    const counts=PLATFORMS.map(p=>({...p,count:st.campaigns.filter(c=>c.cards.some(x=>x.platform===p.id)).length})).sort((a,b)=>b.count-a.count);
    const max=Math.max(1,...counts.map(c=>c.count));
    return `${pageHead('DRAFT ANALYTICS',t('analyticsTitle'),t('analyticsSub'))}
      <div class="kpi-grid">${kpi(t('drafts'),st.campaigns.length,'layers','',rtl()?'العدد المحلي':'Local count')}${kpi(t('platformCount'),9,'globe','mint','Available channels')}${kpi(t('pending'),st.campaigns.filter(c=>!c.approved).length,'clock','amber','Draft approvals')}${kpi(t('published'),'—','chart','pink',t('notConnected'))}</div>
      <div class="split"><section class="card card-padding"><div class="section-title"><h3>${t('platformMix')}</h3><span>${rtl()?'عدد المسودات':'Draft count'}</span></div>${counts.map(c=>`<div class="bar-item"><div class="bar-item-head"><strong>${safe(c.name)}</strong><span>${c.count}</span></div><div class="bar"><span style="width:${c.count/max*100}%"></span></div></div>`).join('')}</section>
      <section class="card card-padding"><div class="empty" style="min-height:310px;justify-content:center"><span class="empty-ico">${ico('lock',23)}</span><h4>${t('noMetrics')}</h4><p>${t('noMetricsDesc')}</p>${button('page',t('connect'),'soft small','data-page="connections"')}</div></section></div>
      <section class="card card-padding studio-card"><div class="card-heading"><div><h3>${rtl()?'📊 تحليل نتائج حقيقية مستوردة':'📊 Analyze imported performance metrics'}</h3><p>${rtl()?'حمّل CSV فيه الأعمدة platform,spend,impressions,clicks,conversions,revenue':'Import a CSV with platform,spend,impressions,clicks,conversions,revenue columns'}</p></div>${ico('chart',20)}</div>
       <div class="result-tools">${button('metrics-template',rtl()?'تحميل نموذج CSV':'Download CSV template','ghost')}<label class="btn soft"><span>${ico('file')} ${rtl()?'استيراد CSV':'Import CSV'}</span><input type="file" id="metrics-file" accept=".csv,.json,text/csv,application/json" style="display:none"/></label>${st.metrics?button('export-metrics',`${ico('download')} ${rtl()?'تصدير التحليل JSON':'Export analysis JSON'}`,'ghost'):''}</div>
       ${st.metrics?renderImportedMetrics():`<div class="agent-alert" style="margin-top:15px">${rtl()?'بدون بيانات حقيقية، ما كاين حتى ادعاء بنتائج أو مبيعات.':'No real performance claims until you import your own measurements.'}</div>`}</section>`;
  }
  function renderImportedMetrics(){
    const m=st.metrics;return `<div class="metrics-table-wrap"><table class="metrics-table"><thead><tr><th>Platform</th><th>Spend</th><th>Clicks</th><th>CTR</th><th>CPC</th><th>ROAS</th></tr></thead><tbody>${m.results.map(r=>`<tr><td>${safe(r.platform)}</td><td>${safe(r.spend)}</td><td>${safe(r.clicks)}</td><td>${r.ctr===null?'—':r.ctr+'%'}</td><td>${r.cpc??'—'}</td><td>${r.roas===null?'—':r.roas+'x'}</td></tr>`).join('')}</tbody></table></div><div class="result-tools" style="margin-top:10px">${m.results.map(r=>`<div class="agent-alert" style="flex:1;min-width:180px"><strong>${safe(r.platform)}</strong><div>${r.suggestions.map(safe).join(' • ')}</div></div>`).join('')}</div><p class="small-note">${rtl()?'المصدر: الأرقام التي استوردتها أنت، وليست بيانات مباشرة من المنصات. لا تغيير تلقائي في الحملات.':'Source: user-imported numbers, not live API metrics. No campaign settings were changed.'}</p>`;
  }
  function parseCsv(text){
    let rows=[],row=[],cell='',quoted=false;
    for(let i=0;i<text.length;i++){const ch=text[i];if(ch==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}
      else if(ch===','&&!quoted){row.push(cell);cell='';}else if((ch==='\n'||ch==='\r')&&!quoted){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(x=>x.trim()))rows.push(row);row=[];cell='';}else cell+=ch;}
    row.push(cell);if(row.some(x=>x.trim()))rows.push(row);
    if(quoted)throw Error('Unclosed CSV quote');
    if(!rows.length)throw Error('Empty CSV');const head=rows.shift().map(x=>x.toLowerCase().trim().replace(/^\ufeff/,''));
    if(!['platform','spend','impressions','clicks','conversions','revenue'].every(x=>head.includes(x)))throw Error('Missing required CSV columns');
    if(new Set(head).size!==head.length)throw Error('Duplicate CSV columns');
    if(rows.some(r=>r.length!==head.length))throw Error('CSV row has an incorrect number of columns');
    return rows.map(x=>Object.fromEntries(head.map((h,i)=>[h,x[i]||''])));
  }

  function appendCampaignHistory(c,action,detail){
    c.history=Array.isArray(c.history)?c.history:[];
    c.history.unshift({timestamp:new Date().toISOString(),action,detail:String(detail||'').slice(0,200)});
    c.history=c.history.slice(0,60);
  }
  function localRules(c){
    const f=c.form||{}, cards=c.cards||[];
    const checks=[
      {code:'LANDING_PAGE',ok:Boolean(f.url),level:'warning',detail:'Landing page URL present but content not validated'},
      {code:'AUDIENCE',ok:String(f.audience||'').trim().length>7,level:'warning',detail:'Audience supplied, targeting policy not verified'},
      {code:'OFFER_PROOF',ok:!f.offer,level:'warning',detail:'Any stated offer, scarcity or price requires your evidence'},
      {code:'COPY_LENGTH',ok:cards.every(x=>String(x.copy||'').length>=35),level:'warning',detail:'Creative length basic check only'},
      {code:'BUDGET',ok:Number(f.budget)>0 && Number(f.days)>0,level:'critical',detail:'Proposed budget and duration are positive'},
      {code:'PUBLISH_ACCESS',ok:false,level:'critical',detail:'No live ad authorization or publishing approval is available'}
    ];
    return {kind:'rules_only',createdAt:new Date().toISOString(),checks,blockers:checks.filter(c=>c.level==='critical'&&!c.ok).map(x=>x.code),passCount:checks.filter(x=>x.ok).length,checkCount:checks.length,readyToPublish:false,verifiedResults:false,note:'Local rules only. No model, research, verification, platform approval or live advertising result.'};
  }
  function bulletItems(items,empty){
    if(!Array.isArray(items)||!items.length)return `<p class="muted">${safe(empty)}</p>`;
    return `<ul class="int-list">${items.slice(0,15).map(x=>`<li>${safe(typeof x==='string'?x:JSON.stringify(x))}</li>`).join('')}</ul>`;
  }
  function agentPanel(agent,index){
    const ar=rtl(),name=agent.agent||'Agent',data=agent.output||{};
    if(index===0) return `<section class="int-agent card card-padding"><div class="int-agent-head"><span class="agent-num">01</span><div><h3>${ar?'المحلّل الاستراتيجي':'Strategic Analyst'}</h3><p>${ar?'فرضيات السوق والجمهور، ماشي بحث مباشر':'Market and audience hypotheses, not live research'}</p></div><span class="status-badge ready">AI REVIEW</span></div>
      <div class="int-callout">${safe(data.positioning||'—')}</div>
      <div class="int-grid"><div><h4>${ar?'الجمهور المقترح':'Audience hypotheses'}</h4>${bulletItems((data.audiences||[]).map(x=>`${x.segment||''} — ${x.need||''} • ${x.hypothesis||''}`),'No segments proposed')}</div><div><h4>${ar?'الحقائق الناقصة':'Missing evidence'}</h4>${bulletItems(data.missingEvidence,'None reported')}</div></div>
      <h4>${ar?'أولوية المنصات (اقتراح)':'Channel priority (suggested)'}</h4><div class="tag-line">${(data.platformRationale||[]).map(x=>`<span class="tag">${safe(x.platform||'')} · ${safe(x.priority||'')} — ${safe(x.why||'')}</span>`).join('')}</div>
      <h4>KPIs</h4>${bulletItems(data.kpis||[],'No KPI proposed')}
    </section>`;
    if(index===1)return `<section class="int-agent card card-padding"><div class="int-agent-head"><span class="agent-num">02</span><div><h3>${ar?'مدير الإبداع والتجارب':'Creative Director + Experiments'}</h3><p>${ar?'جوج نسخ A/B لكل منصة، بلا نشر':'Two ad variants per channel, zero publishing'}</p></div><span class="status-badge ready">AI REVIEW</span></div>
    ${(data.channelReviews||[]).map(ch=>{const pid=String(ch.platform||'');return `<div class="int-variant"><div class="int-variant-top"><strong>${safe((PLATFORMS.find(x=>x.id===pid)||{}).name||pid)}</strong><span>${safe(ch.primaryKpi||'')}</span></div><p>${safe(ch.diagnosis||'')}</p><div class="int-grid">${['A','B'].map(letter=>{const v=ch['variant'+letter]||{};return `<div class="int-variant-option"><span class="tiny-tag">VARIANT ${letter}</span><h4>${safe(v.headline||'—')}</h4><p>${safe(v.copy||'—')}</p>${button('apply-ai-variant',`${ico('check')} ${ar?'طبق هاد النسخة':'Use this variant'}`,'soft small',`data-platform="${safe(pid)}" data-variant="${letter}"`)}</div>`;}).join('')}</div><div class="small-muted" style="margin-top:12px">${ar?'فرضية الاختبار':'Test hypothesis'}: ${safe(ch.testHypothesis||'—')}</div></div>`;}).join('')}
    <h4>${ar?'فحص صفحة البيع':'Landing-page checklist'}</h4>${bulletItems(data.landingPageChecklist,'—')}</section>`;
    const risks=data.risks||[];
    return `<section class="int-agent card card-padding"><div class="int-agent-head"><span class="agent-num">03</span><div><h3>${ar?'الناقد والمراجع':'Skeptical Risk Reviewer'}</h3><p>${ar?'كيدوّر على الادعاءات والمخاطر قبل ما توافق':'Looks for unsupported claims and risky assumptions'}</p></div><span class="status-badge">HUMAN REVIEW</span></div>
      <h4>${ar?'المخاطر':'Risks and mitigations'}</h4><div class="int-risks">${risks.map(r=>`<div class="int-risk"><span class="int-risk-level ${safe(r.level||'review')}">${safe(r.level||'review')}</span><div><strong>${safe(r.issue||'')}</strong><p>${safe(r.mitigation||'')}</p></div></div>`).join('')||'<p class="muted">No risks output; still requires manual review.</p>'}</div>
      <div class="int-grid"><div><h4>${ar?'ادعاءات خاص إثبات':'Claims needing proof'}</h4>${bulletItems(data.claimsToVerify,'—')}</div><div><h4>${ar?'الإجراءات التالية':'Next actions'}</h4>${bulletItems(data.nextActions,'—')}</div></div>
      <h4>${ar?'خطة قياس النتائج':'Measurement plan'}</h4><div class="int-callout"><strong>${safe(data.measurementPlan?.primaryKpi||'Primary KPI not set')}</strong><p>${safe(data.measurementPlan?.minimumDataCaution||'')}</p><p>${safe(data.measurementPlan?.stopRule||'')}</p></div>
    </section>`;
  }

  function renderAgentChat(c){
    if(!c)return '';
    const ar=rtl();
    const messages=Array.isArray(c.chat)?c.chat:[];
    return `<section class="card card-padding int-chat"><div class="int-agent-head"><span class="agent-num">✦</span><div><h3>${ar?'سول وكيل الإعلانات':'Ask your Ad Agent'}</h3><p>${ar?'محادثة كتستعمل سياق الحملة ديالك. كتحتاج API مفعلة، وما كتدير حتى إجراء خارجي.':'Campaign-aware chat. Requires a configured AI API; advice only.'}</p></div><span class="status-badge">${st.serverMode==='ai'?'AI CONNECTED':'OFFLINE'}</span></div>
      <div class="int-chat-log" aria-live="polite">${messages.length?messages.slice(-12).map(x=>`<div class="int-chat-bubble ${x.role==='assistant'?'assistant':'user'}"><span>${x.role==='assistant'?'AdFlow AI':(ar?'أنت':'You')}</span><p>${safe(x.text)}</p></div>`).join(''):`<div class="int-chat-starter">${ico('spark',24)}<p>${ar?'مثال: كيفاش نطوّر إعلان TikTok؟ آش خاصني نختبر فـ A/B؟':'Example: How can I improve the TikTok hook? What should I A/B test?'}</p></div>`}</div>
      <div class="int-quick-questions">${[
        [ar?'راجع المخاطر':'Review ad risks',ar?'راجع مخاطر الإعلانات ديالي وشنو خاصني نثبت قبل الإطلاق.':'Review my ad risks and missing proof before launch.'],
        [ar?'اقترح A/B':'Suggest A/B tests',ar?'اقترح 3 اختبارات A/B عملية بناءً على حملتي.':'Suggest 3 actionable A/B tests for my campaign.'],
        [ar?'حسّن الاستراتيجية':'Improve strategy',ar?'أعطني أحسن تعديلات على الاستراتيجية دون اختراع أرقام أو نتائج.':'Improve my campaign strategy without inventing any results.']
      ].map(([text,prompt])=>`<button class="filter" data-action="chat-suggest" data-question="${safe(prompt)}">${safe(text)}</button>`).join('')}</div>
      <div class="int-chat-compose"><textarea id="agent-question" rows="2" maxlength="2200" placeholder="${ar?'سول الوكيل على أي حاجة فالحملة...':'Ask a question about your campaign...'}" aria-label="AI adviser question"></textarea>${button('chat-send',`${ico('spark')} ${st.chatBusy?(ar?'كيتجاوب…':'Thinking…'):(ar?'سول الوكيل':'Ask agent')}`,'primary',st.chatBusy?'disabled':'')}</div>
      <p class="small-muted">${ar?'جواب AI هو اقتراح ماشي تحليل لسوق مباشر. ما كاين حتى نشر أو صرف فلوس.':'AI answers are suggestions, not live market research. No publishing or spend.'}</p>
    </section>`;
  }

  function renderIntelligence(){
    const ar=rtl(), c=st.campaign||st.campaigns[0],intel=c?.intelligence;
    return `${pageHead('SPECIALIST AGENT LAB',ar?'مركز الذكاء الإعلاني المتقدم':'Advanced Advertising Intelligence',ar?'3 وكلاء متخصصين كيتحدّاو بعضياتهم باش يحسّنو الاستراتيجية، النصوص، وتجارب A/B. بلا ادعاء تفوق على جميع نماذج AI.':'Three specialized reviewers challenge the strategy, creative and risks. No claims of general superiority or verified external research.')}
    <div class="int-intro card card-padding"><div class="int-intro-top"><div class="int-emblem">${ico('spark',27)}</div><div><h2>AdFlow · Specialist Intelligence</h2><p>${ar?'مهمة واحدة، 3 مراجعات متتابعة على نفس المعطيات، ومع كل اقتراح مراجعة بشرية':'One brief, three staged specialist reviews, human control over every action'}</p></div></div>
      <div class="int-trail"><span>01 · ${ar?'تحليل':'Strategy'}</span><span>02 · ${ar?'إبداع وتجارب':'Creative / A-B'}</span><span>03 · ${ar?'تدقيق':'Risk audit'}</span><span>04 · ${ar?'موافقة بشرية':'Human approval'}</span></div>
      <div class="info-banner"><strong>${ar?'مهم':'Important'}:</strong> ${ar?'ماشي بحث مباشر فالإنترنت، ماشي نتائج إعلانية مضمونة، وماشي موافقة على سياسات المنصات. الذكاء الحقيقي يحتاج خادم ومفتاح API.':'This is not live web research, guaranteed performance, or official platform policy approval. AI specialist calls require a server API key.'}</div>
      ${c?`<div class="int-selected"><div><span class="small-muted">${ar?'الحملة المختارة':'Selected campaign'}</span><h3>${safe(c.form.brand)} · ${safe(c.form.product)}</h3><p>${c.cards.length} ${ar?'منصات':'platforms'} · ${fmtMoney(c.form.budget,c.form.currency)}</p></div><div class="result-tools">${button('intelligence-run',`${ico('spark')} ${st.intelligenceBusy?(ar?'التحليل جاري…':'Analyzing…'):(st.serverMode==='ai'?(ar?'شغّل 3 وكلاء AI':'Run 3 AI agents'):(ar?'فحص قواعد محلي':'Run offline rules check'))}`,'primary',st.intelligenceBusy?'disabled':'')}${button('page',`${ico('plus')} ${ar?'حملة جديدة':'New campaign'}`,'ghost','data-page="builder"')}</div></div>`:
      `<div class="empty"><h4>${ar?'خاصك تصايب حملة أولاً':'Create a campaign first'}</h4>${button('page',t('start'),'primary','data-page="builder"')}</div>`}</div>
    ${!intel?`<div class="int-placeholder"><div class="int-grid">${[['01',ar?'استراتيجية مبنية على معطياتك':'Evidence-conscious strategy',ar?'تحليل الفجوات والجمهور':'Audience hypotheses and gaps'],['02',ar?'اختبارات A/B واقتراحات':'A/B creative challengers',ar?'نسختان مختلفتان لكل منصة':'Two distinct variants per channel'],['03',ar?'مراجعة المخاطر':'Skeptical review',ar?'ادعاءات بلا دليل ومخاطر الاستهداف':'Unsupported claims and targeting risks']].map(([num,title,sub])=>`<div class="card card-padding"><span class="agent-num">${num}</span><h3>${title}</h3><p>${sub}</p></div>`).join('')}</div></div>`:
      `<div class="int-report-head card card-padding"><div><span class="tiny-tag">${intel.mode==='specialist_ai'?'AI SPECIALIST REVIEW':'LOCAL RULES CHECK'}</span><h3>${ar?'تقرير المراجعة':'Review report'}</h3><p>${safe(intel.createdAt||'')} ${intel.model?'· '+safe(intel.model):''}</p></div><div class="result-tools">${button('export-intelligence',`${ico('download')} ${ar?'تصدير التقرير':'Export dossier'}`,'soft')}${button('intelligence-run',`${ico('spark')} ${ar?'إعادة التحليل':'Re-analyze'}`,'ghost',st.intelligenceBusy?'disabled':'')}</div></div>
      <section class="card card-padding int-gate"><div class="section-title"><h3>${ico('shield',19)} ${ar?'بوابة التحقق':'Evidence & verification gate'}</h3><span>${intel.preflight?.passCount||0}/${intel.preflight?.checkCount||0} checks</span></div><div class="int-checks">${(intel.preflight?.checks||[]).map(x=>`<div class="int-check ${x.ok?'passed':'not-passed'}">${ico(x.ok?'check':'alert',16)} <div><strong>${safe(x.code)}</strong><span>${safe(x.detail)}</span></div></div>`).join('')}</div><div class="agent-alert">${ar?'الحالة: اقتراح للمراجعة البشرية. لا توجد أي بيانات منشورة أو مثبتة من المنصات.':'Status: human review required. No verified publication or platform results.'}</div></section>
      ${(intel.agents||[]).map((x,i)=>agentPanel(x,i)).join('')}
      <section class="card card-padding"><h3>${ar?'سجل التغييرات الداخلية':'Local activity history'}</h3>${(c.history||[]).length?`<div class="int-history">${c.history.slice(0,12).map(x=>`<div><small>${safe(x.timestamp)}</small> · <strong>${safe(x.action)}</strong> · ${safe(x.detail)}</div>`).join('')}</div>`:`<p class="muted">${ar?'باقي ماكاينش سجل تغييرات':'No manual edits recorded yet'}</p>`}</section>`}
    ${renderAgentChat(c)}
    <section class="card card-padding int-honesty"><strong>${ico('shield',16)} ${ar?'التحكم الكامل عندك':'You stay in control'}</strong><p>${ar?'حتى وكيل ما ينشر إعلانا، لا يفعّل حملة، لا يصرف ميزانية من هاد المركز. مسودات Meta المتوقفة تتطلب تأكيد مستقل.':'No agent here posts ads, activates campaigns, or spends budget. Meta PAUSED drafts require a separate explicit confirmation.'}</p></section>`;
  }

  function renderConnections(){
    const ar=rtl();return `${pageHead('INTEGRATIONS & GOVERNANCE',t('connectionsTitle'),t('connectionsSub'))}
      <div class="info-banner">${ico('shield',18)} <strong>${t('connectionNote')}</strong><div>${t('legal')}</div></div>
      <div class="section-title"><h3>${t('platforms')}</h3><span>${st.meta?.configured?'Meta ready for paused drafts':'0 live accounts'} · ${ar?'الباقي تحتاج ربط':'Others need credentials'}</span></div><div class="integration-grid">${PLATFORMS.map(p=>`<section class="card integration-card"><div class="integration-top">${logo(p)}<span class="status-badge">${['facebook','instagram'].includes(p.id)&&st.meta?.configured?'Meta configured':t('disconnected')}</span></div><h4>${p.name}</h4><p>${ar?'تجهيز المحتوى شغال • النشر محتاج API رسمي':'Drafting supported • official API integration required'}</p></section>`).join('')}</div>
      <section class="card card-padding" style="margin-top:20px"><div class="section-title"><h3>${t('securityTitle')}</h3></div><div class="checklist">${['stepOne','stepTwo','stepThree','stepFour','stepFive'].map(k=>`<div class="check">${ico('check',18)}<div><strong>${t(k)}</strong></div></div>`).join('')}</div>
      <div class="divider"></div><div class="agent-alert">${ar?'باش تستعمل AI حقيقي، شغّل نسخة الخادم Node.js وأضف OPENAI_API_KEY كمتغير بيئة على الخادم، ماشي فالكود اللي كيتشاف فالمتصفح.':'For live AI text generation, run the bundled Node.js server and set OPENAI_API_KEY in the server environment, never in browser code.'}</div>
      <p class="upgrade-note">${ar?'الدخول مؤمّن بجلسة حسابك الحالية.':'Requests use your current signed-in account session.'}</p></section>`;
  }
  function modalHTML(){return `<div class="modal-wrap" role="dialog" aria-modal="true" aria-label="Confirm"><div class="modal"><h3>${st.modal?.kind==='approve'?(rtl()?'مراجعة المسودات':'Review drafts'):(rtl()?'تأكيد الحذف':'Confirm deletion')}</h3><p>${st.modal?.kind==='approve'?(rtl()?'كتأكد غير أنك راجعتي المسودات؛ هاد الموافقة ما كتطلق حتى حملة وما كتصرف حتى فلوس.':'This only marks the drafts as reviewed; it does NOT publish ads or spend money.'):t('eraseConfirm')}</p><div class="modal-actions">${button('close-modal',rtl()?'إلغاء':'Cancel','ghost')}${button('confirm-modal',rtl()?'تأكيد':'Confirm',st.modal?.kind==='delete'?'danger':'primary')}</div></div></div>`;}
  function toast(msg){const el=qs('#toast');if(!el)return;el.textContent=msg;el.className='toast visible';clearTimeout(toast._timer);toast._timer=setTimeout(()=>el.className='toast',4600);}
  const selected=()=>st.campaign;
  function asText(c){return c.cards.map(v=>[`${v.name} — ${v.format}`,`${t('title')}: ${v.headline}`,`${t('adCopy')}: ${v.copy}`,`${t('cta')}: ${v.cta}`,`${t('script')}: ${v.script}`,`${t('creative')}: ${v.creative}`,`${t('audience')}: ${v.targeting}`,`${t('budget')}: ${fmtMoney(v.totalBudget,c.form.currency)}`].join('\n')).join('\n\n====================\n\n');}
  async function copy(text){try{await navigator.clipboard.writeText(text);toast(rtl()?'تنسخ النص بنجاح.':'Copied to clipboard.');}catch{const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();const worked=document.execCommand('copy');ta.remove();toast(worked?(rtl()?'تم النسخ.':'Copied.'):(rtl()?'ما قدرناش ننسخو النص تلقائياً.':'Clipboard access unavailable.'));}}
  function download(name,text,type){const blob=new Blob(['\ufeff'+text],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function exportCsv(c){const rows=[['campaign_id','brand','product','platform','headline','ad_copy','cta','video_script','creative_direction','targeting','keywords','format','suggested_total_budget','daily_budget','currency','reviewed','source']];for(const v of c.cards)rows.push([c.id,c.form.brand,c.form.product,v.name,v.headline,v.copy,v.cta,v.script,v.creative,v.targeting,(v.keywords||[]).join(' '),v.format,v.totalBudget,v.dailyBudget,c.form.currency,String(c.approved),c.mode]);return rows.map(r=>r.map(x=>'"'+String(x??'').replace(/^[\s]*[=+@-]/,m=>"'"+m).replace(/"/g,'""')+'"').join(',')).join('\r\n');}
  function jump(page){st.page=page;window.scrollTo({top:0,behavior:'instant'});shell();}
  document.addEventListener('input',e=>{const field=e.target.dataset.field;if(field){st.form[field]=e.target.value;save(DRAFT,st.form);}});
  document.addEventListener('focusout',e=>{
    const field=e.target.dataset.editField;if(!field||!st.campaign)return;
    const card=st.campaign.cards.find(x=>x.platform===st.resultTab);if(!card)return;
    const raw=e.target.innerText.trim().slice(0,5000);
    const key=field==='title'?'headline':field;
    if(!['headline','copy','cta','script','creative','targeting','keywords'].includes(key))return;
    const next=key==='keywords'?raw.split(/\s*[·,\n]\s*/).filter(Boolean):raw;
    if(JSON.stringify(card[key])===JSON.stringify(next))return;
    if(field==='keywords')card.keywords=raw.split(/\s*[·,\n]\s*/).filter(Boolean);
    else card[field==='title'?'headline':field]=raw;
    st.campaign.updatedAt=new Date().toISOString();st.campaign.approved=false;st.campaign.intelligence=null;appendCampaignHistory(st.campaign,'creative_edited','Manual copy change invalidated prior intelligence');st.metaPlan=null;save(STORAGE,st.campaigns);
    const approval=qs('[data-action="approve"]');if(approval){approval.disabled=false;approval.textContent=t('approve');}
    const preview=qs('#ad-copy-preview');if(preview)preview.outerHTML=adPreview(st.campaign,card);
  },true);
  document.addEventListener('change',async e=>{
    if(e.target.id==='metrics-file'){
      const f=e.target.files?.[0];if(!f)return;
      if(f.size>200000)return toast('CSV/JSON must be smaller than 200 KB.');
      try{const text=await f.text();const rows=f.name.toLowerCase().endsWith('.json')?JSON.parse(text):parseCsv(text);
        const result=analyzeLocalMetrics(rows);st.metrics=result;save('adflow_metrics_v2',result);shell();toast(rtl()?'تحليل الأرقام المستوردة واجد.':'Imported metrics analyzed.');}
      catch(err){toast((rtl()?'فشل الاستيراد: ':'Import failed: ')+err.message);}
    }
  });
  document.addEventListener('change',async e=>{
    if(e.target.id==='asset-file'){
      const file=e.target.files?.[0];if(!file)return;
      if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>3*1024*1024){toast(rtl()?'اختار صورة JPG/PNG/WebP أصغر من 3MB.':'Choose a JPG/PNG/WebP under 3MB.');return;}
      if(st.fileUrl)URL.revokeObjectURL(st.fileUrl);st.fileUrl=URL.createObjectURL(file);st.fileName=file.name;st.assetId=null;shell();
      if(location.protocol==='file:')return toast(rtl()?'صورة للمعاينة فقط؛ خاص ربط خادم متوافق باش تتحفظ الصورة.':'Local preview only; connect a compatible app server to store the image.');
      try{const dataUrl=await fileDataUrl(file);const data=await post('/api/assets/upload',{dataUrl});st.assetId=data.assetId;toast(rtl()?'الصورة تخزّنات فالسيرفر المحلي.':'Image stored on your app server.');}
      catch(err){toast((rtl()?'تعذّر حفظ الصورة: ':'Image upload failed: ')+err.message);}
    }
  });
  document.addEventListener('click',async e=>{
    const b=e.target.closest('[data-action]');if(!b)return;const action=b.dataset.action;
    if(action==='page')return jump(b.dataset.page);
    if(action==='language'){st.lang=rtl()?'en':'ar';save(PREF,st.lang);shell();return;}
    if(action==='toggle-platform'){const pid=b.dataset.platform;st.form.platforms=st.form.platforms.includes(pid)?st.form.platforms.filter(x=>x!==pid):[...st.form.platforms,pid];save(DRAFT,st.form);shell();return;}
    if(action==='select-all'||action==='select-main'){st.form.platforms=(action==='select-all'?PLATFORMS:PLATFORMS.slice(0,5)).map(p=>p.id);save(DRAFT,st.form);shell();return;}
    if(action==='generate')return generate();


    if(action==='chat-suggest'){
      const field=qs('#agent-question');if(field){field.value=b.dataset.question||'';field.focus();}return;
    }
    if(action==='chat-send'){
      const c=st.campaign||st.campaigns[0],question=qs('#agent-question')?.value?.trim();
      if(!c||st.chatBusy)return;
      if(st.serverMode!=='ai')return toast(rtl()?'خاص تفعّل مفتاح AI فالخادم باش تسول الوكيل.':'Enable your server AI key to use campaign chat.');
      if(!question||question.length<2)return toast(rtl()?'كتب سؤال واضح.':'Enter a question first.');
      st.chatBusy=true;const history=Array.isArray(c.chat)?c.chat.slice(-8):[];
      c.chat=Array.isArray(c.chat)?c.chat:[];c.chat.push({role:'user',text:question});
      shell();
      try{
        const response=await post('/api/intelligence/chat',{campaign:c,question,history});
        c.chat.push({role:'assistant',text:response.answer});c.chat=c.chat.slice(-50);
        appendCampaignHistory(c,'agent_chat','Answered a campaign question');
        save(STORAGE,st.campaigns);
      }catch(err){c.chat.pop();toast((rtl()?'المساعد ما جاوبش: ':'Adviser failed: ')+err.message);}
      finally{st.chatBusy=false;shell();}
      return;
    }

    if(action==='intelligence-run'){
      const c=st.campaign||st.campaigns[0];if(!c||st.intelligenceBusy)return;
      st.intelligenceBusy=true;shell();
      try{
        if(st.serverMode==='ai' && location.protocol!=='file:'){
          c.intelligence=await post('/api/intelligence/analyze',{campaign:c});
          toast(rtl()?'المراجعة المتخصصة واجدة. راجع كل فرضية قبل التنفيذ.':'Specialist review ready. Verify hypotheses before use.');
        }else{
          c.intelligence={mode:'rules_only',createdAt:new Date().toISOString(),agents:[],preflight:localRules(c),status:'human_review_required'};
          toast(rtl()?'تحقق القواعد فقط. شغل خادم AI للتحليل المتخصص.':'Rules checked locally; run with an AI-enabled server for specialist analysis.');
        }
        appendCampaignHistory(c,'intelligence_review',c.intelligence.mode);
        save(STORAGE,st.campaigns);
      }catch(err){toast((rtl()?'فشل تحليل الوكلاء: ':'Specialist analysis failed: ')+err.message);}
      finally{st.intelligenceBusy=false;shell();}
      return;
    }
    if(action==='export-intelligence'){
      const c=st.campaign||st.campaigns[0];if(!c?.intelligence)return;
      return download('adflow-intelligence-'+String(c.id||'draft').slice(0,25)+'.json',JSON.stringify({campaignId:c.id,brand:c.form.brand,intelligence:c.intelligence},null,2),'application/json;charset=utf-8');
    }
    if(action==='apply-ai-variant'){
      const c=st.campaign||st.campaigns[0];if(!c?.intelligence||c.intelligence.mode!=='specialist_ai')return;
      const creative=c.intelligence.agents?.[1]?.output?.channelReviews||[];
      const ch=creative.find(x=>x.platform===b.dataset.platform);
      const v=ch?.['variant'+b.dataset.variant];const card=c.cards.find(x=>x.platform===b.dataset.platform);
      if(!v||!card||!String(v.headline||'').trim()||!String(v.copy||'').trim())return toast('Invalid variant');
      card.headline=String(v.headline).slice(0,300);card.copy=String(v.copy).slice(0,1400);
      appendCampaignHistory(c,'variant_applied',b.dataset.platform+' variant '+b.dataset.variant);
      c.approved=false;c.metaResult=null;st.metaPlan=null;c.updatedAt=new Date().toISOString();
      save(STORAGE,st.campaigns);shell();toast(rtl()?'تطبقات النسخة محلياً، وتلغات الموافقة السابقة.':'Variant applied locally; previous review approval was invalidated.');
      return;
    }

    if(action==='result-tab'){st.resultTab=b.dataset.platform;shell();return;}
    if(action==='open-campaign'){st.campaign=st.campaigns.find(c=>c.id===b.dataset.id);st.resultTab=st.campaign?.cards?.[0]?.platform||'';st.metaPlan=null;hydrateAsset(st.campaign);jump('results');return;}
    if(action==='history-filter'){st.historyFilter=b.dataset.value;shell();return;}
    if(action==='delete-campaign'){st.modal={kind:'delete',id:b.dataset.id};shell();return;}
    if(action==='approve'){st.modal={kind:'approve'};shell();return;}
    if(action==='close-modal'){st.modal=null;shell();return;}
    if(action==='confirm-modal'){
      if(st.modal?.kind==='delete'){if(st.campaign?.id===st.modal.id){st.campaign=null;st.metaPlan=null;st.assetDisplayUrl=null;}st.campaigns=st.campaigns.filter(c=>c.id!==st.modal.id);save(STORAGE,st.campaigns);toast(rtl()?'تم الحذف من هاد المتصفح.':'Deleted locally.');}
      if(st.modal?.kind==='approve'&&st.campaign){st.campaign.approved=true;st.campaign.updatedAt=new Date().toISOString();appendCampaignHistory(st.campaign,'review_approved','Human approval of internal drafts only');st.metaPlan=null;save(STORAGE,st.campaigns);toast(rtl()?'تحددت كمراجعة — ما تنشر حتى إعلان.':'Marked as reviewed. No ad was published.');}
      st.modal=null;shell();return;
    }

    if(action==='create-image'){
      if(!st.campaign)return;const brief=qs('#image-prompt')?.value?.trim();if(!brief||brief.length<12)return toast(rtl()?'زيد وصف واضح للصورة.':'Add a more detailed image description.');
      st.creativeBusy=true;shell();try{const data=await post('/api/creative/image',{brief,platform:st.resultTab});
        st.campaign.assetId=data.assetId;st.campaign.approved=false;st.metaPlan=null;st.assetId=data.assetId;save(STORAGE,st.campaigns);
        await hydrateAsset(st.campaign);toast(rtl()?'الصورة واجدة؛ راجع المسودات من جديد.':'Image ready. Review drafts again before submission.');
      }catch(err){toast((rtl()?'توليد الصورة فشل: ':'Image generation failed: ')+err.message);}finally{st.creativeBusy=false;shell();}return;
    }
    if(action==='download-image'){if(!st.assetDisplayUrl)return;const a=document.createElement('a');a.href=st.assetDisplayUrl;a.download='adflow-creative.png';a.click();return;}
    if(action==='meta-preflight'){
      if(!st.campaign?.approved)return toast(rtl()?'راجع ووافق على المسودات أولاً.':'Review the drafts first.');
      const country=qs('#meta-country')?.value?.trim()||'MA';
      try{st.metaPlan=await post('/api/meta/preflight',{campaign:st.campaign,assetId:st.campaign.assetId,country});shell();}
      catch(err){st.metaPlan=null;toast((rtl()?'فحص Meta: ':'Meta preflight: ')+err.message);}return;
    }
    if(action==='meta-create-paused'){
      const phrase=qs('#meta-confirm')?.value?.trim(),plan=st.metaPlan;
      if(!st.campaign?.approved||!plan||phrase!=='CREATE PAUSED DRAFT')return toast(rtl()?'اكتب جملة التأكيد كاملة.':'Type the confirmation phrase exactly.');
      try{const data=await post('/api/meta/create-paused',{campaign:st.campaign,assetId:st.campaign.assetId,country:plan.country,nonce:plan.nonce,confirmation:phrase});
        st.campaign.metaResult=data.result;save(STORAGE,st.campaigns);toast(rtl()?'تم إنشاء مسودة Meta متوقفة PAUSED.':'Meta PAUSED draft created.');}
      catch(err){toast((rtl()?'تعذّر إنشاء مسودة Meta: ':'Meta draft creation failed: ')+err.message);}
      st.metaPlan=null;shell();return;
    }
    if(action==='export-metrics'){if(st.metrics)return download('adflow-user-metrics-analysis.json',JSON.stringify(st.metrics,null,2),'application/json;charset=utf-8');return;}
    const c=selected();if(!c)return;
    if(action==='copy-all')return copy(asText(c));
    if(action==='copy-field'){const v=c.cards.find(x=>x.platform===st.resultTab);if(v){const key=b.dataset.field==='title'?'headline':b.dataset.field;return copy(Array.isArray(v[key])?v[key].join(' '):String(v[key]||''));}}
    const filename=`adflow_${c.form.brand.replace(/[^\p{L}\p{N}-]+/gu,'_').slice(0,30)||'campaign'}_${new Date(c.createdAt).toISOString().slice(0,10)}`;
    if(action==='export-json')return download(filename+'.json',JSON.stringify(c,null,2),'application/json;charset=utf-8');
    if(action==='export-csv')return download(filename+'.csv',exportCsv(c),'text/csv;charset=utf-8');
  });
  async function checkHealth(){if(location.protocol!=='http:'&&location.protocol!=='https:')return;try{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),3000);const r=await fetch('/api/health',{signal:controller.signal});clearTimeout(timer);if(r.ok){const data=await r.json();st.serverMode=data.aiEnabled?'ai':'local';st.meta=data.meta||null;const p=qs('#mode-pill');if(p)p.textContent=st.serverMode==='ai'?t('modeAI'):t('modeLocal');}}catch{}}

  let searchQuery='',sortOrder='newest';
  const savedPlanner=read('adflow_planner_v2',{});const planner=Object.fromEntries(Object.entries({price:199,cost:115,delivery:35,budget:600}).map(([k,v])=>[k,typeof savedPlanner?.[k]==='number'&&Number.isFinite(savedPlanner[k])?savedPlanner[k]:v]));
  st.metrics=read('adflow_metrics_v2',null);
  function workspaceTools(){return `<div class="upgrade-tools"><input class="upgrade-search" id="campaign-search" aria-label="${rtl()?'بحث في الحملات':'Search campaigns'}" placeholder="${rtl()?'قلب على المشروع أو المنتج…':'Search brand or product…'}" value="${safe(searchQuery)}"><select class="upgrade-search" id="campaign-sort" aria-label="Sort"><option value="newest">${rtl()?'الأحدث أولاً':'Newest first'}</option><option value="oldest" ${sortOrder==='oldest'?'selected':''}>${rtl()?'الأقدم أولاً':'Oldest first'}</option></select>${button('backup',rtl()?'تصدير نسخة احتياطية':'Backup workspace','soft')}<label class="btn">${rtl()?'استرجاع الحملات':'Restore campaigns'}<input id="restore-workspace" type="file" accept=".json" hidden></label></div><p class="upgrade-note">${rtl()?'الاسترجاع يضيف الحملات بدون مسح الموجودة، ويطلب مراجعتها من جديد. النسخة لا تشمل الصور أو مفاتيح الربط.':'Restore adds campaigns without deleting existing work and requires a new review. Backups exclude images and connection keys.'}</p>`;}
  function analyzeLocalMetrics(rows){
    if(!Array.isArray(rows)||!rows.length||rows.length>2000)throw Error('Expected 1–2000 metric rows');
    const grouped=new Map();
    for(const row of rows){
      if(!row||typeof row.platform!=='string'||!row.platform.trim())throw Error('Every row needs a platform');
      const name=row.platform.trim().slice(0,80);const values={};
      for(const key of ['spend','impressions','clicks','conversions','revenue']){if(row[key]===null||row[key]===undefined||String(row[key]).trim()==='')throw Error('Missing '+key);values[key]=Number(row[key]);if(!Number.isFinite(values[key])||values[key]<0)throw Error('Invalid '+key);}
      if(values.clicks>values.impressions)throw Error('Clicks cannot exceed impressions');
      const current=grouped.get(name)||{platform:name,spend:0,impressions:0,clicks:0,conversions:0,revenue:0};for(const key in values)current[key]+=values[key];grouped.set(name,current);
    }
    const round=n=>Math.round(n*100)/100;
    return {source:'user_import',createdAt:new Date().toISOString(),results:[...grouped.values()].map(r=>({...r,ctr:r.impressions?round(r.clicks/r.impressions*100):null,cpc:r.clicks?round(r.spend/r.clicks):null,roas:r.spend?round(r.revenue/r.spend):null,suggestions:[rtl()?'حساب وصفي من أرقامك؛ ROAS لا يساوي الربح.':'Descriptive calculation from your data; ROAS is not profit.']}))};
  }
  function profitPlanner(){return `<section class="card card-padding planner"><div class="eyebrow">UNIT ECONOMICS</div><h2>${rtl()?'واش الحملة تقدر تكون مربحة؟':'Can this campaign be profitable?'}</h2><p class="upgrade-note">${rtl()?'محاكاة وليست توقعاً للمبيعات. دخل جميع القيم بنفس العملة. التكلفة تشمل المصاريف المتغيرة، باستثناء الإعلانات والتوصيل.':'Simulation, not a sales forecast. Use one currency. Cost includes variable expenses except advertising and delivery.'}</p><div class="planner-grid">${[['price',rtl()?'ثمن البيع':'Sale price'],['cost',rtl()?'تكلفة الوحدة':'Unit cost'],['delivery',rtl()?'التوصيل على حسابك':'Your delivery cost'],['budget',rtl()?'ميزانية الإعلانات':'Ad budget']].map(([key,label])=>`<div class="field"><label for="plan-${key}">${label}</label><input type="number" min="0" step="0.01" id="plan-${key}" data-plan="${key}" value="${safe(planner[key])}"></div>`).join('')}</div><div id="planner-output">${plannerResults()}</div></section>`;}
  function plannerResults(){const {price,cost,delivery,budget}=planner;const margin=price-cost-delivery;if(![price,cost,delivery,budget].every(n=>Number.isFinite(n)&&n>=0)||price<=0)return `<p role="status">${rtl()?'دخل قيماً صحيحة وثمن بيع أكبر من صفر.':'Enter valid nonnegative values and a positive sale price.'}</p>`;if(margin<=0)return `<p role="status" class="text-warn">${rtl()?'الهامش غير موجب: راجع الثمن والتكاليف قبل تخصيص ميزانية.':'No positive margin: review your price and costs before allocating ad spend.'}</p>`;return `<div class="planner-output" role="status"><div>${rtl()?'أقصى تكلفة اكتساب للتعادل':'Break-even acquisition cost'}<strong>${margin.toFixed(2)}</strong></div><div>${rtl()?'ROAS التعادل':'Break-even ROAS'}<strong>${(price/margin).toFixed(2)}×</strong></div><div>${rtl()?'مبيعات لتغطية ميزانية الإعلان':'Sales to cover ad budget'}<strong>${Math.ceil(budget/margin)}</strong></div></div><p class="upgrade-note">${rtl()?'يفترض بيعاً مدفوعاً ومكتملاً، ولا يحتسب المرتجعات أو المصاريف الثابتة.':'Assumes completed, paid sales; excludes returns and fixed overhead.'}</p>`;}
  document.addEventListener('input',e=>{
    if(e.target.id==='campaign-search'){const pos=e.target.selectionStart;searchQuery=e.target.value;shell();const el=qs('#campaign-search');el.focus();el.setSelectionRange(pos,pos);}
    if(e.target.dataset.plan){planner[e.target.dataset.plan]=e.target.value===''?NaN:Number(e.target.value);save('adflow_planner_v2',planner);qs('#planner-output').innerHTML=plannerResults();}
  });
  document.addEventListener('change',async e=>{
    if(e.target.id==='campaign-sort'){sortOrder=e.target.value;shell();}
    if(e.target.id==='restore-workspace'){
      try{const file=e.target.files?.[0];if(!file)return;if(file.size>5000000)throw Error('Maximum 5 MB');const data=JSON.parse((await file.text()).replace(/^\uFEFF/,''));if(data.app!=='AdFlow'||data.version!==2||!Array.isArray(data.campaigns)||data.campaigns.length>500)throw Error('Invalid AdFlow backup');
      const copies=data.campaigns.map(c=>{
        if(!c.form||typeof c.form.brand!=='string'||typeof c.form.product!=='string'||!Array.isArray(c.cards)||!c.cards.length||c.cards.length>9)throw Error('Invalid campaign');
        const f=normalizeForm(c.form);for(const k of Object.keys(f))if(typeof f[k]==='string')f[k]=f[k].slice(0,5000);
        const cards=c.cards.map(v=>{const p=PLATFORMS.find(p=>p.id===v.platform);if(!p)throw Error('Unknown platform');const clean={platform:p.id,name:p.name,format:p.format};for(const k of ['headline','copy','cta','script','creative','targeting','landingPage'])clean[k]=String(v[k]||'').slice(0,5000);clean.keywords=Array.isArray(v.keywords)?v.keywords.map(x=>String(x).slice(0,100)).slice(0,40):[];for(const k of ['totalBudget','dailyBudget']){clean[k]=Number(v[k]);if(!Number.isFinite(clean[k])||clean[k]<0)throw Error('Invalid budget');}clean.allocation=Number(f.budget)>0?Math.round(clean.totalBudget/Number(f.budget)*100):0;return clean;});f.platforms=cards.map(v=>v.platform);if(!Number.isFinite(Number(f.budget))||Number(f.budget)<=0||!Number.isInteger(Number(f.days))||Number(f.days)<1||Number(f.days)>365)throw Error('Invalid campaign budget or duration');
        return {id:id(),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),form:f,cards,mode:'local',approved:false,status:'draft',history:[]};
      });
      if(copies.length+st.campaigns.length>500)throw Error('Maximum 500 campaigns');const merged=[...copies,...st.campaigns];scopedStorage.setItem(STORAGE,JSON.stringify(merged));st.campaigns=merged;shell();toast(rtl()?'ترجعات الحملات، راجعها قبل الاستعمال.':'Campaigns restored; review them before use.');}catch(err){toast((rtl()?'تعذر الاسترجاع: ':'Restore failed: ')+err.message);}
    }
  });
  document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;
    if(b.dataset.action==='backup'){const campaigns=st.campaigns.map(c=>({form:c.form,cards:c.cards}));download('adflow-workspace-backup.json',JSON.stringify({app:'AdFlow',version:2,exportedAt:new Date().toISOString(),campaigns},null,2),'application/json');}
    if(b.dataset.action==='duplicate'){if(st.campaigns.length>=500)return toast('Maximum 500 campaigns.');const c=st.campaigns.find(c=>c.id===b.dataset.id);if(!c)return;const clone={id:id(),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),form:JSON.parse(JSON.stringify(c.form)),cards:JSON.parse(JSON.stringify(c.cards)),mode:c.mode,approved:false,status:'draft',history:[]};clone.form.product+=rtl()?' — نسخة':' — copy';const next=[clone,...st.campaigns];try{scopedStorage.setItem(STORAGE,JSON.stringify(next));st.campaigns=next;shell();toast(rtl()?'تنسخات الحملة كمُسودة جديدة.':'Duplicated as a new draft.');}catch{toast('Storage full. Export a backup.');}}
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&st.modal){st.modal=null;shell();}});

  T.ar.studio='التنظيم';T.en.studio='Studio';
  const TASKS='adflow_tasks_v3',UTM='adflow_utm_v3';
  let tasks=read(TASKS,[]);if(!Array.isArray(tasks))tasks=[];
  let tracking=read(UTM,{});tracking=Object.fromEntries(Object.entries({url:'',source:'facebook',medium:'paid_social',campaign:'',content:''}).map(([k,v])=>[k,typeof tracking?.[k]==='string'?tracking[k]:v]));
  const label=(ar,en)=>rtl()?ar:en;
  const stages=()=>[['todo',label('خاص يتدار','To do')],['doing',label('قيد الإنجاز','In progress')],['done',label('مكتمل','Done')]];
  function localDay(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
  function renderStudio(){
    const complete=tasks.filter(t=>t.status==='done').length,late=tasks.filter(t=>t.due&&t.due<localDay()&&t.status!=='done').length;
    return pageHead('CAMPAIGN STUDIO / 03',label('من الفكرة للتنفيذ، خطوة بخطوة','From idea to execution, step by step'),label('نظّم خدمتك، حضّر روابط التتبّع، وخلي كل حملة واضحة.','Organize your work and prepare tracking links for each campaign.'))+`
    <div class="studio-summary"><h2>${label('خطة واضحة. تركيز أكثر.','Clear plans. More focus.')}</h2><span>${complete} / ${tasks.length} ${label('مهام مكتملة','tasks complete')} · ${late} ${label('متأخرة','overdue')}</span><div class="bar"><span style="width:${tasks.length?complete/tasks.length*100:0}%"></span></div></div>
    <div class="studio-grid"><section class="card card-padding"><div class="eyebrow">WORKFLOW</div><h2>${label('زيد مهمة للحملة','Add a campaign task')}</h2>
    <form id="task-form" class="studio-form"><div class="field"><label for="task-title">${label('شنو خاص يتدار؟','What needs to be done?')}</label><input id="task-title" required maxlength="180" placeholder="${label('مثلاً: تجهيز فيديو المنتج','Example: prepare the product video')}"></div><div class="form-grid"><div class="field"><label for="task-campaign">${label('الحملة','Campaign')}</label><select id="task-campaign"><option value="">${label('مهمة عامة','General task')}</option>${st.campaigns.map(c=>`<option value="${safe(c.id)}">${safe(c.form.brand)} · ${safe(c.form.product)}</option>`).join('')}</select></div><div class="field"><label for="task-date">${label('الموعد الاختياري','Due date (optional)')}</label><input id="task-date" type="date"></div></div><button class="btn primary" type="submit">${ico('plus')} ${label('إضافة المهمة','Add task')}</button></form>
    <p class="upgrade-note">${label('المواعيد للتنظيم فقط، ما كتطلقش إعلانات ولا تنبيهات أوتوماتيكية.','Dates organize your plan; they do not schedule ads or automatic reminders.')}</p>${button('export-tasks',label('تصدير المهام JSON','Export tasks JSON'),'small ghost')}<label class="btn small ghost">${label('استرجاع المهام','Restore tasks')}<input id="restore-tasks" type="file" accept=".json" hidden></label></section>
    <section class="card card-padding"><div class="eyebrow">TRACKING LINKS</div><h2>${label('صايب رابط UTM','Build a UTM link')}</h2><div class="studio-form">${[['url',label('رابط المنتج HTTPS','Product URL (HTTPS)')],['source',label('المنصة / المصدر','Source / platform')],['medium',label('نوع الزيارات','Medium')],['campaign',label('اسم الحملة','Campaign name')],['content',label('نسخة الإعلان (اختياري)','Ad variant (optional)')]].map(([k,l])=>`<div class="field"><label for="utm-${k}">${l}</label><input id="utm-${k}" data-utm="${k}" value="${safe(tracking[k])}" maxlength="2000" dir="ltr"></div>`).join('')}</div><div id="utm-result" class="utm-output" role="status">${safe(trackingUrl()||label('دخل رابطاً صحيحاً والمصدر واسم الحملة.','Enter a valid URL, source, medium and campaign.'))}</div>${button('copy-utm',label('نسخ الرابط','Copy link'),'soft')}<p class="upgrade-note">${label('النتائج كتظهر فأداة التحليلات ديال موقعك إلا كانت مركّبة.','Results appear in your website analytics when tracking is installed.')}</p></section></div>
    <div class="board">${stages().map(([key,title])=>`<section class="board-col"><h3>${title}<span class="task-count">${tasks.filter(t=>t.status===key).length}</span></h3>${tasks.filter(t=>t.status===key).map(task=>{const c=st.campaigns.find(c=>c.id===task.campaign);return `<article class="task-card"><h4>${safe(task.title)}</h4><div class="small-muted">${c?safe(c.form.brand+' · '+c.form.product):label('مهمة عامة','General task')}</div>${task.due?`<div class="${task.due<localDay()&&key!=='done'?'text-warn':'small-muted'}">${safe(task.due)}</div>`:''}<select data-task-status="${safe(task.id)}" aria-label="${label('حالة المهمة','Task status')}">${stages().map(([v,l])=>`<option value="${v}" ${v===key?'selected':''}>${l}</option>`).join('')}</select>${button('delete-task',label('حذف','Delete'),'small ghost',`data-id="${safe(task.id)}"`)}</article>`}).join('')||`<p class="small-muted">${label('ما كايناش مهام هنا.','No tasks here yet.')}</p>`}</section>`).join('')}</div>`;
  }
  function trackingUrl(){try{const u=new URL(tracking.url);if(!['https:','http:'].includes(u.protocol)||u.username||u.password||!tracking.source.trim()||!tracking.medium.trim()||!tracking.campaign.trim())return '';for(const k of ['source','medium','campaign','content']){if(tracking[k].trim())u.searchParams.set('utm_'+k,tracking[k].trim());else u.searchParams.delete('utm_'+k);}return u.href;}catch{return '';}}
  function adPreview(c,v){return `<section id="ad-copy-preview" class="card card-padding planner"><div class="eyebrow">CREATIVE PREVIEW</div><h2>${label('شوف النص كيفاش غادي يبان','Preview your ad copy')}</h2><p class="upgrade-note">${label('معاينة تقريبية للنص، ماشي الشكل الرسمي للمنصة.','Illustrative copy preview, not an exact platform rendering.')}</p><div class="ad-preview"><strong>${safe(c.form.brand)}</strong><div class="muted">${safe(v.name)} · ${label('إعلان تجريبي','Draft ad')}</div><div class="preview-visual">${safe(c.form.product)}</div><h3>${safe(v.headline)}</h3><p>${safe(v.copy)}</p><strong>${safe(v.cta)}</strong></div></section>`;}
  function persistTasks(next){try{scopedStorage.setItem(TASKS,JSON.stringify(next));tasks=next;return true;}catch{storageFailed=true;const n=qs('#storage-warning');if(n)n.innerHTML=storageWarning();toast(label('التخزين ممتلئ. صدّر بياناتك.','Storage full. Export your data.'));return false;}}
  document.addEventListener('submit',e=>{if(e.target.id!=='task-form')return;e.preventDefault();const title=qs('#task-title').value.trim();if(!title)return;if(tasks.length>=1000)return toast('Maximum 1000 tasks.');if(persistTasks([...tasks,{id:id(),title,campaign:qs('#task-campaign').value,due:qs('#task-date').value,status:'todo'}])){shell();toast(label('تسجلات المهمة.','Task saved.'));}});
  document.addEventListener('change',e=>{if(e.target.dataset.taskStatus){if(!['todo','doing','done'].includes(e.target.value))return;const next=tasks.map(t=>t.id===e.target.dataset.taskStatus?{...t,status:e.target.value}:t);if(persistTasks(next))shell();}});
  document.addEventListener('input',e=>{const k=e.target.dataset.utm;if(!k)return;tracking[k]=e.target.value;save(UTM,tracking);qs('#utm-result').textContent=trackingUrl()||label('كمّل الرابط والمصدر ونوع الزيارات واسم الحملة.','Complete the URL, source, medium and campaign.');});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;if(b.dataset.action==='copy-utm'){const url=trackingUrl();if(url)copy(url);else toast(label('راجع بيانات الرابط أولاً.','Check the link fields first.'));}if(b.dataset.action==='delete-task'){if(confirm(label('واش متأكد بغيتي تحذف المهمة؟','Delete this task?'))&&persistTasks(tasks.filter(t=>t.id!==b.dataset.id)))shell();}if(b.dataset.action==='export-tasks')download('adflow-tasks.json',JSON.stringify({app:'AdFlow',tasks},null,2),'application/json');});


  function campaignChecks(c){
    const checks=[[Boolean(c.form.url)&&validWebUrl(c.form.url),label('رابط المنتج موجود وصحيح','Valid product URL')],[Boolean(c.form.audience?.trim()),label('الجمهور محدد','Audience defined')],[c.cards.every(v=>v.headline?.trim()&&v.copy?.trim()&&v.cta?.trim()),label('العناوين والنصوص والدعوة للفعل مكتملة','Headlines, copy and calls to action complete')],[Math.abs(c.cards.reduce((n,v)=>n+Number(v.totalBudget),0)-Number(c.form.budget))<0.02,label('توزيع الميزانية مطابق للمجموع','Allocated budget matches total')],[Boolean(c.approved),label('المراجعة البشرية مكتملة','Human review complete')]];
    return `<section class="card card-padding planner"><div class="eyebrow">CAMPAIGN CHECKLIST</div><h2>${label('مراجعة قبل الاستعمال','Before you use this campaign')} · ${checks.filter(x=>x[0]).length}/${checks.length}</h2>${checks.map(([ok,text])=>`<p>${ok?'✓':'○'} ${safe(text)}</p>`).join('')}<p class="upgrade-note">${label('هاد الفحص ماشي موافقة من المنصة ولا ضمان للنتائج.','These checks are not platform approval or a performance guarantee.')}</p></section>`;
  }
  document.addEventListener('click',e=>{const action=e.target.closest('[data-action]')?.dataset.action;if(action==='print-campaign')window.print();if(action==='metrics-template')download('adflow-metrics-template.csv','platform,spend,impressions,clicks,conversions,revenue\r\n','text/csv');});
  window.addEventListener('adflow-hydrate',()=>{st.campaigns=read(STORAGE,[]);st.campaign=null;st.page='dashboard';shell()});
  window.addEventListener('storage',e=>{if(e.key===account+':'+STORAGE){st.campaigns=read(STORAGE,[]);if(st.campaign)st.campaign=st.campaigns.find(c=>c.id===st.campaign.id)||null;shell();}});


  document.addEventListener('change',async e=>{if(e.target.id!=='restore-tasks')return;try{const file=e.target.files?.[0];if(!file)return;if(file.size>1000000)throw Error('Maximum 1 MB');const data=JSON.parse((await file.text()).replace(/^\uFEFF/,''));if(data.app!=='AdFlow'||!Array.isArray(data.tasks)||data.tasks.length+tasks.length>1000)throw Error('Invalid tasks or more than 1000 tasks');const incoming=data.tasks.map(t=>{if(!t||typeof t.title!=='string'||!t.title.trim()||!['todo','doing','done'].includes(t.status))throw Error('Invalid task');return {id:id(),title:t.title.slice(0,180),status:t.status,due:typeof t.due==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(t.due)?t.due:'',campaign:st.campaigns.some(c=>c.id===t.campaign)?t.campaign:''}});if(persistTasks([...tasks,...incoming])){shell();toast(label('ترجعات المهام','Tasks restored'))}}catch(e){toast(e.message)}});

  const PROFILES='adflow_brand_profiles_v1';
  const profileFields=['brand','audience','market','tone','contentLanguage','currency','extra'];
  function getProfiles(){const rows=read(PROFILES,[]);return Array.isArray(rows)?rows.filter(p=>p&&typeof p.id==='string'&&p.form&&typeof p.form.brand==='string').slice(0,30):[];}
  function brandProfiles(){const profiles=getProfiles();return `<section class="card card-padding" style="margin-bottom:20px"><div class="eyebrow">BRAND PROFILES</div><h3>${label('معلومات مشاريعك جاهزة','Reusable brand profiles')}</h3><p class="upgrade-note">${label('حفظ الاسم والجمهور والسوق والأسلوب والتعليمات. خاص بهذا الحساب والمتصفح؛ صدّره للاحتفاظ بنسخة.','Save brand, audience, market, tone and instructions. Local to this account/browser; export a backup.')}</p><div class="result-tools"><select id="brand-profile" aria-label="Brand profile"><option value="">${label('اختار مشروعاً محفوظاً','Choose a saved brand')}</option>${profiles.map(p=>`<option value="${safe(p.id)}">${safe(p.form.brand)}</option>`).join('')}</select>${button('load-profile',label('استعمال','Apply'),'small')}${button('save-profile',label('حفظ معلومات المشروع','Save brand'),'small soft')}${button('delete-profile',label('حذف المحفوظ','Delete selected'),'small ghost')}${button('export-profiles',label('تصدير','Export'),'small ghost')}<label class="btn small ghost">${label('استرجاع','Restore')}<input id="restore-profiles" type="file" accept=".json" hidden></label></div></section>`;}
  function normalizeProfile(form){const clean=normalizeForm(form);return Object.fromEntries(profileFields.map(k=>[k,String(clean[k]).slice(0,5000)]));}
  function validateAllocation(c,values){if(!Array.isArray(values)||values.length!==c.cards.length)throw Error('Missing platform budgets');const cents=values.map(v=>{if(String(v).trim()===''||!Number.isFinite(Number(v))||Number(v)<0||Number(v)>1e9)throw Error('Invalid budget');return Math.round(Number(v)*100)});if(cents.reduce((a,b)=>a+b,0)!==Math.round(Number(c.form.budget)*100))throw Error(label('خاص مجموع المنصات يساوي ميزانية الحملة','Platform amounts must equal the campaign budget'));return cents.map(n=>n/100);}
  function budgetEditor(c){return `<section class="card card-padding planner"><div class="eyebrow">BUDGET ALLOCATION</div><h2>${label('تحكم فتوزيع الميزانية','Adjust your budget allocation')}</h2><p>${label('المجموع المطلوب','Required total')}: ${fmtMoney(c.form.budget,c.form.currency)} · ${label('اقتراح فقط، بلا إنفاق فعلي','Planning only; no spending')}</p><div class="planner-grid">${c.cards.map(v=>`<div class="field"><label for="budget-${safe(v.platform)}">${safe(v.name)}</label><input id="budget-${safe(v.platform)}" data-channel-budget="${safe(v.platform)}" type="number" min="0" step="0.01" value="${safe(v.totalBudget)}"></div>`).join('')}</div><p id="allocation-status" role="status"></p>${button('save-allocation',label('حفظ التوزيع','Save allocation'),'soft')}${button('equal-allocation',label('توزيع متساوي','Split equally'),'ghost')}</section>`;}
  document.addEventListener('input',e=>{if(!e.target.dataset.channelBudget||!st.campaign)return;const sum=st.campaign.cards.reduce((n,c)=>n+Math.round(Number(qs('#budget-'+c.platform).value)*100),0)/100;qs('#allocation-status').textContent=label('المجموع الحالي: ','Current total: ')+sum.toFixed(2)+' / '+st.campaign.form.budget;});
  document.addEventListener('click',e=>{const action=e.target.closest('[data-action]')?.dataset.action;if(!action)return;
    if(action==='save-profile'){if(!st.form.brand.trim())return toast(label('دخل اسم المشروع أولاً','Enter a brand name'));const profiles=getProfiles(),existing=profiles.find(p=>p.form.brand.toLowerCase()===st.form.brand.trim().toLowerCase());if(existing&&!confirm(label('تعويض معلومات هاد المشروع؟','Replace this brand profile?')))return;if(!existing&&profiles.length>=30)return toast('Maximum 30 profiles');const next=profiles.filter(p=>p.id!==existing?.id);next.push({id:existing?.id||id(),form:normalizeProfile({...st.form,brand:st.form.brand.trim()})});if(save(PROFILES,next)){shell();toast(label('تحفظ المشروع','Brand saved'));}}
    if(action==='load-profile'){const profile=getProfiles().find(p=>p.id===qs('#brand-profile').value);if(!profile)return;if(!confirm(label('تعويض معلومات المشروع فالمسودة الحالية؟ المنتوج والميزانية غيبقاو.','Replace brand fields in this draft? Product and budget will remain.')))return;st.form={...st.form,...normalizeProfile(profile.form)};save(DRAFT,st.form);shell();}
    if(action==='delete-profile'){const selected=qs('#brand-profile').value;if(selected&&confirm(label('حذف معلومات المشروع المحفوظة؟','Delete selected brand profile?'))&&save(PROFILES,getProfiles().filter(p=>p.id!==selected)))shell();}
    if(action==='export-profiles')download('adflow-brand-profiles.json',JSON.stringify({app:'AdFlow',type:'brand-profiles',version:1,profiles:getProfiles()},null,2),'application/json');
    if(action==='export-text'&&st.campaign)download('adflow-campaign-copy.txt',asText(st.campaign),'text/plain;charset=utf-8');
    if(action==='equal-allocation'&&st.campaign){const c=st.campaign,total=Math.round(Number(c.form.budget)*100),n=c.cards.length;c.cards.forEach((v,i)=>{qs('#budget-'+v.platform).value=((Math.floor(total/n)+(i<total%n?1:0))/100).toFixed(2)});qs('#allocation-status').textContent=label('راجع التوزيع واضغط حفظ','Review the amounts and save');}
    if(action==='save-allocation'&&st.campaign){try{const c=st.campaign,values=validateAllocation(c,c.cards.map(v=>qs('#budget-'+v.platform).value));const changed=JSON.parse(JSON.stringify(c));changed.cards.forEach((v,i)=>{v.totalBudget=values[i];v.dailyBudget=Math.round(values[i]/Number(c.form.days)*100)/100;v.allocation=Math.round(values[i]/Number(c.form.budget)*100)});changed.approved=false;changed.status='draft';changed.intelligence=null;changed.updatedAt=new Date().toISOString();appendCampaignHistory(changed,'budget_edited','Budget changed; review required');const next=st.campaigns.map(v=>v.id===c.id?changed:v);if(save(STORAGE,next)){st.campaigns=next;st.campaign=changed;st.metaPlan=null;shell();toast(label('تحفظ التوزيع. عاود راجع الحملة.','Budget saved. Review the campaign again.'));}}catch(e){toast(e.message)}}
  });
  document.addEventListener('change',async e=>{if(e.target.id!=='restore-profiles')return;try{const file=e.target.files?.[0];if(!file)return;if(file.size>500000)throw Error('Maximum 500 KB');const data=JSON.parse((await file.text()).replace(/^\uFEFF/,''));if(data.app!=='AdFlow'||data.type!=='brand-profiles'||data.version!==1||!Array.isArray(data.profiles))throw Error('Invalid profile backup');const profiles=getProfiles();if(profiles.length+data.profiles.length>30)throw Error('Maximum 30 profiles');const incoming=data.profiles.map(p=>{if(!p?.form||typeof p.form.brand!=='string'||!p.form.brand.trim())throw Error('Invalid brand');return {id:id(),form:normalizeProfile(p.form)}});if(save(PROFILES,[...profiles,...incoming])){shell();toast(label('ترجعات المشاريع','Brand profiles restored'));}}catch(e){toast(e.message)}});

  shell();checkHealth();
})();

