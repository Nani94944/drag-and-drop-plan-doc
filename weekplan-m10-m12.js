// Months 10-12 folder structures
window.weekFolders = window.weekFolders || {};

window.weekFolders[37] = {
  title: "AI Content Generator Integration",
  tree: [
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"AiController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/Ai/", depth:0 },
    { type:"file", name:"OpenAiService.cs", depth:1, tag:"new" },
    { type:"file", name:"AiQuotaService.cs", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"ai/", depth:1 },
    { type:"file", name:"ai-write-dialog.component.ts", depth:2, tag:"new" },
    { type:"file", name:"ai-improve-button.component.ts", depth:2, tag:"new" },
    { type:"file", name:"ai-quota-indicator.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[38] = {
  title: "AI Layout Suggester & Color AI",
  tree: [
    { type:"folder", name:"backend/src/Application/Ai/", depth:0 },
    { type:"file", name:"SuggestLayoutCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"GeneratePaletteCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"SeoAnalyzeCommand.cs", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"ai-onboarding/", depth:1 },
    { type:"file", name:"start-with-ai.component.ts", depth:2, tag:"new" },
    { type:"file", name:"ai-layout-preview.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"builder/settings/", depth:1 },
    { type:"file", name:"color-palette-generator.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"builder/seo-tools/", depth:1 },
    { type:"file", name:"ai-seo-analyzer.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[39] = {
  title: "AI Image Generation & Smart Suggestions",
  tree: [
    { type:"folder", name:"backend/src/Infrastructure/Ai/", depth:0 },
    { type:"file", name:"DalleService.cs", depth:1, tag:"new" },
    { type:"file", name:"A11yCheckerService.cs", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/ai/", depth:0 },
    { type:"file", name:"ai-image-dialog.component.ts", depth:1, tag:"new" },
    { type:"file", name:"smart-suggestion.service.ts", depth:1, tag:"new" },
    { type:"file", name:"suggestion-toast.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"a11y-panel/", depth:1 },
    { type:"file", name:"accessibility-checker.component.ts", depth:2, tag:"new" },
    { type:"file", name:"a11y-issue-item.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[40] = {
  title: "Subscription Plans & Billing (Stripe)",
  tree: [
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"BillingController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/Payments/", depth:0 },
    { type:"file", name:"StripeService.cs", depth:1, tag:"new" },
    { type:"file", name:"StripeWebhookHandler.cs", depth:1, tag:"new" },
    { type:"file", name:"PlanLimitsService.cs", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"pricing/", depth:1 },
    { type:"file", name:"pricing-page.component.ts", depth:2, tag:"new" },
    { type:"file", name:"plan-card.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"billing/", depth:1 },
    { type:"file", name:"billing-settings.component.ts", depth:2, tag:"new" },
    { type:"file", name:"invoice-list.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[41] = {
  title: "E-commerce — Product & Cart Components",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/", depth:0 },
    { type:"folder", name:"ecommerce/", depth:1 },
    { type:"file", name:"product-grid.component.ts", depth:2, tag:"new" },
    { type:"file", name:"product-detail.component.ts", depth:2, tag:"new" },
    { type:"file", name:"shopping-cart.component.ts", depth:2, tag:"new" },
    { type:"file", name:"product-filter-sidebar.component.ts", depth:2, tag:"new" },
    { type:"file", name:"coupon-code.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/services/", depth:0 },
    { type:"file", name:"cart.service.ts", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"ProductsController.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[42] = {
  title: "E-commerce — Checkout & Payment",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/ecommerce/", depth:0 },
    { type:"file", name:"checkout-form.component.ts", depth:1, tag:"new" },
    { type:"file", name:"checkout-step1-contact.component.ts", depth:1, tag:"new" },
    { type:"file", name:"checkout-step2-shipping.component.ts", depth:1, tag:"new" },
    { type:"file", name:"checkout-step3-payment.component.ts", depth:1, tag:"new" },
    { type:"file", name:"checkout-step4-confirm.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"OrdersController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Domain/Entities/", depth:0 },
    { type:"file", name:"Order.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/Email/", depth:0 },
    { type:"file", name:"OrderConfirmationTemplate.html", depth:1, tag:"new" },
  ]
};

window.weekFolders[43] = {
  title: "Advanced Form Logic & Webhooks",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/form-components/", depth:0 },
    { type:"file", name:"conditional-rules-builder.component.ts", depth:1, tag:"new" },
    { type:"file", name:"multi-step-form-wizard.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"form-dashboard/", depth:1 },
    { type:"file", name:"submissions-table.component.ts", depth:2, tag:"new" },
    { type:"file", name:"submission-detail-modal.component.ts", depth:2, tag:"new" },
    { type:"file", name:"export-csv.service.ts", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/Application/Webhooks/", depth:0 },
    { type:"file", name:"ConfigureWebhookCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"WebhookDispatcher.cs", depth:1, tag:"new" },
    { type:"file", name:"HmacSignatureService.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[44] = {
  title: "Member Auth & Protected Pages",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/", depth:0 },
    { type:"folder", name:"auth-components/", depth:1 },
    { type:"file", name:"site-login-form.component.ts", depth:2, tag:"new" },
    { type:"file", name:"site-register-form.component.ts", depth:2, tag:"new" },
    { type:"file", name:"members-only-section.component.ts", depth:2, tag:"new" },
    { type:"file", name:"user-profile-card.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"VisitorAuthController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Domain/Entities/", depth:0 },
    { type:"file", name:"SiteVisitor.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[45] = {
  title: "Analytics Dashboard — Backend",
  tree: [
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"AnalyticsController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Domain/Entities/", depth:0 },
    { type:"file", name:"AnalyticsEvent.cs", depth:1, tag:"new" },
    { type:"file", name:"AnalyticsSummary.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Application/Analytics/", depth:0 },
    { type:"file", name:"TrackPageviewCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"GetAnalyticsSummaryQuery.cs", depth:1, tag:"new" },
    { type:"file", name:"VisitorFingerprintService.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/Jobs/", depth:0 },
    { type:"file", name:"AnalyticsAggregationJob.cs", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/assets/", depth:0 },
    { type:"file", name:"analytics-tracker.js", depth:1, tag:"new", note:"injected in published sites" },
  ]
};

window.weekFolders[46] = {
  title: "Analytics Dashboard — Frontend",
  tree: [
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"analytics/", depth:1 },
    { type:"file", name:"analytics-dashboard.component.ts", depth:2, tag:"new" },
    { type:"file", name:"date-range-picker.component.ts", depth:2, tag:"new" },
    { type:"file", name:"kpi-cards.component.ts", depth:2, tag:"new" },
    { type:"file", name:"visitors-line-chart.component.ts", depth:2, tag:"new" },
    { type:"file", name:"top-pages-bar-chart.component.ts", depth:2, tag:"new" },
    { type:"file", name:"device-donut-chart.component.ts", depth:2, tag:"new" },
    { type:"file", name:"world-map.component.ts", depth:2, tag:"new" },
    { type:"file", name:"referrer-table.component.ts", depth:2, tag:"new" },
    { type:"file", name:"realtime-counter.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[47] = {
  title: "Template Marketplace",
  tree: [
    { type:"folder", name:"backend/src/Domain/Entities/", depth:0 },
    { type:"file", name:"MarketplaceTemplate.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"MarketplaceController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Application/Marketplace/", depth:0 },
    { type:"file", name:"SubmitTemplateCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"ApproveTemplateCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"PurchaseTemplateCommand.cs", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"marketplace/", depth:1 },
    { type:"file", name:"marketplace-page.component.ts", depth:2, tag:"new" },
    { type:"file", name:"template-detail-page.component.ts", depth:2, tag:"new" },
    { type:"file", name:"submit-template-flow.component.ts", depth:2, tag:"new" },
    { type:"file", name:"creator-dashboard.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[48] = {
  title: "Mobile App — React Native Shell",
  tree: [
    { type:"folder", name:"mobile/", depth:0 },
    { type:"file", name:"package.json", depth:1, tag:"config" },
    { type:"file", name:"app.json", depth:1, tag:"config" },
    { type:"folder", name:"src/", depth:1 },
    { type:"folder", name:"screens/", depth:2 },
    { type:"file", name:"DashboardScreen.tsx", depth:3, tag:"new" },
    { type:"file", name:"AnalyticsScreen.tsx", depth:3, tag:"new" },
    { type:"file", name:"FormsScreen.tsx", depth:3, tag:"new" },
    { type:"file", name:"NotificationsScreen.tsx", depth:3, tag:"new" },
    { type:"file", name:"ProfileScreen.tsx", depth:3, tag:"new" },
    { type:"file", name:"LoginScreen.tsx", depth:3, tag:"new" },
    { type:"file", name:"SiteDetailScreen.tsx", depth:3, tag:"new" },
    { type:"folder", name:"navigation/", depth:2 },
    { type:"file", name:"BottomTabNavigator.tsx", depth:3, tag:"new" },
    { type:"folder", name:"services/", depth:2 },
    { type:"file", name:"api.ts", depth:3, tag:"new" },
    { type:"file", name:"push-notifications.ts", depth:3, tag:"new" },
  ]
};

window.weekFolders[49] = {
  title: "Integrations — Zapier, Make.com, API",
  tree: [
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"ApiKeysController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/", depth:0 },
    { type:"folder", name:"ApiKeys/", depth:1 },
    { type:"file", name:"ApiKeyService.cs", depth:2, tag:"new" },
    { type:"file", name:"RateLimitMiddleware.cs", depth:2, tag:"new" },
    { type:"folder", name:"Webhooks/", depth:1 },
    { type:"file", name:"GeneralWebhookService.cs", depth:2, tag:"new" },
    { type:"folder", name:"integrations/", depth:0 },
    { type:"folder", name:"zapier/", depth:1 },
    { type:"file", name:"index.js", depth:2, tag:"new" },
    { type:"file", name:"triggers.js", depth:2, tag:"new" },
    { type:"file", name:"actions.js", depth:2, tag:"new" },
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"settings/api-access/", depth:1 },
    { type:"file", name:"api-keys.component.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[50] = {
  title: "Final QA, Security Audit & Production",
  tree: [
    { type:"folder", name:"frontend/cypress/e2e/", depth:0 },
    { type:"file", name:"full-regression-52week.spec.cy.ts", depth:1, tag:"test" },
    { type:"file", name:"security-scan.spec.cy.ts", depth:1, tag:"test" },
    { type:"folder", name:"infra/", depth:0 },
    { type:"file", name:"k6-prod-load-test.js", depth:1, tag:"test" },
    { type:"file", name:"backup-restore-test.sh", depth:1, tag:"test" },
    { type:"file", name:"db-backup-cron.yml", depth:1, tag:"config" },
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"gdpr/", depth:1 },
    { type:"file", name:"cookie-consent.component.ts", depth:2, tag:"new" },
    { type:"file", name:"data-export.service.ts", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/Application/Gdpr/", depth:0 },
    { type:"file", name:"ExportUserDataCommand.cs", depth:1, tag:"new" },
    { type:"file", name:"DeleteAccountCommand.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[51] = {
  title: "Marketing Site, Docs & Launch Prep",
  tree: [
    { type:"folder", name:"marketing-site/", depth:0 },
    { type:"file", name:"index.html", depth:1, tag:"new", note:"built with WebCraft Pro!" },
    { type:"folder", name:"docs-site/", depth:0 },
    { type:"file", name:"getting-started.md", depth:1, tag:"new" },
    { type:"file", name:"component-reference.md", depth:1, tag:"new" },
    { type:"file", name:"api-reference.md", depth:1, tag:"new" },
    { type:"file", name:"template-guide.md", depth:1, tag:"new" },
    { type:"folder", name:"assets/", depth:0 },
    { type:"folder", name:"videos/", depth:1 },
    { type:"file", name:"01-getting-started.mp4", depth:2, tag:"new" },
    { type:"file", name:"02-building-portfolio.mp4", depth:2, tag:"new" },
    { type:"file", name:"03-creating-forms.mp4", depth:2, tag:"new" },
    { type:"file", name:"04-publishing-domains.mp4", depth:2, tag:"new" },
    { type:"file", name:"05-ecommerce-setup.mp4", depth:2, tag:"new" },
    { type:"folder", name:"press-kit/", depth:1 },
    { type:"file", name:"logo.svg", depth:2, tag:"new" },
    { type:"file", name:"screenshots.zip", depth:2, tag:"new" },
  ]
};

window.weekFolders[52] = {
  title: "PUBLIC LAUNCH! 🚀",
  tree: [
    { type:"folder", name:"infra/", depth:0 },
    { type:"file", name:"production-checklist.md", depth:1, tag:"new" },
    { type:"file", name:"monitoring-dashboard.json", depth:1, tag:"config" },
    { type:"file", name:"hotfix-protocol.md", depth:1, tag:"new" },
    { type:"folder", name:"docs/", depth:0 },
    { type:"file", name:"launch-day-runbook.md", depth:1, tag:"new" },
    { type:"file", name:"war-room-schedule.md", depth:1, tag:"new" },
    { type:"file", name:"year2-roadmap.md", depth:1, tag:"new" },
    { type:"file", name:"retrospective-52week.md", depth:1, tag:"new" },
    { type:"folder", name:"marketing/", depth:0 },
    { type:"file", name:"product-hunt-post.md", depth:1, tag:"new" },
    { type:"file", name:"launch-email-template.html", depth:1, tag:"new" },
    { type:"file", name:"social-media-posts.md", depth:1, tag:"new" },
  ]
};
