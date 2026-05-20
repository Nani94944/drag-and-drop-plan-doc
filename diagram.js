// diagram.js — Renders folder tree, tech stack, DB schema, timeline

(function () {
  'use strict';

  /* ── 1. Full Project Folder Tree ─────────────────────────── */
  var projectTree = [
    { l:0, type:'folder', name:'webcraftpro/' },
    // Frontend
    { l:1, type:'folder', name:'frontend/' },
    { l:2, type:'file', name:'package.json', tag:'config' },
    { l:2, type:'file', name:'angular.json', tag:'config' },
    { l:2, type:'file', name:'tsconfig.json', tag:'config' },
    { l:2, type:'file', name:'.eslintrc.json', tag:'config' },
    { l:2, type:'folder', name:'src/' },
    { l:3, type:'folder', name:'app/' },
    { l:4, type:'folder', name:'auth/' },
    { l:5, type:'file', name:'login.component.ts' },
    { l:5, type:'file', name:'register.component.ts' },
    { l:5, type:'file', name:'forgot-password.component.ts' },
    { l:4, type:'folder', name:'dashboard/' },
    { l:5, type:'file', name:'dashboard.component.ts' },
    { l:5, type:'file', name:'site-card.component.ts' },
    { l:4, type:'folder', name:'builder/' },
    { l:5, type:'folder', name:'canvas/' },
    { l:6, type:'file', name:'canvas.component.ts' },
    { l:6, type:'file', name:'grid-canvas.component.ts' },
    { l:6, type:'file', name:'resize-handles.component.ts' },
    { l:6, type:'file', name:'alignment-toolbar.component.ts' },
    { l:5, type:'folder', name:'left-panel/' },
    { l:6, type:'file', name:'left-panel.component.ts' },
    { l:6, type:'file', name:'component-list.component.ts' },
    { l:6, type:'file', name:'layer-panel.component.ts' },
    { l:5, type:'folder', name:'right-panel/' },
    { l:6, type:'file', name:'right-panel.component.ts' },
    { l:6, type:'file', name:'style-editor.component.ts' },
    { l:6, type:'file', name:'breakpoint-tabs.component.ts' },
    { l:5, type:'folder', name:'components/' },
    { l:6, type:'folder', name:'ui-components/' },
    { l:7, type:'file', name:'header.component.ts' },
    { l:7, type:'file', name:'footer.component.ts' },
    { l:7, type:'file', name:'hero-section.component.ts' },
    { l:7, type:'file', name:'button.component.ts' },
    { l:7, type:'file', name:'card.component.ts' },
    { l:7, type:'file', name:'image.component.ts' },
    { l:6, type:'folder', name:'form-components/' },
    { l:7, type:'file', name:'text-input.component.ts' },
    { l:7, type:'file', name:'file-upload.component.ts' },
    { l:7, type:'file', name:'multi-step-form-wizard.component.ts' },
    { l:6, type:'folder', name:'media-components/' },
    { l:7, type:'file', name:'image-gallery.component.ts' },
    { l:7, type:'file', name:'video-player.component.ts' },
    { l:7, type:'file', name:'carousel.component.ts' },
    { l:6, type:'folder', name:'ecommerce/' },
    { l:7, type:'file', name:'product-grid.component.ts' },
    { l:7, type:'file', name:'shopping-cart.component.ts' },
    { l:7, type:'file', name:'checkout-form.component.ts' },
    { l:5, type:'folder', name:'services/' },
    { l:6, type:'file', name:'builder-state.service.ts' },
    { l:6, type:'file', name:'save.service.ts' },
    { l:6, type:'file', name:'collaboration.service.ts' },
    { l:6, type:'file', name:'animation.service.ts' },
    { l:5, type:'folder', name:'ai/' },
    { l:6, type:'file', name:'ai-write-dialog.component.ts' },
    { l:6, type:'file', name:'ai-image-dialog.component.ts' },
    { l:4, type:'folder', name:'preview/' },
    { l:5, type:'file', name:'preview.component.ts' },
    { l:5, type:'file', name:'page-renderer.component.ts' },
    { l:4, type:'folder', name:'analytics/' },
    { l:5, type:'file', name:'analytics-dashboard.component.ts' },
    { l:5, type:'file', name:'visitors-line-chart.component.ts' },
    { l:4, type:'folder', name:'marketplace/' },
    { l:5, type:'file', name:'marketplace-page.component.ts' },
    { l:5, type:'file', name:'template-detail-page.component.ts' },
    { l:4, type:'folder', name:'core/' },
    { l:5, type:'folder', name:'services/' },
    { l:6, type:'file', name:'auth.service.ts' },
    { l:6, type:'file', name:'sites.service.ts' },
    { l:5, type:'folder', name:'guards/' },
    { l:6, type:'file', name:'auth.guard.ts' },
    { l:5, type:'folder', name:'interceptors/' },
    { l:6, type:'file', name:'auth.interceptor.ts' },
    { l:3, type:'folder', name:'environments/' },
    { l:4, type:'file', name:'environment.ts', tag:'config' },
    { l:4, type:'file', name:'environment.prod.ts', tag:'config' },
    // Backend
    { l:1, type:'folder', name:'backend/' },
    { l:2, type:'file', name:'WebCraftPro.sln', tag:'config' },
    { l:2, type:'folder', name:'src/' },
    { l:3, type:'folder', name:'Domain/' },
    { l:4, type:'folder', name:'Entities/' },
    { l:5, type:'file', name:'User.cs' },
    { l:5, type:'file', name:'Site.cs' },
    { l:5, type:'file', name:'Page.cs' },
    { l:5, type:'file', name:'Media.cs' },
    { l:5, type:'file', name:'Template.cs' },
    { l:5, type:'file', name:'Order.cs' },
    { l:5, type:'file', name:'AnalyticsEvent.cs' },
    { l:3, type:'folder', name:'Application/' },
    { l:4, type:'folder', name:'Sites/' },
    { l:5, type:'file', name:'CreateSiteCommand.cs' },
    { l:5, type:'file', name:'GetSitesQuery.cs' },
    { l:4, type:'folder', name:'Publish/' },
    { l:5, type:'file', name:'PublishSiteCommand.cs' },
    { l:5, type:'file', name:'CheckSlugQuery.cs' },
    { l:4, type:'folder', name:'Ai/' },
    { l:5, type:'file', name:'SuggestLayoutCommand.cs' },
    { l:5, type:'file', name:'GeneratePaletteCommand.cs' },
    { l:3, type:'folder', name:'Infrastructure/' },
    { l:4, type:'folder', name:'Data/' },
    { l:5, type:'file', name:'AppDbContext.cs' },
    { l:5, type:'folder', name:'Migrations/' },
    { l:4, type:'folder', name:'Identity/' },
    { l:5, type:'file', name:'JwtService.cs' },
    { l:4, type:'folder', name:'Storage/' },
    { l:5, type:'file', name:'BlobStorageService.cs' },
    { l:4, type:'folder', name:'Ai/' },
    { l:5, type:'file', name:'OpenAiService.cs' },
    { l:5, type:'file', name:'DalleService.cs' },
    { l:4, type:'folder', name:'Payments/' },
    { l:5, type:'file', name:'StripeService.cs' },
    { l:4, type:'folder', name:'Cache/' },
    { l:5, type:'file', name:'RedisCacheService.cs' },
    { l:3, type:'folder', name:'API/' },
    { l:4, type:'file', name:'Program.cs' },
    { l:4, type:'file', name:'appsettings.json', tag:'config' },
    { l:4, type:'folder', name:'Controllers/' },
    { l:5, type:'file', name:'AuthController.cs' },
    { l:5, type:'file', name:'SitesController.cs' },
    { l:5, type:'file', name:'PagesController.cs' },
    { l:5, type:'file', name:'PublishController.cs' },
    { l:5, type:'file', name:'MediaController.cs' },
    { l:5, type:'file', name:'AiController.cs' },
    { l:5, type:'file', name:'AnalyticsController.cs' },
    { l:5, type:'file', name:'MarketplaceController.cs' },
    { l:4, type:'folder', name:'Hubs/' },
    { l:5, type:'file', name:'BuilderHub.cs' },
    { l:3, type:'folder', name:'tests/' },
    { l:4, type:'file', name:'AuthServiceTests.cs', tag:'test' },
    { l:4, type:'file', name:'SitesControllerTests.cs', tag:'test' },
    // Infra
    { l:1, type:'folder', name:'infra/' },
    { l:2, type:'file', name:'docker-compose.yml', tag:'config' },
    { l:2, type:'file', name:'Dockerfile.api', tag:'config' },
    { l:2, type:'file', name:'Dockerfile.frontend', tag:'config' },
    { l:2, type:'folder', name:'terraform/' },
    { l:3, type:'file', name:'main.tf' },
    { l:3, type:'file', name:'variables.tf', tag:'config' },
    { l:2, type:'folder', name:'kubernetes/' },
    { l:3, type:'file', name:'api-deployment.yml', tag:'config' },
    { l:3, type:'file', name:'frontend-deployment.yml', tag:'config' },
    { l:3, type:'file', name:'ingress.yml', tag:'config' },
    // Mobile
    { l:1, type:'folder', name:'mobile/' },
    { l:2, type:'file', name:'package.json', tag:'config' },
    { l:2, type:'folder', name:'src/screens/' },
    { l:3, type:'file', name:'DashboardScreen.tsx' },
    { l:3, type:'file', name:'AnalyticsScreen.tsx' },
    { l:3, type:'file', name:'FormsScreen.tsx' },
    // GitHub Actions
    { l:1, type:'folder', name:'.github/workflows/' },
    { l:2, type:'file', name:'ci.yml', tag:'config' },
    { l:2, type:'file', name:'cd-staging.yml', tag:'config' },
    // Integrations
    { l:1, type:'folder', name:'integrations/' },
    { l:2, type:'folder', name:'zapier/' },
    { l:3, type:'file', name:'triggers.js' },
    { l:3, type:'file', name:'actions.js' },
    // Docs
    { l:1, type:'folder', name:'docs/' },
    { l:2, type:'file', name:'getting-started.md' },
    { l:2, type:'file', name:'api-reference.md' },
    { l:2, type:'file', name:'launch-day-runbook.md' },
    // Root
    { l:1, type:'file', name:'README.md' },
    { l:1, type:'file', name:'.editorconfig', tag:'config' },
    { l:1, type:'file', name:'.env.dev', tag:'config' },
  ];

  function renderTree() {
    var html = '';
    projectTree.forEach(function(node) {
      var pad = '';
      for (var i = 0; i < node.l; i++) pad += '│&nbsp;&nbsp;';
      var connector = node.l > 0 ? '├─ ' : '';
      var icon = node.type === 'folder' ? '📁' : '📄';
      var labelCls = node.type === 'folder' ? 'folder-label' : 'file-label';
      var tagHtml = '';
      if (node.tag === 'config') tagHtml = '<span class="tag-config">[cfg]</span>';
      if (node.tag === 'test')   tagHtml = '<span class="tag-test">[test]</span>';
      html += '<div class="tree-node"><span class="connector">' + pad + connector + '</span><span>' + icon + '</span> <span class="' + labelCls + '">' + node.name + '</span>' + tagHtml + '</div>';
    });
    document.getElementById('tree-diagram').innerHTML = html;
  }

  /* ── 2. Tech Stack ────────────────────────────────────────── */
  var techStack = [
    { layer:'Frontend', color:'#3b82f6', pills:[
      { icon:'🅰️', name:'Angular 17+', sub:'Standalone', color:'#3b82f6' },
      { icon:'🖱️', name:'Angular CDK', sub:'Drag-Drop', color:'#3b82f6' },
      { icon:'📦', name:'NgRx + Signals', sub:'State', color:'#3b82f6' },
      { icon:'✏️', name:'TipTap', sub:'Rich Text', color:'#3b82f6' },
      { icon:'📊', name:'Chart.js', sub:'Charts', color:'#3b82f6' },
      { icon:'🎨', name:'Tailwind CSS', sub:'Styling', color:'#3b82f6' },
    ]},
    { layer:'Backend', color:'#8b5cf6', pills:[
      { icon:'⚙️', name:'.NET Core 8', sub:'C# Web API', color:'#8b5cf6' },
      { icon:'🏗️', name:'Clean Architecture', sub:'CQRS + MediatR', color:'#8b5cf6' },
      { icon:'🔐', name:'ASP.NET Identity', sub:'JWT + OAuth2', color:'#8b5cf6' },
      { icon:'🗄️', name:'EF Core 8', sub:'ORM', color:'#8b5cf6' },
      { icon:'📡', name:'SignalR', sub:'WebSocket', color:'#8b5cf6' },
    ]},
    { layer:'Database', color:'#14b8a6', pills:[
      { icon:'🐘', name:'PostgreSQL 16', sub:'Primary DB', color:'#14b8a6' },
      { icon:'⚡', name:'Redis', sub:'Cache / Session', color:'#14b8a6' },
      { icon:'☁️', name:'Azure Blob / S3', sub:'Media Storage', color:'#14b8a6' },
    ]},
    { layer:'DevOps', color:'#f59e0b', pills:[
      { icon:'🐳', name:'Docker', sub:'Containers', color:'#f59e0b' },
      { icon:'☸️', name:'Kubernetes', sub:'AKS / EKS', color:'#f59e0b' },
      { icon:'⚡', name:'GitHub Actions', sub:'CI/CD', color:'#f59e0b' },
      { icon:'🌍', name:'CloudFront CDN', sub:'Edge', color:'#f59e0b' },
      { icon:'📈', name:'App Insights', sub:'Monitoring', color:'#f59e0b' },
    ]},
    { layer:'AI', color:'#ec4899', pills:[
      { icon:'🤖', name:'OpenAI GPT-4', sub:'Content AI', color:'#ec4899' },
      { icon:'🎨', name:'DALL·E', sub:'Image AI', color:'#ec4899' },
    ]},
    { layer:'Payments', color:'#22c55e', pills:[
      { icon:'💳', name:'Stripe', sub:'Subscriptions', color:'#22c55e' },
      { icon:'🅿️', name:'PayPal SDK', sub:'E-commerce', color:'#22c55e' },
    ]},
    { layer:'Mobile', color:'#f97316', pills:[
      { icon:'📱', name:'React Native', sub:'iOS + Android', color:'#f97316' },
      { icon:'🔔', name:'Expo Push', sub:'Notifications', color:'#f97316' },
    ]},
    { layer:'Testing', color:'#a78bfa', pills:[
      { icon:'🧪', name:'Cypress', sub:'E2E Tests', color:'#a78bfa' },
      { icon:'🎭', name:'Playwright', sub:'Cross-browser', color:'#a78bfa' },
      { icon:'⚗️', name:'xUnit + Moq', sub:'.NET Tests', color:'#a78bfa' },
      { icon:'📊', name:'k6', sub:'Load Tests', color:'#a78bfa' },
    ]},
  ];

  function renderStack() {
    var html = '';
    techStack.forEach(function(row) {
      html += '<div class="stack-row">';
      html += '<div class="stack-row-label" style="color:' + row.color + '">' + row.layer + '</div>';
      html += '<div class="stack-pills">';
      row.pills.forEach(function(p) {
        html += '<div class="stack-pill" style="background:' + p.color + '15;border-color:' + p.color + '44;color:' + p.color + '">';
        html += '<span class="stack-pill-icon">' + p.icon + '</span>';
        html += '<span>' + p.name + '<span class="stack-pill-sub"> — ' + p.sub + '</span></span>';
        html += '</div>';
      });
      html += '</div></div>';
    });
    document.getElementById('stack-diagram').innerHTML = html;
  }

  /* ── 3. Database Schema ───────────────────────────────────── */
  var dbTables = [
    { name:'Users', icon:'👤', color:'#3b82f6', cols:[
      { key:'🔑', name:'Id', type:'UUID' },
      { key:'', name:'Email', type:'varchar' },
      { key:'', name:'PasswordHash', type:'text' },
      { key:'', name:'Name', type:'varchar' },
      { key:'', name:'Plan', type:'enum' },
      { key:'', name:'CreatedAt', type:'timestamp' },
      { key:'', name:'Avatar', type:'text' },
    ]},
    { name:'Sites', icon:'🌐', color:'#8b5cf6', cols:[
      { key:'🔑', name:'Id', type:'UUID' },
      { key:'🔗', name:'UserId', type:'UUID → Users' },
      { key:'', name:'Name', type:'varchar' },
      { key:'', name:'Slug', type:'varchar UNIQUE' },
      { key:'', name:'Status', type:'enum' },
      { key:'', name:'Thumbnail', type:'text' },
      { key:'', name:'PublishedAt', type:'timestamp?' },
    ]},
    { name:'Pages', icon:'📄', color:'#14b8a6', cols:[
      { key:'🔑', name:'Id', type:'UUID' },
      { key:'🔗', name:'SiteId', type:'UUID → Sites' },
      { key:'', name:'Title', type:'varchar' },
      { key:'', name:'Slug', type:'varchar' },
      { key:'', name:'LayoutJson', type:'jsonb' },
      { key:'', name:'MetaJson', type:'jsonb' },
      { key:'', name:'Order', type:'int' },
    ]},
    { name:'PageVersions', icon:'🕐', color:'#f59e0b', cols:[
      { key:'🔑', name:'Id', type:'UUID' },
      { key:'🔗', name:'PageId', type:'UUID → Pages' },
      { key:'', name:'LayoutJson', type:'jsonb' },
      { key:'', name:'Label', type:'varchar?' },
      { key:'', name:'SavedAt', type:'timestamp' },
      { key:'', name:'SavedBy', type:'UUID → Users' },
    ]},
    { name:'Templates', icon:'🖼️', color:'#ec4899', cols:[
      { key:'🔑', name:'Id', type:'UUID' },
      { key:'', name:'Name', type:'varchar' },
      { key:'', name:'Category', type:'varchar' },
      { key:'', name:'LayoutJson', type:'jsonb' },
      { key:'', name:'PreviewUrl', type:'text' },
      { key:'', name:'IsPublic', type:'bool' },
    ]},
    { name:'Media', icon:'🖼️', color:'#22c55e', cols:[
      { key:'🔑', name:'Id', type:'UUID' },
      { key:'🔗', name:'UserId', type:'UUID → Users' },
      { key:'🔗', name:'SiteId', type:'UUID → Sites' },
      { key:'', name:'Url', type:'text' },
      { key:'', name:'Type', type:'enum' },
      { key:'', name:'FileName', type:'varchar' },
      { key:'', name:'Size', type:'bigint' },
    ]},
    { name:'FormSubmissions', icon:'📬', color:'#f97316', cols:[
      { key:'🔑', name:'Id', type:'UUID' },
      { key:'🔗', name:'PageId', type:'UUID → Pages' },
      { key:'', name:'FormId', type:'varchar' },
      { key:'', name:'DataJson', type:'jsonb' },
      { key:'', name:'SubmittedAt', type:'timestamp' },
      { key:'', name:'IPAddress', type:'varchar' },
    ]},
    { name:'Collaborators', icon:'👥', color:'#a78bfa', cols:[
      { key:'🔑', name:'Id', type:'UUID' },
      { key:'🔗', name:'SiteId', type:'UUID → Sites' },
      { key:'🔗', name:'UserId', type:'UUID → Users' },
      { key:'', name:'Role', type:'enum' },
      { key:'', name:'InvitedAt', type:'timestamp' },
      { key:'', name:'AcceptedAt', type:'timestamp?' },
    ]},
    { name:'Orders', icon:'🛒', color:'#ef4444', cols:[
      { key:'🔑', name:'Id', type:'UUID' },
      { key:'🔗', name:'SiteId', type:'UUID → Sites' },
      { key:'', name:'CustomerEmail', type:'varchar' },
      { key:'', name:'ItemsJson', type:'jsonb' },
      { key:'', name:'Total', type:'decimal' },
      { key:'', name:'Status', type:'enum' },
      { key:'', name:'StripeId', type:'varchar?' },
    ]},
  ];

  function renderDb() {
    var html = '';
    dbTables.forEach(function(t) {
      html += '<div class="db-table">';
      html += '<div class="db-table-header" style="background:' + t.color + '18;color:' + t.color + '">';
      html += '<span class="table-icon">' + t.icon + '</span> ' + t.name;
      html += '</div>';
      html += '<div class="db-col-list">';
      t.cols.forEach(function(c) {
        html += '<div class="db-col">';
        html += '<span class="db-col-key">' + c.key + '</span>';
        html += '<span class="db-col-name">' + c.name + '</span>';
        html += '<span class="db-col-type">' + c.type + '</span>';
        html += '</div>';
      });
      html += '</div></div>';
    });
    document.getElementById('db-diagram').innerHTML = html;
  }

  /* ── 4. 12-Month Timeline ─────────────────────────────────── */
  var months = [
    { m:1,  phase:1, color:'#3b82f6',  focus:'Setup & Architecture', milestone:'🏗️ Foundation Set',
      dels:['Angular 17+ scaffold','Clean Architecture .NET','JWT Auth','CI/CD pipeline','PostgreSQL + EF Core'] },
    { m:2,  phase:1, color:'#3b82f6',  focus:'Builder Canvas & 20 Components', milestone:'🖱️ Builder Works',
      dels:['CDK drag-drop canvas','20 layout components','Left + Right panels','Inline text editing'] },
    { m:3,  phase:1, color:'#3b82f6',  focus:'Forms, Media & Undo/Redo', milestone:'🎬 Media Live',
      dels:['All form inputs','Video/Audio/Carousel','No-code Form Builder','Undo/Redo (50 steps)'] },
    { m:4,  phase:1, color:'#3b82f6',  focus:'Responsive + Save System', milestone:'📱 Responsive Ready',
      dels:['3 breakpoints','Auto-save 30s','Version history (20)','Multi-page support'] },
    { m:5,  phase:1, color:'#3b82f6',  focus:'Preview Mode & Publishing', milestone:'🌐 URLs Go Live',
      dels:['Full preview mode','Publish system','Live URL: /sites/{slug}','Custom slug picker'] },
    { m:6,  phase:1, color:'#3b82f6',  focus:'Templates, Dashboard & QA', milestone:'🚀 Phase 1 MVP',
      dels:['10 starter templates','Dashboard with thumbnails','Beta user testing','Full QA pass'] },
    { m:7,  phase:2, color:'#8b5cf6',  focus:'Advanced Components & Grid', milestone:'📊 Data Power',
      dels:['Data tables + charts','Kanban, Calendar','Dynamic data binding','Advanced grid system'] },
    { m:8,  phase:2, color:'#8b5cf6',  focus:'Custom Domains & SEO', milestone:'🔒 Custom Domains',
      dels:['CNAME/A record setup','Auto SSL (Certbot)','Subdomain routing','SEO tools + sitemap'] },
    { m:9,  phase:2, color:'#8b5cf6',  focus:'Real-Time Collaboration', milestone:'👥 Team Features',
      dels:['SignalR live editing','Multi-cursor display','Comments system','Team roles + invites'] },
    { m:10, phase:2, color:'#14b8a6', focus:'AI Features', milestone:'🤖 AI Enabled',
      dels:['GPT-4 content gen','DALL·E image gen','AI layout suggester','Color palette AI'] },
    { m:11, phase:2, color:'#14b8a6', focus:'E-commerce + Advanced Forms', milestone:'🛒 E-commerce Live',
      dels:['Product grid + cart','Stripe checkout','Conditional form logic','Webhooks system'] },
    { m:12, phase:2, color:'#14b8a6', focus:'Analytics + Public Launch', milestone:'🎉 PUBLIC LAUNCH',
      dels:['Analytics dashboard','Template marketplace','React Native app','Marketing site + docs'] },
  ];

  function renderTimeline() {
    var html = '';
    months.forEach(function(m) {
      html += '<div class="tl-month">';
      html += '<div class="tl-month-header" style="background:' + m.color + '18;border-bottom:1px solid ' + m.color + '33">';
      html += '<span class="tl-month-num" style="color:' + m.color + '">M' + m.m + ' — Phase ' + m.phase + '</span>';
      html += '</div>';
      html += '<div class="tl-month-focus">' + m.focus + '</div>';
      html += '<div class="tl-deliverables">';
      m.dels.forEach(function(d) {
        html += '<div class="tl-del">' + d + '</div>';
      });
      html += '</div>';
      html += '<div class="tl-milestone" style="background:' + m.color + '15;color:' + m.color + '">' + m.milestone + '</div>';
      html += '</div>';
    });
    document.getElementById('timeline-diagram').innerHTML = html;
  }

  // Initialize all diagrams
  renderTree();
  renderStack();
  renderDb();
  renderTimeline();

  console.log('Diagram page loaded.');
})();
