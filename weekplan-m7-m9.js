// Months 7-9 folder structures
window.weekFolders = window.weekFolders || {};

window.weekFolders[25] = {
  title: "Advanced Grid & Resize System",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"canvas/", depth:1 },
    { type:"file", name:"grid-canvas.component.ts", depth:2, tag:"new" },
    { type:"file", name:"resize-handles.component.ts", depth:2, tag:"new" },
    { type:"file", name:"snap-guides.service.ts", depth:2, tag:"new" },
    { type:"file", name:"ruler-guide.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"layer-panel/", depth:1 },
    { type:"file", name:"layer-panel.component.ts", depth:2, tag:"new" },
    { type:"file", name:"layer-item.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"services/", depth:1 },
    { type:"file", name:"z-index.service.ts", depth:2, tag:"new" },
    { type:"file", name:"layout-mode.service.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[26] = {
  title: "Advanced Data Table & Dynamic Data Binding",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/data-components/", depth:0 },
    { type:"file", name:"data-table.component.ts", depth:1, note:"server-side pagination, inline edit" },
    { type:"file", name:"column-filter.component.ts", depth:1, tag:"new" },
    { type:"file", name:"export-toolbar.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/services/", depth:0 },
    { type:"file", name:"data-binding.service.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/components/data-components/renderers/", depth:0 },
    { type:"file", name:"text-renderer.ts", depth:1, tag:"new" },
    { type:"file", name:"badge-renderer.ts", depth:1, tag:"new" },
    { type:"file", name:"image-renderer.ts", depth:1, tag:"new" },
    { type:"file", name:"action-renderer.ts", depth:1, tag:"new" },
  ]
};

window.weekFolders[27] = {
  title: "Advanced Carousel + Animation System",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"components/interactive-components/", depth:1 },
    { type:"file", name:"carousel.component.ts", depth:2, note:"multi-slide, thumbnails" },
    { type:"file", name:"parallax-section.component.ts", depth:2, tag:"new" },
    { type:"file", name:"sticky-wrapper.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"services/", depth:1 },
    { type:"file", name:"animation.service.ts", depth:2, tag:"new" },
    { type:"file", name:"scroll-observer.service.ts", depth:2, tag:"new" },
    { type:"folder", name:"right-panel/", depth:1 },
    { type:"file", name:"hover-effects-panel.component.ts", depth:2, tag:"new" },
    { type:"file", name:"scroll-animation-panel.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[28] = {
  title: "Kanban, Calendar & Advanced Charts",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/", depth:0 },
    { type:"folder", name:"advanced-components/", depth:1 },
    { type:"file", name:"kanban-board.component.ts", depth:2, tag:"new" },
    { type:"file", name:"kanban-card.component.ts", depth:2, tag:"new" },
    { type:"file", name:"calendar-view.component.ts", depth:2, tag:"new" },
    { type:"file", name:"radar-chart.component.ts", depth:2, tag:"new" },
    { type:"file", name:"funnel-chart.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"interactive-components/", depth:1 },
    { type:"file", name:"chart.component.ts", depth:2, note:"add Area, Scatter, Mixed" },
  ]
};

window.weekFolders[29] = {
  title: "Custom Domain System — Backend",
  tree: [
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"DomainsController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Application/Domains/", depth:0 },
    { type:"file", name:"AddDomainCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"VerifyDomainCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"DomainStatus.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/", depth:0 },
    { type:"folder", name:"Dns/", depth:1 },
    { type:"file", name:"DnsVerificationService.cs", depth:2, tag:"new" },
    { type:"folder", name:"Ssl/", depth:1 },
    { type:"file", name:"CertbotService.cs", depth:2, tag:"new" },
    { type:"folder", name:"infra/", depth:0 },
    { type:"file", name:"nginx-template.conf", depth:1, tag:"config" },
    { type:"file", name:"domain-proxy-gen.sh", depth:1, tag:"new" },
  ]
};

window.weekFolders[30] = {
  title: "Custom Domain Frontend & SEO Tools",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/settings/", depth:0 },
    { type:"file", name:"custom-domain.component.ts", depth:1, tag:"new" },
    { type:"file", name:"dns-instructions.component.ts", depth:1, tag:"new" },
    { type:"file", name:"domain-status.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"seo-tools/", depth:1 },
    { type:"file", name:"keyword-checker.component.ts", depth:2, tag:"new" },
    { type:"file", name:"readability-score.component.ts", depth:2, tag:"new" },
    { type:"file", name:"meta-warnings.component.ts", depth:2, tag:"new" },
    { type:"file", name:"redirect-manager.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/Application/Seo/", depth:0 },
    { type:"file", name:"GenerateSitemapCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"RobotsConfigCommand.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[31] = {
  title: "Password Protection & Advanced Publishing",
  tree: [
    { type:"folder", name:"frontend/src/app/publish/", depth:0 },
    { type:"file", name:"schedule-publish.component.ts", depth:1, tag:"new" },
    { type:"file", name:"share-preview.component.ts", depth:1, tag:"new" },
    { type:"file", name:"publish-history.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/public-site/", depth:0 },
    { type:"file", name:"password-gate.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Application/Publish/", depth:0 },
    { type:"file", name:"SchedulePublishCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"GeneratePreviewLinkCommand.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/Jobs/", depth:0 },
    { type:"file", name:"ScheduledPublishJob.cs", depth:1, tag:"new" },
    { type:"file", name:"HangfireConfig.cs", depth:1, tag:"config" },
  ]
};

window.weekFolders[32] = {
  title: "Performance Hardening & Caching Layer",
  tree: [
    { type:"folder", name:"backend/src/Infrastructure/Cache/", depth:0 },
    { type:"file", name:"RedisCacheService.cs", depth:1, tag:"new" },
    { type:"file", name:"LayoutCacheInvalidator.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/Cdn/", depth:0 },
    { type:"file", name:"CdnPushService.cs", depth:1, tag:"new" },
    { type:"folder", name:"frontend/", depth:0 },
    { type:"file", name:"ngsw-config.json", depth:1, tag:"config", note:"Service Worker PWA" },
    { type:"file", name:"angular.json", depth:1, note:"bundle optimization" },
    { type:"folder", name:"backend/src/API/", depth:0 },
    { type:"file", name:"Program.cs", depth:1, note:"add Brotli/Gzip, HTTP/2, pooling" },
    { type:"folder", name:"infra/", depth:0 },
    { type:"file", name:"cdn-config.tf", depth:1, tag:"config" },
  ]
};

window.weekFolders[33] = {
  title: "Real-Time Collaboration — SignalR Setup",
  tree: [
    { type:"folder", name:"backend/src/API/", depth:0 },
    { type:"folder", name:"Hubs/", depth:1 },
    { type:"file", name:"BuilderHub.cs", depth:2, tag:"new" },
    { type:"file", name:"Program.cs", depth:1, note:"add SignalR hub mapping" },
    { type:"folder", name:"frontend/src/app/builder/services/", depth:0 },
    { type:"file", name:"collaboration.service.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/canvas/", depth:0 },
    { type:"file", name:"remote-cursor.component.ts", depth:1, tag:"new" },
    { type:"file", name:"collaborator-avatars.component.ts", depth:1, tag:"new" },
  ]
};

window.weekFolders[34] = {
  title: "Real-Time Layout Sync & Conflict Handling",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/services/", depth:0 },
    { type:"file", name:"collaboration.service.ts", depth:1, note:"add layout broadcast" },
    { type:"file", name:"conflict-resolver.service.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"activity-log/", depth:1 },
    { type:"file", name:"activity-log.component.ts", depth:2, tag:"new" },
    { type:"file", name:"activity-item.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"frontend/src/app/shared/components/", depth:0 },
    { type:"file", name:"conflict-toast.component.ts", depth:1, tag:"new" },
  ]
};

window.weekFolders[35] = {
  title: "Comments System & Team Roles",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"comments/", depth:1 },
    { type:"file", name:"comment-mode-toggle.component.ts", depth:2, tag:"new" },
    { type:"file", name:"comment-thread.component.ts", depth:2, tag:"new" },
    { type:"file", name:"comment-bubble.component.ts", depth:2, tag:"new" },
    { type:"file", name:"mention-autocomplete.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"settings/", depth:1 },
    { type:"file", name:"team-management.component.ts", depth:2, tag:"new" },
    { type:"file", name:"invite-modal.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"CommentsController.cs", depth:1, tag:"new" },
    { type:"file", name:"CollaboratorsController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Domain/Entities/", depth:0 },
    { type:"file", name:"Comment.cs", depth:1, tag:"new" },
    { type:"file", name:"Collaborator.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[36] = {
  title: "Mobile Responsiveness QA & Cross-Browser",
  tree: [
    { type:"folder", name:"frontend/cypress/e2e/", depth:0 },
    { type:"file", name:"cross-browser.spec.cy.ts", depth:1, tag:"test" },
    { type:"file", name:"mobile-touch.spec.cy.ts", depth:1, tag:"test" },
    { type:"file", name:"published-site-mobile.spec.cy.ts", depth:1, tag:"test" },
    { type:"folder", name:"frontend/playwright/", depth:0 },
    { type:"file", name:"playwright.config.ts", depth:1, tag:"config" },
    { type:"file", name:"multi-browser.spec.ts", depth:1, tag:"test" },
    { type:"folder", name:"infra/", depth:0 },
    { type:"file", name:"owasp-zap-config.yml", depth:1, tag:"config" },
    { type:"file", name:"cdn-region-test.sh", depth:1, tag:"test" },
  ]
};
