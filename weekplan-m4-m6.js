// Months 4-6 folder structures
window.weekFolders = window.weekFolders || {};

window.weekFolders[13] = {
  title: "Responsive Breakpoint System",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"canvas/", depth:1 },
    { type:"file", name:"viewport-switcher.component.ts", depth:2, tag:"new" },
    { type:"file", name:"canvas.component.scss", depth:2, note:"add viewport resize" },
    { type:"folder", name:"right-panel/", depth:1 },
    { type:"file", name:"breakpoint-tabs.component.ts", depth:2, tag:"new" },
    { type:"file", name:"visibility-toggle.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"models/", depth:1 },
    { type:"file", name:"breakpoint.model.ts", depth:2, tag:"new" },
    { type:"folder", name:"frontend/cypress/e2e/", depth:0 },
    { type:"file", name:"viewport.spec.cy.ts", depth:1, tag:"test" },
  ]
};

window.weekFolders[14] = {
  title: "Save, Auto-Save & Load System",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/services/", depth:0 },
    { type:"file", name:"save.service.ts", depth:1, tag:"new" },
    { type:"file", name:"auto-save.service.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/shared/components/", depth:0 },
    { type:"file", name:"toast-notification.component.ts", depth:1, tag:"new" },
    { type:"file", name:"unsaved-indicator.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"PagesController.cs", depth:1, note:"PUT/GET layout endpoints" },
  ]
};

window.weekFolders[15] = {
  title: "Version History System",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"version-history/", depth:1 },
    { type:"file", name:"version-drawer.component.ts", depth:2, tag:"new" },
    { type:"file", name:"version-drawer.component.html", depth:2, tag:"new" },
    { type:"file", name:"version-drawer.component.scss", depth:2, tag:"new" },
    { type:"file", name:"version-item.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"PageVersionsController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Application/Versions/", depth:0 },
    { type:"file", name:"GetVersionsQuery.cs", depth:1, tag:"new" },
    { type:"file", name:"RestoreVersionCommand.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[16] = {
  title: "Multi-Page Support & Page Management",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"pages-panel/", depth:1 },
    { type:"file", name:"pages-sidebar.component.ts", depth:2, tag:"new" },
    { type:"file", name:"page-item.component.ts", depth:2, tag:"new" },
    { type:"file", name:"create-page-modal.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"PagesController.cs", depth:1, note:"full CRUD" },
    { type:"folder", name:"backend/src/Application/Pages/", depth:0 },
    { type:"file", name:"CreatePageCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"ReorderPagesCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"DeletePageCommand.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[17] = {
  title: "Preview Mode",
  tree: [
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"preview/", depth:1 },
    { type:"file", name:"preview.component.ts", depth:2, tag:"new" },
    { type:"file", name:"preview.component.html", depth:2, tag:"new" },
    { type:"file", name:"preview.component.scss", depth:2, tag:"new" },
    { type:"file", name:"preview-toolbar.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"renderer/", depth:2 },
    { type:"file", name:"page-renderer.component.ts", depth:3, tag:"new" },
    { type:"file", name:"component-renderer.component.ts", depth:3, tag:"new" },
    { type:"file", name:"app.routes.ts", depth:1, note:"add /preview/:siteId/:pageSlug" },
  ]
};

window.weekFolders[18] = {
  title: "Publish System & Live URL Engine",
  tree: [
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"publish/", depth:1 },
    { type:"file", name:"publish-dialog.component.ts", depth:2, tag:"new" },
    { type:"file", name:"slug-checker.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"public-site/", depth:1 },
    { type:"file", name:"public-renderer.component.ts", depth:2, tag:"new" },
    { type:"file", name:"public-renderer.component.html", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"PublishController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Application/Publish/", depth:0 },
    { type:"file", name:"PublishSiteCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"UnpublishSiteCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"CheckSlugQuery.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[19] = {
  title: "Site Settings, SEO & Page Metadata",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"settings/", depth:1 },
    { type:"file", name:"site-settings.component.ts", depth:2, tag:"new" },
    { type:"file", name:"seo-panel.component.ts", depth:2, tag:"new" },
    { type:"file", name:"page-metadata.component.ts", depth:2, tag:"new" },
    { type:"file", name:"custom-css-editor.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/Application/Settings/", depth:0 },
    { type:"file", name:"UpdateSiteSettingsCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"UpdatePageMetaCommand.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[20] = {
  title: "Copy/Paste, Multi-Select, Align Tools",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"services/", depth:1 },
    { type:"file", name:"clipboard.service.ts", depth:2, tag:"new" },
    { type:"file", name:"selection.service.ts", depth:2, tag:"new" },
    { type:"file", name:"alignment.service.ts", depth:2, tag:"new" },
    { type:"folder", name:"canvas/", depth:1 },
    { type:"file", name:"alignment-toolbar.component.ts", depth:2, tag:"new" },
    { type:"file", name:"context-menu.component.ts", depth:2, tag:"new" },
    { type:"file", name:"canvas.component.ts", depth:2, note:"multi-select + keyboard" },
  ]
};

window.weekFolders[21] = {
  title: "Template Library — Backend & Data",
  tree: [
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"TemplatesController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Application/Templates/", depth:0 },
    { type:"file", name:"GetTemplatesQuery.cs", depth:1, tag:"new" },
    { type:"file", name:"ApplyTemplateCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"SaveAsTemplateCommand.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/Seeding/", depth:0 },
    { type:"file", name:"TemplateSeedData.cs", depth:1, tag:"new", note:"10 starter templates" },
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"templates/", depth:1 },
    { type:"file", name:"template-library.component.ts", depth:2, tag:"new" },
    { type:"file", name:"template-card.component.ts", depth:2, tag:"new" },
    { type:"file", name:"template-preview-modal.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[22] = {
  title: "Data Display & Interactive Components",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/", depth:0 },
    { type:"folder", name:"data-components/", depth:1 },
    { type:"file", name:"data-table.component.ts", depth:2, tag:"new" },
    { type:"file", name:"pricing-table.component.ts", depth:2, tag:"new" },
    { type:"file", name:"testimonials.component.ts", depth:2, tag:"new" },
    { type:"file", name:"team-members.component.ts", depth:2, tag:"new" },
    { type:"file", name:"faq.component.ts", depth:2, tag:"new" },
    { type:"file", name:"timeline.component.ts", depth:2, tag:"new" },
    { type:"file", name:"countdown-timer.component.ts", depth:2, tag:"new" },
    { type:"file", name:"social-share.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[23] = {
  title: "Performance, Accessibility & QA Sprint",
  tree: [
    { type:"folder", name:"frontend/", depth:0 },
    { type:"file", name:"angular.json", depth:1, note:"lazy loading config" },
    { type:"folder", name:"src/app/builder/left-panel/", depth:1 },
    { type:"file", name:"virtual-scroll-list.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"cypress/e2e/", depth:1 },
    { type:"file", name:"full-regression.spec.cy.ts", depth:2, tag:"test" },
    { type:"file", name:"a11y-audit.spec.cy.ts", depth:2, tag:"test" },
    { type:"folder", name:"infra/", depth:0 },
    { type:"file", name:"k6-load-test.js", depth:1, tag:"test" },
    { type:"folder", name:"frontend/src/app/core/", depth:0 },
    { type:"file", name:"error-handler.ts", depth:1, tag:"new" },
  ]
};

window.weekFolders[24] = {
  title: "Beta Launch — Deploy to Staging",
  tree: [
    { type:"folder", name:"infra/", depth:0 },
    { type:"folder", name:"terraform/", depth:1 },
    { type:"file", name:"main.tf", depth:2, tag:"new" },
    { type:"file", name:"variables.tf", depth:2, tag:"config" },
    { type:"file", name:"outputs.tf", depth:2, tag:"config" },
    { type:"folder", name:"kubernetes/", depth:1 },
    { type:"file", name:"api-deployment.yml", depth:2, tag:"new" },
    { type:"file", name:"frontend-deployment.yml", depth:2, tag:"new" },
    { type:"file", name:"ingress.yml", depth:2, tag:"config" },
    { type:"folder", name:".github/workflows/", depth:0 },
    { type:"file", name:"cd-staging.yml", depth:1, tag:"new" },
    { type:"folder", name:"docs/", depth:0 },
    { type:"file", name:"phase1-retrospective.md", depth:1, tag:"new" },
    { type:"file", name:"phase2-sprint-plan.md", depth:1, tag:"new" },
  ]
};
