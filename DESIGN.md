# Design System & Architecture: ExcelPractice.com

## 1. Product Vision & Philosophy
ExcelPractice.com is an interactive, browser-based learning platform for Microsoft Excel, built to directly rival and outperform competitors like ExcelExercises.com. Rather than relying on passive video lectures, ExcelPractice provides a real spreadsheet grid where students physically enter formulas, navigate with keyboard shortcuts, and receive instant automated grading.

### Key Competitive Differentiators
1. **Interactive In-Browser Grid**: Authentic Excel formula bar, Name Box, and coordinate cell selection.
2. **Keyboard-First Design**: Dedicated speed drills to train muscle memory and ditch the mouse.
3. **Enterprise & Interview Depth**: Real-world Wall Street, Big 4, and Fortune 500 case studies.
4. **Clean Semantic Layout**: Pure HTML5 tags with Schema.org JSON-LD for top Google search rankings.
5. **Frictionless Dodo Payments Integration**: Transparent pricing with instant license activation and automated certificate generation.

---

## 2. Color Palette & Theming

### Primary Excel Brand Colors
- **Excel Forest Green (Primary)**: `#107C41` (CTAs, active cell borders, primary brand accents)
- **Excel Deep Green (Hover/Active)**: `#0B5C30` (Button hover states, header dark accents)
- **Excel Mint Soft (Background Tint)**: `#EBF7EE` (Target cell highlights, success banners)
- **Excel Mint Border**: `#BDE3C7` (Borders for active and completed modules)

### Neutral Canvas & Surfaces
- **Canvas White**: `#FFFFFF` (Card surfaces, spreadsheet cell backgrounds)
- **Background Slate**: `#F8FAFC` (Page backdrop, subtle contrast)
- **Header Tint**: `#F1F5F9` (Table header rows, Name Box background)
- **Hairline Border**: `#E2E8F0` (Spreadsheet grid lines, card divider borders)
- **Border Strong**: `#CBD5E1` (Input borders, dialog bounds)

### Typography & Ink
- **Heading Ink**: `#0F172A` (Slate 900 for high-contrast titles and numerical figures)
- **Body Text**: `#334155` (Slate 700 for descriptions, exercises, and instructional text)
- **Muted Label**: `#64748B` (Slate 500 for timestamps, difficulty tags, and secondary metadata)
- **Subtle Muted**: `#94A3B8` (Slate 400 for breadcrumb dividers and icons)

### Functional Feedback States
- **Success Green**: `#059669` (Formula correct, checkmarks, progress bars)
- **Alert Amber**: `#D97706` (Hints, formula warnings, Pro locked indicators)
- **Error Rose**: `#E11D48` (Formula syntax error, #VALUE! alert states)
- **Focus Blue**: `#2563EB` (Spreadsheet focus outline, active formula cell)

---

## 3. Typography System

### Font Stacks
- **UI & Prose**: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif.
- **Tabular Numerals for Grid Cells**: Tabular numbers enabled via `font-variant-numeric: tabular-nums` and `font-feature-settings: "tnum"`.
- **Formulas & Code**: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Courier New", monospace.

### Scale & Hierarchy
- **Hero Title**: `text-4xl sm:text-5xl lg:text-6xl`, font-black, tracking tight, line-height 1.15.
- **Section Heading**: `text-2xl sm:text-3xl`, font-extrabold, tracking tight.
- **Track / Card Title**: `text-lg sm:text-xl`, font-bold, tracking normal.
- **Body Standard**: `text-sm`, font-normal, line-height 1.6.
- **Cell & Formula Bar**: `text-xs sm:text-sm`, font-mono, tracking normal.
- **Badges & Metadata**: `text-[10px] sm:text-xs`, font-bold, uppercase, tracking wider.

---

## 4. Iconography Standards
All icons throughout the application strictly use the official **Lucide** icon library (`@lucide/astro`). Generic AI drawings, non-standard SVGs, and raw emojis are avoided in favor of crisp 24x24 vector strokes at `stroke-width="2"`.

Key Lucide Icons Used:
- `Check`, `CheckCircle2`: Verification, features included, formula success
- `ArrowRight`, `ChevronRight`: Navigation, next exercise, links
- `FileSpreadsheet`: Spreadsheet branding, workbook download
- `Lock`: Pro gated content, secure payment badges
- `ShieldCheck`: Money-back guarantee, security seals
- `Zap`: Speed drill, keyboard shortcuts
- `Award`: LinkedIn Certificate of Completion
- `HelpCircle`, `Lightbulb`: Formula hints and documentation
- `RotateCcw`: Reset spreadsheet state
- `Search`, `Filter`: Lookups, track filtering

---

## 5. Component Specifications

### 5.1 Interactive Spreadsheet Simulator
- **Container**: Rounded 16px corner radius, slate 200 border, shadow depth 4px.
- **Ribbon Bar**: Compact 36px height with quick actions (Hint toggle, Reset Sheet, Check Formula).
- **Formula Bar**:
  - Name Box: 56px fixed width, center-aligned, showing target or selected cell coordinate.
  - Formula Indicator: Italicized `fx` glyph.
  - Input Field: Full-width monospace input with live syntax guide tooltips for supported functions.
- **Spreadsheet Grid**:
  - Fixed-layout HTML `table` with numeric row headers and alphabetical column headers.
  - Cells carry cursor pointers and hover states.
  - Target cell rendered with an emerald tint (`#EBF7EE`) and emerald border outline.
  - Numeric cells automatically align right; text cells align left.

### 5.2 Keyboard Shortcuts Speed Trainer
- **Platform Toggle**: Pill switch for Windows/PC vs Mac OS.
- **Keycap Display**: 3D embossed `<kbd>` components with double bottom border (`border-b-4`).
- **Keystroke Listener**: Active JavaScript event listener capturing physical keystrokes (`Alt+=`, `F4`, `Ctrl+1`, `Ctrl+Space`, etc.).

### 5.3 Verifiable Certificate
- **Aesthetic**: Double-bordered executive certificate canvas.
- **Features**: Dynamic student name input, real-time preview, print-to-PDF stylesheet, and one-click LinkedIn profile credential addition.

---

## 6. Semantic Layout & SEO Architecture
Every page follows strict semantic HTML5 standards:
- `<header>`: Sticky top navigation with brand logo, primary navigation links, and dual CTAs.
- `<nav>`: Breadcrumbs with microdata and category links.
- `<main>`: Core page content organized into distinct `<section>` elements.
- `<article>`: Exercise descriptions, formula guides, and curriculum overviews.
- `<aside>`: Track syllabus lists, cheat sheets, and related lessons.
- `<footer>`: Multi-column site navigation, trust seals, and legal notices.

### Structured Schema.org Markup
- `EducationalOrganization`: Logo, business details, pricing offerings.
- `Course`: Course name, difficulty level, and prerequisites.
- `FAQPage`: Rich snippet question-and-answer markup for search result expanders.

---

## 7. Conversion Architecture & Dodo Payments Integration
The commercial funnel is structured around frictionless upgrades:
1. **Free Tier**: Instant access to beginner tracks and the interactive simulator without registration.
2. **Pro Upgrade Triggers**:
   - Locked advanced lessons display a clear modal with benefit summaries and instant checkout trigger.
   - Sticky top bar highlighting the 55% discount on the Annual Pass.
   - Prominent, high-contrast CTAs in the navigation bar and hero sections.
3. **Checkout Execution**:
   - Dodo Payments client initializes upon button click.
   - Triggers Dodo Payments overlay modal or directs to localized checkout session.
   - Handles global tax compliance, local currency detection, and card/wallet payments.
4. **Post-Checkout Activation**:
   - Redirection to `/checkout/success` activates Pro license in local storage.
   - Fires celebratory confetti and immediately unlocks all lessons and the verifiable certificate.
