// Months 1-3 folder structures
window.weekFolders = window.weekFolders || {};

window.weekFolders[1] = {
  title: "Environment Setup & Project Scaffolding",
  tree: [
    { type:"folder", name:"webcraftpro/", depth:0 },
    { type:"folder", name:"frontend/", depth:1 },
    { type:"file", name:"package.json", depth:2, tag:"config" },
    { type:"file", name:"angular.json", depth:2, tag:"config" },
    { type:"file", name:"tsconfig.json", depth:2, tag:"config" },
    { type:"file", name:".eslintrc.json", depth:2, tag:"config" },
    { type:"file", name:".prettierrc", depth:2, tag:"config" },
    { type:"folder", name:"src/", depth:2 },
    { type:"folder", name:"app/", depth:3 },
    { type:"file", name:"app.component.ts", depth:4, tag:"new" },
    { type:"file", name:"app.routes.ts", depth:4, tag:"new" },
    { type:"folder", name:"environments/", depth:3 },
    { type:"file", name:"environment.ts", depth:4, tag:"config" },
    { type:"file", name:"environment.prod.ts", depth:4, tag:"config" },
    { type:"folder", name:"backend/", depth:1 },
    { type:"file", name:"WebCraftPro.sln", depth:2, tag:"new" },
    { type:"folder", name:"src/", depth:2 },
    { type:"folder", name:"Domain/", depth:3 },
    { type:"file", name:"Domain.csproj", depth:4, tag:"new" },
    { type:"folder", name:"Application/", depth:3 },
    { type:"file", name:"Application.csproj", depth:4, tag:"new" },
    { type:"folder", name:"Infrastructure/", depth:3 },
    { type:"file", name:"Infrastructure.csproj", depth:4, tag:"new" },
    { type:"folder", name:"API/", depth:3 },
    { type:"file", name:"Program.cs", depth:4, tag:"new" },
    { type:"file", name:"appsettings.json", depth:4, tag:"config" },
    { type:"folder", name:"infra/", depth:1 },
    { type:"file", name:"docker-compose.yml", depth:2, tag:"config" },
    { type:"file", name:"Dockerfile.api", depth:2, tag:"config" },
    { type:"file", name:"Dockerfile.frontend", depth:2, tag:"config" },
    { type:"file", name:".env.dev", depth:2, tag:"config" },
    { type:"folder", name:".github/", depth:1 },
    { type:"folder", name:"workflows/", depth:2 },
    { type:"file", name:"ci.yml", depth:3, tag:"new" },
    { type:"file", name:"README.md", depth:1, tag:"new" },
    { type:"file", name:".editorconfig", depth:1, tag:"config" },
  ]
};

window.weekFolders[2] = {
  title: "Database Design & Authentication Backend",
  tree: [
    { type:"folder", name:"backend/src/Domain/", depth:0 },
    { type:"folder", name:"Entities/", depth:1 },
    { type:"file", name:"User.cs", depth:2, tag:"new" },
    { type:"file", name:"Site.cs", depth:2, tag:"new" },
    { type:"file", name:"Page.cs", depth:2, tag:"new" },
    { type:"file", name:"Media.cs", depth:2, tag:"new" },
    { type:"file", name:"Template.cs", depth:2, tag:"new" },
    { type:"file", name:"FormSubmission.cs", depth:2, tag:"new" },
    { type:"file", name:"PageVersion.cs", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/", depth:0 },
    { type:"folder", name:"Data/", depth:1 },
    { type:"file", name:"AppDbContext.cs", depth:2, tag:"new" },
    { type:"folder", name:"Migrations/", depth:2 },
    { type:"file", name:"InitialCreate.cs", depth:3, tag:"new" },
    { type:"folder", name:"Identity/", depth:1 },
    { type:"file", name:"JwtService.cs", depth:2, tag:"new" },
    { type:"file", name:"JwtSettings.cs", depth:2, tag:"config" },
    { type:"folder", name:"backend/src/API/", depth:0 },
    { type:"folder", name:"Controllers/", depth:1 },
    { type:"file", name:"AuthController.cs", depth:2, tag:"new" },
    { type:"folder", name:"Middleware/", depth:1 },
    { type:"file", name:"ExceptionHandlerMiddleware.cs", depth:2, tag:"new" },
    { type:"file", name:"Program.cs", depth:1, note:"add CORS, JWT, Identity" },
    { type:"folder", name:"backend/tests/", depth:0 },
    { type:"file", name:"AuthServiceTests.cs", depth:1, tag:"test" },
  ]
};

window.weekFolders[3] = {
  title: "Angular Auth Module & Route Guards",
  tree: [
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"auth/", depth:1 },
    { type:"file", name:"login.component.ts", depth:2, tag:"new" },
    { type:"file", name:"login.component.html", depth:2, tag:"new" },
    { type:"file", name:"login.component.scss", depth:2, tag:"new" },
    { type:"file", name:"register.component.ts", depth:2, tag:"new" },
    { type:"file", name:"register.component.html", depth:2, tag:"new" },
    { type:"file", name:"register.component.scss", depth:2, tag:"new" },
    { type:"file", name:"forgot-password.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"core/", depth:1 },
    { type:"folder", name:"services/", depth:2 },
    { type:"file", name:"auth.service.ts", depth:3, tag:"new" },
    { type:"folder", name:"interceptors/", depth:2 },
    { type:"file", name:"auth.interceptor.ts", depth:3, tag:"new" },
    { type:"folder", name:"guards/", depth:2 },
    { type:"file", name:"auth.guard.ts", depth:3, tag:"new" },
    { type:"folder", name:"models/", depth:2 },
    { type:"file", name:"user.model.ts", depth:3, tag:"new" },
    { type:"file", name:"auth-response.model.ts", depth:3, tag:"new" },
    { type:"file", name:"app.routes.ts", depth:1, note:"add /auth/* routes" },
  ]
};

window.weekFolders[4] = {
  title: "Dashboard Shell & Site Management API",
  tree: [
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"dashboard/", depth:1 },
    { type:"file", name:"dashboard.component.ts", depth:2, tag:"new" },
    { type:"file", name:"dashboard.component.html", depth:2, tag:"new" },
    { type:"file", name:"dashboard.component.scss", depth:2, tag:"new" },
    { type:"folder", name:"components/", depth:2 },
    { type:"file", name:"site-card.component.ts", depth:3, tag:"new" },
    { type:"file", name:"create-site-modal.component.ts", depth:3, tag:"new" },
    { type:"file", name:"navbar.component.ts", depth:3, tag:"new" },
    { type:"file", name:"sidebar.component.ts", depth:3, tag:"new" },
    { type:"folder", name:"core/services/", depth:1 },
    { type:"file", name:"sites.service.ts", depth:2, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"SitesController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Application/", depth:0 },
    { type:"folder", name:"Sites/", depth:1 },
    { type:"file", name:"CreateSiteCommand.cs", depth:2, tag:"new" },
    { type:"file", name:"GetSitesQuery.cs", depth:2, tag:"new" },
    { type:"file", name:"DeleteSiteCommand.cs", depth:2, tag:"new" },
    { type:"folder", name:"backend/tests/", depth:0 },
    { type:"file", name:"SitesControllerTests.cs", depth:1, tag:"test" },
  ]
};

window.weekFolders[5] = {
  title: "Builder Shell — Three-Panel Layout",
  tree: [
    { type:"folder", name:"frontend/src/app/", depth:0 },
    { type:"folder", name:"builder/", depth:1 },
    { type:"file", name:"builder.component.ts", depth:2, tag:"new" },
    { type:"file", name:"builder.component.html", depth:2, tag:"new" },
    { type:"file", name:"builder.component.scss", depth:2, tag:"new" },
    { type:"folder", name:"left-panel/", depth:2 },
    { type:"file", name:"left-panel.component.ts", depth:3, tag:"new" },
    { type:"file", name:"component-list.component.ts", depth:3, tag:"new" },
    { type:"folder", name:"right-panel/", depth:2 },
    { type:"file", name:"right-panel.component.ts", depth:3, tag:"new" },
    { type:"file", name:"properties-form.component.ts", depth:3, tag:"new" },
    { type:"folder", name:"canvas/", depth:2 },
    { type:"file", name:"canvas.component.ts", depth:3, tag:"new" },
    { type:"file", name:"canvas.component.scss", depth:3, tag:"new" },
    { type:"file", name:"toolbar.component.ts", depth:3, tag:"new" },
    { type:"folder", name:"services/", depth:2 },
    { type:"file", name:"builder-state.service.ts", depth:3, tag:"new" },
  ]
};

window.weekFolders[6] = {
  title: "Angular CDK Drag-Drop Canvas Core",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"canvas/", depth:1 },
    { type:"file", name:"canvas.component.ts", depth:2, note:"add cdkDropList" },
    { type:"file", name:"canvas.component.html", depth:2, note:"drop zone template" },
    { type:"folder", name:"components/", depth:1 },
    { type:"file", name:"component-wrapper.component.ts", depth:2, tag:"new" },
    { type:"file", name:"component-wrapper.component.html", depth:2, tag:"new" },
    { type:"file", name:"component-wrapper.component.scss", depth:2, tag:"new" },
    { type:"folder", name:"left-panel/", depth:1 },
    { type:"file", name:"component-list.component.ts", depth:2, note:"add cdkDrag" },
    { type:"folder", name:"services/", depth:1 },
    { type:"file", name:"builder-state.service.ts", depth:2, note:"add drop handler, reorder" },
  ]
};

window.weekFolders[7] = {
  title: "First 10 Layout Components",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/", depth:0 },
    { type:"folder", name:"ui-components/", depth:1 },
    { type:"file", name:"header.component.ts", depth:2, tag:"new" },
    { type:"file", name:"footer.component.ts", depth:2, tag:"new" },
    { type:"file", name:"navbar.component.ts", depth:2, tag:"new" },
    { type:"file", name:"hero-section.component.ts", depth:2, tag:"new" },
    { type:"file", name:"section-container.component.ts", depth:2, tag:"new" },
    { type:"file", name:"two-column-row.component.ts", depth:2, tag:"new" },
    { type:"file", name:"divider.component.ts", depth:2, tag:"new" },
    { type:"file", name:"spacer.component.ts", depth:2, tag:"new" },
    { type:"file", name:"heading.component.ts", depth:2, tag:"new" },
    { type:"file", name:"paragraph-text.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"registry/", depth:1 },
    { type:"file", name:"component-registry.ts", depth:2, tag:"new" },
  ]
};

window.weekFolders[8] = {
  title: "Properties Panel + 10 More Components",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/", depth:0 },
    { type:"folder", name:"right-panel/", depth:1 },
    { type:"file", name:"properties-form.component.ts", depth:2, note:"general props tab" },
    { type:"file", name:"style-editor.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"components/ui-components/", depth:1 },
    { type:"file", name:"button.component.ts", depth:2, tag:"new" },
    { type:"file", name:"image.component.ts", depth:2, tag:"new" },
    { type:"file", name:"card.component.ts", depth:2, tag:"new" },
    { type:"file", name:"badge.component.ts", depth:2, tag:"new" },
    { type:"file", name:"icon.component.ts", depth:2, tag:"new" },
    { type:"file", name:"quote-block.component.ts", depth:2, tag:"new" },
    { type:"file", name:"alert-banner.component.ts", depth:2, tag:"new" },
    { type:"file", name:"list.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"registry/", depth:1 },
    { type:"file", name:"component-registry.ts", depth:2, note:"register 8 new" },
  ]
};

window.weekFolders[9] = {
  title: "Form Components — Input Family",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/", depth:0 },
    { type:"folder", name:"form-components/", depth:1 },
    { type:"file", name:"text-input.component.ts", depth:2, tag:"new" },
    { type:"file", name:"textarea.component.ts", depth:2, tag:"new" },
    { type:"file", name:"dropdown-select.component.ts", depth:2, tag:"new" },
    { type:"file", name:"multi-select.component.ts", depth:2, tag:"new" },
    { type:"file", name:"radio-group.component.ts", depth:2, tag:"new" },
    { type:"file", name:"checkbox-group.component.ts", depth:2, tag:"new" },
    { type:"file", name:"toggle-switch.component.ts", depth:2, tag:"new" },
    { type:"file", name:"range-slider.component.ts", depth:2, tag:"new" },
    { type:"file", name:"rating-stars.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/services/", depth:0 },
    { type:"file", name:"form-state.service.ts", depth:1, tag:"new" },
  ]
};

window.weekFolders[10] = {
  title: "Advanced Inputs & Form Builder",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/form-components/", depth:0 },
    { type:"file", name:"date-picker.component.ts", depth:1, tag:"new" },
    { type:"file", name:"time-picker.component.ts", depth:1, tag:"new" },
    { type:"file", name:"datetime-picker.component.ts", depth:1, tag:"new" },
    { type:"file", name:"file-upload.component.ts", depth:1, tag:"new" },
    { type:"file", name:"otp-input.component.ts", depth:1, tag:"new" },
    { type:"file", name:"autocomplete-input.component.ts", depth:1, tag:"new" },
    { type:"file", name:"form-submit-button.component.ts", depth:1, tag:"new" },
    { type:"file", name:"form-container.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"FormsController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Application/Forms/", depth:0 },
    { type:"file", name:"SubmitFormCommand.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/Email/", depth:0 },
    { type:"file", name:"SendGridService.cs", depth:1, tag:"new" },
  ]
};

window.weekFolders[11] = {
  title: "Media Components — Gallery, Video, Audio",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/", depth:0 },
    { type:"folder", name:"media-components/", depth:1 },
    { type:"file", name:"image-gallery.component.ts", depth:2, tag:"new" },
    { type:"file", name:"video-player.component.ts", depth:2, tag:"new" },
    { type:"file", name:"audio-player.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/services/", depth:0 },
    { type:"file", name:"media.service.ts", depth:1, tag:"new" },
    { type:"folder", name:"frontend/src/app/shared/", depth:0 },
    { type:"file", name:"media-manager-modal.component.ts", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/API/Controllers/", depth:0 },
    { type:"file", name:"MediaController.cs", depth:1, tag:"new" },
    { type:"folder", name:"backend/src/Infrastructure/Storage/", depth:0 },
    { type:"file", name:"BlobStorageService.cs", depth:1, tag:"new" },
    { type:"folder", name:"infra/", depth:0 },
    { type:"file", name:"azure-blob-setup.tf", depth:1, tag:"config" },
  ]
};

window.weekFolders[12] = {
  title: "Carousel, Maps, Charts & Undo/Redo",
  tree: [
    { type:"folder", name:"frontend/src/app/builder/components/", depth:0 },
    { type:"folder", name:"interactive-components/", depth:1 },
    { type:"file", name:"carousel.component.ts", depth:2, tag:"new" },
    { type:"file", name:"maps-embed.component.ts", depth:2, tag:"new" },
    { type:"file", name:"stat-counter.component.ts", depth:2, tag:"new" },
    { type:"file", name:"progress-bar.component.ts", depth:2, tag:"new" },
    { type:"file", name:"chart.component.ts", depth:2, tag:"new" },
    { type:"folder", name:"frontend/src/app/builder/services/", depth:0 },
    { type:"file", name:"builder-state.service.ts", depth:1, note:"add undo/redo CommandPattern" },
    { type:"file", name:"command-history.service.ts", depth:1, tag:"new" },
  ]
};
