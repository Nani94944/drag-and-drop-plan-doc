const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, LevelFormat, TabStopType, PageNumber
} = require('docx');
const fs = require('fs');

// ── Colors ────────────────────────────────────────────────────────────────────
const C = {
  navy:       "1E3A5F",
  blue:       "2E86AB",
  purple:     "6C3483",
  green:      "1E8449",
  orange:     "CA6F1E",
  red:        "922B21",
  teal:       "117A65",
  gray:       "5D6D7E",
  lBlue:      "D6EAF8",
  lGreen:     "D5F5E3",
  lOrange:    "FDEBD0",
  lPurple:    "E8DAEF",
  lRed:       "FADBD8",
  lTeal:      "D1F2EB",
  lYellow:    "FEF9E7",
  lGray:      "F2F3F4",
  white:      "FFFFFF",
  offWhite:   "FAFAFA",
};

// Phase color mapping
const phaseColors = {
  1: { bg: C.lBlue,    accent: C.blue,   header: C.navy },
  2: { bg: C.lGreen,   accent: C.green,  header: C.teal },
  3: { bg: C.lOrange,  accent: C.orange, header: C.orange },
  4: { bg: C.lPurple,  accent: C.purple, header: C.purple },
};

// ── Helpers ───────────────────────────────────────────────────────────────────
const b = (style, size, color) => ({ style: BorderStyle[style] || BorderStyle.SINGLE, size, color });
const solidBorder = (c) => ({ top: b("SINGLE",1,c), bottom: b("SINGLE",1,c), left: b("SINGLE",1,c), right: b("SINGLE",1,c) });
const noBorders = { top: b("NONE",0,C.white), bottom: b("NONE",0,C.white), left: b("NONE",0,C.white), right: b("NONE",0,C.white) };
const thickLeft = (color) => ({ top: b("NONE",0,C.white), bottom: b("NONE",0,C.white), right: b("NONE",0,C.white), left: b("SINGLE",20,color) });

function txt(text, opts={}) {
  return new TextRun({ text: String(text), font: "Arial", ...opts });
}

function para(children, opts={}) {
  if (typeof children === 'string') children = [txt(children, opts.run||{})];
  return new Paragraph({ children, spacing: { before: opts.before||80, after: opts.after||80 }, ...opts.paraOpts||{} });
}

function h1(text, color=C.navy) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [txt(text, { bold:true, size:36, color, font:"Arial" })],
    spacing: { before:400, after:160 },
    border: { bottom: { style: BorderStyle.SINGLE, size:10, color, space:4 } }
  });
}

function h2(text, color=C.blue) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [txt(text, { bold:true, size:28, color, font:"Arial" })],
    spacing: { before:280, after:120 }
  });
}

function h3(text, color=C.navy) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    children: [txt(text, { bold:true, size:24, color, font:"Arial" })],
    spacing: { before:200, after:80 }
  });
}

function bullet(text, level=0, color="000000") {
  return new Paragraph({
    numbering: { reference:"bullets", level },
    children: [txt(text, { size:20, color })],
    spacing: { before:50, after:50 }
  });
}

function hdrCell(text, fill, width, textColor=C.white) {
  return new TableCell({
    borders: solidBorder(fill),
    width: { size: width, type: WidthType.DXA },
    shading: { fill, type: ShadingType.CLEAR },
    margins: { top:80, bottom:80, left:120, right:120 },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ alignment: AlignmentType.CENTER,
      children: [txt(text, { bold:true, size:19, color:textColor })] })]
  });
}

function cell(text, fill, width, opts={}) {
  return new TableCell({
    borders: solidBorder(opts.borderColor || "CCCCCC"),
    width: { size: width, type: WidthType.DXA },
    shading: { fill, type: ShadingType.CLEAR },
    margins: { top:70, bottom:70, left:100, right:100 },
    verticalAlign: VerticalAlign.TOP,
    children: [new Paragraph({
      alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
      children: [txt(text, { size: opts.size||19, bold: opts.bold||false, color: opts.color||"000000" })]
    })]
  });
}

function multilineCell(lines, fill, width, opts={}) {
  return new TableCell({
    borders: solidBorder(opts.borderColor || "CCCCCC"),
    width: { size: width, type: WidthType.DXA },
    shading: { fill, type: ShadingType.CLEAR },
    margins: { top:70, bottom:70, left:100, right:100 },
    verticalAlign: VerticalAlign.TOP,
    children: lines.map(line =>
      new Paragraph({ children: [txt(line.text||line, { size:line.size||19, bold:line.bold||false, color:line.color||"000000" })],
        spacing:{before:30,after:30} })
    )
  });
}

function pageBreak() {
  return new Paragraph({ children: [new TextRun({ break:1 })], spacing:{before:0,after:0} });
}

function divider(color=C.blue) {
  return new Paragraph({
    border: { bottom: { style:BorderStyle.SINGLE, size:6, color, space:2 } },
    spacing: { before:120, after:120 }, children:[]
  });
}

function phaseTag(phaseNum) {
  const pc = phaseColors[phaseNum];
  return new Paragraph({
    shading: { fill: pc.header, type: ShadingType.CLEAR },
    children: [txt(`  PHASE ${phaseNum}  `, { bold:true, size:22, color:C.white })],
    spacing: { before:0, after:0 }
  });
}

// ── WEEK CARD builder ────────────────────────────────────────────────────────
function weekCard(weekNum, title, phase, month, tasks, devFocus, checkboxItems, accentColor, bgColor) {
  const rows = [];

  // Header row
  rows.push(new TableRow({ children: [
    new TableCell({
      columnSpan: 4,
      borders: solidBorder(accentColor),
      shading: { fill: accentColor, type: ShadingType.CLEAR },
      margins: { top:100, bottom:100, left:160, right:160 },
      children: [new Paragraph({
        children: [
          txt(`WEEK ${weekNum}`, { bold:true, size:28, color:C.white }),
          txt(`   —   ${title}`, { size:22, color:C.white, italics:true }),
          txt(`   [Month ${month} | Phase ${phase}]`, { size:18, color:C.white }),
        ]
      })]
    })
  ]}));

  // Sub-headers
  rows.push(new TableRow({ children: [
    hdrCell("📋 Tasks", C.navy, 3800),
    hdrCell("👨‍💻 Dev Role Focus", C.gray, 2000),
    hdrCell("✅ Done-When Checklist", C.teal, 3560),
  ]}));

  // Content row
  const taskLines = tasks.map(t => new Paragraph({
    numbering:{reference:"numbers",level:0},
    children:[txt(t,{size:18})],
    spacing:{before:40,after:40}
  }));
  const focusLines = devFocus.map(f => new Paragraph({
    numbering:{reference:"bullets2",level:0},
    children:[txt(f.text,{size:18,bold:f.bold||false,color:f.color||"000000"})],
    spacing:{before:40,after:40}
  }));
  const checkLines = checkboxItems.map(c => new Paragraph({
    children:[txt(`☐  ${c}`,{size:18})],
    spacing:{before:40,after:40}
  }));

  rows.push(new TableRow({ children: [
    new TableCell({ borders: solidBorder("CCCCCC"), width:{size:3800,type:WidthType.DXA}, shading:{fill:C.white,type:ShadingType.CLEAR}, margins:{top:80,bottom:80,left:120,right:120}, children: taskLines }),
    new TableCell({ borders: solidBorder("CCCCCC"), width:{size:2000,type:WidthType.DXA}, shading:{fill:bgColor,type:ShadingType.CLEAR}, margins:{top:80,bottom:80,left:120,right:120}, children: focusLines }),
    new TableCell({ borders: solidBorder("CCCCCC"), width:{size:3560,type:WidthType.DXA}, shading:{fill:C.lGreen,type:ShadingType.CLEAR}, margins:{top:80,bottom:80,left:120,right:120}, children: checkLines }),
  ]}));

  return [
    new Table({ width:{size:9360,type:WidthType.DXA}, columnWidths:[3800,2000,3560], rows }),
    new Paragraph({ spacing:{before:200,after:0}, children:[] })
  ];
}

// ── COVER PAGE ───────────────────────────────────────────────────────────────
const cover = [
  new Paragraph({spacing:{before:600,after:0},children:[]}),
  new Paragraph({ alignment:AlignmentType.CENTER, children:[txt("🗓️",{size:80})], spacing:{before:0,after:160} }),
  new Paragraph({ alignment:AlignmentType.CENTER, spacing:{before:0,after:80},
    children:[txt("WebCraft Pro",{bold:true,size:72,color:C.navy})] }),
  new Paragraph({ alignment:AlignmentType.CENTER, spacing:{before:0,after:80},
    children:[txt("Developer Weekly Plan",{bold:true,size:40,color:C.blue})] }),
  new Paragraph({ alignment:AlignmentType.CENTER, spacing:{before:0,after:40},
    children:[txt("52-Week Step-by-Step Engineering Roadmap",{size:26,color:C.gray,italics:true})] }),
  divider(C.blue),
  new Paragraph({ alignment:AlignmentType.CENTER, spacing:{before:120,after:40},
    children:[txt("Drag-and-Drop Website Builder Platform",{bold:true,size:24,color:C.navy})] }),
  new Paragraph({ alignment:AlignmentType.CENTER, spacing:{before:0,after:400},
    children:[txt("Angular 17+  •  .NET Core 8  •  PostgreSQL  •  Azure / AWS",{size:22,color:C.gray})] }),

  new Table({ width:{size:9360,type:WidthType.DXA}, columnWidths:[2340,2340,2340,2340],
    rows:[new TableRow({children:[
      new TableCell({ borders:solidBorder(C.blue), shading:{fill:C.lBlue,type:ShadingType.CLEAR}, margins:{top:100,bottom:100,left:120,right:120},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[txt("Phase 1",{bold:true,size:20,color:C.navy})]}),
                  new Paragraph({alignment:AlignmentType.CENTER, children:[txt("Weeks 1–24",{size:18,color:C.blue})]}),
                  new Paragraph({alignment:AlignmentType.CENTER, children:[txt("Foundation",{size:18,color:C.gray,italics:true})]})] }),
      new TableCell({ borders:solidBorder(C.green), shading:{fill:C.lGreen,type:ShadingType.CLEAR}, margins:{top:100,bottom:100,left:120,right:120},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[txt("Phase 2",{bold:true,size:20,color:C.teal})]}),
                  new Paragraph({alignment:AlignmentType.CENTER, children:[txt("Weeks 25–52",{size:18,color:C.green})]}),
                  new Paragraph({alignment:AlignmentType.CENTER, children:[txt("Advanced + Launch",{size:18,color:C.gray,italics:true})]})] }),
      new TableCell({ borders:solidBorder(C.orange), shading:{fill:C.lOrange,type:ShadingType.CLEAR}, margins:{top:100,bottom:100,left:120,right:120},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[txt("Team",{bold:true,size:20,color:C.orange})]}),
                  new Paragraph({alignment:AlignmentType.CENTER, children:[txt("7–9 Developers",{size:18,color:C.orange})]}),
                  new Paragraph({alignment:AlignmentType.CENTER, children:[txt("FE + BE + QA + DevOps",{size:18,color:C.gray,italics:true})]})] }),
      new TableCell({ borders:solidBorder(C.purple), shading:{fill:C.lPurple,type:ShadingType.CLEAR}, margins:{top:100,bottom:100,left:120,right:120},
        children:[new Paragraph({alignment:AlignmentType.CENTER, children:[txt("Sprint",{bold:true,size:20,color:C.purple})]}),
                  new Paragraph({alignment:AlignmentType.CENTER, children:[txt("2 Weeks / Sprint",{size:18,color:C.purple})]}),
                  new Paragraph({alignment:AlignmentType.CENTER, children:[txt("Agile / Scrum",{size:18,color:C.gray,italics:true})]})] }),
    ]})]
  }),
  new Paragraph({spacing:{before:400,after:100},children:[]}),
  new Paragraph({ alignment:AlignmentType.CENTER, children:[txt("Confidential — Engineering Team Only",{size:18,color:C.gray,italics:true})] }),
  pageBreak(),
];

// ── HOW TO READ ──────────────────────────────────────────────────────────────
const howToRead = [
  h1("How to Read This Document"),
  para("This document provides a week-by-week developer action plan for building WebCraft Pro over 52 weeks (12 months). Every week has a dedicated card showing exactly what to build, who does it, and how you know it's done.", {run:{size:22}}),
  new Paragraph({spacing:{before:160,after:80},children:[]}),
  new Table({ width:{size:9360,type:WidthType.DXA}, columnWidths:[3120,3120,3120],
    rows:[new TableRow({children:[
      new TableCell({ borders:solidBorder(C.navy), shading:{fill:C.lBlue,type:ShadingType.CLEAR}, margins:{top:100,bottom:100,left:160,right:160},
        children:[
          new Paragraph({children:[txt("📋 Tasks Column",{bold:true,size:20,color:C.navy})],spacing:{before:0,after:60}}),
          new Paragraph({children:[txt("Numbered list of exact dev tasks to complete that week. Follow in order.",{size:19})],spacing:{before:0,after:0}})
        ]}),
      new TableCell({ borders:solidBorder(C.gray), shading:{fill:C.lGray,type:ShadingType.CLEAR}, margins:{top:100,bottom:100,left:160,right:160},
        children:[
          new Paragraph({children:[txt("👨‍💻 Dev Role Focus",{bold:true,size:20,color:C.gray})],spacing:{before:0,after:60}}),
          new Paragraph({children:[txt("Which developer (FE=Frontend, BE=Backend, QA, DevOps) owns each part.",{size:19})],spacing:{before:0,after:0}})
        ]}),
      new TableCell({ borders:solidBorder(C.teal), shading:{fill:C.lTeal,type:ShadingType.CLEAR}, margins:{top:100,bottom:100,left:160,right:160},
        children:[
          new Paragraph({children:[txt("✅ Done-When Checklist",{bold:true,size:20,color:C.teal})],spacing:{before:0,after:60}}),
          new Paragraph({children:[txt("Acceptance criteria. Tick each box before calling the week complete.",{size:19})],spacing:{before:0,after:0}})
        ]}),
    ]})]
  }),
  new Paragraph({spacing:{before:180,after:80},children:[]}),
  h2("Team Role Abbreviations"),
  new Table({ width:{size:9360,type:WidthType.DXA}, columnWidths:[1560,1560,1560,1560,1560,1560],
    rows:[
      new TableRow({children:[
        hdrCell("FE-1",C.navy,1560), hdrCell("FE-2",C.blue,1560), hdrCell("BE-1",C.teal,1560),
        hdrCell("BE-2",C.green,1560), hdrCell("QA",C.orange,1560), hdrCell("DevOps",C.purple,1560),
      ]}),
      new TableRow({children:[
        cell("Angular Dev 1\n(Builder UI)",C.lBlue,1560,{size:18}),
        cell("Angular Dev 2\n(Components)",C.lBlue,1560,{size:18}),
        cell(".NET Dev 1\n(Core API)",C.lTeal,1560,{size:18}),
        cell(".NET Dev 2\n(Services)",C.lGreen,1560,{size:18}),
        cell("QA Engineer\n(Testing)",C.lOrange,1560,{size:18}),
        cell("DevOps Eng.\n(Infra/CI/CD)",C.lPurple,1560,{size:18}),
      ]}),
    ]
  }),
  pageBreak(),
];

// ── PHASE BANNER ─────────────────────────────────────────────────────────────
function phaseBanner(num, title, weeks, desc, color) {
  return [
    new Table({ width:{size:9360,type:WidthType.DXA}, columnWidths:[9360],
      rows:[new TableRow({children:[new TableCell({
        borders: solidBorder(color),
        shading:{fill:color,type:ShadingType.CLEAR},
        margins:{top:160,bottom:160,left:240,right:240},
        children:[
          new Paragraph({alignment:AlignmentType.CENTER, children:[
            txt(`PHASE ${num}  —  ${title}`,{bold:true,size:40,color:C.white})
          ], spacing:{before:0,after:80}}),
          new Paragraph({alignment:AlignmentType.CENTER, children:[
            txt(`${weeks}  |  ${desc}`,{size:22,color:C.white,italics:true})
          ], spacing:{before:0,after:0}}),
        ]
      })]})]}
    ),
    new Paragraph({spacing:{before:200,after:0},children:[]}),
  ];
}

// ════════════════════════════════════════════════════════════════════════════════
// ALL 52 WEEKS DATA
// ════════════════════════════════════════════════════════════════════════════════

const weeks = [
// ── MONTH 1 ──────────────────────────────────────────────────────────────────
{
  w:1, title:"Environment Setup & Project Scaffolding", phase:1, month:1,
  accent:C.navy, bg:C.lBlue,
  tasks:[
    "Create GitHub monorepo: /frontend (Angular), /backend (.NET), /infra (Terraform/Docker)",
    "Initialize Angular 17 project: ng new webcraftpro-ui --standalone --routing --style=scss",
    "Initialize .NET Core 8 Web API project with Clean Architecture folder structure (Domain/Application/Infrastructure/API)",
    "Configure ESLint + Prettier for Angular; Editorconfig for .NET",
    "Set up Docker Compose: services for API, PostgreSQL 16, Redis",
    "Create dev .env files for both FE and BE (DB connection strings, JWT secret, Redis URL)",
    "Run docker-compose up and verify all services start without errors",
    "Set up GitHub Actions: PR lint check + build check workflow",
  ],
  devFocus:[
    {text:"FE-1: Angular scaffold",bold:true,color:C.navy},
    {text:"BE-1: .NET scaffold",bold:true,color:C.teal},
    {text:"DevOps: Docker + GitHub Actions",bold:true,color:C.purple},
    {text:"All: review folder structure together"},
  ],
  checks:[
    "Angular app runs on localhost:4200",
    ".NET API runs on localhost:5000/swagger",
    "PostgreSQL + Redis containers healthy",
    "GitHub Actions green on first PR",
    "README updated with setup instructions",
  ]
},
{
  w:2, title:"Database Design & Authentication Backend", phase:1, month:1,
  accent:C.navy, bg:C.lBlue,
  tasks:[
    "Design & create all core DB tables in PostgreSQL via EF Core migrations (Users, Sites, Pages, Media, Templates, FormSubmissions, PageVersions)",
    "Implement ASP.NET Identity + JWT: Register, Login, Refresh Token endpoints",
    "Add password hashing (BCrypt), email validation, and JWT claims (userId, email, role)",
    "Write unit tests for Auth service (xUnit + Moq): valid login, invalid password, expired token",
    "Add global exception handler middleware in .NET (returns structured error JSON)",
    "Configure CORS policy in .NET to allow localhost:4200",
    "Test all auth endpoints in Swagger / Postman",
  ],
  devFocus:[
    {text:"BE-1: JWT Auth + Identity",bold:true,color:C.teal},
    {text:"BE-2: DB schema + EF migrations",bold:true,color:C.green},
    {text:"QA: Postman collection for auth",bold:true,color:C.orange},
  ],
  checks:[
    "POST /auth/register creates user in DB",
    "POST /auth/login returns JWT + refresh token",
    "Protected endpoint returns 401 without token",
    "All auth unit tests pass",
    "EF migrations run cleanly from scratch",
  ]
},
{
  w:3, title:"Angular Auth Module & Route Guards", phase:1, month:1,
  accent:C.navy, bg:C.lBlue,
  tasks:[
    "Create AuthModule with standalone components: LoginComponent, RegisterComponent, ForgotPasswordComponent",
    "Build AuthService: login(), register(), logout(), refreshToken(), isLoggedIn()",
    "Store JWT in HttpOnly cookie OR localStorage with XSS guard",
    "Create AuthInterceptor: attach Bearer token to every HTTP request automatically",
    "Implement AuthGuard (canActivate) for protected routes",
    "Build Login page UI: email/password form with Angular Reactive Forms + validation",
    "Build Register page UI: name/email/password/confirm-password with validation",
    "Add route: /auth/login, /auth/register, /auth/forgot-password",
    "Test: login, token expiry redirect, guard blocking unauthenticated navigation",
  ],
  devFocus:[
    {text:"FE-1: AuthService + Interceptor",bold:true,color:C.navy},
    {text:"FE-2: Login/Register UI",bold:true,color:C.blue},
    {text:"QA: E2E login flow with Cypress",bold:true,color:C.orange},
  ],
  checks:[
    "Login with valid creds → redirect to /dashboard",
    "Invalid creds → inline error message",
    "Visiting /builder without auth → redirect to /login",
    "Token auto-attaches to API calls",
    "Logout clears token and redirects",
  ]
},
{
  w:4, title:"Dashboard Shell & Site Management API", phase:1, month:1,
  accent:C.navy, bg:C.lBlue,
  tasks:[
    "Build Dashboard layout: top navbar (logo, user avatar, logout), sidebar nav, main content area",
    "Create Sites API (BE): GET /sites, POST /sites, DELETE /sites/{id}, PATCH /sites/{id}",
    "Dashboard home: 'My Sites' grid showing site name, slug, status (Draft/Published), last edited date, thumbnail placeholder",
    "Add 'Create New Site' button → modal with site name + description fields → calls POST /sites",
    "Add site context menu: Rename, Duplicate, Delete, Open Builder",
    "Implement pagination for sites list (server-side, page size 12)",
    "Add empty state: 'No sites yet — create your first site!' with illustration",
    "Write BE unit tests for Sites CRUD endpoints",
  ],
  devFocus:[
    {text:"FE-1: Dashboard UI shell",bold:true,color:C.navy},
    {text:"FE-2: Sites grid + modals",bold:true,color:C.blue},
    {text:"BE-1: Sites CRUD API",bold:true,color:C.teal},
    {text:"QA: Sites API tests",bold:true,color:C.orange},
  ],
  checks:[
    "Dashboard renders after login",
    "Create site → appears in grid",
    "Delete site → removed from grid",
    "API returns 404 for non-existent site",
    "Pagination works for 20+ sites",
  ]
},

// ── MONTH 2 ──────────────────────────────────────────────────────────────────
{
  w:5, title:"Builder Shell — Three-Panel Layout", phase:1, month:2,
  accent:C.blue, bg:C.lBlue,
  tasks:[
    "Create BuilderModule with route /builder/:siteId",
    "Build three-panel layout (CSS Grid): Left panel 280px fixed, Right panel 320px fixed, Center canvas fills remaining width",
    "Left panel: top search input, scrollable component list area, category accordion sections",
    "Right panel: properties header showing selected component name, scrollable properties form area, bottom action buttons",
    "Center canvas: white workspace area with grid dot background pattern, top toolbar (save, preview, publish, undo, redo, viewport switcher)",
    "Make layout responsive: on small screens, panels collapse to icons",
    "Add keyboard shortcut hints bar at bottom of canvas",
    "Build BuilderStateService (Angular) to hold current page layout as observable",
  ],
  devFocus:[
    {text:"FE-1: Three-panel layout + routing",bold:true,color:C.navy},
    {text:"FE-2: State service skeleton",bold:true,color:C.blue},
    {text:"DevOps: Dev environment stable check",color:C.purple},
  ],
  checks:[
    "Builder route /builder/123 loads",
    "Three panels render without overlap",
    "Canvas fills available space correctly",
    "Top toolbar visible with placeholder buttons",
    "State service injectable in all components",
  ]
},
{
  w:6, title:"Angular CDK Drag-Drop Canvas Core", phase:1, month:2,
  accent:C.blue, bg:C.lBlue,
  tasks:[
    "Install @angular/cdk, configure DragDropModule",
    "Left panel: wrap each component item with cdkDrag",
    "Canvas: create cdkDropList as the drop target",
    "Implement drop handler: on drop from left panel, add component config object to BuilderStateService layout array",
    "Each dropped component renders as a ComponentWrapperComponent on canvas",
    "ComponentWrapper shows: selection border on click, drag handle (move icon top-left), delete button (X top-right)",
    "Implement reorder: drag components within canvas to reorder (cdkDropList sortingDisabled=false)",
    "Test: drag Text component, drop on canvas, see placeholder render, drag to reorder",
  ],
  devFocus:[
    {text:"FE-1: CDK DragDrop wiring",bold:true,color:C.navy},
    {text:"FE-2: ComponentWrapper + selection",bold:true,color:C.blue},
  ],
  checks:[
    "Drag from left panel → drops on canvas",
    "Component appears on canvas after drop",
    "Click component → it gets selected (blue border)",
    "Drag component on canvas → reorders",
    "Delete button removes component",
  ]
},
{
  w:7, title:"First 10 Layout Components", phase:1, month:2,
  accent:C.blue, bg:C.lBlue,
  tasks:[
    "Build HeaderComponent: logo (img placeholder), site title text, horizontal nav links (configurable count)",
    "Build FooterComponent: multi-column layout, copyright text, social icon links",
    "Build NavBarComponent: horizontal links, active state, hamburger icon for mobile",
    "Build HeroSectionComponent: full-width, background color or image, H1 title, subtitle, CTA button",
    "Build SectionContainerComponent: padding/margin configurable, background color/image, max-width",
    "Build TwoColumnRowComponent: left + right cdkDropList (nested drop zones for child components)",
    "Build DividerComponent: horizontal line, configurable color, thickness, margin",
    "Build SpacerComponent: configurable height empty block",
    "Build HeadingComponent: H1–H6 selector, text, color, font-weight",
    "Build ParagraphTextComponent: multi-line text, font-size, color, line-height",
    "Register all 10 in ComponentRegistry (map of type string → component class)",
  ],
  devFocus:[
    {text:"FE-1: ComponentRegistry + dynamic rendering",bold:true,color:C.navy},
    {text:"FE-2: All 10 components",bold:true,color:C.blue},
  ],
  checks:[
    "All 10 components drag onto canvas",
    "Each renders visually distinct from others",
    "Header shows logo + nav links",
    "Hero shows title + subtitle + button",
    "TwoColumn has two nested drop zones",
  ]
},
{
  w:8, title:"Properties Panel + First 10 More Components", phase:1, month:2,
  accent:C.blue, bg:C.lBlue,
  tasks:[
    "Build Properties Panel: on component select → panel shows component-specific config form",
    "General properties tab for ALL components: width, height, margin (TRBL), padding (TRBL), background color, border (width/color/radius), opacity, z-index",
    "Build ButtonComponent: text, background color, text color, border radius, link URL, size (sm/md/lg)",
    "Build ImageComponent: upload URL or paste URL, alt text, object-fit (cover/contain), border radius",
    "Build CardComponent: image top, title, description, footer CTA button, shadow options",
    "Build BadgeComponent: text, background color, text color, shape (pill/square)",
    "Build IconComponent: icon name selector (FontAwesome), size, color",
    "Build QuoteBlockComponent: blockquote text, author name, accent color stripe",
    "Build AlertBannerComponent: type (info/success/warning/error), message, dismissible toggle",
    "Build ListComponent: ordered/unordered, items array (add/remove in properties), spacing",
    "Bind all new component props to properties panel forms",
  ],
  devFocus:[
    {text:"FE-1: Properties panel wiring",bold:true,color:C.navy},
    {text:"FE-2: 8 new components",bold:true,color:C.blue},
    {text:"QA: Component render regression tests",bold:true,color:C.orange},
  ],
  checks:[
    "Clicking component → right panel shows its properties",
    "Changing color in panel → canvas updates live",
    "Button click URL configurable",
    "Image URL renders image on canvas",
    "Card shows all three sections",
  ]
},

// ── MONTH 3 ──────────────────────────────────────────────────────────────────
{
  w:9, title:"Form Components — Input Family", phase:1, month:3,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Build TextInputComponent: label, placeholder, required toggle, validation (min/max length, regex), helper text, error message",
    "Build TextareaComponent: same as TextInput + rows config",
    "Build DropdownSelectComponent: label, placeholder, options array (add/remove pairs in properties panel), required",
    "Build MultiSelectDropdownComponent: same + max selections config",
    "Build RadioGroupComponent: label, options array, layout (horizontal/vertical), required",
    "Build CheckboxGroupComponent: same as Radio + min/max required selections",
    "Build ToggleSwitchComponent: label, on/off labels, default state",
    "Build RangeSliderComponent: label, min, max, step, show value toggle",
    "Build RatingStarsComponent: label, max stars (1-10), color, half-star toggle",
    "All form components: add form-group wrapper with consistent label styling",
    "FormStateService: track all form component values for submission",
  ],
  devFocus:[
    {text:"FE-2: All 9 form input components",bold:true,color:C.blue},
    {text:"FE-1: FormStateService",bold:true,color:C.navy},
  ],
  checks:[
    "All 9 form inputs drag to canvas",
    "Each shows label + input visually",
    "Required validation shows error state in preview",
    "Dropdown options configurable via properties panel",
    "Rating stars clickable in preview",
  ]
},
{
  w:10, title:"Form Components — Advanced Inputs & Form Builder", phase:1, month:3,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Build DatePickerComponent: label, min/max date, format (DD/MM/YYYY etc.), required",
    "Build TimePickerComponent: label, 12/24 hour toggle, minute step",
    "Build DateTimePickerComponent: combined date + time",
    "Build FileUploadComponent: accepted types config, max size MB, multiple files toggle, drag-drop upload zone UI",
    "Build OTPInputComponent: digit count (4/6), auto-advance on type, resend link",
    "Build AutocompleteInputComponent: label, options array or API endpoint URL, min chars to trigger",
    "Build FormSubmitButtonComponent: button text, style, loading spinner on submit, success/error message config",
    "Build Form Container: wraps form components, configures submission endpoint URL, email notification address",
    "BE: POST /api/forms/{formId}/submit → save to FormSubmissions table, send email via SendGrid",
    "Test full form: fill → submit → see in DB → receive email notification",
  ],
  devFocus:[
    {text:"FE-2: 6 advanced form components",bold:true,color:C.blue},
    {text:"FE-1: Form container + submission",bold:true,color:C.navy},
    {text:"BE-2: Form submissions API + email",bold:true,color:C.green},
  ],
  checks:[
    "Date picker opens calendar in preview",
    "File upload shows drag zone",
    "Form submit → data in FormSubmissions table",
    "Email received at configured address",
    "Success message shows after submit",
  ]
},
{
  w:11, title:"Media Components — Image Gallery, Video, Audio", phase:1, month:3,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Build ImageGalleryComponent: grid/masonry layout toggle, images array (add/remove URLs or upload), lightbox on click, column count config",
    "Build VideoPlayerComponent: YouTube URL embed, Vimeo URL embed, self-hosted MP4 upload, autoplay toggle, controls toggle, loop toggle",
    "Build AudioPlayerComponent: MP3/WAV URL or upload, waveform display option, autoplay toggle, loop toggle, custom skin colors",
    "Media Upload: build MediaService (Angular) — upload to BE → BE stores in Azure Blob/S3 → returns CDN URL",
    "BE: POST /api/media/upload (multipart), GET /api/media (list user media), DELETE /api/media/{id}",
    "Build MediaManagerModal: browse uploaded files, filter by type (image/video/audio), search, select for component",
    "Test: upload MP4, drop VideoPlayer on canvas, configure URL, see video in preview",
  ],
  devFocus:[
    {text:"FE-1: MediaService + MediaManager modal",bold:true,color:C.navy},
    {text:"FE-2: Gallery + Video + Audio components",bold:true,color:C.blue},
    {text:"BE-2: Media upload API + blob storage",bold:true,color:C.green},
    {text:"DevOps: Azure Blob / S3 bucket setup",bold:true,color:C.purple},
  ],
  checks:[
    "Image gallery renders in grid + masonry",
    "Lightbox opens on image click in preview",
    "YouTube URL renders iframe player",
    "MP3 upload plays in audio player",
    "Media manager lists all uploaded files",
  ]
},
{
  w:12, title:"Carousel, Maps, Charts & Undo/Redo", phase:1, month:3,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Build CarouselComponent: images/cards mode, autoplay interval config, dot indicators, prev/next arrows, loop toggle, slide transition (slide/fade)",
    "Build MapsEmbedComponent: Google Maps iframe embed, address input, zoom level, height config",
    "Build StatCounterComponent: label, number, prefix/suffix, animation on scroll into view, icon",
    "Build ProgressBarComponent: label, percentage, color, height, animated fill toggle, show % text toggle",
    "Install Chart.js + ng2-charts; build ChartComponent: type selector (bar/line/pie/donut), labels array, data array, color config",
    "Implement Undo/Redo: CommandPattern in BuilderStateService — store snapshot of layout on every change, undo() pops, redo() re-applies; limit 50 steps",
    "Wire Ctrl+Z → undo, Ctrl+Y / Ctrl+Shift+Z → redo; toolbar buttons active/inactive based on history",
    "Test: drop 5 components, undo 3 times, redo 2 times — canvas matches expected state",
  ],
  devFocus:[
    {text:"FE-1: Undo/Redo CommandPattern",bold:true,color:C.navy},
    {text:"FE-2: Carousel + Chart + Maps + Stats",bold:true,color:C.blue},
    {text:"QA: Undo/Redo edge cases",bold:true,color:C.orange},
  ],
  checks:[
    "Carousel autoplays with correct interval",
    "Google Maps renders at configured address",
    "Chart renders bar/line/pie from data array",
    "Ctrl+Z undoes last drop",
    "Undo 50 times doesn't crash",
  ]
},

// ── MONTH 4 ──────────────────────────────────────────────────────────────────
{
  w:13, title:"Responsive Breakpoint System", phase:1, month:4,
  accent:C.blue, bg:C.lBlue,
  tasks:[
    "Add viewport switcher in top toolbar: Desktop (default), Tablet (768px), Mobile (375px) — with device icons",
    "Canvas resizes to selected viewport width, centers in canvas area",
    "Each component config stores breakpoint overrides: { desktop:{}, tablet:{}, mobile:{} }",
    "Properties panel shows breakpoint tabs — changes on tablet tab only affect tablet layout",
    "Add 'Hide on [viewport]' toggle per component in properties panel",
    "BE: ensure layout JSON stores breakpoint overrides in Pages.LayoutJson",
    "Test: hide Header on mobile, switch to mobile view → header hidden; switch to desktop → header visible",
    "Write Cypress test: build page, switch viewports, verify component visibility rules",
  ],
  devFocus:[
    {text:"FE-1: Viewport switcher + canvas resize",bold:true,color:C.navy},
    {text:"FE-2: Breakpoint props in all components",bold:true,color:C.blue},
    {text:"QA: Cypress viewport tests",bold:true,color:C.orange},
  ],
  checks:[
    "Viewport buttons switch canvas width",
    "Canvas shows device frame border",
    "Property changes on 'Tablet' tab only affect 768px",
    "Hide-on-mobile hides component in mobile view only",
    "Layout JSON saves breakpoint data correctly",
  ]
},
{
  w:14, title:"Save, Auto-Save & Load System", phase:1, month:4,
  accent:C.blue, bg:C.lBlue,
  tasks:[
    "BE: PUT /api/pages/{id}/layout — accepts layout JSON body, saves to Pages.LayoutJson",
    "BE: GET /api/pages/{id}/layout — returns current layout JSON",
    "FE: SaveService — manual save (Ctrl+S / Save button) calls API, shows 'Saving...' → 'Saved ✓' toast",
    "FE: Auto-save — debounced 30s timer after last change, calls SaveService silently",
    "FE: Load layout on builder init — GET layout JSON → restore BuilderStateService from JSON",
    "Add unsaved changes indicator in toolbar ('● Unsaved changes')",
    "Add browser beforeunload warning: 'You have unsaved changes — leave anyway?'",
    "Test: make changes, wait 30s → auto-saves. Reload page → changes restored.",
  ],
  devFocus:[
    {text:"FE-1: SaveService + auto-save timer",bold:true,color:C.navy},
    {text:"BE-1: Layout save/load endpoints",bold:true,color:C.teal},
    {text:"QA: Data integrity tests",bold:true,color:C.orange},
  ],
  checks:[
    "Ctrl+S saves and shows success toast",
    "Auto-save fires after 30s of inactivity",
    "Reload page → layout fully restored",
    "Unsaved changes indicator appears on edit",
    "Browser warns before leaving with unsaved changes",
  ]
},
{
  w:15, title:"Version History System", phase:1, month:4,
  accent:C.blue, bg:C.lBlue,
  tasks:[
    "BE: on every save, write copy to PageVersions table (id, pageId, layoutJson, savedAt, savedBy, autoLabel e.g. 'Auto-save 2:34 PM')",
    "BE: GET /api/pages/{id}/versions — returns last 20 versions (id, label, savedAt, savedBy)",
    "BE: POST /api/pages/{id}/versions/{versionId}/restore — copies version layoutJson back to Pages.LayoutJson",
    "FE: Version History panel (slide-in drawer from right side of builder)",
    "FE: list versions with relative timestamps ('2 hours ago'), click to preview, 'Restore' button",
    "FE: 'Save named version' button → prompt for custom label (e.g. 'Before header redesign')",
    "Test: make 5 saves, open history, restore version 3, verify canvas matches version 3",
  ],
  devFocus:[
    {text:"FE-2: Version history drawer UI",bold:true,color:C.blue},
    {text:"BE-2: PageVersions table + endpoints",bold:true,color:C.green},
  ],
  checks:[
    "Save 3 times → 3 entries in version list",
    "Restore version → canvas reverts correctly",
    "Named version label appears in list",
    "Maximum 20 versions kept (oldest deleted)",
    "Restore shows confirmation dialog first",
  ]
},
{
  w:16, title:"Multi-Page Support & Page Management", phase:1, month:4,
  accent:C.blue, bg:C.lBlue,
  tasks:[
    "BE: Pages CRUD — GET/POST/PUT/DELETE /api/sites/{siteId}/pages; each page has title, slug, order, metaJson",
    "FE: Pages sidebar panel in builder — list all pages of current site, click to switch active page",
    "Add page button → create new page (title + slug prompt)",
    "Reorder pages via drag (sets Order field in DB)",
    "Delete page (with confirmation — cannot delete last page)",
    "Each page has independent layout JSON stored separately",
    "Navbar component: auto-populates links from site pages list (configurable)",
    "Test: create 3-page site (Home, About, Contact), each with different layouts",
  ],
  devFocus:[
    {text:"FE-1: Pages sidebar + page switching",bold:true,color:C.navy},
    {text:"BE-1: Pages CRUD API",bold:true,color:C.teal},
  ],
  checks:[
    "Add 3 pages → all appear in pages list",
    "Switching page → canvas loads that page's layout",
    "Page slug must be unique per site",
    "Deleting page removes its layout from DB",
    "Page order saved correctly after drag-reorder",
  ]
},

// ── MONTH 5 ──────────────────────────────────────────────────────────────────
{
  w:17, title:"Preview Mode", phase:1, month:5,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "Preview button in builder toolbar → opens /preview/:siteId/:pageSlug in new tab",
    "Preview renderer reads layout JSON via GET /api/pages/{id}/layout",
    "Renders components WITHOUT: drag handles, selection borders, delete buttons, properties panel",
    "Apply actual CSS: component styles applied exactly as configured (colors, fonts, margins, padding)",
    "Show viewport switcher in preview toolbar to switch between Desktop/Tablet/Mobile",
    "All form components functional in preview (validation, submit)",
    "Video/Audio/Carousel work in preview",
    "Add 'Edit' button in preview toolbar to return to builder",
    "Test: build page with Header+Hero+Form+Footer, preview matches intended design exactly",
  ],
  devFocus:[
    {text:"FE-1: Preview route + renderer",bold:true,color:C.navy},
    {text:"FE-2: Component render in preview mode",bold:true,color:C.blue},
    {text:"QA: Visual regression tests",bold:true,color:C.orange},
  ],
  checks:[
    "Preview renders all components without edit UI",
    "Viewport switcher changes preview width",
    "Form submits successfully in preview",
    "Video player works in preview",
    "Carousel autoplays in preview",
  ]
},
{
  w:18, title:"Publish System & Live URL Engine", phase:1, month:5,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "BE: Slug validation endpoint: GET /api/sites/check-slug?slug=mysite → {available: true/false}",
    "BE: POST /api/sites/{id}/publish — sets Status='Published', PublishedAt=now, saves PublishedSlug",
    "BE: POST /api/sites/{id}/unpublish — sets Status='Draft'",
    "BE: GET /sites/{slug} public endpoint — reads site Pages, returns JSON for rendering",
    "FE: Publish dialog — slug input with live availability check, custom slug picker, Publish button",
    "FE: Published URL display: 'Your site is live at: https://webcraftpro.com/sites/my-site'",
    "FE: Public Site Renderer — standalone Angular route /sites/:slug → fetches layout → renders site",
    "Configure routing: /sites/* serves public site renderer (no auth required)",
    "Test: publish site → navigate to URL in incognito → site loads perfectly",
  ],
  devFocus:[
    {text:"FE-1: Publish dialog + public renderer",bold:true,color:C.navy},
    {text:"BE-1: Publish API + slug routing",bold:true,color:C.teal},
    {text:"DevOps: Public routing config",bold:true,color:C.purple},
  ],
  checks:[
    "Slug availability check works in real-time",
    "Published site accessible at /sites/{slug}",
    "Incognito browser shows correct site",
    "Unpublish → URL returns 404",
    "Re-publish updates live site immediately",
  ]
},
{
  w:19, title:"Site Settings, SEO & Page Metadata", phase:1, month:5,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "Build Site Settings panel: site name, description, favicon upload, custom CSS injection box, Google Analytics ID field",
    "Build Page SEO tab: page title, meta description (char counter), Open Graph image upload, Open Graph title/description, canonical URL",
    "BE: store site settings in Sites table (settingsJson column), page SEO in Pages.MetaJson",
    "Published site renderer: inject <title>, <meta> tags, <link rel=favicon>, OG tags from stored metadata",
    "Inject custom CSS from site settings into published page <style> tag",
    "Inject Google Analytics script if GA ID configured",
    "Test: set page title → published page shows correct <title> in browser tab",
  ],
  devFocus:[
    {text:"FE-2: Site settings + SEO panel",bold:true,color:C.blue},
    {text:"BE-2: Settings storage + meta injection",bold:true,color:C.green},
  ],
  checks:[
    "Site name appears in published site browser tab",
    "Meta description visible in page source",
    "Favicon shows in browser tab",
    "OG tags present in page source",
    "Custom CSS applied to published site",
  ]
},
{
  w:20, title:"Copy/Paste, Multi-Select, Align Tools", phase:1, month:5,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "Implement component copy (Ctrl+C) and paste (Ctrl+V) — deep clone component config, assign new ID",
    "Implement duplicate button in component context menu (same as copy+paste immediately)",
    "Multi-select: hold Shift and click multiple components → all get selected (blue border on each)",
    "Multi-select: press Delete → delete all selected",
    "Multi-select: drag any selected → move all together",
    "Alignment toolbar (appears when 1+ component selected): Align Left, Center, Right, Top, Middle, Bottom",
    "Distribute evenly: horizontal / vertical (requires 3+ components selected)",
    "Lock component: locked components cannot be selected or moved (lock icon in context menu)",
    "Test: select 4 components, align center, verify their X positions match",
  ],
  devFocus:[
    {text:"FE-1: Multi-select + alignment logic",bold:true,color:C.navy},
    {text:"FE-2: Copy/paste + duplicate",bold:true,color:C.blue},
    {text:"QA: Alignment accuracy tests",bold:true,color:C.orange},
  ],
  checks:[
    "Ctrl+C then Ctrl+V duplicates component",
    "Shift+click selects multiple components",
    "Delete key removes all selected",
    "Align Center aligns all selected to same X",
    "Locked component cannot be accidentally moved",
  ]
},

// ── MONTH 6 ──────────────────────────────────────────────────────────────────
{
  w:21, title:"Template Library — Backend & Data", phase:1, month:6,
  accent:C.orange, bg:C.lOrange,
  tasks:[
    "BE: Templates table CRUD: GET /api/templates (list, filter by category), GET /api/templates/{id}, POST /api/templates (save current layout as template)",
    "Seed database with 10 starter templates: Career Portal, Medical Clinic, College, Portfolio, Restaurant, Blog, Agency, Events, Personal, E-commerce",
    "Each template stores: name, category, description, previewImageUrl, layoutJson (full multi-page layout)",
    "Generate preview screenshots for all 10 templates (can use static images initially)",
    "BE: POST /api/sites/{siteId}/apply-template/{templateId} — copies template layoutJson into site pages",
    "FE: Template Library page at /templates — grid of template cards with preview image, name, category filter tabs",
    "FE: Click template → full preview modal with device switcher → 'Use This Template' button",
    "Test: apply College template to new site → builder opens with pre-built college layout",
  ],
  devFocus:[
    {text:"BE-1: Templates API + seeding",bold:true,color:C.teal},
    {text:"FE-1: Template library page + modal",bold:true,color:C.navy},
    {text:"QA: Template apply regression",bold:true,color:C.orange},
  ],
  checks:[
    "10 templates listed in library",
    "Category filter shows relevant templates",
    "Template preview shows on click",
    "Apply template → builder has pre-built layout",
    "Save current layout as new template works",
  ]
},
{
  w:22, title:"Additional Components — Data Display & Interactive", phase:1, month:6,
  accent:C.orange, bg:C.lOrange,
  tasks:[
    "Build DataTableComponent: columns config array (header, field, sortable toggle), static data array or API URL, client-side sort/filter, pagination (rows per page config)",
    "Build PricingTableComponent: N columns (configurable), plan name, price, feature list, CTA button per plan, highlight 'recommended' column",
    "Build TestimonialsComponent: array of name/role/quote/avatar, layout (grid/carousel), star rating display",
    "Build TeamMembersComponent: array of name/role/photo/bio/social links, grid layout, card style config",
    "Build FAQComponent: accordion of question/answer pairs, single-open or multi-open toggle",
    "Build TimelineComponent: array of date/title/description items, vertical layout, accent color",
    "Build CountdownTimerComponent: target date-time, display (days/hrs/mins/secs), style (flip/flat)",
    "Build SocialShareComponent: share buttons for LinkedIn, Twitter, Facebook, WhatsApp, copyLink",
    "Register all new components in ComponentRegistry",
  ],
  devFocus:[
    {text:"FE-2: All 8 display components",bold:true,color:C.blue},
    {text:"FE-1: DataTable filtering/sort logic",bold:true,color:C.navy},
    {text:"QA: Component snapshot tests",bold:true,color:C.orange},
  ],
  checks:[
    "DataTable sorts when column header clicked",
    "Pricing table highlights recommended column",
    "FAQ accordion opens/closes",
    "Timeline renders in vertical order",
    "Countdown timer counts down to target date",
  ]
},
{
  w:23, title:"Performance, Accessibility & QA Sprint", phase:1, month:6,
  accent:C.orange, bg:C.lOrange,
  tasks:[
    "Run Angular Lighthouse audit — target score 85+ for builder, 95+ for published sites",
    "Implement lazy loading for all builder components (loadComponent in routes)",
    "Add virtual scrolling in Left Panel component list (CDK VirtualScrollViewport)",
    "Run axe-core accessibility audit on builder UI — fix all WCAG AA violations",
    "Add ARIA labels to all interactive elements (drag handles, toolbars, panels)",
    "Ensure keyboard navigation: Tab through panels, Enter to drop component, Escape to deselect",
    "Full QA test pass: test every component type, drag, drop, configure, save, preview, publish",
    "Fix all P1 + P2 bugs found in QA pass",
    "Add error boundaries in Angular (ErrorHandler) — gracefully handle component render errors",
    "Load test: simulate 50 concurrent saves using k6 or Artillery",
  ],
  devFocus:[
    {text:"All: QA + bug fixing sprint",bold:true,color:C.red},
    {text:"FE-1: Performance + lazy loading",bold:true,color:C.navy},
    {text:"QA: Full regression + a11y audit",bold:true,color:C.orange},
    {text:"DevOps: Load testing",bold:true,color:C.purple},
  ],
  checks:[
    "Lighthouse builder score ≥ 85",
    "Published site Lighthouse score ≥ 95",
    "Zero WCAG AA violations in axe audit",
    "All P1 bugs resolved",
    "50 concurrent saves → no errors",
  ]
},
{
  w:24, title:"Beta Launch — Deploy to Staging & User Testing", phase:1, month:6,
  accent:C.orange, bg:C.lOrange,
  tasks:[
    "DevOps: Provision staging environment on Azure/AWS (App Service / ECS + RDS PostgreSQL + ElastiCache Redis + Blob Storage)",
    "Configure DNS: staging.webcraftpro.com → staging API + FE",
    "Deploy full stack to staging via GitHub Actions CD pipeline",
    "Smoke test all critical flows on staging: register, login, create site, build, preview, publish, view live URL",
    "Invite 10–20 beta users — collect structured feedback form (NPS, bug reports, feature requests)",
    "Set up error monitoring: Azure Application Insights or Sentry (capture all JS errors + .NET exceptions)",
    "Set up uptime monitoring: ping check every 5 min, alert on downtime",
    "Create Phase 1 retrospective doc — what went well, what to improve, backlog for Phase 2",
    "Sprint planning: break Phase 2 into 2-week sprints, assign to team",
  ],
  devFocus:[
    {text:"DevOps: Staging infra + deployment",bold:true,color:C.purple},
    {text:"All: Smoke testing + bug fixes",bold:true,color:C.red},
    {text:"PM: Beta user coordination",bold:true,color:C.gray},
  ],
  checks:[
    "Staging URL accessible and functional",
    "CD pipeline deploys on merge to main",
    "10+ beta users signed up",
    "Sentry capturing real errors",
    "Phase 1 retro document written",
  ]
},

// ── PHASE 2 ──────────────────────────────────────────────────────────────────
{
  w:25, title:"Phase 2 Kickoff — Advanced Grid & Resize System", phase:2, month:7,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Upgrade drag-drop from simple list to full 2D free-position grid (pixel-perfect x/y + w/h per component)",
    "Add resize handles on all 8 anchor points (corners + edges) of selected component",
    "Implement snap-to-grid lines (show guide lines when dragging near alignment with other components)",
    "Add ruler/guide lines: click ruler → drag guide line onto canvas for manual alignment",
    "Component z-index control: 'Bring Forward', 'Send Back', 'Bring to Front', 'Send to Back' buttons",
    "Layer panel: list all components in z-order, click to select, drag to reorder z-index",
    "Store x, y, width, height in component config for free-position mode",
    "Toggle between 'Free Layout' and 'Flow Layout' (document flow) per page",
  ],
  devFocus:[
    {text:"FE-1: 2D grid + resize handles",bold:true,color:C.navy},
    {text:"FE-2: Layer panel + z-index",bold:true,color:C.blue},
  ],
  checks:[
    "Components draggable to any x/y position",
    "Resize handles on all 8 points",
    "Snap guides appear when aligning",
    "Layer panel updates on z-index change",
    "Toggling layout mode saves correctly",
  ]
},
{
  w:26, title:"Advanced Data Table & Dynamic Data Binding", phase:2, month:7,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Upgrade DataTableComponent: server-side pagination (API URL config), column filter dropdowns, inline row edit mode, row selection checkboxes, bulk actions bar",
    "Add export: 'Export CSV' and 'Export Excel' buttons (use SheetJS on FE)",
    "Add column visibility toggle (show/hide columns) — persisted in component config",
    "Dynamic Data Source: components can bind to external REST API — configure URL, HTTP method, auth header, JSON path to array",
    "DataBindingService: on preview/publish, fetch from configured API, inject data into component",
    "Build DataTable column type renderers: text, number, date, badge (colored by value), link, image thumbnail, action buttons",
    "Test: DataTable bound to public REST API (jsonplaceholder.typicode.com/posts) — shows live data",
  ],
  devFocus:[
    {text:"FE-1: DataTable advanced features",bold:true,color:C.navy},
    {text:"FE-2: Dynamic data binding system",bold:true,color:C.blue},
    {text:"QA: Data binding edge cases",bold:true,color:C.orange},
  ],
  checks:[
    "Server-side pagination works with API URL",
    "Column filter narrows results",
    "Export CSV downloads correct data",
    "Dynamic data source fetches and renders API data",
    "Inline row edit saves changes",
  ]
},
{
  w:27, title:"Advanced Carousel + Animation System", phase:2, month:7,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Upgrade CarouselComponent: multi-slide visible (1/2/3 per view config), thumbnail navigation strip, fade + slide + zoom transition effects, touch swipe on mobile",
    "Add Scroll Animation to any component: on-scroll trigger, animation types (fade-in, slide-up, slide-left, zoom-in, bounce), delay config, duration config",
    "Build AnimationService: IntersectionObserver watches components, applies CSS animation class when in viewport",
    "Build HoverEffectProperties in properties panel: hover background color, hover border, hover shadow, hover scale, transition duration",
    "Build ParallaxSection: background image moves at different speed to scroll (CSS transform)",
    "Build StickyComponent wrapper: makes any component sticky on scroll (header, CTA bar)",
    "Test: page with parallax hero + scroll-animated cards — verify on published site",
  ],
  devFocus:[
    {text:"FE-2: Carousel + animation system",bold:true,color:C.blue},
    {text:"FE-1: IntersectionObserver service",bold:true,color:C.navy},
  ],
  checks:[
    "Multi-slide carousel shows 3 slides at once",
    "Touch swipe changes slide on mobile preview",
    "Scroll animation triggers when element enters viewport",
    "Hover effects apply in preview/published site",
    "Parallax background scrolls correctly",
  ]
},
{
  w:28, title:"Kanban, Calendar & Advanced Charts", phase:2, month:7,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Build KanbanBoardComponent: configurable columns (name + color), cards (title/description/assignee/due date), drag cards between columns, add/remove cards in preview",
    "Build CalendarViewComponent: monthly grid, events array config (title/date/color), click event → popup with details",
    "Upgrade ChartComponent: add Area chart, Scatter chart, Mixed (bar+line), chart legend config, axis labels, data labels on bars",
    "Build RadarChartComponent (skills/comparison display)",
    "Build FunnelChartComponent (sales/conversion display)",
    "All charts: responsive resize, animation on load, export as PNG button",
    "Connect charts to dynamic data binding (same API URL system as DataTable)",
  ],
  devFocus:[
    {text:"FE-2: Kanban + Calendar + Charts",bold:true,color:C.blue},
    {text:"FE-1: Chart data binding",bold:true,color:C.navy},
  ],
  checks:[
    "Kanban cards drag between columns",
    "Calendar shows events on correct dates",
    "Area chart renders from dynamic API data",
    "Chart exports as PNG",
    "Radar chart renders 6-axis data",
  ]
},

// ── MONTH 8 ──────────────────────────────────────────────────────────────────
{
  w:29, title:"Custom Domain System — Backend", phase:2, month:8,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "BE: POST /api/sites/{id}/domain — save custom domain to Sites.CustomDomain field",
    "BE: Domain verification: check DNS CNAME record pointing to our platform IP (using DNS lookup library)",
    "BE: Domain status: Pending / Verified / SSL Pending / Active",
    "Integrate Certbot / Let's Encrypt API to auto-provision SSL certificate for verified domains",
    "BE: Nginx/Reverse proxy config auto-generation on domain verification — serve site at custom domain",
    "BE: Wildcard subdomain: {username}.webcraftpro.com — route to user's primary site",
    "Create admin dashboard endpoint for domain management (internal use)",
    "Write integration tests for domain verification flow",
  ],
  devFocus:[
    {text:"BE-1: Custom domain API",bold:true,color:C.teal},
    {text:"DevOps: Nginx config + Certbot",bold:true,color:C.purple},
    {text:"BE-2: SSL provisioning automation",bold:true,color:C.green},
  ],
  checks:[
    "Save custom domain → stored in DB",
    "DNS CNAME check detects correct record",
    "SSL cert auto-provisioned after CNAME verified",
    "Custom domain serves the site correctly",
    "Subdomain routing works for test user",
  ]
},
{
  w:30, title:"Custom Domain System — Frontend & SEO Tools", phase:2, month:8,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "FE: Site Settings → 'Custom Domain' tab: domain input field, CNAME instructions display, verification status badge, SSL status badge",
    "FE: Step-by-step DNS setup guide (expandable in UI): 'Copy this CNAME value → go to your DNS provider → add CNAME record → click Verify'",
    "FE: Domain verification polling: every 30s check status → update badge",
    "Build SEO Tools panel (per-page): keyword density checker, readability score, missing meta warnings, image alt text checker",
    "Build sitemap.xml auto-generation: on publish, generate XML with all published pages + lastmod dates",
    "Build robots.txt configurator: allow/disallow paths, custom rules",
    "301 Redirect manager: add redirect rules (from slug → to URL) with HTTP status selector",
  ],
  devFocus:[
    {text:"FE-1: Custom domain UI + polling",bold:true,color:C.navy},
    {text:"FE-2: SEO tools panel",bold:true,color:C.blue},
    {text:"BE-2: Sitemap + robots generation",bold:true,color:C.green},
  ],
  checks:[
    "CNAME instructions clearly displayed",
    "Verification badge updates without page refresh",
    "SEO warnings appear for missing meta description",
    "sitemap.xml accessible at /sitemap.xml on published site",
    "301 redirect sends correct HTTP status",
  ]
},
{
  w:31, title:"Password Protection, Privacy & Advanced Publishing", phase:2, month:8,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "BE: Site-level password protection: store hashed password, on public access check cookie → show password gate page if no valid session",
    "FE: Page Settings → 'Password Protect' toggle + password field",
    "BE: Scheduled publish: set a future datetime → job publishes site at that time (use Hangfire / Quartz.NET)",
    "FE: Publish dialog → 'Schedule for later' option with datetime picker",
    "BE: Staging URL separate from published URL: /preview/{siteId} for sharing draft with client before publishing",
    "Add 'Share Preview' button → generate time-limited shareable preview link (JWT expiry 24h)",
    "Build Publish History log: list of all publish events (timestamp, published by, slug, changes summary)",
    "Test: password-protect site → browse URL → password gate appears → enter correct password → site loads",
  ],
  devFocus:[
    {text:"BE-1: Password protection + scheduled publish",bold:true,color:C.teal},
    {text:"FE-2: Schedule UI + share preview link",bold:true,color:C.blue},
    {text:"DevOps: Hangfire job scheduler setup",bold:true,color:C.purple},
  ],
  checks:[
    "Password-protected URL shows gate without correct password",
    "Scheduled publish fires within 1 min of target time",
    "Share preview link works for 24h then expires",
    "Publish history shows all past publishes",
    "Staging URL accessible without affecting live site",
  ]
},
{
  w:32, title:"Performance Hardening & Caching Layer", phase:2, month:8,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "Implement Redis caching for published layout JSON (cache key: siteSlug:pageSlug, TTL 5 min) — cache invalidated on re-publish",
    "Add CDN integration: on publish, push pre-rendered HTML to CDN edge nodes (Azure CDN / CloudFront)",
    "FE: Implement Angular Service Worker (PWA) for builder — cache static assets, offline capability fallback",
    "BE: Add database connection pooling config (max 100 connections, idle timeout)",
    "BE: Add API response compression (Brotli + Gzip) for all endpoints",
    "BE: Add HTTP/2 support in .NET Kestrel config",
    "FE: Bundle analysis — ng build --stats-json → webpack-bundle-analyzer → identify and fix large dependencies",
    "Target: published site Time-to-First-Byte < 200ms, Largest Contentful Paint < 1.5s",
  ],
  devFocus:[
    {text:"BE-2: Redis caching + CDN push",bold:true,color:C.green},
    {text:"FE-1: Service Worker + bundle optimization",bold:true,color:C.navy},
    {text:"DevOps: CDN configuration",bold:true,color:C.purple},
  ],
  checks:[
    "Second visit to published site serves from CDN",
    "Cache invalidates immediately on re-publish",
    "Bundle size < 500KB initial load",
    "Published site TTFB < 200ms",
    "API responses compressed (check Content-Encoding header)",
  ]
},

// ── MONTH 9 ──────────────────────────────────────────────────────────────────
{
  w:33, title:"Real-Time Collaboration — SignalR Setup", phase:2, month:9,
  accent:C.purple, bg:C.lPurple,
  tasks:[
    "BE: Add SignalR Hub (BuilderHub) — groups by siteId",
    "BE: On client connect → join group 'site-{siteId}', broadcast presence event",
    "BE: Hub methods: SendCursorPosition(x, y), SendLayoutChange(componentId, change), SendUserJoined/Left",
    "FE: Install @microsoft/signalr, create CollaborationService",
    "FE: CollaborationService.connect(siteId) — establishes WebSocket, handles reconnection",
    "FE: Show collaborator avatars in builder top bar (who's online on this site)",
    "FE: Broadcast cursor position on mousemove (throttled 100ms) — render remote cursors with collaborator name label",
    "Test: two browsers open same builder → see each other's cursors move in real-time",
  ],
  devFocus:[
    {text:"BE-1: SignalR Hub + groups",bold:true,color:C.teal},
    {text:"FE-1: CollaborationService + cursors",bold:true,color:C.navy},
  ],
  checks:[
    "Two users connect → both see collaborator avatars",
    "Cursor moves in one browser → appears in other",
    "Cursor shows collaborator name label",
    "Disconnection removes cursor and avatar",
    "Reconnects automatically after network drop",
  ]
},
{
  w:34, title:"Real-Time Layout Sync & Conflict Handling", phase:2, month:9,
  accent:C.purple, bg:C.lPurple,
  tasks:[
    "FE: On any layout change, broadcast via SignalR: SendLayoutChange({componentId, changeType, newConfig})",
    "FE: Receive layout changes from other collaborators → apply to local BuilderStateService without triggering re-broadcast (prevent loops)",
    "Implement Operational Transform (simplified): last-write-wins + merge notification toast",
    "FE: Conflict notification: 'Sarah just updated the Header — your changes may have been overwritten. Undo?'",
    "Activity log panel: real-time list of 'John added Hero Banner', 'Alice changed button color', etc.",
    "Role-based: Viewers cannot broadcast changes (read-only SignalR connection)",
    "Test: User A drags new component, User B simultaneously changes header color — both changes apply",
  ],
  devFocus:[
    {text:"FE-1: Layout sync + conflict handling",bold:true,color:C.navy},
    {text:"FE-2: Activity log panel",bold:true,color:C.blue},
    {text:"BE-1: SignalR broadcast logic",bold:true,color:C.teal},
  ],
  checks:[
    "Drop component → appears in collaborator's browser within 200ms",
    "Conflict toast appears when changes overlap",
    "Activity log shows real-time actions",
    "Viewer cannot modify canvas (read-only)",
    "3 simultaneous users → no race condition crashes",
  ]
},
{
  w:35, title:"Comments System & Team Roles", phase:2, month:9,
  accent:C.purple, bg:C.lPurple,
  tasks:[
    "FE: Comment mode toggle in toolbar — when active, click any component → open comment thread sidebar",
    "FE: Comment bubble icon appears on components that have unresolved comments",
    "BE: Comments table: id, siteId, componentId, pageId, author, text, createdAt, resolved, parentId",
    "BE: CRUD for comments: POST, GET, PUT (edit/resolve), DELETE",
    "FE: Comment thread UI: list of comments, reply input, '@mention' autocomplete for collaborators, 'Resolve' button",
    "Resolve comment → bubble disappears, thread marked resolved (can view in 'Resolved' filter)",
    "BE: Collaborators table: siteId, userId, role (Owner/Editor/Viewer), invite system (send email invite link)",
    "FE: Site Settings → Team tab: invite by email, see collaborator list, change roles, remove collaborators",
  ],
  devFocus:[
    {text:"FE-2: Comment UI + thread sidebar",bold:true,color:C.blue},
    {text:"BE-2: Comments + Collaborators API",bold:true,color:C.green},
    {text:"FE-1: Team management panel",bold:true,color:C.navy},
  ],
  checks:[
    "Click component in comment mode → thread opens",
    "Comment bubble visible on commented components",
    "Reply to comment in thread",
    "Resolve comment → bubble disappears",
    "Invite via email → invitee gets link → accepts → appears in team list",
  ]
},
{
  w:36, title:"Mobile Responsiveness QA & Cross-Browser Testing", phase:2, month:9,
  accent:C.purple, bg:C.lPurple,
  tasks:[
    "Run Cypress E2E tests on Chrome, Firefox, Edge, Safari (BrowserStack or Playwright)",
    "Test entire builder flow on each browser: build, save, preview, publish",
    "Fix all browser-specific CSS issues (flexbox gaps, grid support, Safari date-input styling)",
    "Test published sites on real mobile devices (iOS Safari, Android Chrome)",
    "Fix touch interactions: drag-drop gesture conflicts with scroll on mobile builder",
    "Run WebPageTest from 3 geographic regions — verify CDN serves correctly in each",
    "Security audit: run OWASP ZAP scan on API endpoints — fix SQL injection, XSS, CSRF vulnerabilities",
    "Update dependencies: npm audit fix, dotnet outdated update",
  ],
  devFocus:[
    {text:"QA: Cross-browser + mobile testing",bold:true,color:C.orange},
    {text:"FE-1: Browser CSS fixes",bold:true,color:C.navy},
    {text:"DevOps: Security scan + CDN region testing",bold:true,color:C.purple},
  ],
  checks:[
    "All Cypress tests pass on 4 browsers",
    "Published site renders correctly on iOS Safari",
    "OWASP ZAP shows zero high-severity issues",
    "CDN serves from correct region",
    "npm audit shows zero critical vulnerabilities",
  ]
},

// ── MONTH 10 ──────────────────────────────────────────────────────────────────
{
  w:37, title:"AI Content Generator Integration", phase:2, month:10,
  accent:C.navy, bg:C.lBlue,
  tasks:[
    "BE: POST /api/ai/generate-text — proxy to OpenAI GPT-4 API with system prompt for web content",
    "FE: 'AI Write' button in Text/Heading/Paragraph component properties panel",
    "Click 'AI Write' → dialog opens: describe what content to generate (placeholder: 'Write a hero headline for a dental clinic website')",
    "User submits prompt → spinner → AI response shown in text area → 'Use This' or 'Regenerate'",
    "Implement per-user AI call quota (stored in Redis): Free: 10/month, Pro: 100/month, Business: unlimited",
    "Show quota remaining indicator in AI dialog",
    "BE: POST /api/ai/improve-text — rewrite existing text with tone selector (professional/friendly/bold/minimal)",
    "Add 'Improve' button to existing text components → select tone → AI rewrites in-place",
  ],
  devFocus:[
    {text:"BE-2: OpenAI API proxy + quota",bold:true,color:C.green},
    {text:"FE-2: AI Write dialog + Improve button",bold:true,color:C.blue},
  ],
  checks:[
    "AI Write button appears in text component properties",
    "Prompt → AI returns content within 5 seconds",
    "'Use This' inserts content into component",
    "10th call for Free user → quota warning",
    "Improve with 'Professional' tone changes writing style",
  ]
},
{
  w:38, title:"AI Layout Suggester & Color AI", phase:2, month:10,
  accent:C.navy, bg:C.lBlue,
  tasks:[
    "BE: POST /api/ai/suggest-layout — user describes site purpose → AI returns JSON layout suggestion (component list with rough config)",
    "FE: 'Start with AI' option on Create New Site → text area: 'Describe your website' → AI suggests layout → preview → 'Apply Layout' or 'Edit'",
    "BE: POST /api/ai/generate-palette — user inputs brand description or uploads logo → returns 5-color palette (primary, secondary, accent, bg, text)",
    "FE: Color palette generator in Site Theme settings → show AI-suggested swatches → apply to all components globally",
    "BE: POST /api/ai/seo-analyze — send page content/title/meta → returns SEO score + specific improvement suggestions",
    "FE: SEO panel → 'Analyze with AI' button → results with priority-sorted recommendations",
    "Test: describe 'medical clinic website' → AI layout has Header, Hero with appointment CTA, Services grid, Doctor profiles, Contact form, Footer",
  ],
  devFocus:[
    {text:"BE-1: AI layout + palette + SEO endpoints",bold:true,color:C.teal},
    {text:"FE-1: 'Start with AI' flow + palette UI",bold:true,color:C.navy},
  ],
  checks:[
    "AI layout suggestion returns in under 10s",
    "Suggested layout applies to builder canvas",
    "Color palette applied globally to all components",
    "SEO analysis returns score + actionable suggestions",
    "AI image alt text suggestions generated for img components",
  ]
},
{
  w:39, title:"AI Image Generation & Smart Suggestions", phase:2, month:10,
  accent:C.navy, bg:C.lBlue,
  tasks:[
    "BE: POST /api/ai/generate-image — proxy to DALL-E 3 or Stable Diffusion API, return CDN URL",
    "FE: Image component properties → 'Generate with AI' button → prompt input → generated image preview → 'Use' button",
    "Build SmartSuggestionService: after user drops a component, analyze context → suggest related components",
    "Example: drop Hero Banner → toast 'Tip: Add a CTA Button below your hero?' with 'Add it' button",
    "Example: drop Login Form → 'Want to add a Forgot Password link?' quick action",
    "Track suggestion acceptance rate (analytics for improving recommendations)",
    "Add AI-powered accessibility checker: POST /api/ai/check-a11y → returns specific fix suggestions for WCAG issues",
    "FE: Accessibility panel → 'Check with AI' → list issues with one-click auto-fix where possible",
  ],
  devFocus:[
    {text:"BE-2: DALL-E proxy + suggestion analytics",bold:true,color:C.green},
    {text:"FE-2: Image gen UI + smart suggestions",bold:true,color:C.blue},
  ],
  checks:[
    "AI generates image from text prompt within 15s",
    "Generated image appears in Media Manager",
    "Smart suggestion toast appears after Hero Banner drop",
    "Clicking 'Add it' drops suggested component",
    "Accessibility checker returns specific line-by-line issues",
  ]
},
{
  w:40, title:"Subscription Plans & Billing (Stripe)", phase:2, month:10,
  accent:C.navy, bg:C.lBlue,
  tasks:[
    "Define plans in Stripe: Free (3 sites, 10 AI calls/mo, no custom domain), Pro ($19/mo, 20 sites, 100 AI calls, 1 custom domain), Business ($49/mo, unlimited)",
    "BE: Stripe webhook handler: checkout.session.completed → upgrade user plan; customer.subscription.deleted → downgrade",
    "BE: POST /api/billing/create-checkout — creates Stripe Checkout session, returns URL",
    "FE: Pricing page at /pricing — three plan cards with feature comparison, 'Upgrade' buttons",
    "FE: Billing settings page: current plan, next billing date, cancel subscription, download invoices",
    "Enforce limits: Free user with 3 sites → 'Create Site' disabled + upgrade prompt on 4th attempt",
    "Test full Stripe test mode: subscribe, upgrade, cancel flow",
  ],
  devFocus:[
    {text:"BE-1: Stripe integration + webhooks",bold:true,color:C.teal},
    {text:"FE-1: Pricing page + billing settings",bold:true,color:C.navy},
  ],
  checks:[
    "Stripe test checkout completes successfully",
    "Webhook upgrades user plan in DB",
    "Free user blocked from creating 4th site",
    "Pro user can add custom domain",
    "Cancel subscription downgrades plan on period end",
  ]
},

// ── MONTH 11 ──────────────────────────────────────────────────────────────────
{
  w:41, title:"E-commerce — Product & Cart Components", phase:2, month:11,
  accent:C.orange, bg:C.lOrange,
  tasks:[
    "Build ProductGridComponent: image, name, price, 'Add to Cart' button, out-of-stock badge, sale price with strikethrough",
    "Build ProductDetailComponent: image gallery, title, description, price, quantity selector, 'Add to Cart', tabbed description/specs/reviews",
    "Build ShoppingCartWidget: slide-in drawer, list of cart items (image, name, price, quantity +/-, remove), subtotal, 'Checkout' button",
    "CartService (Angular): add/remove/update items, persist in localStorage, cart item count badge on nav",
    "Build ProductFilterSidebarComponent: filter by category (checkboxes), price range (slider), rating (stars), sort dropdown",
    "Build CouponCodeComponent: text input + 'Apply' button, validate via API, show discount applied",
    "BE: Products API (for dynamic product data): GET /api/products, POST, PUT, DELETE (for users building shop sites)",
  ],
  devFocus:[
    {text:"FE-2: ProductGrid + ProductDetail + Cart",bold:true,color:C.blue},
    {text:"FE-1: CartService + filter sidebar",bold:true,color:C.navy},
    {text:"BE-2: Products API",bold:true,color:C.green},
  ],
  checks:[
    "Product grid renders with images + price",
    "Add to Cart → item appears in cart drawer",
    "Cart persists after page refresh",
    "Quantity +/- updates cart total",
    "Coupon code applies discount to subtotal",
  ]
},
{
  w:42, title:"E-commerce — Checkout & Payment", phase:2, month:11,
  accent:C.orange, bg:C.lOrange,
  tasks:[
    "Build CheckoutFormComponent: multi-step stepper (1. Contact → 2. Shipping → 3. Payment → 4. Confirmation)",
    "Step 1: Name, email, phone — validated",
    "Step 2: Address, city, country, postcode, shipping method selector (with price)",
    "Step 3: Stripe Elements payment form (card number, expiry, CVC) embedded securely",
    "Step 4: Order confirmation number, summary, 'Continue Shopping' button",
    "BE: POST /api/orders/create-payment-intent (Stripe) → returns client secret",
    "BE: Stripe webhook: payment_intent.succeeded → create Order record, send confirmation email",
    "BE: Orders table: id, userId, items JSON, total, status, stripePaymentId, shippingAddress",
    "Build OrderConfirmationEmailTemplate (HTML) sent via SendGrid on successful order",
  ],
  devFocus:[
    {text:"FE-1: Multi-step checkout flow",bold:true,color:C.navy},
    {text:"BE-1: Stripe payment intent + orders",bold:true,color:C.teal},
    {text:"QA: Full checkout E2E test",bold:true,color:C.orange},
  ],
  checks:[
    "Checkout stepper moves through all 4 steps",
    "Stripe test card 4242... completes payment",
    "Order created in DB after payment",
    "Confirmation email received",
    "Failed payment shows error, stays on step 3",
  ]
},
{
  w:43, title:"Advanced Form Logic & Webhooks", phase:2, month:11,
  accent:C.orange, bg:C.lOrange,
  tasks:[
    "Conditional Form Logic: show/hide field based on another field's value (e.g., show 'Company Name' only if 'Are you a business?' = Yes)",
    "FE: Conditional rules builder in form container properties panel: IF [field] [operator] [value] THEN [show/hide] [other field]",
    "Multi-step Form Wizard: form container can be split into steps with Next/Back navigation and progress bar",
    "Form Data Dashboard: in builder Settings → Form Submissions view — table of all submissions, filter by date, view full entry in modal, delete",
    "BE: GET /api/forms/{formId}/submissions — paginated, filterable",
    "FE: Export submissions as CSV button",
    "BE: Webhooks: POST /api/forms/{formId}/webhook-config — store Zapier/Make.com/custom URL, secret",
    "BE: On form submit → POST to webhook URL with submission data + HMAC signature",
    "Test: Zapier zap fires when form submitted on published site",
  ],
  devFocus:[
    {text:"FE-2: Conditional logic UI + multi-step",bold:true,color:C.blue},
    {text:"BE-2: Form submissions dashboard + webhooks",bold:true,color:C.green},
    {text:"FE-1: Submissions dashboard UI",bold:true,color:C.navy},
  ],
  checks:[
    "Conditional field shows/hides correctly in preview",
    "Multi-step form shows progress bar",
    "Submissions visible in dashboard within 5s of submit",
    "CSV export downloads correct data",
    "Webhook fires to configured URL on submission",
  ]
},
{
  w:44, title:"Member Auth Components & Protected Pages", phase:2, month:11,
  accent:C.orange, bg:C.lOrange,
  tasks:[
    "Build SiteLoginFormComponent: for published site visitors — email/password, social login (Google OAuth), remember me",
    "Build SiteRegisterFormComponent: for published site visitors — creates site-specific user account",
    "BE: Site Visitors Auth: separate from builder auth — POST /api/sites/{siteId}/auth/register, /login → returns visitor JWT",
    "Build MembersOnlySection: wrapper component → in preview/published, check visitor JWT → show content or redirect to site login",
    "Build UserProfileCardComponent (for published sites): shows logged-in visitor name, avatar, 'Logout' button",
    "FE: Page Access Rules in Page Settings: Public / Members Only / Password Protected",
    "Test: create members-only page → browse as non-logged-in visitor → redirect to site login",
  ],
  devFocus:[
    {text:"BE-1: Visitor auth system (site-scoped)",bold:true,color:C.teal},
    {text:"FE-2: Site Login/Register components",bold:true,color:C.blue},
    {text:"FE-1: MembersOnly wrapper + page access rules",bold:true,color:C.navy},
  ],
  checks:[
    "Visitor registers account on published site",
    "Members-only page redirects non-logged-in visitor",
    "Google OAuth login works on published site",
    "Visitor session persists across pages",
    "Logout clears visitor session",
  ]
},

// ── MONTH 12 ──────────────────────────────────────────────────────────────────
{
  w:45, title:"Analytics Dashboard — Backend", phase:2, month:12,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "BE: Analytics tracking endpoint: POST /api/analytics/track — receive pageview events (siteId, pageSlug, visitorId, referrer, userAgent, country)",
    "BE: AnalyticsEvents table: store all events with timestamp",
    "Visitor fingerprinting (privacy-safe): hash of IP + UserAgent for unique visitor count",
    "BE: Analytics aggregation queries: total views, unique visitors, bounce rate, top pages, device breakdown, country map, referrer sources",
    "BE: GET /api/analytics/{siteId}/summary?from=&to= — returns aggregated stats for date range",
    "FE: Inject analytics tracking script into ALL published sites automatically (self-hosted, no external tracker)",
    "Cron job: aggregate hourly stats into summary table for faster dashboard queries",
  ],
  devFocus:[
    {text:"BE-1: Analytics API + aggregation",bold:true,color:C.teal},
    {text:"BE-2: Cron jobs + summary table",bold:true,color:C.green},
    {text:"DevOps: Analytics DB indexing",bold:true,color:C.purple},
  ],
  checks:[
    "Pageview tracked when published site visited",
    "Unique visitor counted once per 24h per fingerprint",
    "Top pages query returns sorted results",
    "Date range filter returns correct subset",
    "Hourly cron runs without errors",
  ]
},
{
  w:46, title:"Analytics Dashboard — Frontend", phase:2, month:12,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "FE: Analytics dashboard route /dashboard/analytics/:siteId",
    "Date range picker (last 7d, 30d, 90d, custom)",
    "KPI cards: Total Visitors, Unique Visitors, Page Views, Avg. Session Duration, Bounce Rate (with % change vs previous period)",
    "Line chart: daily visitors over date range",
    "Bar chart: top 10 pages by views",
    "Donut chart: device breakdown (Desktop/Mobile/Tablet)",
    "World map: visitor countries (use D3 choropleth or chart.js geo)",
    "Referrer sources table: Direct, Google, Social, Other",
    "Real-time visitors counter (WebSocket — SignalR): 'X people on your site right now'",
  ],
  devFocus:[
    {text:"FE-1: Analytics dashboard + charts",bold:true,color:C.navy},
    {text:"FE-2: World map + real-time counter",bold:true,color:C.blue},
  ],
  checks:[
    "All KPI cards show correct numbers",
    "Line chart matches raw data in DB",
    "Device donut matches user-agent distribution",
    "World map highlights countries with visitors",
    "Real-time counter updates without page refresh",
  ]
},
{
  w:47, title:"Template Marketplace", phase:2, month:12,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "BE: Marketplace tables: MarketplaceTemplates (extends Templates with: submittedBy, approvedAt, price, downloads, rating)",
    "BE: Template submission flow: POST /api/marketplace/submit — sends for admin review",
    "BE: Admin review API: approve/reject with reason",
    "FE: Marketplace page at /marketplace — grid with filters: Free/Paid, category, rating sort, search",
    "FE: Template detail page: full preview, screenshots, description, author, price, download count, reviews",
    "FE: One-click purchase (free or Stripe payment) → template added to user's library",
    "FE: 'Submit My Template' flow: preview, description, category, pricing, submit for review",
    "FE: Creator earnings dashboard (for paid template authors): downloads, revenue, payout history",
  ],
  devFocus:[
    {text:"FE-1: Marketplace UI + detail page",bold:true,color:C.navy},
    {text:"BE-1: Marketplace API + review flow",bold:true,color:C.teal},
    {text:"FE-2: Submit template + creator dashboard",bold:true,color:C.blue},
  ],
  checks:[
    "50+ templates visible in marketplace",
    "Search returns relevant results",
    "Free template download adds to user library immediately",
    "Template submission enters review queue",
    "Approved template appears in marketplace",
  ]
},
{
  w:48, title:"Mobile App — React Native Shell & Core Screens", phase:2, month:12,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "Initialize React Native (Expo) project: webcraftpro-mobile",
    "Implement mobile auth: login screen, biometric unlock (Face ID / fingerprint)",
    "Bottom tab navigator: Dashboard, Analytics, Forms, Notifications, Profile",
    "Dashboard tab: list of user's sites (name, status, last published), pull-to-refresh",
    "Site detail screen: quick stats (views today, visitors), Published/Draft toggle, 'Open in browser' link",
    "Analytics tab: KPI cards + sparkline charts (victory-native)",
    "Forms tab: list of form submissions per site, tap to view full entry",
    "Push notifications: new form submission, site published, collaborator joined",
    "Submit to TestFlight (iOS) and Google Play Internal Testing",
  ],
  devFocus:[
    {text:"FE-1: React Native + Expo setup",bold:true,color:C.navy},
    {text:"FE-2: All 5 screens + navigation",bold:true,color:C.blue},
    {text:"DevOps: TestFlight + Play Store upload",bold:true,color:C.purple},
  ],
  checks:[
    "App runs on iOS and Android simulators",
    "Login with existing account works",
    "Sites list shows all user's sites",
    "Analytics numbers match web dashboard",
    "Push notification received on new form submission",
  ]
},
{
  w:49, title:"Integrations — Zapier, Make.com, API Access", phase:2, month:12,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "Publish official Zapier integration app: triggers (New Form Submission, Site Published), actions (Create Page, Update Site Setting)",
    "Publish Make.com (Integromat) module with same triggers/actions",
    "BE: API Key management: POST /api/apikeys → generate key with name + scopes; list/revoke keys",
    "FE: Settings → API Access tab: generate key, copy key, list keys, revoke",
    "Full public REST API documentation at /api/docs (Swagger UI) with authentication guide and code examples",
    "Rate limiting per API key: 1000 req/hr for Pro, 5000 req/hr for Business",
    "Webhooks general system: any site event can trigger custom webhook (not just forms)",
    "Test Zapier: new form submission on published site → data appears in Google Sheets via Zap",
  ],
  devFocus:[
    {text:"BE-1: API key management + rate limiting",bold:true,color:C.teal},
    {text:"DevOps: Zapier + Make.com app publishing",bold:true,color:C.purple},
    {text:"FE-1: API Access settings page",bold:true,color:C.navy},
  ],
  checks:[
    "API key generated and usable to call API",
    "Revoked key returns 401",
    "Zapier trigger fires on new form submission",
    "Make.com module creates a new page via action",
    "Rate limit returns 429 when exceeded",
  ]
},
{
  w:50, title:"Final QA, Security Audit & Production Hardening", phase:2, month:12,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Full end-to-end QA test of all 52-week features — run complete regression suite",
    "Penetration testing: SQL injection, XSS, CSRF, IDOR, brute force on auth endpoints",
    "Rate limiting on all public endpoints: 100 req/min per IP",
    "Implement GDPR compliance: cookie consent banner on published sites, data export (download all my data), account deletion (GDPR right to erasure)",
    "Database backup automation: daily PostgreSQL dump to encrypted S3 bucket, 30-day retention",
    "Disaster recovery test: restore from backup, verify data integrity",
    "Load test production (Azure AKS / ECS): simulate 1000 concurrent users",
    "Final Lighthouse audit: all published sites score 95+",
    "Security headers audit: CSP, HSTS, X-Frame-Options, X-Content-Type-Options all correct",
  ],
  devFocus:[
    {text:"QA: Full regression + pen test",bold:true,color:C.red},
    {text:"DevOps: Production hardening + DR test",bold:true,color:C.purple},
    {text:"BE-2: GDPR compliance endpoints",bold:true,color:C.green},
  ],
  checks:[
    "Zero high/critical security vulnerabilities",
    "DR restore from backup completes in < 1 hour",
    "1000 concurrent users → P99 response < 500ms",
    "GDPR delete removes all user data",
    "All security headers present and correct",
  ]
},
{
  w:51, title:"Marketing Site, Docs & Public Launch Prep", phase:2, month:12,
  accent:C.teal, bg:C.lTeal,
  tasks:[
    "Launch marketing site at webcraftpro.com: Hero, Features grid, Pricing, Testimonials, FAQ, CTA, Footer — built using WebCraft Pro itself!",
    "Write full documentation site (docs.webcraftpro.com): Getting Started, Component Reference (all 100+ components), API Reference, Template Guide",
    "Record 5 tutorial videos: 1. Getting Started, 2. Building a Portfolio, 3. Creating Forms, 4. Publishing & Custom Domains, 5. E-commerce Setup",
    "Set up support system: Intercom or Crisp chat widget, help desk ticket system",
    "Create social media presence: LinkedIn, Twitter/X, YouTube channel",
    "Set up Product Hunt launch page — gather 100 upvoters before launch day",
    "Create launch email sequence for beta users (announce public launch)",
    "Press kit: logo, screenshots, demo video, founder bio",
  ],
  devFocus:[
    {text:"FE-1: Marketing site build",bold:true,color:C.navy},
    {text:"All: Docs writing",bold:true,color:C.gray},
    {text:"DevOps: docs.webcraftpro.com hosting",bold:true,color:C.purple},
  ],
  checks:[
    "Marketing site live at webcraftpro.com",
    "Docs site accessible at docs.webcraftpro.com",
    "All 5 tutorial videos uploaded to YouTube",
    "Support chat live on marketing + app",
    "Product Hunt page ready to launch",
  ]
},
{
  w:52, title:"PUBLIC LAUNCH! 🚀 Monitor, Iterate, Celebrate", phase:2, month:12,
  accent:C.green, bg:C.lGreen,
  tasks:[
    "Launch on Product Hunt: post goes live at 12:01 AM PST, all team members upvote + comment",
    "Send launch email to all beta users + waitlist",
    "Post on LinkedIn, Twitter, Reddit (r/webdev, r/SideProject, r/Entrepreneur, HackerNews Show HN)",
    "Monitor in real-time: Sentry errors, application logs, uptime status, database load, CDN cache hit rate",
    "Set up war room: entire team on call for first 48 hours, 30-min sync calls",
    "Hotfix protocol: P0 bugs → hotfix branch → deploy within 2 hours of detection",
    "Gather launch day feedback: NPS survey sent to all signups on day 1",
    "Week 52 retrospective: what shipped, what's in backlog, plan Year 2 roadmap",
    "CELEBRATE! 🎉 Team has built a production SaaS platform in 12 months",
  ],
  devFocus:[
    {text:"All: Launch day monitoring",bold:true,color:C.red},
    {text:"DevOps: Real-time infra watch",bold:true,color:C.purple},
    {text:"PM: Community engagement",bold:true,color:C.gray},
  ],
  checks:[
    "Product Hunt post live and getting upvotes",
    "Zero P0 incidents in first 24 hours",
    "1000+ signups on launch day",
    "Average response time < 300ms under load",
    "Team retrospective document written",
  ]
},
];

// ════════════════════════════════════════════════════════════════════════════════
// BUILD DOCUMENT
// ════════════════════════════════════════════════════════════════════════════════

const children = [...cover, ...howToRead];

// Group weeks by month
const phases = [
  { num:1, title:"FOUNDATION — Setup, Builder, Save, Preview, Publish", weeks:"Weeks 1–24 (Months 1–6)", desc:"Core MVP builder from zero to live URL", color:C.navy, wrange:[1,24] },
  { num:2, title:"ADVANCED — Collaboration, AI, E-commerce, Analytics, Launch", weeks:"Weeks 25–52 (Months 7–12)", desc:"Full feature platform and public launch", color:C.teal, wrange:[25,52] },
];

const monthTitles = {
  1:"Month 1 — Project Setup & Authentication",
  2:"Month 2 — Builder Canvas & Core Components",
  3:"Month 3 — Forms, Media & Undo/Redo",
  4:"Month 4 — Responsive Design & Save System",
  5:"Month 5 — Preview Mode & Publishing",
  6:"Month 6 — Templates, Dashboard & Phase 1 Launch",
  7:"Month 7 — Advanced Components & Grid",
  8:"Month 8 — Custom Domains & Performance",
  9:"Month 9 — Collaboration & Comments",
  10:"Month 10 — AI Features & Billing",
  11:"Month 11 — E-commerce & Advanced Forms",
  12:"Month 12 — Analytics, Marketplace & Public Launch",
};

let currentPhase = 0;
let currentMonth = 0;

for (const week of weeks) {
  // Phase banner
  const phaseIdx = week.w <= 24 ? 1 : 2;
  if (phaseIdx !== currentPhase) {
    currentPhase = phaseIdx;
    const ph = phases[phaseIdx - 1];
    children.push(...phaseBanner(ph.num, ph.title, ph.weeks, ph.desc, ph.color));
  }

  // Month header
  if (week.month !== currentMonth) {
    currentMonth = week.month;
    children.push(h1(monthTitles[week.month]));
  }

  // Week card
  children.push(...weekCard(
    week.w, week.title, week.phase, week.month,
    week.tasks, week.devFocus, week.checks,
    week.accent, week.bg
  ));

  // Page break every 2 weeks
  if (week.w % 2 === 0 && week.w < 52) {
    children.push(pageBreak());
  }
}

const doc = new Document({
  styles: {
    default: { document: { run: { font:"Arial", size:22 } } },
    paragraphStyles: [
      { id:"Heading1", name:"Heading 1", basedOn:"Normal", next:"Normal", quickFormat:true,
        run:{size:34,bold:true,font:"Arial",color:C.navy},
        paragraph:{spacing:{before:400,after:160},outlineLevel:0} },
      { id:"Heading2", name:"Heading 2", basedOn:"Normal", next:"Normal", quickFormat:true,
        run:{size:26,bold:true,font:"Arial",color:C.blue},
        paragraph:{spacing:{before:240,after:100},outlineLevel:1} },
      { id:"Heading3", name:"Heading 3", basedOn:"Normal", next:"Normal", quickFormat:true,
        run:{size:22,bold:true,font:"Arial",color:C.navy},
        paragraph:{spacing:{before:180,after:80},outlineLevel:2} },
    ]
  },
  numbering: {
    config: [
      { reference:"bullets", levels:[
        { level:0, format:LevelFormat.BULLET, text:"▸", alignment:AlignmentType.LEFT,
          style:{ paragraph:{indent:{left:480,hanging:240}}, run:{color:C.blue} } }
      ]},
      { reference:"bullets2", levels:[
        { level:0, format:LevelFormat.BULLET, text:"•", alignment:AlignmentType.LEFT,
          style:{ paragraph:{indent:{left:400,hanging:200}} } }
      ]},
      { reference:"numbers", levels:[
        { level:0, format:LevelFormat.DECIMAL, text:"%1.", alignment:AlignmentType.LEFT,
          style:{ paragraph:{indent:{left:480,hanging:240}} } }
      ]},
    ]
  },
  sections:[{
    properties:{
      page:{
        size:{width:12240,height:15840},
        margin:{top:900,right:900,bottom:900,left:900}
      }
    },
    headers:{
      default: new Header({ children:[
        new Paragraph({
          border:{bottom:{style:BorderStyle.SINGLE,size:6,color:C.blue,space:3}},
          tabStops:[{type:TabStopType.RIGHT,position:9900}],
          children:[
            txt("WebCraft Pro — Developer Weekly Plan",{size:17,font:"Arial",color:C.gray,bold:true}),
            txt("\t52-Week Engineering Roadmap",{size:17,font:"Arial",color:C.blue}),
          ]
        })
      ]})
    },
    footers:{
      default: new Footer({ children:[
        new Paragraph({
          border:{top:{style:BorderStyle.SINGLE,size:4,color:C.blue,space:3}},
          tabStops:[{type:TabStopType.RIGHT,position:9900}],
          children:[
            txt("Confidential — Engineering Team Only",{size:15,font:"Arial",color:C.gray}),
            txt("\tPage ",{size:15,font:"Arial",color:C.gray}),
            new TextRun({children:[PageNumber.CURRENT],size:15,font:"Arial",color:C.navy}),
          ]
        })
      ]})
    },
    children,
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/mnt/user-data/outputs/WebCraftPro_WeeklyDeveloperPlan.docx", buf);
  console.log("Done! Weekly plan generated.");
});
