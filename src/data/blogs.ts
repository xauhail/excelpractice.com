export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'Formulas & Functions' | 'Shortcuts & Productivity' | 'Career & Interviews' | 'Data Analysis';
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedDate: string;
  readTimeMinutes: number;
  tableOfContents: { id: string; text: string }[];
  content: string;
  tags: string[];
  relatedExerciseSlug?: string;
  relatedExerciseTitle?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'xlookup-vs-vlookup-guide',
    title: 'XLOOKUP vs VLOOKUP: The Complete Definitive Guide With Examples',
    excerpt: 'Discover why XLOOKUP has replaced VLOOKUP in modern Excel. Compare syntax, left lookup capabilities, exact match defaults, and performance benchmarks.',
    category: 'Formulas & Functions',
    author: {
      name: 'Marcus Vance',
      role: 'Principal Financial Modeling Consultant',
      avatar: 'bg-emerald-700'
    },
    publishedDate: 'November 26, 2026',
    readTimeMinutes: 7,
    tags: ['XLOOKUP', 'VLOOKUP', 'Formulas', 'Lookups', 'Excel Modern'],
    relatedExerciseSlug: 'modern-xlookup-product-pricing',
    relatedExerciseTitle: 'Modern XLOOKUP: Left & Dynamic Search',
    tableOfContents: [
      { id: 'why-vlookup-is-aging', text: 'Why VLOOKUP is Aging' },
      { id: 'xlookup-syntax-breakdown', text: 'XLOOKUP Syntax Breakdown' },
      { id: 'left-lookup-comparison', text: 'Left Lookup Comparison' },
      { id: 'error-handling-built-in', text: 'Built-in Error Handling (No More IFERROR)' },
      { id: 'summary-matrix', text: 'Feature Comparison Matrix' }
    ],
    content: `
<h2 id="why-vlookup-is-aging">Why VLOOKUP is Aging</h2>
<p>For more than three decades, <code>VLOOKUP</code> was the undisputed workhorse of Microsoft Excel. Every financial analyst, accountant, and operations manager memorized its four arguments. But VLOOKUP carried severe architectural flaws:</p>
<ul class="list-disc pl-5 space-y-2 my-4 text-slate-700">
  <li><strong>Right-Only Lookups:</strong> VLOOKUP can only search in the first column of a table and return values from columns to its right. It cannot search backwards to the left.</li>
  <li><strong>Column Index Vulnerability:</strong> Hardcoding a numeric column index (e.g. <code>3</code>) means inserting or deleting a column in your worksheet immediately breaks your calculation.</li>
  <li><strong>Default Approximate Match:</strong> Forgetting the fourth argument (<code>FALSE</code> or <code>0</code>) causes VLOOKUP to return false matches on unsorted data.</li>
</ul>

<h2 id="xlookup-syntax-breakdown">XLOOKUP Syntax Breakdown</h2>
<p>Introduced in Excel 365 and Excel 2021, <code>XLOOKUP</code> solves every single limitation of VLOOKUP. Here is the standard syntax:</p>

<div class="my-6 p-4 bg-slate-900 text-white rounded-xl font-mono text-sm">
  =XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
</div>

<p>Notice the huge improvements:</p>
<ul class="list-disc pl-5 space-y-2 my-4 text-slate-700">
  <li><strong>Lookup Array & Return Array are separated:</strong> You pass <code>A2:A100</code> as your search vector and <code>D2:D100</code> as your result vector. If you add columns in between, Excel automatically adjusts your references.</li>
  <li><strong>Defaults to Exact Match:</strong> You no longer need to type <code>FALSE</code> at the end. Exact match is the default behavior.</li>
</ul>

<h2 id="left-lookup-comparison">Left Lookup Comparison</h2>
<p>Suppose you have an Employee ID in column B and Employee Names in column A. With VLOOKUP, this was impossible without restructuring your spreadsheet or using complex <code>INDEX MATCH</code> formulas.</p>
<p>With XLOOKUP, looking to the left is just as simple as looking to the right:</p>

<div class="my-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl font-mono text-emerald-900 text-sm">
  =XLOOKUP(E2, B2:B100, A2:A100)
</div>

<h2 id="error-handling-built-in">Built-in Error Handling (No More IFERROR)</h2>
<p>Previously, to avoid unsightly <code>#N/A</code> errors when a lookup failed, analysts had to wrap their formula inside <code>IFERROR(VLOOKUP(...), "Not Found")</code>, recalculating or complicating the syntax.</p>
<p>XLOOKUP includes a fourth optional argument specifically for handling missing values:</p>

<div class="my-6 p-4 bg-slate-100 border border-slate-300 rounded-xl font-mono text-slate-800 text-sm">
  =XLOOKUP(E2, A2:A100, C2:C100, "Employee Not Found")
</div>

<h2 id="summary-matrix">Feature Comparison Matrix</h2>
<div class="overflow-x-auto my-6">
  <table class="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
    <thead class="bg-slate-100 font-bold text-slate-700">
      <tr>
        <th class="p-3 border-b">Feature</th>
        <th class="p-3 border-b">VLOOKUP</th>
        <th class="p-3 border-b">XLOOKUP</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-100">
      <tr>
        <td class="p-3 font-semibold text-slate-900">Left Lookups</td>
        <td class="p-3 text-rose-600 font-semibold">No</td>
        <td class="p-3 text-emerald-700 font-semibold">Yes (Native)</td>
      </tr>
      <tr>
        <td class="p-3 font-semibold text-slate-900">Default Match Type</td>
        <td class="p-3 text-amber-700 font-semibold">Approximate (Risky)</td>
        <td class="p-3 text-emerald-700 font-semibold">Exact Match (Safe)</td>
      </tr>
      <tr>
        <td class="p-3 font-semibold text-slate-900">Column Insertion Resilience</td>
        <td class="p-3 text-rose-600 font-semibold">Breaks Formula</td>
        <td class="p-3 text-emerald-700 font-semibold">Auto Adjusts</td>
      </tr>
      <tr>
        <td class="p-3 font-semibold text-slate-900">Built-in Error Replacement</td>
        <td class="p-3 text-slate-600">Requires IFERROR</td>
        <td class="p-3 text-emerald-700 font-semibold">Built-in Argument</td>
      </tr>
    </tbody>
  </table>
</div>
`
  },
  {
    id: 'post-2',
    slug: 'top-25-excel-shortcuts-save-hours',
    title: 'The 25 Microsoft Excel Keyboard Shortcuts That Save 5+ Hours Every Week',
    excerpt: 'Stop relying on your mouse. Learn the top keyboard shortcuts for navigation, cell selection, number formatting, formula auto-sum, and flash fill in Windows and Mac.',
    category: 'Shortcuts & Productivity',
    author: {
      name: 'Sarah Chen',
      role: 'Investment Banking Associate',
      avatar: 'bg-blue-700'
    },
    publishedDate: 'November 24, 2026',
    readTimeMinutes: 6,
    tags: ['Shortcuts', 'Productivity', 'Keyboard', 'Speed', 'Workflow'],
    relatedExerciseSlug: 'sales-target-bonus-if',
    relatedExerciseTitle: 'Keyboard Shortcuts Drill',
    tableOfContents: [
      { id: 'why-shortcuts-matter', text: 'The Cost of Using a Mouse' },
      { id: 'navigation-shortcuts', text: 'Lightning Navigation Shortcuts' },
      { id: 'number-formatting', text: 'Essential Number Formatting' },
      { id: 'auditing-formulas', text: 'Formula Auditing & Fill Down' },
      { id: 'practice-workflow', text: 'How to Build Muscle Memory' }
    ],
    content: `
<h2 id="why-shortcuts-matter">The Cost of Using a Mouse</h2>
<p>Studies conducted by major investment banks show that analysts who rely on keyboard shortcuts complete financial models up to <strong>3.2 times faster</strong> than peers who navigate with a mouse. Reaching for the mouse takes roughly 1.5 seconds per action; over an 8-hour workday, this adds up to 45 minutes of wasted movement every single day.</p>

<h2 id="navigation-shortcuts">Lightning Navigation Shortcuts</h2>
<p>Forget scrolling through hundreds of rows. Use these essential navigation combinations:</p>

<div class="space-y-3 my-6">
  <div class="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
    <div>
      <h4 class="font-bold text-slate-900 text-sm">Jump to Table Edge</h4>
      <p class="text-xs text-slate-500">Jump directly to the last cell in continuous data.</p>
    </div>
    <div class="flex items-center space-x-1 font-mono text-xs font-bold">
      <kbd class="px-2 py-1 bg-slate-100 border border-slate-300 rounded shadow-sm">Ctrl</kbd>
      <span>+</span>
      <kbd class="px-2 py-1 bg-slate-100 border border-slate-300 rounded shadow-sm">Arrow Keys</kbd>
    </div>
  </div>

  <div class="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
    <div>
      <h4 class="font-bold text-slate-900 text-sm">Select to Edge</h4>
      <p class="text-xs text-slate-500">Select all cells from current position to data boundary.</p>
    </div>
    <div class="flex items-center space-x-1 font-mono text-xs font-bold">
      <kbd class="px-2 py-1 bg-slate-100 border border-slate-300 rounded shadow-sm">Ctrl</kbd>
      <span>+</span>
      <kbd class="px-2 py-1 bg-slate-100 border border-slate-300 rounded shadow-sm">Shift</kbd>
      <span>+</span>
      <kbd class="px-2 py-1 bg-slate-100 border border-slate-300 rounded shadow-sm">Arrow Keys</kbd>
    </div>
  </div>

  <div class="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
    <div>
      <h4 class="font-bold text-slate-900 text-sm">Instant AutoSum</h4>
      <p class="text-xs text-slate-500">Automatically inserts a SUM formula for adjacent cells.</p>
    </div>
    <div class="flex items-center space-x-1 font-mono text-xs font-bold">
      <kbd class="px-2 py-1 bg-slate-100 border border-slate-300 rounded shadow-sm">Alt</kbd>
      <span>+</span>
      <kbd class="px-2 py-1 bg-slate-100 border border-slate-300 rounded shadow-sm">=</kbd>
    </div>
  </div>
</div>

<h2 id="number-formatting">Essential Number Formatting</h2>
<p>Instead of clicking through the Format Cells dialog box, use the Ctrl+Shift number row shortcuts:</p>
<ul class="list-disc pl-5 space-y-2 my-4 text-slate-700">
  <li><strong>Currency ($):</strong> <kbd class="px-2 py-0.5 bg-slate-100 border rounded font-mono text-xs">Ctrl + Shift + 4</kbd> (Applies $#,##0.00)</li>
  <li><strong>Percentage (%):</strong> <kbd class="px-2 py-0.5 bg-slate-100 border rounded font-mono text-xs">Ctrl + Shift + 5</kbd> (Applies 0%)</li>
  <li><strong>Date format:</strong> <kbd class="px-2 py-0.5 bg-slate-100 border rounded font-mono text-xs">Ctrl + Shift + 3</kbd> (Applies DD-MMM-YY)</li>
  <li><strong>General reset:</strong> <kbd class="px-2 py-0.5 bg-slate-100 border rounded font-mono text-xs">Ctrl + Shift + ~</kbd> (Clears formatting)</li>
</ul>

<h2 id="auditing-formulas">Formula Auditing & Fill Down</h2>
<p>Two shortcuts that every corporate professional uses constantly:</p>
<ul class="list-disc pl-5 space-y-2 my-4 text-slate-700">
  <li><strong>Fill Down (Ctrl + D):</strong> Copies formula and formatting from the cell immediately above into the selected range.</li>
  <li><strong>Fill Right (Ctrl + R):</strong> Copies formula from the cell immediately to the left.</li>
  <li><strong>Toggle Absolute References (F4):</strong> Cycles through <code>$A$1</code>, <code>A$1</code>, <code>$A1</code>, and <code>A1</code> while writing a formula.</li>
</ul>

<h2 id="practice-workflow">How to Build Muscle Memory</h2>
<p>The only way to master shortcuts is active repetition. Turn your mouse upside down for 30 minutes a day and complete our interactive shortcut drill exercises.</p>
`
  },
  {
    id: 'post-3',
    slug: 'how-to-pass-excel-interview-assessment',
    title: 'How to Pass an Excel Employment Assessment Test for Financial & Business Analysts',
    excerpt: 'Detailed breakdown of the exact formula problems, pivot tables, lookup challenges, and financial models tested by top corporate hiring managers.',
    category: 'Career & Interviews',
    author: {
      name: 'David Sterling',
      role: 'Former Corporate Recruiter & Financial Analyst',
      avatar: 'bg-purple-700'
    },
    publishedDate: 'November 22, 2026',
    readTimeMinutes: 8,
    tags: ['Interview', 'Assessment', 'Careers', 'Jobs', 'Hiring'],
    relatedExerciseSlug: 'financial-analyst-ebitda-assessment',
    relatedExerciseTitle: 'Financial Analyst Assessment',
    tableOfContents: [
      { id: 'assessment-structure', text: 'How Employers Test Your Excel Skills' },
      { id: 'the-must-know-formulas', text: 'The 6 Must-Know Assessment Formulas' },
      { id: 'speed-and-accuracy', text: 'Speed vs Accuracy Tradeoff' },
      { id: 'common-pitfalls', text: '5 Traps Candidates Fall Into' }
    ],
    content: `
<h2 id="assessment-structure">How Employers Test Your Excel Skills</h2>
<p>Whether applying to an investment bank, management consulting firm, Big 4 accounting practice, or tech startup, 85% of analytical positions require candidates to take a timed 45 to 60 minute Excel assessment test.</p>
<p>These tests are graded on two strict criteria: <strong>formula correctness</strong> and <strong>model dynamic integrity</strong>. If a reviewer changes an input value in row 3 and your summary totals do not update automatically because you typed hardcoded numbers, your application is rejected immediately.</p>

<h2 id="the-must-know-formulas">The 6 Must-Know Assessment Formulas</h2>
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h4 class="font-bold text-slate-900 text-sm">1. XLOOKUP & VLOOKUP</h4>
    <p class="text-xs text-slate-600 mt-1">Merging customer transaction tables with pricing rate cards.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h4 class="font-bold text-slate-900 text-sm">2. SUMIFS & COUNTIFS</h4>
    <p class="text-xs text-slate-600 mt-1">Calculating regional revenue filtered by sales representative and date range.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h4 class="font-bold text-slate-900 text-sm">3. INDEX MATCH</h4>
    <p class="text-xs text-slate-600 mt-1">Performing two-way matrix lookups across row and column headers.</p>
  </div>
  <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl">
    <h4 class="font-bold text-slate-900 text-sm">4. Nested IF & AND / OR</h4>
    <p class="text-xs text-slate-600 mt-1">Applying tiered commission schemes or credit underwriting rules.</p>
  </div>
</div>

<h2 id="speed-and-accuracy">Speed vs Accuracy Tradeoff</h2>
<p>When taking a timed test, don't rush into building fancy visual formatting until every formula is calculating accurately. Tests are automatically graded by checking the numeric output of specific coordinate cells.</p>

<h2 id="common-pitfalls">5 Traps Candidates Fall Into</h2>
<ul class="list-disc pl-5 space-y-2 my-4 text-slate-700">
  <li><strong>Hardcoding values:</strong> Writing <code>=A4*0.15</code> instead of referencing tax rate cell <code>$B$1</code>.</li>
  <li><strong>Unanchored ranges:</strong> Forgetting dollar signs on lookup tables (e.g. <code>$A$2:$D$50</code>) causing reference drift when dragged down.</li>
  <li><strong>Messy error values:</strong> Leaving raw <code>#N/A</code> or <code>#DIV/0!</code> displayed in executive summaries.</li>
  <li><strong>Trailing spaces in lookup keys:</strong> Failing to clean imported text with <code>TRIM()</code> before matching.</li>
</ul>
`
  },
  {
    id: 'post-4',
    slug: 'index-match-two-way-lookup-tutorial',
    title: 'Mastering INDEX MATCH: Why It Still Matters and How to Write Two-Way Lookups',
    excerpt: 'Step-by-step tutorial on combining INDEX and MATCH. Learn why corporate finance teams still rely on this combination for matrix lookups and model robustness.',
    category: 'Formulas & Functions',
    author: {
      name: 'Marcus Vance',
      role: 'Principal Financial Modeling Consultant',
      avatar: 'bg-emerald-700'
    },
    publishedDate: 'November 20, 2026',
    readTimeMinutes: 7,
    tags: ['INDEX MATCH', 'Formulas', 'Advanced Lookups', 'Financial Modeling'],
    relatedExerciseSlug: 'index-match-two-way-lookup',
    relatedExerciseTitle: 'Two-Way Search with INDEX and MATCH',
    tableOfContents: [
      { id: 'why-index-match', text: 'Why INDEX MATCH Remains Essential' },
      { id: 'understanding-index', text: 'Understanding the INDEX Function' },
      { id: 'understanding-match', text: 'Understanding the MATCH Function' },
      { id: 'combining-two-way', text: 'Building the Two-Way Lookup' }
    ],
    content: `
<h2 id="why-index-match">Why INDEX MATCH Remains Essential</h2>
<p>Even with XLOOKUP available in modern Excel, <code>INDEX MATCH</code> remains the industry standard in legacy enterprise models, banking pitchbooks, and collaborative workbooks shared across organizations running older Excel versions.</p>
<p>Furthermore, understanding how INDEX and MATCH work together teaches you the foundational logic of coordinates, vectors, and array offsets in spreadsheets.</p>

<h2 id="understanding-index">Understanding the INDEX Function</h2>
<p>The <code>INDEX</code> function retrieves the value at a specific row and column intersection within an array:</p>
<div class="my-4 p-4 bg-slate-900 text-white rounded-xl font-mono text-sm">
  =INDEX(array, row_num, [column_num])
</div>
<p>For example, <code>=INDEX(B2:D10, 3, 2)</code> returns the value found in the 3rd row and 2nd column of range B2:D10.</p>

<h2 id="understanding-match">Understanding the MATCH Function</h2>
<p>The <code>MATCH</code> function finds the relative position of an item in a single column or row:</p>
<div class="my-4 p-4 bg-slate-900 text-white rounded-xl font-mono text-sm">
  =MATCH(lookup_value, lookup_array, [match_type])
</div>
<p>Setting <code>match_type</code> to <code>0</code> guarantees an exact match search.</p>

<h2 id="combining-two-way">Building the Two-Way Lookup</h2>
<p>By nesting one MATCH for the row and a second MATCH for the column, you create a dynamic two-way matrix lookup:</p>
<div class="my-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl font-mono text-emerald-950 text-sm">
  =INDEX(B2:F20, MATCH("Product X", A2:A20, 0), MATCH("October", B1:F1, 0))
</div>
`
  },
  {
    id: 'post-5',
    slug: 'sumifs-multi-criteria-formula-guide',
    title: 'SUMIF and SUMIFS: The Multi-Criteria Aggregation Formula Explained',
    excerpt: 'Master multi-condition sum calculations in Excel. Learn syntax differences, date filtering, text wildcards, and how to avoid common array errors.',
    category: 'Data Analysis',
    author: {
      name: 'Sarah Chen',
      role: 'Investment Banking Associate',
      avatar: 'bg-blue-700'
    },
    publishedDate: 'November 18, 2026',
    readTimeMinutes: 6,
    tags: ['SUMIF', 'SUMIFS', 'Data Analysis', 'Aggregates', 'Formulas'],
    relatedExerciseSlug: 'sumif-regional-revenue',
    relatedExerciseTitle: 'Regional Revenue with SUMIF',
    tableOfContents: [
      { id: 'sumif-vs-sumifs', text: 'SUMIF vs SUMIFS: Critical Syntax Difference' },
      { id: 'multi-condition-examples', text: 'Multi-Condition Examples' },
      { id: 'using-wildcards', text: 'Using Text Wildcards (* and ?)' },
      { id: 'date-filtering', text: 'Filtering by Date Ranges' }
    ],
    content: `
<h2 id="sumif-vs-sumifs">SUMIF vs SUMIFS: Critical Syntax Difference</h2>
<p>One of the most confusing quirks in Microsoft Excel is that <code>SUMIF</code> (single criterion) and <code>SUMIFS</code> (multi-criteria) place the sum range in completely opposite positions!</p>

<div class="space-y-4 my-6">
  <div class="p-4 bg-slate-100 border border-slate-300 rounded-xl font-mono text-xs">
    <span class="font-bold text-slate-500 block mb-1">SUMIF (Single Criterion):</span>
    =SUMIF(criteria_range, criteria, [sum_range])
  </div>
  <div class="p-4 bg-emerald-50 border border-emerald-300 rounded-xl font-mono text-xs">
    <span class="font-bold text-emerald-700 block mb-1">SUMIFS (Multi Criteria - Always Preferred):</span>
    =SUMIFS(sum_range, criteria_range1, criteria1, criteria_range2, criteria2, ...)
  </div>
</div>

<p><strong>Pro Tip:</strong> Always use <code>SUMIFS</code> even if you currently only have one condition. This keeps your syntax consistent and makes it trivial to add a second or third filter later.</p>

<h2 id="multi-condition-examples">Multi-Condition Examples</h2>
<p>To calculate Total Sales in the "East" region where Order Status is "Shipped":</p>
<div class="my-4 p-4 bg-slate-900 text-white rounded-xl font-mono text-sm">
  =SUMIFS(D2:D100, A2:A100, "East", C2:C100, "Shipped")
</div>

<h2 id="using-wildcards">Using Text Wildcards (* and ?)</h2>
<p>Excel allows you to search for partial text matches inside SUMIFS using wildcards:</p>
<ul class="list-disc pl-5 space-y-2 my-4 text-slate-700">
  <li><code>"West*"</code>: Sums anything starting with West (West Coast, Western, West Division).</li>
  <li><code>"*Pro*"</code>: Sums anything containing Pro anywhere in the description.</li>
  <li><code>"???-100"</code>: Matches any three characters followed by -100.</li>
</ul>
`
  }
];

export function getAllBlogPosts(): BlogPost[] {
  return BLOG_POSTS;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getBlogCategories(): string[] {
  const cats = new Set(BLOG_POSTS.map((p) => p.category));
  return Array.from(cats);
}
