import type { SheetState, CellValue } from '../lib/formulaEngine';

export interface Exercise {
  id: string;
  slug: string;
  trackId: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  description: string;
  objective: string;
  targetCell: string; // e.g. "B6", "D5"
  expectedValue: CellValue;
  acceptedFormulas: string[];
  hint: string;
  explanation: string;
  initialSheet: SheetState;
  isFree: boolean;
}

export interface Track {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  exerciseCount: number;
  exercises: Exercise[];
}

export const TRACKS: Track[] = [
  {
    id: 'fundamentals',
    slug: 'fundamentals',
    title: 'Excel Fundamentals & Basic Math',
    shortDescription: 'Master cells, ranges, arithmetic operators, order of operations, and basic referencing.',
    icon: 'Calculator',
    level: 'Beginner',
    exerciseCount: 3,
    exercises: [
      {
        id: 'fund-1',
        slug: 'basic-addition-and-referencing',
        trackId: 'fundamentals',
        title: 'Basic Addition & Cell References',
        difficulty: 'Beginner',
        estimatedMinutes: 3,
        description: 'Learn how to write your very first formula in Excel using cell references instead of hardcoded numbers.',
        objective: 'In cell C4, write a formula to calculate the Total Sales by adding Q1 Sales (cell A4) and Q2 Sales (cell B4).',
        targetCell: 'C4',
        expectedValue: 18500,
        acceptedFormulas: ['=A4+B4', '=B4+A4', '=SUM(A4,B4)', '=SUM(A4:B4)'],
        hint: 'Start with an equals sign (=), click or type A4, add a plus sign (+), and type B4.',
        explanation: 'In Excel, all formulas begin with an equal sign (=). Always reference cells (like A4+B4) so your calculation automatically updates when numbers change.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Product Line', 'Region', 'Target', 'Notes'],
            ['Enterprise Software', 'North America', 25000, 'Primary Line'],
            ['Q1 Sales', 'Q2 Sales', 'Total Sales', 'Status'],
            [9200, 9300, '', 'Pending'],
            ['Hardware Units', 'Support Contracts', 'Combined', ''],
            [4100, 3200, '', 'Active'],
          ],
        },
      },
      {
        id: 'fund-2',
        slug: 'gross-profit-margin-subtraction',
        trackId: 'fundamentals',
        title: 'Calculating Gross Profit (Subtraction)',
        difficulty: 'Beginner',
        estimatedMinutes: 4,
        description: 'Calculate Gross Profit by subtracting Cost of Goods Sold (COGS) from Total Revenue.',
        objective: 'In cell C3, calculate the Gross Profit by subtracting COGS (B3) from Revenue (A3).',
        targetCell: 'C3',
        expectedValue: 45000,
        acceptedFormulas: ['=A3-B3'],
        hint: 'Gross Profit = Revenue - COGS. Type =A3-B3 into cell C3.',
        explanation: 'Subtracting cell B3 from cell A3 accurately computes the gross dollar margin before operating expenses.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Client: Apex Global', 'FY2026 Financials', 'Report Type: P&L', 'Currency: USD'],
            ['Revenue', 'COGS', 'Gross Profit', 'Margin %'],
            [120000, 75000, '', ''],
            ['Marketing', 'Operating Exp', 'Net Income', ''],
            [18000, 12000, '', ''],
          ],
        },
      },
      {
        id: 'fund-3',
        slug: 'unit-economics-multiplication',
        trackId: 'fundamentals',
        title: 'Unit Economics & Order Total',
        difficulty: 'Beginner',
        estimatedMinutes: 4,
        description: 'Calculate total order value by multiplying Unit Price by Quantity Sold.',
        objective: 'In cell D3, calculate the Extended Price by multiplying Quantity (B3) by Unit Price (C3).',
        targetCell: 'D3',
        expectedValue: 1750,
        acceptedFormulas: ['=B3*C3', '=C3*B3', '=PRODUCT(B3,C3)', '=PRODUCT(B3:C3)'],
        hint: 'Use the asterisk (*) operator for multiplication: =B3*C3.',
        explanation: 'The asterisk (*) is the standard multiplication operator across all spreadsheets.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Invoice #9081', 'Customer: TechCorp', 'Date: 2026-11-28', 'Terms: Net 30'],
            ['Item Description', 'Quantity', 'Unit Price', 'Extended Price'],
            ['Ergonomic Office Chair', 14, 125, ''],
            ['Wireless Mechanical Keyboard', 25, 80, ''],
            ['27-inch 4K Monitor', 10, 320, ''],
          ],
        },
      },
    ],
  },
  {
    id: 'core-aggregates',
    slug: 'core-aggregates',
    title: 'Essential Formulas: SUM, AVERAGE & COUNT',
    shortDescription: 'Master the backbone formulas used daily in accounting, operations, and business reporting.',
    icon: 'Sigma',
    level: 'Beginner',
    exerciseCount: 3,
    exercises: [
      {
        id: 'agg-1',
        slug: 'sum-function-quarterly-revenue',
        trackId: 'core-aggregates',
        title: 'Mastering SUM for Quarterly Totals',
        difficulty: 'Beginner',
        estimatedMinutes: 3,
        description: 'Quickly total contiguous ranges of financial data with the industry-standard SUM function.',
        objective: 'In cell B6, use the SUM function to add up all quarterly sales from B2 through B5.',
        targetCell: 'B6',
        expectedValue: 248000,
        acceptedFormulas: ['=SUM(B2:B5)', '=SUM(B2,B3,B4,B5)'],
        hint: 'Write =SUM(B2:B5) and press Enter.',
        explanation: 'The SUM function accepts a range (B2:B5) and calculates the sum of all numeric cells within that range.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Quarter', 'Sales Revenue', 'Target', 'Variance'],
            ['Q1 2026', 58000, 50000, 8000],
            ['Q2 2026', 64000, 60000, 4000],
            ['Q3 2026', 52000, 55000, -3000],
            ['Q4 2026', 74000, 70000, 4000],
            ['Total Year', '', 235000, ''],
          ],
        },
      },
      {
        id: 'agg-2',
        slug: 'average-monthly-deal-size',
        trackId: 'core-aggregates',
        title: 'Calculating Average Deal Size',
        difficulty: 'Beginner',
        estimatedMinutes: 4,
        description: 'Find the statistical mean of closed deals using AVERAGE.',
        objective: 'In cell B7, write a formula using AVERAGE to find the mean deal size of Deals 1 to 5 (B2:B6).',
        targetCell: 'B7',
        expectedValue: 34000,
        acceptedFormulas: ['=AVERAGE(B2:B6)'],
        hint: 'Type =AVERAGE(B2:B6) in cell B7.',
        explanation: 'AVERAGE sums all numbers in the designated range and divides by the count of numeric cells, ignoring blank text.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Account Name', 'Deal Size ($)', 'Close Date', 'Rep'],
            ['Acme Corp', 45000, '2026-10-12', 'Sarah'],
            ['Globex Tech', 28000, '2026-10-18', 'Dave'],
            ['Soylent Corp', 19000, '2026-10-25', 'Sarah'],
            ['Initech Inc', 52000, '2026-11-04', 'Elena'],
            ['Umbrella Corp', 26000, '2026-11-15', 'Elena'],
            ['Average Deal', '', '', ''],
          ],
        },
      },
      {
        id: 'agg-3',
        slug: 'count-and-counta-headcount',
        trackId: 'core-aggregates',
        title: 'COUNT vs COUNTA Headcount Audit',
        difficulty: 'Beginner',
        estimatedMinutes: 4,
        description: 'Understand the critical difference between COUNT (numbers only) and COUNTA (any non-empty cell).',
        objective: 'In cell B8, write a formula using COUNTA to count how many employees are listed in column A (A2:A7).',
        targetCell: 'B8',
        expectedValue: 6,
        acceptedFormulas: ['=COUNTA(A2:A7)'],
        hint: 'Use =COUNTA(A2:A7) to count non-empty text cells.',
        explanation: 'COUNT only tallies cells containing numbers. When counting names or IDs containing text, always use COUNTA.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Employee Name', 'Department', 'Salary', 'Rating'],
            ['Alice Johnson', 'Engineering', 95000, 4.8],
            ['Bob Martinez', 'Product', 88000, 4.2],
            ['Carol White', 'Design', 82000, 4.5],
            ['Danielle Kim', 'Marketing', 78000, 3.9],
            ['Evan Wright', 'Operations', 71000, 4.1],
            ['Fiona Gallagher', 'Finance', 92000, 4.7],
            ['Total Headcount', '', '', ''],
          ],
        },
      },
    ],
  },
  {
    id: 'logic-conditions',
    slug: 'logic-conditions',
    title: 'Logical Functions: IF, AND & OR',
    shortDescription: 'Build dynamic decision models, pass/fail grading, and conditional commission systems.',
    icon: 'Split',
    level: 'Intermediate',
    exerciseCount: 3,
    exercises: [
      {
        id: 'if-1',
        slug: 'sales-target-bonus-if',
        trackId: 'logic-conditions',
        title: 'Sales Target Bonus with IF',
        difficulty: 'Intermediate',
        estimatedMinutes: 5,
        description: 'Award a $5,000 bonus if sales exceed the target of $50,000, otherwise $0.',
        objective: 'In cell C2, write an IF statement: if Sales (A2) is greater than Target (B2), award 5000, else 0.',
        targetCell: 'C2',
        expectedValue: 5000,
        acceptedFormulas: ['=IF(A2>B2,5000,0)', '=IF(A2>B2, 5000, 0)', '=IF(A2>=B2,5000,0)'],
        hint: 'Syntax: =IF(logical_test, value_if_true, value_if_false). Enter =IF(A2>B2, 5000, 0).',
        explanation: 'The IF function evaluates whether A2 (62000) > B2 (50000). Since 62000 > 50000 is TRUE, it outputs 5000.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Actual Sales', 'Target Quota', 'Bonus Award', 'Rep'],
            [62000, 50000, '', 'Marcus Vance'],
            [48000, 50000, '', 'Chloe Brooks'],
            [53000, 50000, '', 'Liam Scott'],
            [39000, 50000, '', 'Zoe Chen'],
          ],
        },
      },
      {
        id: 'if-2',
        slug: 'credit-approval-if-and',
        trackId: 'logic-conditions',
        title: 'Credit Approval with IF and AND',
        difficulty: 'Intermediate',
        estimatedMinutes: 5,
        description: 'Approve applicants only if Credit Score >= 700 AND Income >= 50000.',
        objective: 'In cell C2, write an IF formula with AND: if Credit Score (A2) >= 700 and Annual Income (B2) >= 50000, return "Approved", otherwise "Review".',
        targetCell: 'C2',
        expectedValue: 'Approved',
        acceptedFormulas: [
          '=IF(AND(A2>=700,B2>=50000),"Approved","Review")',
          '=IF(AND(A2>=700, B2>=50000), "Approved", "Review")',
        ],
        hint: 'Combine IF with AND: =IF(AND(A2>=700, B2>=50000), "Approved", "Review")',
        explanation: 'The AND function requires every condition inside it to be TRUE before returning TRUE to the IF wrapper.',
        isFree: false,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Credit Score', 'Annual Income', 'Approval Status', 'Applicant'],
            [740, 68000, '', 'Jordan Lee'],
            [680, 85000, '', 'Taylor Morgan'],
            [710, 42000, '', 'Sam Rivera'],
            [650, 39000, '', 'Chris Evans'],
          ],
        },
      },
      {
        id: 'if-3',
        slug: 'iferror-clean-reporting',
        trackId: 'logic-conditions',
        title: 'Preventing Ugly Errors with IFERROR',
        difficulty: 'Intermediate',
        estimatedMinutes: 4,
        description: 'Wrap division calculations in IFERROR to prevent unsightly #DIV/0! or #VALUE! glitches in executive dashboards.',
        objective: 'In cell C3, calculate Revenue (A3) / Units Sold (B3) wrapped in IFERROR so that any error displays 0.',
        targetCell: 'C3',
        expectedValue: 0,
        acceptedFormulas: ['=IFERROR(A3/B3,0)', '=IFERROR(A3/B3, 0)'],
        hint: 'Syntax: =IFERROR(value, value_if_error). Type =IFERROR(A3/B3, 0) in cell C3.',
        explanation: 'Because B3 is 0, regular division returns #DIV/0!. IFERROR intercepts the runtime error and gracefully displays 0.',
        isFree: false,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Product Line', 'Total Revenue', 'Units Sold', 'Avg Price/Unit'],
            ['SaaS Tier 1', 12000, 100, 120],
            ['Custom Consulting', 0, 0, ''],
            ['Enterprise Add-ons', 45000, 30, ''],
          ],
        },
      },
    ],
  },
  {
    id: 'conditional-aggregates',
    slug: 'conditional-aggregates',
    title: 'Conditional Math: SUMIF & COUNTIF',
    shortDescription: 'Aggregate data based on specific criteria like region, department, or transaction category.',
    icon: 'Filter',
    level: 'Intermediate',
    exerciseCount: 3,
    exercises: [
      {
        id: 'sumif-1',
        slug: 'sumif-regional-revenue',
        trackId: 'conditional-aggregates',
        title: 'Regional Revenue with SUMIF',
        difficulty: 'Intermediate',
        estimatedMinutes: 5,
        description: 'Sum only the revenue transactions originating from the "West" sales region.',
        objective: 'In cell E2, calculate the total revenue from column C where the Region in column B equals "West".',
        targetCell: 'E2',
        expectedValue: 47000,
        acceptedFormulas: [
          '=SUMIF(B2:B6,"West",C2:C6)',
          '=SUMIF(B2:B6, "West", C2:C6)',
          '=SUMIF(B2:B6,D2,C2:C6)',
          '=SUMIF(B2:B6, D2, C2:C6)',
        ],
        hint: 'Syntax: =SUMIF(range, criteria, [sum_range]). Type =SUMIF(B2:B6, "West", C2:C6).',
        explanation: 'SUMIF checks each row in B2:B6. If it matches "West", it adds the corresponding value from C2:C6 ($22,000 + $25,000 = $47,000).',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D', 'E'],
          rows: [
            ['Store ID', 'Region', 'Revenue ($)', 'Filter Target', 'Calculated Total'],
            ['101', 'East', 31000, 'West', ''],
            ['102', 'West', 22000, '', ''],
            ['103', 'Central', 18000, '', ''],
            ['104', 'West', 25000, '', ''],
            ['105', 'East', 29000, '', ''],
          ],
        },
      },
      {
        id: 'countif-1',
        slug: 'countif-completed-orders',
        trackId: 'conditional-aggregates',
        title: 'Tallying Shipped Status with COUNTIF',
        difficulty: 'Intermediate',
        estimatedMinutes: 4,
        description: 'Count how many orders in the fulfillment queue have a status of "Shipped".',
        objective: 'In cell D2, use COUNTIF to count how many orders in B2:B7 have the status "Shipped".',
        targetCell: 'D2',
        expectedValue: 4,
        acceptedFormulas: ['=COUNTIF(B2:B7,"Shipped")', '=COUNTIF(B2:B7, "Shipped")', '=COUNTIF(B2:B7,C2)'],
        hint: 'Type =COUNTIF(B2:B7, "Shipped") into cell D2.',
        explanation: 'COUNTIF checks the range B2:B7 and counts only cells that match the specified criterion "Shipped".',
        isFree: false,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Order #', 'Fulfillment Status', 'Filter', 'Total Shipped'],
            ['ORD-101', 'Shipped', 'Shipped', ''],
            ['ORD-102', 'Processing', '', ''],
            ['ORD-103', 'Shipped', '', ''],
            ['ORD-104', 'Shipped', '', ''],
            ['ORD-105', 'Cancelled', '', ''],
            ['ORD-106', 'Shipped', '', ''],
          ],
        },
      },
    ],
  },
  {
    id: 'lookups-mastery',
    slug: 'lookups-mastery',
    title: 'Lookups: VLOOKUP, XLOOKUP & INDEX/MATCH',
    shortDescription: 'The #1 skill tested in financial and data interviews: link, search, and extract cross-table data.',
    icon: 'Search',
    level: 'Advanced',
    exerciseCount: 3,
    exercises: [
      {
        id: 'vlookup-1',
        slug: 'vlookup-employee-department',
        trackId: 'lookups-mastery',
        title: 'Employee ID Lookup with VLOOKUP',
        difficulty: 'Intermediate',
        estimatedMinutes: 6,
        description: 'Search a master employee table by Employee ID and extract the corresponding Salary.',
        objective: 'In cell F2, write a VLOOKUP formula to find the Salary (column 3) of Employee ID 104 (cell E2) within table A2:C6 using an exact match (0 or FALSE).',
        targetCell: 'F2',
        expectedValue: 91000,
        acceptedFormulas: [
          '=VLOOKUP(E2,A2:C6,3,FALSE)',
          '=VLOOKUP(E2, A2:C6, 3, FALSE)',
          '=VLOOKUP(E2,A2:C6,3,0)',
          '=VLOOKUP(E2, A2:C6, 3, 0)',
        ],
        hint: 'Syntax: =VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup]). Type =VLOOKUP(E2, A2:C6, 3, FALSE).',
        explanation: 'VLOOKUP searches for 104 in the first column (A) of range A2:C6, moves 3 columns to the right (Salary column), and returns 91000.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D', 'E', 'F'],
          rows: [
            ['Emp ID', 'Full Name', 'Salary ($)', '', 'Search ID', 'Lookup Salary'],
            [101, 'Sophia Turner', 78000, '', 104, ''],
            [102, 'Liam Davies', 65000, '', '', ''],
            [103, 'Emma Wilson', 82000, '', '', ''],
            [104, 'Noah Miller', 91000, '', '', ''],
            [105, 'Olivia Brown', 74000, '', '', ''],
          ],
        },
      },
      {
        id: 'xlookup-1',
        slug: 'modern-xlookup-product-pricing',
        trackId: 'lookups-mastery',
        title: 'Modern XLOOKUP: Left & Dynamic Search',
        difficulty: 'Advanced',
        estimatedMinutes: 5,
        description: 'Use the modern XLOOKUP formula which replaces VLOOKUP without column index numbers.',
        objective: 'In cell E2, use XLOOKUP to find the Product Name for SKU "SKU-302" (cell D2) by searching SKUs in A2:A5 and returning the name from B2:B5.',
        targetCell: 'E2',
        expectedValue: 'Thunderbolt Dock',
        acceptedFormulas: [
          '=XLOOKUP(D2,A2:A5,B2:B5)',
          '=XLOOKUP(D2, A2:A5, B2:B5)',
          '=XLOOKUP("SKU-302",A2:A5,B2:B5)',
        ],
        hint: 'Syntax: =XLOOKUP(lookup_value, lookup_array, return_array). Type =XLOOKUP(D2, A2:A5, B2:B5).',
        explanation: 'XLOOKUP matches SKU-302 in A2:A5 and cleanly returns the corresponding entry in B2:B5 without requiring column index counting.',
        isFree: false,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D', 'E'],
          rows: [
            ['SKU', 'Product Name', 'Inventory', 'Target SKU', 'Resulting Name'],
            ['SKU-101', 'USB-C Cable', 450, 'SKU-302', ''],
            ['SKU-205', 'Mechanical Keycap Set', 120, '', ''],
            ['SKU-302', 'Thunderbolt Dock', 35, '', ''],
            ['SKU-409', 'Monitor Arm', 85, '', ''],
          ],
        },
      },
      {
        id: 'index-match-1',
        slug: 'index-match-two-way-lookup',
        trackId: 'lookups-mastery',
        title: 'Two-Way Search with INDEX and MATCH',
        difficulty: 'Advanced',
        estimatedMinutes: 7,
        description: 'The classic Wall Street standard lookup formula that never breaks when columns are inserted or reordered.',
        objective: 'In cell D2, write an INDEX and MATCH formula to retrieve the revenue of the department in C2 ("Marketing") from the Revenue column B2:B5 using MATCH on A2:A5.',
        targetCell: 'D2',
        expectedValue: 145000,
        acceptedFormulas: [
          '=INDEX(B2:B5,MATCH(C2,A2:A5,0))',
          '=INDEX(B2:B5, MATCH(C2, A2:A5, 0))',
          '=INDEX(B2:B5,MATCH("Marketing",A2:A5,0))',
        ],
        hint: 'Formula: =INDEX(B2:B5, MATCH(C2, A2:A5, 0))',
        explanation: 'MATCH finds the row position (3) of "Marketing" in A2:A5, and INDEX extracts the 3rd item from B2:B5 ($145,000).',
        isFree: false,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Department', 'Budget Revenue', 'Selected Dept', 'Budget Retrieved'],
            ['Engineering', 320000, 'Marketing', ''],
            ['Sales', 490000, '', ''],
            ['Marketing', 145000, '', ''],
            ['Customer Success', 88000, '', ''],
          ],
        },
      },
    ],
  },
  {
    id: 'text-manipulation',
    slug: 'text-manipulation',
    title: 'Text Cleaning: LEFT, MID, TRIM & CONCAT',
    shortDescription: 'Clean messy ERP exports, separate first and last names, and extract SKU codes.',
    icon: 'Type',
    level: 'Intermediate',
    exerciseCount: 2,
    exercises: [
      {
        id: 'text-1',
        slug: 'extract-sku-prefix-left',
        trackId: 'text-manipulation',
        title: 'Extracting Area Code with LEFT',
        difficulty: 'Beginner',
        estimatedMinutes: 4,
        description: 'Extract the first 3 characters of a product code to determine its manufacturing category.',
        objective: 'In cell B2, write a formula using LEFT to extract the first 3 characters from Product Code in A2.',
        targetCell: 'B2',
        expectedValue: 'PRD',
        acceptedFormulas: ['=LEFT(A2,3)', '=LEFT(A2, 3)'],
        hint: 'Use =LEFT(A2, 3) to extract the leftmost 3 characters.',
        explanation: 'LEFT(text, num_chars) slices characters starting from position 1.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['Raw Product Code', 'Category Code', 'Warehouse', 'Status'],
            ['PRD-9812-US', '', 'Dallas WH-2', 'In Stock'],
            ['ACC-3310-EU', '', 'Frankfurt WH-1', 'Low Stock'],
            ['PRD-4491-AP', '', 'Singapore WH-3', 'In Stock'],
          ],
        },
      },
      {
        id: 'text-2',
        slug: 'full-name-concatenation',
        trackId: 'text-manipulation',
        title: 'Joining Names with CONCAT & Ampersand',
        difficulty: 'Beginner',
        estimatedMinutes: 4,
        description: 'Combine separate First Name and Last Name columns into a formatted Full Name with a space in between.',
        objective: 'In cell C2, join First Name (A2) and Last Name (B2) with a space in between.',
        targetCell: 'C2',
        expectedValue: 'Alexander Hamilton',
        acceptedFormulas: [
          '=A2&" "&B2',
          '=A2 & " " & B2',
          '=CONCAT(A2," ",B2)',
          '=CONCATENATE(A2," ",B2)',
        ],
        hint: 'Use the & operator with a space string: =A2 & " " & B2.',
        explanation: 'The ampersand (&) operator glues text together. The " " creates the space between first and last names.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C', 'D'],
          rows: [
            ['First Name', 'Last Name', 'Full Name', 'Email Handle'],
            ['Alexander', 'Hamilton', '', 'ahamilton'],
            ['Elizabeth', 'Schuyler', '', 'eschuyler'],
            ['Aaron', 'Burr', '', 'aburr'],
          ],
        },
      },
    ],
  },
  {
    id: 'financial-modeling',
    slug: 'financial-modeling',
    title: 'Financial Analysis: PMT, Margins & Growth',
    shortDescription: 'Calculate loan payments, gross margins, CAGR, and capital budgeting returns.',
    icon: 'TrendingUp',
    level: 'Advanced',
    exerciseCount: 2,
    exercises: [
      {
        id: 'fin-1',
        slug: 'loan-monthly-payment-pmt',
        trackId: 'financial-modeling',
        title: 'Monthly Loan Repayment with PMT',
        difficulty: 'Advanced',
        estimatedMinutes: 6,
        description: 'Calculate the monthly mortgage or equipment loan repayment amount.',
        objective: 'In cell B4, use the PMT function to compute the monthly payment given monthly rate (B1), loan terms in months (B2), and loan amount (B3).',
        targetCell: 'B4',
        expectedValue: -2124.7,
        acceptedFormulas: [
          '=PMT(B1,B2,B3)',
          '=PMT(B1, B2, B3)',
          '=ROUND(PMT(B1,B2,B3),1)',
        ],
        hint: 'Syntax: =PMT(rate, nper, pv). Type =PMT(B1, B2, B3) in cell B4.',
        explanation: 'PMT calculates payments for an annuity based on constant payments and a constant interest rate. A negative sign denotes cash outflow.',
        isFree: false,
        initialSheet: {
          headers: ['A', 'B', 'C'],
          rows: [
            ['Monthly Interest Rate (0.5%)', 0.005, 'Annual: 6% / 12'],
            ['Number of Payments (Months)', 60, '5 Years'],
            ['Loan Principal (PV)', 100000, 'Equipment Financing'],
            ['Calculated Monthly Payment', '', ''],
          ],
        },
      },
    ],
  },
  {
    id: 'interview-prep',
    slug: 'interview-prep',
    title: 'Corporate Excel Assessment & Interview Prep',
    shortDescription: 'Realistic timed skill tests modeled on Wall Street, Big 4, McKinsey, and Fortune 500 hiring assessments.',
    icon: 'Award',
    level: 'Advanced',
    exerciseCount: 2,
    exercises: [
      {
        id: 'test-1',
        slug: 'financial-analyst-ebitda-assessment',
        trackId: 'interview-prep',
        title: 'Financial Analyst Assessment: Operating Income',
        difficulty: 'Advanced',
        estimatedMinutes: 8,
        description: 'Calculate Operating Income (EBIT) from Gross Profit minus Operating Expenses.',
        objective: 'In cell B5, calculate Operating Income by subtracting Total SG&A Expenses (B4) from Gross Profit (B3).',
        targetCell: 'B5',
        expectedValue: 850000,
        acceptedFormulas: ['=B3-B4'],
        hint: 'Operating Income = Gross Profit - SG&A. Enter =B3-B4.',
        explanation: 'Operating Income measures profits generated from core business operations before interest and taxes.',
        isFree: true,
        initialSheet: {
          headers: ['A', 'B', 'C'],
          rows: [
            ['Metric', 'FY2026 ($)', 'Notes'],
            ['Total Net Revenue', 2500000, 'Reported'],
            ['Gross Profit', 1400000, '56% Gross Margin'],
            ['Operating & SG&A Expenses', 550000, 'Fixed + Variable'],
            ['Operating Income (EBIT)', '', 'Target Cell'],
          ],
        },
      },
    ],
  },
];

export function getAllExercises(): Exercise[] {
  return TRACKS.flatMap((t) => t.exercises);
}

export function getExerciseBySlug(trackSlug: string, exerciseSlug: string): Exercise | undefined {
  const track = TRACKS.find((t) => t.slug === trackSlug);
  if (!track) return undefined;
  return track.exercises.find((e) => e.slug === exerciseSlug);
}

export function getNextExercise(currentId: string): { track: Track; exercise: Exercise } | null {
  const all = getAllExercises();
  const idx = all.findIndex((e) => e.id === currentId);
  if (idx >= 0 && idx < all.length - 1) {
    const nextEx = all[idx + 1];
    const track = TRACKS.find((t) => t.id === nextEx.trackId);
    if (track) return { track, exercise: nextEx };
  }
  return null;
}
