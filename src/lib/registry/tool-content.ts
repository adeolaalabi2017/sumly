import type { ToolContent } from "./types";

/**
 * The long-form copy behind each tool page: how it works, the worked example
 * and the FAQ. It is kept apart from the TOOLS catalogue because that catalogue
 * is shared by the header, search and hub pages on every route, while this text
 * is only needed by the one tool page that shows it. Import it from server
 * components only; the route passes the single entry it needs down as props.
 */
export const TOOL_CONTENT: Record<string, ToolContent> = {
  "budget-expense-calculator": {
    steps: [
      { label: "Take-home income", working: "Monthly pay after tax", result: "$4,200" },
      { label: "Needs share", working: "$2,390 ÷ $4,200 (target 50%)", result: "56.9%" },
      { label: "Wants share", working: "$590 ÷ $4,200 (target 30%)", result: "14.0%" },
      { label: "Savings share", working: "$700 ÷ $4,200 (target 20%)", result: "16.7%" },
      { label: "Unallocated", working: "$4,200 − $2,390 − $590 − $700", result: "$520" },
      { label: "Needs above the 50% line", working: "$2,390 − 50% × $4,200", result: "$290" },
      { label: "Savings short of 20%", working: "20% × $4,200 − $700", result: "$140" },
    ],
    howItWorks: [
      "Your expenses are grouped the way the 50/30/20 rule sees them: needs (housing, utilities, groceries, transport, insurance), wants (dining, entertainment, shopping) and savings or extra debt payments.",
      "Each group is compared against its benchmark — 50% of take-home income for needs, 30% for wants and 20% for savings — with the marker on each bar showing the target.",
      "The leftover figure is what remains unallocated. Positive means you have room to save more; negative means you are funding your lifestyle with debt.",
    ],
    example:
      "On $4,200 take-home, the sample numbers show $2,390 on needs (57%), $590 on wants (14%) and $700 saved (17%) — leaving $520 unallocated. Needs run above the 50% line, so the fastest fix is housing or transport; savings are one transfer of $140 away from hitting 20%.",
    faqs: [
      {
        q: "Should I use take-home or gross income?",
        a: "Take-home (after tax). The 50/30/20 rule works on the money that actually lands in your account, not the headline salary.",
      },
      {
        q: "What counts as a need?",
        a: "Anything you cannot skip without consequences: housing, utilities, basic groceries, transport to work, insurance and minimum debt payments. Restaurants and streaming are wants, even if they feel essential.",
      },
      {
        q: "My percentages are off. What do I fix first?",
        a: "Wants are the easiest to trim, housing is the biggest lever. Cut wants to the 30% line before touching anything that keeps a roof over your head.",
      },
      {
        q: "Are minimum debt payments needs or savings?",
        a: "Minimum payments are needs. Anything you pay above the minimum counts as savings and debt reduction — that is the number the 20% target measures.",
      },
    ],
  },
  "loan-mortgage-calculator": {
    steps: [
      { label: "Monthly rate", working: "6.25% ÷ 12", result: "0.5208%" },
      { label: "Number of payments", working: "30 years × 12", result: "360" },
      { label: "Discount factor", working: "(1 + 0.005208)⁻³⁶⁰", result: "0.1541" },
      { label: "Monthly payment", working: "$350,000 × 0.005208 ÷ (1 − 0.1541)", result: "$2,155.01" },
      { label: "Total paid", working: "$2,155.01 × 360", result: "$775,804" },
      { label: "Total interest", working: "$775,804 − $350,000", result: "$425,804" },
      { label: "Add $200 a month", working: "$2,355.01 a month clears the loan in about 287 payments, 6.1 years sooner", result: "$101,470 saved" },
    ],
    howItWorks: [
      "The monthly payment uses the standard amortization formula: M = P × r ÷ (1 − (1+r)⁻ⁿ), where P is the principal, r the monthly rate and n the number of payments.",
      "Total cost is simply payment × months − principal — that difference is the interest, and it is usually the shock.",
      "Add an extra monthly payment and the calculator re-runs the full amortization schedule to show your new payoff date and interest saved. Extra payments attack principal directly, so every dollar saves you the full rate over the remaining term.",
    ],
    example:
      "A $350,000 mortgage over 30 years at 6.25% costs about $2,155 a month and roughly $426,000 in interest — more than the house costs. Pay an extra $200 a month and the loan is done about 6 years sooner, with roughly $101,000 less interest paid.",
    faqs: [
      {
        q: "Does this include taxes, insurance and PMI?",
        a: "No — it shows principal and interest only, which is the loan itself. Escrow items vary by property and lender, so add them separately when budgeting.",
      },
      {
        q: "Is it worth making extra payments?",
        a: "Compare the loan rate to what your spare cash could earn elsewhere. Paying extra on a 6.25% loan is effectively a guaranteed 6.25% return — hard to beat risk-free.",
      },
      {
        q: "Why is total interest so high on long loans?",
        a: "Early payments are mostly interest because interest is charged on the full remaining balance. Shorter terms or extra payments flip that balance faster.",
      },
      {
        q: "Can I use this for car loans or student loans?",
        a: "Yes. Any fixed-rate, fully amortizing loan works: enter the amount, rate and term regardless of loan type.",
      },
      {
        q: "What is the difference between APR and the interest rate?",
        a: "The interest rate sets your monthly payment. APR rolls fees and closing costs into a yearly cost so you can compare lenders. Enter the note (interest) rate here, not the APR, or the payment will come out too high.",
      },
      {
        q: "How much does a 1% lower rate save?",
        a: "On this example, dropping from 6.25% to 5.25% cuts the payment from $2,155 to $1,933, about $222 a month, and saves roughly $80,000 in interest over 30 years. Small rate differences matter a lot on long loans.",
      },
      {
        q: "Is a 15-year mortgage better than a 30-year?",
        a: "A shorter term costs far less interest but needs a bigger payment. At the same 6.25% rate, a 15-year loan on $350,000 is about $3,001 a month and $190,000 in interest, versus $2,155 and $426,000 over 30 years. Run both and see what your budget can carry.",
      },
      {
        q: "Do biweekly payments really help?",
        a: "Paying half the monthly amount every two weeks makes 26 half-payments, equal to 13 full payments a year. On this example that is roughly $95,000 less interest and about 5.7 years off the loan. How much you gain depends on how your lender applies the payments, so check before switching.",
      },
      {
        q: "Will extra payments reduce principal or just prepay interest?",
        a: "Tell your lender to apply extra money to principal, otherwise some servicers hold it toward the next due date. Also check your loan for prepayment penalties before paying ahead.",
      },
    ],
  },
  "investment-calculator": {
    howItWorks: [
      "Each month the balance earns the return after fees, then your contribution is added. Fees come off the return itself, so they compound against you in the same way growth compounds for you.",
      "Your monthly contribution rises once a year by the percentage you set, which models paying in more as your income grows.",
      "The balance is also shown in today's money by removing inflation. That is the better guide to what the money could actually buy. The cost of fees compares your result with the same plan at no fee.",
    ],
    example:
      "Start with $10,000 and add $500 a month, rising 3% a year, for 25 years at a 7% return with 0.5% fees. You put in about $228,756 and end with about $528,115, or about $284,861 in today's money at 2.5% inflation. The fees cost about $42,054.",
    faqs: [
      {
        q: "What return should I use?",
        a: "Use a rate that fits what you hold, and try a lower one too. This tool applies one steady rate, while real returns vary from year to year and can be negative.",
      },
      {
        q: "How is this different from the Compound Interest Calculator?",
        a: "That tool shows pure compounding at a chosen frequency. This one adds fees, inflation, rising contributions and a year-by-year table.",
      },
      {
        q: "Why do small fees matter so much?",
        a: "A fee is charged every year on the whole balance, including past growth. Over decades that lost money would itself have grown, so the cost is far more than the fee looks.",
      },
      {
        q: "Does this include tax?",
        a: "No. Tax depends on your country and account type, so add it separately. This is an estimate for planning, not financial advice.",
      },
    ],
  },
  "compound-interest-calculator": {
    steps: [
      { label: "Monthly rate", working: "7% ÷ 12", result: "0.5833%" },
      { label: "Months invested", working: "20 years × 12", result: "240" },
      { label: "Growth of the $10,000", working: "$10,000 × (1.005833)²⁴⁰", result: "$40,387" },
      { label: "Growth of the contributions", working: "$300 × ((1.005833)²⁴⁰ − 1) ÷ 0.005833", result: "$156,278" },
      { label: "Final balance", working: "$40,387 + $156,278", result: "$196,665" },
      { label: "Money you put in", working: "$10,000 + $300 × 240", result: "$82,000" },
      { label: "Interest earned", working: "$196,665 − $82,000, which is 58% of the final balance", result: "$114,665" },
    ],
    howItWorks: [
      "Interest compounds when earned interest starts earning its own interest. The calculator steps through every month, applying your compounding frequency before adding each contribution.",
      "Compounding frequency matters, but less than people expect: daily versus annual compounding on a 7% rate changes the 20-year result by a few percent. Time and contribution rate matter far more.",
      "The growth share line shows what fraction of your final balance is pure interest — the longer the horizon, the more that share dominates.",
    ],
    example:
      "Start with $10,000, add $300 a month at 7% for 20 years and you contribute $82,000 out of pocket — but the balance lands near $196,700. Roughly $114,700, well over half the total, is interest you never worked for.",
    faqs: [
      {
        q: "What return should I assume?",
        a: "Long-run global equity indexes have averaged around 7% nominal before inflation; savings accounts are lower and steadier. Model a conservative rate you can believe for decades.",
      },
      {
        q: "Does this account for inflation or taxes?",
        a: "No — it shows nominal values. Subtract expected inflation (often 2–3%) from your rate to see purchasing power, and remember investment gains are usually taxable.",
      },
      {
        q: "Why does compounding frequency barely change the result?",
        a: "The differences scale with the rate divided by the number of periods. At typical rates the gap between annual and daily compounding is a rounding error compared with time in the market.",
      },
      {
        q: "Can I model a one-time deposit only?",
        a: "Set the monthly contribution to zero and the calculator reduces to the classic compound interest formula.",
      },
      {
        q: "What is the Rule of 72?",
        a: "Divide 72 by your annual rate to estimate how many years it takes to double your money. At 7%, 72 ÷ 7 is about 10.3 years (the exact figure is 10.2). It is a quick mental check on any rate.",
      },
      {
        q: "How is compound interest different from simple interest?",
        a: "Simple interest pays only on your original amount. Compound interest also pays on past interest. On $10,000 at 7% for 20 years, simple interest gives $24,000 while compounding annually gives about $38,697.",
      },
      {
        q: "How much do I need to save each month to reach $1 million?",
        a: "At a 7% return compounded monthly, about $820 a month for 30 years, or about $1,920 a month for 20 years, with no starting balance. Set the target balance by adjusting the contribution until the result matches.",
      },
      {
        q: "Is starting early really that important?",
        a: "Yes. Contributing $300 a month at 7% grows to about $156,000 in 20 years but about $366,000 in 30 years, so 50% more time gives more than twice the money. The last decade does most of the work.",
      },
      {
        q: "What is the difference between APR and APY?",
        a: "APR is the stated annual rate. APY includes the effect of compounding within the year. A 7% rate compounded monthly has an APY of about 7.23%.",
      },
    ],
  },
  "income-tax-calculator": {
    howItWorks: [
      "The calculator subtracts your deduction from gross income, then walks the taxable amount through each federal bracket in order — every dollar is taxed only at its own bracket's rate.",
      "Because brackets are layered, your effective rate is always below your marginal rate. The table shows exactly which slice of income paid what.",
      "State tax is applied as a simple flat rate on gross income to keep the estimate conservative and easy to reason about.",
    ],
    example:
      "A single filer earning $85,000 with the $16,600 standard deduction (2027, IRS Rev. Proc. 2026-35) has $68,400 taxable. That lands in the 22% marginal bracket and pays $9,589.50 federal — an effective rate near 11.3%. Add 5% state tax ($4,250) and take-home is about $71,161, or $5,930 a month.",
    faqs: [
      {
        q: "Is this my exact tax bill?",
        a: "No. It is an illustrative estimate using 2027 U.S. federal brackets and standard deductions (IRS Rev. Proc. 2026-35) — it ignores credits, dependants, capital gains and payroll taxes. Use it for planning, not filing.",
      },
      {
        q: "Why is my effective rate lower than my bracket?",
        a: "Only the dollars inside a bracket pay that bracket's rate. A 22% marginal rate applies just to the slice of income above the previous threshold, which pulls the average far below 22%.",
      },
      {
        q: "What are the 2027 standard deductions?",
        a: "Under IRS Rev. Proc. 2026-35, the standard deduction is $16,600 for single filers and $33,200 for married filing jointly (head of household is $24,925). If you itemize, enter your itemized total instead.",
      },
      {
        q: "Does it handle self-employment tax?",
        a: "Not separately. Self-employed readers should treat the result as a floor — add roughly 15.3% of net earnings for Social Security and Medicare.",
      },
    ],
  },
  "vat-calculator": {
    howItWorks: [
      "Adding VAT multiplies the net amount by (1 + rate). Removing VAT divides the gross amount by (1 + rate) — the step most people get wrong by subtracting the percentage instead.",
      "Because tax is included in the gross figure, removing 20% is not 'minus 20%': $120 gross at 20% VAT contains exactly $20 of tax, netting $100.",
      "Use the presets for the rate you actually charge — the UK's 20%, the EU's range around 21–25%, or US sales tax between 0% and 10%.",
    ],
    example:
      "Invoice a client $1,000 net at 20% VAT and the gross becomes $1,200 with $200 of tax to remit. Reverse it on a $1,200 gross receipt and the same $200 separates cleanly — subtracting 20% directly would wrongly net $960.",
    faqs: [
      {
        q: "Why doesn't removing 20% equal minus 20%?",
        a: "The tax is a share of the net, not of the gross. Gross = net × 1.2, so tax = gross − gross ÷ 1.2. The calculator applies the division for you.",
      },
      {
        q: "Can I use it for US sales tax?",
        a: "Yes — the math is identical. Set the mode to 'Add' and enter your combined state + local rate.",
      },
      {
        q: "Which rate should my invoice use?",
        a: "Your country's standard or reduced rate for that product or service, plus any destination rules for cross-border sales. The presets are starting points, not advice.",
      },
    ],
  },
  "profit-loss-calculator": {
    steps: [
      { label: "Gross profit", working: "$250,000 − $90,000", result: "$160,000 (64%)" },
      { label: "Operating profit (EBIT)", working: "$160,000 − $95,000", result: "$65,000 (26%)" },
      { label: "Profit before tax", working: "$65,000 − $12,000", result: "$53,000" },
      { label: "Tax at 21%", working: "$53,000 × 21%", result: "$11,130" },
      { label: "Net profit", working: "$53,000 − $11,130", result: "$41,870" },
      { label: "Net margin", working: "$41,870 ÷ $250,000", result: "16.7%" },
    ],
    howItWorks: [
      "The calculator follows the income statement: revenue minus COGS gives gross profit; minus operating expenses gives operating profit (EBIT); minus other items and tax gives net profit.",
      "Each margin is that profit line divided by revenue. Gross margin shows product economics, operating margin shows overhead discipline, and net margin is what survives everything.",
      "The verdict compares your net margin with common small-business territory — 10%+ net is generally healthy, while a negative figure points at pricing or COGS first.",
    ],
    example:
      "With $250,000 revenue, $90,000 COGS and $95,000 operating expenses: gross profit is $160,000 (64% margin), EBIT is $65,000 (26%), and after $12,000 of other costs plus 21% tax, net profit lands near $42,000 — a 16.7% net margin.",
    faqs: [
      {
        q: "What belongs in operating expenses?",
        a: "The recurring cost of running the business: rent, payroll, software, marketing, utilities. Loan interest and one-off charges go in 'other expenses'.",
      },
      {
        q: "What is a good net margin?",
        a: "It varies wildly by industry — groceries run 2–4%, software often 20%+. Judge yourself against your own industry and, above all, your own trend line.",
      },
      {
        q: "Why separate gross margin from net margin?",
        a: "They answer different questions. Gross margin says your product or service makes money; net margin says the whole operation does. A great gross margin with a terrible net margin is an overhead problem, not a pricing one.",
      },
      {
        q: "What is the difference between EBIT and EBITDA?",
        a: "EBIT is operating profit before interest and tax. EBITDA also adds back depreciation and amortization, which are non-cash charges. This calculator stops at EBIT and treats interest and one-offs as other expenses.",
      },
      {
        q: "What tax rate should I enter?",
        a: "Your effective rate on business profit, which depends on your country, business structure and deductions. The 21% in the example is only an illustration. Check with an accountant before relying on the net figure.",
      },
      {
        q: "Can I use this for a month, a quarter or a year?",
        a: "Yes. Use the same period for revenue and all costs, and compare like with like. Monthly figures swing more, so look at trailing totals as well.",
      },
      {
        q: "Is net profit the same as cash in the bank?",
        a: "No. A profit and loss statement is about earnings, not cash. Customers who pay late, inventory you have bought, loan repayments and owner withdrawals all change cash without changing profit.",
      },
    ],
  },
  "currency-converter": {
    howItWorks: [
      "The converter holds an indicative mid-market snapshot for 21 major currencies, anchored to USD. Cross rates are derived: amount ÷ base rate of your currency × base rate of the target.",
      "Because real-world rates move continuously and banks add a margin, the rate field is editable. Paste the exact rate from your bank or card provider and the conversion becomes exact.",
      "The inverse rate is shown so you can sanity-check quotes you receive — a 2–3% gap from the mid-market rate is normal retail FX; anything wider deserves scrutiny.",
    ],
    example:
      "Convert $1,000 to euros at a snapshot rate of 0.92 and you get €920 mid-market. Your bank offers 0.908 — that 1.3% margin costs you about $12, which is why checking the inverse rate before large transfers pays for itself.",
    faqs: [
      {
        q: "Are these live exchange rates?",
        a: "No — they are an indicative snapshot for planning. Exchange rates change every second; enter the exact rate from your provider for real decisions.",
      },
      {
        q: "Why is my bank's rate different?",
        a: "Banks and cards add a conversion margin (typically 0.5–3%) on top of the mid-market rate. Specialist services usually charge less; airport bureaus charge far more.",
      },
      {
        q: "What is the mid-market rate?",
        a: "The midpoint between what buyers bid and sellers ask on global FX markets — the 'fair' rate you see on financial sites, before any retail margin.",
      },
    ],
  },
  "debt-repayment-calculator": {
    howItWorks: [
      "The simulator pays minimums on every debt, then throws your extra monthly budget at one target: the highest APR (avalanche) or the smallest balance (snowball).",
      "When a debt is cleared, its minimum payment rolls into the pool — that cascade is why payoff accelerates in the final months.",
      "Avalanche minimizes interest mathematically; snowball minimizes time-to-first-win psychologically. The comparison row shows exactly what the difference is worth in your case.",
    ],
    example:
      "Three debts — $6,000 card at 22.9%, $11,000 auto at 7.5%, $18,500 student loan at 5.8% — plus $150 extra a month: avalanche clears everything in about 4 years 3 months and pays roughly $6,200 interest, versus 9 years 8 months and over $12,500 paying minimums only. The $150 extra is worth about $6,300 in saved interest and five and a half years of payments.",
    faqs: [
      {
        q: "Which strategy should I choose?",
        a: "Avalanche if you are motivated by numbers, snowball if early wins keep you going. The interest gap between them is usually small; the strategy you actually stick to is the best one.",
      },
      {
        q: "Are minimum payments enough?",
        a: "On high-rate cards, minimums can stretch payoff past a decade with most of it interest. The baseline row in the results shows exactly what minimums-only costs you.",
      },
      {
        q: "What about consolidation?",
        a: "Consolidation changes rates and terms, not behaviour. Simulate it by entering the consolidated loan as a single debt with its new APR.",
      },
      {
        q: "Should I keep a small emergency fund first?",
        a: "Yes — one month of expenses stashed prevents new card debt from undoing your progress. Then throw everything extra at the plan.",
      },
    ],
  },
  "marketing-roi-calculator": {
    steps: [
      { label: "Gross profit", working: "$60,000 × 60%", result: "$36,000" },
      { label: "Net return", working: "$36,000 − $12,000", result: "$24,000" },
      { label: "ROI", working: "$24,000 ÷ $12,000", result: "200%" },
      { label: "Profit per $1 spent", working: "$24,000 ÷ $12,000", result: "$2.00" },
      { label: "ROAS", working: "$60,000 ÷ $12,000", result: "5.0x" },
      { label: "Same campaign at a 20% margin", working: "$60,000 × 20% − $12,000", result: "$0, exactly break-even" },
    ],
    howItWorks: [
      "Revenue-based ROI flatters campaigns on thin margins. This version converts revenue into gross profit first (revenue × margin), then subtracts spend — only what is left is a real return.",
      "ROI is net return divided by spend; the profit-per-dollar figure is the same number per $1. ROAS is shown alongside for teams that report in platform terms.",
      "A 100% ROI means marketing doubled its money after margin. Below your cost of capital — or below zero — spend is destroying value no matter how good revenue looks.",
    ],
    example:
      "A campaign drives $60,000 of revenue at a 60% margin on $12,000 of spend. Gross profit is $36,000, so the net return is $24,000 — a 200% ROI, $2 profit per $1 spent, and a 5x ROAS. Cut margin to 20% and the same campaign lands exactly at break-even: margin is the silent variable.",
    faqs: [
      {
        q: "What is a good marketing ROI?",
        a: "Most businesses target 300–500% (5:1 revenue-to-spend) with healthy margins. Anything above 0% after margin is technically profitable, but thin returns rarely survive attribution error.",
      },
      {
        q: "What margin should I enter?",
        a: "Your gross margin on the products or services sold by the campaign. Use 100% only if you deliberately want revenue-based ROI for comparison with other reports.",
      },
      {
        q: "How is this different from ROAS?",
        a: "ROAS is revenue ÷ spend — a platform metric. ROI accounts for what that revenue actually earns after costs. A 4x ROAS at a 20% margin is losing money; the two numbers together tell the truth.",
      },
      {
        q: "What spend should I include?",
        a: "Everything it took to run the campaign: media spend, agency or freelancer fees, creative production, tools and the time of anyone working on it. Counting only ad spend overstates the return.",
      },
      {
        q: "At what margin does a campaign break even?",
        a: "When margin equals spend ÷ revenue. In the example, $12,000 spent for $60,000 of revenue breaks even at a 20% margin. Below that, the same campaign loses money however good the revenue looks.",
      },
      {
        q: "How do I treat repeat customers from one campaign?",
        a: "For one-off ROI, count only the first order. If your goal is acquiring customers, use their expected lifetime profit instead, which is what the LTV calculator estimates.",
      },
      {
        q: "What if sales come days or weeks after the click?",
        a: "Use a reporting window at least as long as your typical buying cycle. Cutting the window short undercounts revenue and makes slow-burn channels such as email, SEO and content look worse than they are.",
      },
    ],
  },
  "campaign-performance-calculator": {
    howItWorks: [
      "Every metric is a ratio of two raw numbers: CTR = clicks ÷ impressions, CVR = conversions ÷ clicks, CPC = spend ÷ clicks, CPM = spend per 1,000 impressions, CPA = spend ÷ conversions, ROAS = revenue ÷ spend.",
      "Reading them as a chain tells the story: a healthy CTR with a weak CVR points at the landing page; weak CTR points at creative or audience; strong everything with a bad ROAS is an offer-price problem.",
      "Revenue per 1,000 impressions is included because it is the one number that lets you compare totally different campaigns — channels, formats and price points — on equal footing.",
    ],
    example:
      "400,000 impressions, 6,400 clicks, 192 conversions, $9,600 spend, $28,800 revenue: CTR 1.6%, CVR 3%, CPC $1.50, CPM $24, CPA $50, ROAS 3.0x. The funnel leaks least at the click stage — the $50 CPA against a $150 average order is where the next test belongs.",
    faqs: [
      {
        q: "Which metric should I optimize first?",
        a: "Follow the funnel: fix the worst stage-to-stage drop. Improving CTR lowers CPC everywhere downstream; improving CVR raises ROAS without touching spend.",
      },
      {
        q: "Is a 3x ROAS good?",
        a: "It depends on margin. At a 60% gross margin, break-even ROAS is 1.67x, so 3x is comfortably profitable. At a 25% margin, break-even is 4x and 3x loses money.",
      },
      {
        q: "Can I use this for organic campaigns?",
        a: "Yes — set spend to your content or time cost estimate. The ratios stay meaningful; ROAS becomes return on effort.",
      },
    ],
  },
  "cac-calculator": {
    steps: [
      { label: "Total acquisition cost", working: "$30,000 + $18,000", result: "$48,000" },
      { label: "CAC", working: "$48,000 ÷ 120 customers", result: "$400" },
      { label: "Monthly profit per customer", working: "$120 × 75%", result: "$90" },
      { label: "Payback period", working: "$400 ÷ $90", result: "4.4 months" },
    ],
    howItWorks: [
      "True CAC is all acquisition cost — marketing plus sales, including salaries, tools and commissions — divided by new customers won in the same period. Counting only ad spend flatters the number.",
      "Payback period divides CAC by monthly profit per customer (ARPU × gross margin). It answers the cash question: how long until each customer has repaid their own acquisition?",
      "Most healthy subscription businesses recover CAC within 12 months. Longer paybacks are workable with low churn, but they consume cash and amplify every acquisition mistake.",
    ],
    example:
      "Spend $30,000 on marketing and $18,000 on sales to win 120 customers: CAC is $400. At $120 monthly revenue with a 75% margin, each customer contributes $90 a month — payback in 4.4 months, comfortably inside the 12-month benchmark.",
    faqs: [
      {
        q: "Should salaries really be in CAC?",
        a: "Yes, if those people exist to win customers. Fully-loaded CAC is slower to improve but honest; ad-only CAC is useful for platform comparisons, not business decisions.",
      },
      {
        q: "What is a good payback period?",
        a: "Under 12 months is the classic benchmark for subscriptions; e-commerce often needs under 3 months because repeat purchase is less certain.",
      },
      {
        q: "How do I lower CAC without cutting spend?",
        a: "Raise conversion rate at any funnel stage, improve targeting to cut wasted impressions, or shift mix toward channels with longer-lived assets like SEO and referrals.",
      },
      {
        q: "What is the difference between CAC and CPA?",
        a: "CPA is the cost of any conversion you define, such as a lead or an add-to-cart. CAC is the full cost of winning one paying customer. Several CPAs usually sit between ad click and CAC.",
      },
      {
        q: "How does CAC relate to LTV?",
        a: "CAC only means something next to what a customer is worth. A common target is LTV at least 3 times CAC. At the $400 CAC in this example, that means a customer lifetime profit of $1,200 or more.",
      },
      {
        q: "What is blended CAC versus paid CAC?",
        a: "Blended CAC divides all acquisition spend by all new customers, including organic and referral ones. Paid CAC counts only customers from paid channels against paid spend. Blended is steadier, paid is better for choosing channels.",
      },
      {
        q: "How do I count free-trial users?",
        a: "Count the people who become paying customers, and include trial costs in spend. Counting signups instead of payers makes CAC look far lower than it is.",
      },
    ],
  },
  "conversion-rate-calculator": {
    howItWorks: [
      "Conversion rate is conversions divided by sessions, expressed as a percentage. The 'one per N visitors' figure makes it tangible — every extra decimal point removes work from that line.",
      "The planning tables run the math in both directions: how many sessions it takes to reach a conversion target, and how many conversions a traffic plan should produce.",
      "Because rates compound with traffic, small CVR gains are multiplicative: at constant traffic, moving 2% to 2.5% lifts conversions by 25%.",
    ],
    example:
      "528 sales from 24,000 sessions is a 2.2% conversion rate — one order per 45.5 visits. At that rate, 100 orders needs about 4,545 sessions, and every extra 0.1pt of CVR is worth roughly 24 more orders a month at the same traffic.",
    faqs: [
      {
        q: "What is a good conversion rate?",
        a: "E-commerce commonly lands between 2% and 4%, lead generation between 5% and 10% on focused pages. Your best benchmark is your own trailing average — beat yourself first.",
      },
      {
        q: "Sessions or visitors?",
        a: "Both are used; sessions is the platform default and slightly understates per-person rates when people visit twice. Pick one and stay consistent.",
      },
      {
        q: "Why did my rate fall when traffic grew?",
        a: "New traffic sources usually convert worse than the existing audience — brand and referral visitors already trust you. Segment by source before panicking.",
      },
    ],
  },
  "marketing-budget-planner": {
    howItWorks: [
      "The planner runs the funnel in reverse: revenue goal ÷ average sale value = customers needed; ÷ close rate = leads needed; ÷ visitor-to-lead rate = sessions needed.",
      "Sessions multiplied by your target cost per lead (via lead volume) produces the annual lead budget, shown monthly so it can face a cash-flow reality check.",
      "If the number feels too big, the levers in order of leverage are: average sale value, close rate, visitor-to-lead rate — and only then cost per lead. Raising CPL buys traffic that may not fit your funnel.",
    ],
    example:
      "A $500,000 goal at a $1,000 average sale needs 500 customers. At a 20% close rate that is 2,500 leads; at a 4% visitor-to-lead rate, 62,500 sessions. At $12 per lead the year costs about $30,000 — $2,500 a month to fund a half-million revenue line.",
    faqs: [
      {
        q: "Where do I find my close rate?",
        a: "Divide customers won by qualified leads over a meaningful period. If you have never tracked it, estimate conservatively — a hopeful close rate understates the budget more than anything else.",
      },
      {
        q: "Should the budget include brand or content spend?",
        a: "This plan covers direct-response lead generation. Content and brand spend typically rides on top — many teams reserve 10–20% of budget for longer-horizon channels.",
      },
      {
        q: "What if my sale value varies?",
        a: "Use average revenue per customer over their first year if deals vary. Mixing in retention pushes the required customer count down further.",
      },
    ],
  },
  "funnel-calculator": {
    howItWorks: [
      "Each stage multiplies the previous one by its conversion rate: sessions × visitor-to-lead % = leads; leads × lead-to-opportunity % = opportunities; opportunities × close rate = customers.",
      "The drop-off column shows raw losses at every stage — the number that should choose your next project. A huge session-to-lead leak is a site or offer problem; a late-stage leak is a sales problem.",
      "The overall visitor-to-customer rate at the bottom is the single number to benchmark month over month. It compounds every team's progress into one figure.",
    ],
    example:
      "50,000 sessions at 3.5% to leads yields 1,750 leads; 25% to opportunities gives 437; closing 30% produces 131 customers — $105,000 of revenue at an $800 average sale. The biggest absolute leak is sessions-to-leads (48,250 lost), which is where a lead magnet beats another sales training.",
    faqs: [
      {
        q: "What are typical rates per stage?",
        a: "Visitor-to-lead of 2–5% and lead-to-opportunity of 20–30% are common B2B shapes; close rates vary from 15% (inbound) to 40%+ (qualified outbound). Calibrate with your CRM data.",
      },
      {
        q: "Where do I find these numbers?",
        a: "Analytics gives sessions, the CRM gives leads, opportunities and wins. If stages are fuzzy, define them once in writing — the definitions matter more than the precision.",
      },
      {
        q: "Can I add more stages?",
        a: "Keep it to the stages you actually measure. A five-stage model with guessed numbers is less useful than a four-stage model you can defend.",
      },
    ],
  },
  "ab-test-significance-calculator": {
    howItWorks: [
      "The calculator runs a two-proportion z-test: it pools both variants' rates to estimate shared variance, computes how many standard errors separate the two conversion rates, and converts that z-score into a p-value.",
      "The p-value is the probability of seeing a gap this large if the two variants were actually identical. Below 5% (at 95% confidence), random chance is an unlikely explanation — most teams call the test there.",
      "Relative lift puts the gap in business terms. A significant 1% lift can be worth running; a big but non-significant lift is still a coin flip.",
    ],
    example:
      "A: 340 of 10,000 (3.4%). B: 402 of 10,000 (4.02%). That is an 18.2% relative lift with a z-score near 2.32 and p ≈ 0.02 — significant at 95%, so variant B ships. At 99% confidence it would still pass, comfortably above the threshold.",
    faqs: [
      {
        q: "Can I stop the test early when it looks significant?",
        a: "Be careful: repeatedly checking and stopping on significance inflates false positives. Set the sample size and duration in advance, or use sequential testing methods.",
      },
      {
        q: "Why is my test underpowered?",
        a: "Small absolute rates need big samples to detect modest lifts. If neither variant reached hundreds of conversions, the honest answer is 'keep collecting', not 'call it a tie'.",
      },
      {
        q: "Does significance mean business importance?",
        a: "No — it means the difference is probably real, not random. Multiply the lift by traffic and margin to check the win is worth the change's cost.",
      },
      {
        q: "What confidence level should I use?",
        a: "95% is the default in growth teams. Use 90% for low-risk iteration speed and 99% when a bad call is expensive.",
      },
    ],
  },
  "ltv-calculator": {
    steps: [
      { label: "Annual revenue per customer", working: "$85 × 6 purchases", result: "$510" },
      { label: "Annual profit per customer", working: "$510 × 65%", result: "$331.50" },
      { label: "Customer lifespan", working: "1 ÷ 15% churn", result: "6.7 years" },
      { label: "Lifetime value", working: "$331.50 × 6.67", result: "$2,210" },
      { label: "LTV:CAC ratio", working: "$2,210 ÷ $95", result: "23.3 : 1" },
    ],
    howItWorks: [
      "Lifetime value = average order value × purchases per year × gross margin × expected lifespan in years, where lifespan is 1 ÷ annual churn. Margin keeps it in profit terms, not revenue terms.",
      "Churn dominates the equation: halving churn doubles lifespan, which doubles LTV at every other number unchanged. Retention work is the highest-leverage growth project most businesses ignore.",
      "The LTV:CAC ratio is the health check: roughly 3:1 means each customer returns triple their acquisition cost. Below 1.5:1 the model is upside down; far above 5:1 often means you are under-investing in growth.",
    ],
    example:
      "$85 average order × 6 purchases a year × 65% margin = $331.50 of annual profit. With 15% churn, customers stay about 6.7 years, giving an LTV near $2,210. Against a $95 CAC that is 23:1 — either a great business or an under-funded acquisition budget.",
    faqs: [
      {
        q: "Revenue LTV or profit LTV?",
        a: "Profit LTV — that is why margin is an input. A revenue LTV of $1,000 at a 30% margin is really $300, and CAC must be judged against the $300.",
      },
      {
        q: "My churn is lumpy. Which number do I use?",
        a: "Use annual churn measured over a stable period. If customers leave in waves (seasonal contracts), measure cohorts rather than a single month.",
      },
      {
        q: "What if customers stay for decades?",
        a: "Cap the horizon at something defensible — many analysts model 3–5 years regardless, because discounting, competition and behaviour change make decade-long assumptions fragile.",
      },
      {
        q: "How do I calculate LTV for a subscription?",
        a: "Multiply monthly revenue per customer by gross margin, then divide by monthly churn. At $50 a month, an 80% margin and 4% monthly churn, LTV is $50 × 0.80 ÷ 0.04 = $1,000.",
      },
      {
        q: "What LTV:CAC ratio should I aim for?",
        a: "About 3:1 is the usual benchmark. Below roughly 1.5:1 you lose money on growth, and far above 5:1 you may be under-investing. In this example a $2,210 LTV supports a CAC of up to about $737 at 3:1.",
      },
      {
        q: "What is the difference between customer churn and revenue churn?",
        a: "Customer churn counts customers lost. Revenue churn counts revenue lost, including downgrades. Revenue churn can be lower than customer churn if the customers who stay spend more, so use the one that matches how you measure LTV.",
      },
      {
        q: "How can I raise LTV?",
        a: "Four levers: keep customers longer, raise order value, sell more often, and improve margin. Retention is usually the strongest, because lifespan is 1 ÷ churn and a small drop in churn lengthens it a lot.",
      },
    ],
  },
  "cpc-calculator": {
    howItWorks: [
      "CPC is total spend divided by clicks. It is the price of traffic itself — every other metric (CPA, ROAS) is built on top of it.",
      "The planning tab runs it forward: budget ÷ target CPC = expected clicks, so you can sanity-check platform forecasts before committing spend.",
      "Platform blends hide structure: one auction at $0.40 and another at $8.00 average to $4.20. If CPCs feel high, the cause is usually competition or relevance, not the bid alone.",
    ],
    example:
      "$2,400 of spend buying 860 clicks is a $2.79 CPC — $36 of clicks per $100. Plan the same budget at a $2.50 target and the forecast is 960 clicks; the gap between forecast and reality is your relevance score made visible.",
    faqs: [
      {
        q: "What is a good CPC?",
        a: "Whatever leaves margin after conversion. A $10 CPC is cheap for a $10,000 product and ruinous for a $15 one — judge CPC against conversion value, never in isolation.",
      },
      {
        q: "Why did my CPC rise?",
        a: "Usually more competition on your auctions, falling quality scores, or creative fatigue lowering CTR (which raises effective CPC almost everywhere).",
      },
      {
        q: "CPC or CPM bidding?",
        a: "CPC when you pay for engagement intent; CPM when reach is the goal or the platform's click prediction is strong. Test both where the platform allows.",
      },
    ],
    relatedLinks: [
      { text: "CPM calculator for impression pricing", href: "/advertising/cpm-calculator" },
      { text: "CTR calculator for click-through rate", href: "/advertising/ctr-calculator" },
      { text: "ad budget calculator to plan the spend", href: "/advertising/ad-budget-calculator" },
      { text: "ROAS calculator for return on ad spend", href: "/advertising/roas-calculator" },
      { text: "marketing ROI calculator for the profit view", href: "/marketing/marketing-roi-calculator" },
    ],
  },
  "cpm-calculator": {
    howItWorks: [
      "CPM is spend divided by impressions × 1,000 — the standard unit for buying attention rather than actions.",
      "The planning tab converts a budget and target CPM into expected impressions, which is how awareness campaigns should be scoped before launch.",
      "CPM is the top of every funnel: CPC = CPM ÷ (CTR × 1,000) × 1,000... in plain terms, your effective CPC is set by CPM and CTR together. Rising CPMs with flat CTRs is the classic creative-fatigue signature.",
    ],
    example:
      "$5,000 delivering 1.25M impressions is a $4.00 CPM — cheap for social, mid-range for display. The same budget at a $6 target buys about 833,000 impressions; anything materially below that forecast signals auction competition is higher than planned.",
    faqs: [
      {
        q: "What is a typical CPM?",
        a: "Social feeds commonly trade $5–$15; display $2–$10; premium video $20+. Season and audience specificity move it more than platform choice.",
      },
      {
        q: "Is a low CPM always good?",
        a: "Only if the impressions are relevant. Cheap, untargeted impressions produce the worst kind of metric: high reach, zero response.",
      },
      {
        q: "How does CPM relate to CPC?",
        a: "They are two views of the same spend: CPC ≈ CPM ÷ (CTR × 1,000). Halve your CTR at the same CPM and your effective CPC doubles.",
      },
    ],
    relatedLinks: [
      { text: "CPC calculator for cost per click", href: "/advertising/cpc-calculator" },
      { text: "CTR calculator to pair reach with response", href: "/advertising/ctr-calculator" },
      { text: "impression estimator for reach at a frequency", href: "/advertising/impression-estimator" },
      { text: "ad budget calculator to forecast the spend", href: "/advertising/ad-budget-calculator" },
      { text: "campaign performance calculator for whole-funnel metrics", href: "/marketing/campaign-performance-calculator" },
    ],
  },
  "ctr-calculator": {
    howItWorks: [
      "CTR is clicks ÷ impressions. It measures how well your creative and audience match — the purest early signal of ad quality, untouched by pricing or landing pages.",
      "The planning tab forecasts clicks from impressions at a target CTR, useful for briefing creative teams with concrete numbers instead of adjectives.",
      "Benchmarks vary wildly by intent: search ads commonly run 3–6% because the click is the point, while display and feeds run 0.5–1.5% because the audience is busy living. Compare within channel, never across.",
    ],
    example:
      "3,900 clicks from 120,000 impressions is a 3.25% CTR — strong for mixed placements, where the display layer usually drags blended rates toward 1–2%. At the same impressions, a 2% target CTR forecasts 2,400 clicks; the 1,500-click gap is the creative's contribution to the business.",
    faqs: [
      {
        q: "What is a good CTR?",
        a: "Within channel: search often 3–6%, display 0.5–1.5%, social feeds 0.5–2%. Your account history is the only benchmark that fully accounts for your audience and offer.",
      },
      {
        q: "Is a high CTR always good?",
        a: "Not always — curiosity-bait headlines can inflate CTR while attracting clicks that never convert. Watch CTR and CVR together.",
      },
      {
        q: "How do I raise CTR without clickbait?",
        a: "Tighter audience-message match: speak to one segment per ad, lead with the specific benefit, and match the landing page promise exactly.",
      },
    ],
    relatedLinks: [
      { text: "CPC calculator for cost per click", href: "/advertising/cpc-calculator" },
      { text: "CPM calculator for impression costs", href: "/advertising/cpm-calculator" },
      { text: "ROAS calculator for what a click is worth", href: "/advertising/roas-calculator" },
      { text: "campaign performance calculator for full-funnel metrics", href: "/marketing/campaign-performance-calculator" },
    ],
  },
  "roas-calculator": {
    steps: [
      { label: "ROAS", working: "$45,000 ÷ $9,000", result: "5.0x" },
      { label: "Break-even ROAS", working: "1 ÷ 0.55", result: "1.82x" },
      { label: "Headroom above break-even", working: "5.0 − 1.82", result: "3.18x" },
      { label: "Gross profit", working: "$45,000 × 55%", result: "$24,750" },
      { label: "Profit after ad spend", working: "$24,750 − $9,000", result: "$15,750" },
      { label: "Revenue needed for a 6x target", working: "6 × $9,000", result: "$54,000" },
    ],
    howItWorks: [
      "ROAS is revenue ÷ ad spend — the headline efficiency of a campaign. But it is only meaningful next to your break-even ROAS: 1 ÷ gross margin.",
      "At a 55% margin, break-even is 1.82x: below that ROAS, every sale loses money however good the dashboard looks. Above it, the profit-after-spend figure shows what the campaign actually banked.",
      "The target tab answers the scaling question: revenue needed to hit a target ROAS at current spend, and how much spend headroom remains before efficiency slips.",
    ],
    example:
      "$45,000 of revenue on $9,000 of spend is a 5.0x ROAS. At a 55% margin, break-even sits at 1.82x, so the campaign is 3.18x above the line and banked about $15,750 of gross profit. To hit a 6x target at the same spend, revenue must reach $54,000.",
    faqs: [
      {
        q: "What is a good ROAS?",
        a: "Whatever clears your margin with room to grow. Margin decides it: at 20% margin you need 5x to break even; at 60% margin, 1.67x. There is no universal 'good'.",
      },
      {
        q: "Should ROAS use revenue or profit?",
        a: "Platform ROAS is revenue-based because that is what ad platforms can see. Decisions should use the profit view — which is why the break-even line exists.",
      },
      {
        q: "How do I scale spend without killing ROAS?",
        a: "Step budgets up in increments and watch the margin-adjusted profit, not the ROAS percentage. Rising CPAs are fine while profit per dollar stays positive.",
      },
      {
        q: "Is ROAS the same as ROI?",
        a: "No. ROAS compares revenue to spend; ROI compares profit to spend after margin. A 4x ROAS at a 20% margin is an ROI of −20% — the difference that separates buyers from optimizers.",
      },
      {
        q: "How do I work out my break-even ROAS?",
        a: "Divide 1 by your gross margin. A 40% margin needs 2.5x, a 25% margin needs 4x, and a 55% margin needs 1.82x. Anything above that line is profit before overheads.",
      },
      {
        q: "Why is my platform ROAS different from this one?",
        a: "Platforms count conversions with their own attribution window and often include view-through sales and revenue that later got refunded. Use net revenue after returns for decisions, and treat the platform figure as a guide.",
      },
      {
        q: "What is MER and how does it differ from ROAS?",
        a: "MER (marketing efficiency ratio) is total revenue ÷ total marketing spend across all channels. It avoids attribution fights between platforms. Use ROAS to compare campaigns and MER to judge the whole business.",
      },
      {
        q: "Should refunds and discounts come off revenue?",
        a: "Yes. ROAS on gross revenue overstates efficiency when returns are high. Enter revenue after refunds and discounts so the break-even line means something.",
      },
    ],
    relatedLinks: [
      { text: "marketing ROI calculator for the profit view", href: "/marketing/marketing-roi-calculator" },
      { text: "campaign performance calculator for whole-campaign metrics", href: "/marketing/campaign-performance-calculator" },
      { text: "CPC calculator for traffic costs", href: "/advertising/cpc-calculator" },
      { text: "CTR calculator for click-through rate", href: "/advertising/ctr-calculator" },
    ],
  },
  "ad-budget-calculator": {
    howItWorks: [
      "Every dollar of spend flows through a short chain: budget ÷ CPC = clicks, clicks × conversion rate = orders, orders × average order value = revenue.",
      "The forecast tab runs that chain forward on a budget; the goal tab runs it backwards — a revenue target ÷ the return each dollar produces = the budget required.",
      "The return per dollar (your projected ROAS) is the single number to interrogate: it is set entirely by CPC, CVR and AOV, so improving any one of the three lifts the whole plan.",
    ],
    example:
      "A $10,000 budget at a $2.00 CPC buys 5,000 clicks; at a 2.5% conversion rate that is 125 orders with an $80 CPA, and $120 order value turns it into $15,000 of revenue — a 1.5x return per dollar. To hit a $45,000 goal on the same funnel, the budget must rise to $30,000.",
    faqs: [
      {
        q: "What numbers should I plug in?",
        a: "Recent, channel-specific ones: CPC from the last 30 days of the account, CVR from the actual landing page analytics, AOV from the last 90 days of orders. Media-kit averages flatter every input.",
      },
      {
        q: "Does the budget include creative and agency fees?",
        a: "No — this models working spend only. Layer management fees and production costs on top before you commit, since they come out of the same P&L line.",
      },
      {
        q: "What ROAS should I demand from a forecast?",
        a: "Whatever clears your break-even ROAS (1 ÷ gross margin) with headroom. At a 50% margin that means 2x minimum; anything below the line loses money at any budget size.",
      },
    ],
    relatedLinks: [
      { text: "CPC calculator to check the click price", href: "/advertising/cpc-calculator" },
      { text: "CPM calculator for awareness campaigns", href: "/advertising/cpm-calculator" },
      { text: "ROAS calculator to set the target return", href: "/advertising/roas-calculator" },
      { text: "marketing ROI calculator for profit after spend", href: "/marketing/marketing-roi-calculator" },
    ],
  },
  "impression-estimator": {
    howItWorks: [
      "Impressions are the raw buy: budget ÷ CPM × 1,000. Reach is what matters for awareness, and it is impressions divided by frequency — how many times each person sees the ad.",
      "The estimator runs both directions: from budget to reach at a frequency, or from a reach goal back to the budget it costs at the going CPM.",
      "Cost per person reached is the quiet KPI of awareness buys — it moves with frequency faster than with anything else, because frequency multiplies impressions per unique person.",
    ],
    example:
      "$6,000 at a $7.50 CPM buys 800,000 impressions. At a 2.4x frequency that is roughly 333,000 unique people at $0.018 per person. The same reach at a 3.6x frequency would need 1.2M impressions — half again the budget for the same people, three more views each.",
    faqs: [
      {
        q: "What frequency should I plan for?",
        a: "Two to four views per person is the usual band for awareness. Below two, the message rarely registers; far above four, you are paying to fatigue the same people.",
      },
      {
        q: "Why is my actual reach lower than estimated?",
        a: "Frequency is rarely even: some people see the ad ten times while others see it once. Platforms report average frequency, so real unique reach usually lands below the clean estimate.",
      },
      {
        q: "Does this work for video views?",
        a: "Yes — impressions map to video impressions (not completed views). If the goal is completed views, add an estimated completion rate on top.",
      },
    ],
  },
  "reach-frequency-calculator": {
    howItWorks: [
      "Reach × frequency = impressions is the identity behind every media plan: 1,000,000 impressions can be 1,000,000 people once, or 500,000 people twice, or 250,000 people four times.",
      "Coverage is reach as a share of the addressable audience; GRPs multiply coverage by frequency, which is why 50% at 1.5x and 25% at 3x both price at 75 GRPs but reach very different campaigns.",
      "The comparison table re-runs reach at several frequencies, showing exactly what each frequency decision costs in people reached.",
    ],
    example:
      "1.5M impressions at a 1.5x frequency on a 2M audience reach 1,000,000 people — 50% coverage, 75 GRPs. Push frequency to 3x and coverage halves to 25%: the same budget now talks to fewer people, more often, which is a retargeting shape rather than a launch shape.",
    faqs: [
      {
        q: "What are GRPs and do I need them?",
        a: "Gross rating points are coverage × frequency — the traditional currency of media buying. You only need them when comparing plans or briefing agencies used to trading in GRPs.",
      },
      {
        q: "Is high frequency bad?",
        a: "Past roughly 3–4 exposures per week, extra views mostly add cost and fatigue. Frequency ceilings and rotation exist precisely to cap this.",
      },
      {
        q: "What audience size should I enter?",
        a: "The addressable audience the platform can actually deliver to — your targeting definition, not the platform's total user count.",
      },
    ],
  },
  "media-planning-calculator": {
    howItWorks: [
      "Each channel's share of the budget buys impressions at its own CPM, and those impressions produce clicks at the channel's own CTR — the same math that governs each buy in the platform.",
      "The blended view is what management actually approves: one CPM, one CTR, one effective CPC across the whole plan, weighted by where the money went.",
      "Per-channel effective CPC is the sanity check: CPM ÷ (CTR × 10) should land near the CPCs you see in-platform, or the plan's assumptions need correcting before it ships.",
    ],
    example:
      "A $20,000 plan split 50/30/20 across search, social and display delivers about 1.78M impressions and 18,300 clicks. Search's $90 CPM looks expensive until its 4.5% CTR lands clicks at $2.00; display's $4 CPM is cheap until its 0.6% CTR makes every click nearly as dear. Blended: an $11.25 CPM, a 1.03% CTR and a $1.09 effective CPC.",
    faqs: [
      {
        q: "Why is search's CPM so high?",
        a: "Search sells intent, and its click rates run 3–6% — so the same click costs a much higher CPM. Judge search on CPC and conversion, never on CPM.",
      },
      {
        q: "How should I split the budget?",
        a: "Start from the role each channel plays — capture demand, create demand, cheap frequency — then move share toward whichever marginal dollar produces the most profitable next click.",
      },
      {
        q: "Can I add more channels?",
        a: "The three rows cover the standard split, but the math is per-channel: run the tool again for video, podcast or OOH lines and add the totals into the plan.",
      },
    ],
  },
  "profit-margin-calculator": {
    steps: [
      { label: "Gross profit", working: "$45,000 − $27,000", result: "$18,000" },
      { label: "Gross margin", working: "$18,000 ÷ $45,000", result: "40.0%" },
      { label: "Markup", working: "$18,000 ÷ $27,000", result: "66.7%" },
      { label: "Per $100 of sales", working: "$100 × 40%", result: "$40 kept, $60 to cost" },
      { label: "Why they differ", working: "Same $18,000 of profit, divided by price for margin and by cost for markup", result: "40% vs 66.7%" },
    ],
    howItWorks: [
      "Gross margin is profit ÷ revenue: what share of every sales dollar survives after the direct cost of the product or service. It is the number lenders, investors and pricing decisions all start from.",
      "Markup is the same profit described against cost instead of price — a 40% margin is a 66.7% markup. The two get swapped constantly, and the error quietly misprices products.",
      "The cost bar shows the split of every $100 of revenue between cost and profit, so the margin stops being an abstraction and becomes a picture.",
    ],
    example:
      "$45,000 of revenue against $27,000 of COGS leaves $18,000 of gross profit — a 40% margin and a 66.7% markup. Every $100 of sales keeps $40; at a 55% margin the same $100 would keep $55, which is why two-point margin moves are worth real arguments.",
    faqs: [
      {
        q: "Gross, operating or net margin?",
        a: "This is gross margin: revenue minus direct costs. Operating margin subtracts overheads too, net margin subtracts everything including tax. Compare each against its own kind.",
      },
      {
        q: "What is a good gross margin?",
        a: "Varies by model: product businesses commonly run 25–50%, services 50–70%, software 70%+. Direction matters more than the absolute: margin should be stable or rising.",
      },
      {
        q: "Which should I quote — margin or markup?",
        a: "Margin, internally. It is the version that connects to the P&L, and pricing targets set in markup routinely produce thinner margins than intended.",
      },
      {
        q: "My margin is high but cash is tight. Why?",
        a: "Margin is profitability per sale, not cash flow. Slow receivables, inventory and loan payments can starve a high-margin business — check the cash cycle next.",
      },
      {
        q: "How do I calculate the selling price for a target margin?",
        a: "Divide cost by (1 − margin). For a $27 cost and a 40% margin, $27 ÷ 0.60 = $45. Multiplying cost by 1.40 would give $37.80, which is only a 28.6% margin.",
      },
      {
        q: "How do I convert between margin and markup?",
        a: "Markup = margin ÷ (1 − margin), and margin = markup ÷ (1 + markup). A 50% margin is a 100% markup, a 25% margin is a 33.3% markup, and a 40% margin is a 66.7% markup.",
      },
      {
        q: "Which costs go into COGS?",
        a: "Costs that exist only because you made or delivered the product: materials, direct labor, packaging, freight in, and often payment processing and shipping to the customer. Rent, salaries and marketing are operating costs. Pick a consistent rule and keep it.",
      },
      {
        q: "What does a negative margin mean?",
        a: "You sell below your direct cost, so every sale loses money before overheads. The fix is price, product cost or both, because volume only makes the loss larger.",
      },
    ],
  },
  "markup-calculator": {
    howItWorks: [
      "Price from markup is cost × (1 + markup): a $60 cost at a 75% markup prices at $105, adding $45 of profit per unit.",
      "The reverse tab reads an existing price backwards: profit over cost gives the markup, and profit over price gives the margin it actually delivers.",
      "Every markup has a margin twin — 75% on cost is 42.9% of price — and the calculator always shows both, because quoting one while meaning the other is the most common pricing mistake in retail.",
    ],
    example:
      "A $60 unit at a 75% markup prices at $105 with $45 profit. Expressed as margin that is 42.9% — so if the target was 'a 75% margin', the price must be $240, not $105. Same cost, very different business.",
    faqs: [
      {
        q: "What markup should a product carry?",
        a: "Enough to cover overheads and profit after the direct cost — commonly 50–100% in retail, more where service or exclusivity is part of the product. Work backwards from the margin the business needs.",
      },
      {
        q: "Is keystone pricing (2x cost) enough?",
        a: "A 100% markup is a 50% margin, which is healthy for many goods — but thin once discounts, shrinkage and returns enter. Price for the margin after your real selling pattern, not the sticker one.",
      },
      {
        q: "Can I use this for services?",
        a: "Yes, with 'cost' as the direct delivery cost (contractor time, software, materials). Overhead recovery belongs in the markup, not the cost line.",
      },
    ],
  },
  "break-even-calculator": {
    steps: [
      { label: "Contribution per unit", working: "$45 − $27", result: "$18" },
      { label: "Break-even units", working: "$12,000 ÷ $18", result: "666.7, so 667 units" },
      { label: "Break-even revenue", working: "666.7 × $45", result: "$30,000" },
      { label: "Profit at 800 units", working: "800 × $18 − $12,000", result: "$2,400" },
      { label: "Margin of safety", working: "(800 − 666.7) ÷ 800", result: "16.7%" },
    ],
    howItWorks: [
      "Each unit sold contributes price minus variable cost — the contribution margin. Fixed costs ÷ contribution per unit is the break-even point: the units that must sell before the business earns anything.",
      "Break-even revenue multiplies those units by price, which is the monthly sales figure to clear before profit begins.",
      "Margin of safety compares current sales to the break-even point: how far volume can fall before losses start. It turns the break-even math from a curiosity into a risk measure.",
    ],
    example:
      "$12,000 of fixed costs, a $45 price and $27 variable cost give $18 of contribution per unit — 667 units or $30,000 of revenue to break even. Selling 800 units leaves a 16.7% safety margin: one slow month from losses, and a warning to fix margins before scaling spend.",
    faqs: [
      {
        q: "What counts as a fixed cost?",
        a: "Costs that do not move with each unit: rent, salaries, software, insurance. Payments that scale with volume (materials, shipping, transaction fees) are variable.",
      },
      {
        q: "Semi-variable costs — where do they go?",
        a: "Split them: the base that exists at zero volume is fixed, the per-unit part joins variable cost. A phone plan with a per-minute rate is the classic case.",
      },
      {
        q: "Can I break even per product line?",
        a: "Yes — run the tool per line with that line's price, variable cost and its share of fixed costs. Blended break-evens hide which product carries the rent.",
      },
      {
        q: "How do I lower my break-even point?",
        a: "Three levers: cut fixed costs, raise price, cut variable cost. Raising price works fastest because it improves contribution on every unit at once.",
      },
      {
        q: "How do I include a profit target?",
        a: "Add the target to fixed costs before dividing. To earn $6,000 on top of $12,000 fixed costs at $18 contribution per unit, you need ($12,000 + $6,000) ÷ $18 = 1,000 units.",
      },
      {
        q: "How does a price change move break-even?",
        a: "Raise the price from $45 to $50 and contribution grows from $18 to $23, so break-even drops from 667 units to 522. Cutting variable cost works the same way, but price changes need no supplier negotiation.",
      },
      {
        q: "Is break-even the same as payback period?",
        a: "No. Break-even is the sales volume per period where profit is zero. Payback is how long it takes to recover a one-off investment. A business can break even every month and still be years from paying back its startup cost.",
      },
      {
        q: "Can I use break-even for a subscription business?",
        a: "Yes. Treat one customer-month as a unit: price is monthly revenue per customer, variable cost is what each customer costs to serve, and the answer is how many paying customers you need each month to cover fixed costs.",
      },
    ],
  },
  "pricing-calculator": {
    howItWorks: [
      "Pricing for a margin divides cost by (1 − margin): a $60 cost at a 55% margin needs $133.33, because profit must be 55% of the final price, not of the cost.",
      "The margin ladder shows prices at 40%, 50% and 60% targets, so pricing conversations happen over a range rather than a single fragile number.",
      "The market tab inverts the question: given the price the market already pays, what margin survives? That gap between required and achieved margin is the real pricing decision.",
    ],
    example:
      "A $60 cost at a 55% target prices at $133.33 — a 122% markup, which is why '55% margin' and '55% markup' produce wildly different prices. If the market pays $110 for the same unit, the margin is only 45.5%, and either cost must fall $10 or positioning must justify the higher price.",
    faqs: [
      {
        q: "Cost-plus or value-based pricing?",
        a: "Cost-plus sets the floor — the minimum viable price. Value-based sets the ceiling — what the outcome is worth. Healthy prices sit between, and this calculator maps the floor precisely.",
      },
      {
        q: "Does this include payment fees and returns?",
        a: "Only if you add them to unit cost. For most goods, adding the average per-order fee and expected return rate to cost gives a truer floor price.",
      },
      {
        q: "What margin should I target?",
        a: "Backwards from overheads and profit goal ÷ expected volume. The target margin is whatever makes the whole P&L work at realistic sales — not a number borrowed from an industry table.",
      },
    ],
  },
  "discount-calculator": {
    howItWorks: [
      "The headline math is simple: list price × (1 − discount) = final price, and the difference is what the customer saves.",
      "The business math is not: margin falls faster than price, because the discount comes straight out of profit. A 20% discount on a 44% margin item leaves 30% — a third of the margin gone.",
      "Volume needed compares profit per unit before and after: selling at the discounted price must produce 1.8x the units to earn the same total profit. That multiplier is the real test of every promotion.",
    ],
    example:
      "$249 at 20% off sells for $199.20 — $49.80 off for the customer. With a $140 cost, margin falls from 43.8% to 29.7%, and profit per unit drops from $109 to $59.20. The promotion now needs 1.84x the volume just to match the profit of selling undiscounted.",
    faqs: [
      {
        q: "When is a discount worth it?",
        a: "When it buys something: cleared inventory, new-customer acquisition, or volume the business can actually monetize. A discount with no strategic job is a margin donation.",
      },
      {
        q: "Is 20% off twice as costly as 10% off?",
        a: "Worse. Discounts compound against margin: the second 10% comes entirely out of the thinner remaining margin. Stacked discounts deserve this math every time.",
      },
      {
        q: "How do I protect margin while discounting?",
        a: "Conditions: bundles, minimum baskets, limited windows, member-only pricing. Each constraint limits the discount's cost while keeping the psychological pull.",
      },
    ],
  },
  "commission-calculator": {
    howItWorks: [
      "Straight commission multiplies revenue by the rate; base-plus adds salary on top, which is the standard OTE structure for most sales teams.",
      "Effective rate — total pay ÷ revenue — is what the plan actually costs as a share of sales. Base salaries quietly push it above the headline commission percentage.",
      "The earnings ladder shows pay at three revenue levels, which is exactly the table reps and managers argue quotas over — now computed instead of guessed.",
    ],
    example:
      "$85,000 of monthly sales at a 6% rate earns $5,100 in commission; on a $2,800 base the rep takes home $7,900 — an effective 9.3% of revenue, not 6%. Sales needed for a $10,000 month: $120,000. That gap between headline and effective rate is where comp plans are really designed.",
    faqs: [
      {
        q: "Commission on revenue or on margin?",
        a: "Revenue plans are simpler and standard; margin plans protect profitability on discounting-heavy sales. Whichever you choose, the calculator works — enter margin dollars as revenue for margin plans.",
      },
      {
        q: "How is OTE set?",
        a: "OTE = base + commission at 100% of quota. If the numbers here don't sum to the advertised OTE at quota, the plan or the job ad is miscalibrated.",
      },
      {
        q: "Should tiers accelerate payout?",
        a: "Commonly yes — higher rates above quota keep top performers selling. Model a tier by running this tool at each rate band and blending the result at expected volume.",
      },
    ],
  },
  "shipping-cost-calculator": {
    howItWorks: [
      "Carriers bill the greater of actual weight and dimensional weight (L × W × H ÷ 139 for inches and pounds). A big light box is charged as if it were heavy, because it eats trailer space.",
      "Each destination zone has a base rate plus a per-pound rate. Zones follow distance bands: a Zone 2 parcel across town costs a fraction of the same box crossing the country at Zone 8.",
      "The service multiplier then scales freight: ground is the baseline, two-day express runs roughly 1.75×, and overnight about 3×. Packaging and handling are added last so they never hide inside the freight line.",
    ],
    example:
      "A 4 lb parcel in a 14×10×6 box at Zone 4 has a dim weight of 6.0 lb, so it bills at 6 lb: $15.00 freight on ground, $26.25 express, $46.50 overnight. With $1.50 packaging, ground all-in is $16.50 — and the box, not the product, is deciding the price.",
    faqs: [
      {
        q: "Why does my light parcel cost more than a heavy one?",
        a: "Dimensional weight. Carriers charge for space as much as mass — L×W×H ÷ 139 sets the minimum billable weight. Downsize the box and the price usually drops a zone or a tier.",
      },
      {
        q: "How do I find my zone?",
        a: "Zones are distance bands from your warehouse: Zone 2 is up to ~150 miles, Zone 8 the farthest. Your carrier's zone chart maps destination ZIPs — most e-commerce orders to the coasts land in Zones 5–8.",
      },
      {
        q: "Are these exact carrier rates?",
        a: "No — these are planning estimates from typical published base and per-pound rates. Carrier surcharges (fuel, residential, peak season) stack on top; get the live rate sheet before quoting customers.",
      },
      {
        q: "Should I offer free shipping?",
        a: "Run the numbers: free shipping is a price cut, and this tool tells you the size of it. Many stores fold a flat $6–$9 shipping estimate into product prices instead.",
      },
    ],
  },
  "invoice-generator": {
    steps: [
      { label: "Design", working: "1 × $1,800", result: "$1,800" },
      { label: "Copywriting", working: "6 × $180", result: "$1,080" },
      { label: "Analytics", working: "2 × $240", result: "$480" },
      { label: "Subtotal", working: "$1,800 + $1,080 + $480", result: "$3,360" },
      { label: "Tax at 8.5%", working: "$3,360 × 0.085", result: "$285.60" },
      { label: "Total due", working: "$3,360 + $285.60", result: "$3,645.60" },
      { label: "Due date", working: "Issue date + 14 days (Net 14)", result: "14 days after issue" },
    ],
    howItWorks: [
      "Each line item multiplies quantity by rate, and the subtotal is the sum of those amounts. Tax applies to the subtotal in one step — no compounding surprises.",
      "The due date is the issue date plus your payment terms (Net 14 by default). The whole invoice recalculates live as you edit any field.",
      "Print opens your browser's print dialog with a clean, standalone layout — choose 'Save as PDF' as the destination. The HTML download gives you a self-contained file you can email or archive.",
    ],
    example:
      "The sample invoice: $1,800 design, 6 × $180 copywriting, 2 × $240 analytics = $3,360 subtotal, plus 8.5% tax ($285.60) = $3,645.60 due. Issued today, it is due in 14 days — Net 14, the standard freelance term.",
    faqs: [
      {
        q: "Is this a legal invoice for tax purposes?",
        a: "It contains everything an invoice needs: parties, date, itemisation, tax and total. Requirements vary by country (VAT numbers, sequential numbering) — add those details in the fields and notes if yours require them.",
      },
      {
        q: "How do I save it as a PDF?",
        a: "Click 'Print / save as PDF' and pick 'Save as PDF' in the print dialog. That produces a clean one-page document without tool UI around it.",
      },
      {
        q: "What payment terms should I use?",
        a: "Net 14 is the freelancer default; Net 30 for corporate clients. Shorter terms get paid sooner — Net 7 is increasingly common for small projects.",
      },
      {
        q: "Does my data get uploaded anywhere?",
        a: "No. Everything is generated in your browser and never leaves the page — safe for client details.",
      },
    ],
  },
  "meta-title-generator": {
    howItWorks: [
      "Six title patterns run against your keyword and brand: guide, brand-append, how-to, year-stamped, explainer and listicle — the formats that consistently earn clicks across search studies.",
      "Each option is measured against Google's ~60-character display budget. Titles that run long get cut on mobile first, where the practical limit is closer to 45 characters.",
      "Front-loading the keyword matters most: the closer a word sits to the start of the title, the more weight users and crawlers give it when scanning results.",
    ],
    example:
      "Keyword “Email marketing” with brand “Brightlist” produces “Email marketing: The Complete Guide for 2026” (43 chars — green), “Email marketing — Brightlist” (28 — short but clean) and a listicle at 47 chars. Two of six over-run 60 characters, which is normal: pick the best-fitting three and A/B them.",
    faqs: [
      {
        q: "What is the ideal meta title length?",
        a: "30–60 characters. Under 30 wastes SERP real estate; over 60 gets truncated with an ellipsis. Measure in characters — pixel width varies by letter, so thin letters buy you a little extra room.",
      },
      {
        q: "Should I include my brand name?",
        a: "Yes, if it fits: brand names build recognition and can lift click-through on repeated searches. Put it at the end after a pipe or dash so the keyword stays in front.",
      },
      {
        q: "Does Google rewrite my titles?",
        a: "Often — studies put rewrites around 60% of results, usually when titles are stuffed, too long, or mismatched to the query. A clean, keyword-first title under 60 characters is your best defence against rewrites.",
      },
      {
        q: "Can I use the same pattern for every page?",
        a: "Use the patterns, vary the structure. If every page is “X: The Complete Guide”, your site looks templated to users scanning results — rotate formats across your calendar.",
      },
    ],
  },
  "meta-description-generator": {
    howItWorks: [
      "Four description formulas combine your keyword, one benefit and one call to action — the three elements that decide whether a searcher clicks your result or the one below it.",
      "Length is measured against the ~155–160 character desktop display window. The pill turns amber below 120 (wasted space) and red above 160 (guaranteed truncation).",
      "Descriptions do not affect ranking directly — they affect click-through rate, which compounds: more clicks on the same position tells Google searchers prefer your result.",
    ],
    example:
      "For “project management” + “ship projects 2 weeks faster”: the direct variant lands at 141 characters — inside budget with room for Google's bolded query terms. The longest variant runs 168 and will lose its final phrase on desktop.",
    faqs: [
      {
        q: "How long should a meta description be?",
        a: "Aim for 120–158 characters. Google truncates around 155–160 on desktop and less on mobile, and short descriptions waste the selling space you are given.",
      },
      {
        q: "Do keywords in the description help ranking?",
        a: "Not directly — but Google bolds words matching the query, and bolded terms catch eyes. Include the keyword naturally for the bold, not for the algorithm.",
      },
      {
        q: "What if I leave the description empty?",
        a: "Google writes one for you from page text — usually the first suitable sentence, which rarely sells the click. A hand-written description is one of the highest-leverage 10 minutes in on-page SEO.",
      },
      {
        q: "Should every page have a unique description?",
        a: "Yes. Duplicate descriptions tell Google your pages compete with each other, and users notice the copy-paste. Unique, specific descriptions are worth their weight in CTR.",
      },
    ],
  },
  "serp-snippet-preview": {
    howItWorks: [
      "The preview mimics Google's desktop result card: favicon initial, site name, breadcrumb URL, 19px blue title and grey description — the elements a searcher actually scans.",
      "Title truncation is estimated in pixels, not characters, the way Google measures: roughly 580px of rendering space. The model budgets ~8.6px per character and cuts with an ellipsis when you run over.",
      "The breadcrumb reconstructs from your URL path: /advertising/roas-calculator renders as “Advertising › Roas Calculator”, matching how Google often displays sectioned URLs.",
    ],
    example:
      "Paste “ROAS Calculator — Measure Every Ad Dollar | ToolDeck” (52 chars, ~447px) and it renders in full. Add one more clause and the pixel estimate crosses 580px — the preview shows the ellipsis before Google does.",
    faqs: [
      {
        q: "Why measure the title in pixels instead of characters?",
        a: "Google allocates rendering width, not a character count. “W” and “M” eat roughly twice the width of an “i”, so 60 wide characters can truncate while 65 narrow ones fit. Pixel estimation is the honest test.",
      },
      {
        q: "Does the preview show mobile too?",
        a: "The card mirrors desktop proportions; mobile is tighter (roughly 45–50 characters of title). If your title fits desktop at ~55 chars, treat mobile as likely truncated and front-load the essential words.",
      },
      {
        q: "Will Google display my breadcrumb like this?",
        a: "Usually, when the URL has a clear structure and the site publishes BreadcrumbList schema. Flat URLs without a path render the bare domain instead.",
      },
      {
        q: "What makes searchers click one result over another?",
        a: "Promise + proof: the title sets the promise, the description gives one concrete benefit, and the URL confirms relevance. All three are editable in this preview.",
      },
    ],
  },
  "keyword-density-checker": {
    howItWorks: [
      "The text is tokenised to words and counted as single words, bigrams (two-word phrases) and trigrams (three-word phrases). Density is each phrase's count over the number of phrases of that length.",
      "Stop-word filtering excludes any phrase containing the, and, of and friends — those dominate raw counts and hide the phrases that matter. Toggle it off to see raw frequency.",
      "The verdict thresholds follow common practice: 1–2% for your top phrase is natural writing, 2–3% is worth diversifying, and above ~3% starts to look like keyword stuffing to search quality systems.",
    ],
    example:
      "The 57-word sample repeats “email marketing” four times — 8.7% of bigrams, deep in the red zone. Two mentions become “segmented email campaigns” and “each send” and the piece reads naturally again without losing relevance.",
    faqs: [
      {
        q: "What keyword density should I aim for?",
        a: "There is no official target — but 1–2% for the top phrase is where natural writing lands. Worry less about hitting a number and more about not repeating one phrase mechanically.",
      },
      {
        q: "Is keyword density still an SEO ranking factor?",
        a: "Not as a target — but stuffing is a negative signal, so the ceiling matters more than the floor. Cover the topic's vocabulary instead and density takes care of itself.",
      },
      {
        q: "Why filter stop words?",
        a: "Without filtering, “of the” and “in the” top almost every English text's bigram list. Filtering surfaces the two- and three-word phrases users actually search for.",
      },
      {
        q: "How long should the analysed text be?",
        a: "Analyse the full page — a section is too small for percentages to mean anything. Below ~150 words, treat every density figure as noise.",
      },
    ],
  },
  "robots-txt-generator": {
    howItWorks: [
      "A robots.txt is a list of user-agent groups: each bot reads the first group that matches its name (or the * wildcard) and follows the Disallow/Allow rules inside it.",
      "Three presets cover the common cases: standard (block private areas like /admin/ and checkout), allow-all (the public default) and block-all (staging, where you want nothing indexed).",
      "The Sitemap line at the bottom is technically outside the standard but supported by every major engine — it tells crawlers where the full URL inventory lives. Crawl-delay is respected by Bing and most minor bots; Google ignores it (use Search Console settings instead).",
    ],
    example:
      "The standard preset with four disallowed paths and a sitemap URL produces a 8-line file: block /admin/, /cart, /checkout and /thank-you for all bots, then declare the sitemap. Upload it to https://yoursite.com/robots.txt — the root, or it does nothing.",
    faqs: [
      {
        q: "Does Disallow keep a page out of Google?",
        a: "No — it stops crawling, not indexing. A disallowed page can still appear in results (without a snippet) if other pages link to it. To truly exclude a page, use a noindex meta tag and let it be crawled.",
      },
      {
        q: "Where exactly does robots.txt go?",
        a: "At the domain root: https://yoursite.com/robots.txt. Subdomains need their own file, and the filename is case-sensitive on most servers.",
      },
      {
        q: "Should I block GPTBot and AI crawlers?",
        a: "A policy decision, not an SEO one. Blocking keeps your content out of AI training datasets; allowing it can widen distribution. Many sites allow with attribution expectations — there is no universal answer.",
      },
      {
        q: "How do I test my robots.txt?",
        a: "Search Console's robots.txt report shows the live file and flags syntax errors. After any change, request a re-fetch — a broken robots.txt can hide your whole site for weeks.",
      },
    ],
  },
  "xml-sitemap-generator": {
    howItWorks: [
      "Each URL becomes a <url> entry wrapped in the sitemaps.org 0.9 namespace — the schema Google, Bing and every major engine reads. Invalid lines (missing http/https) are skipped and counted so you can fix them.",
      "lastmod is stamped with today's date — the field search engines actually use, because it tells them when to re-check the page. changefreq and priority are declared but treated as weak hints.",
      "The result is saved as sitemap.xml and submitted in Search Console. Submission starts discovery; internal links remain what actually distributes crawl priority.",
    ],
    example:
      "Four URLs — home, /pricing, /blog/email-marketing-guide and /tools/roas-calculator — produce a 28-line sitemap with weekly changefreq and 0.8 priority. The counter reports “4 URLs included, 0 skipped”, ready for Search Console.",
    faqs: [
      {
        q: "How many URLs fit in one sitemap?",
        a: "50,000 URLs or 50MB uncompressed — far beyond most sites. Past that, split into multiple sitemaps and list them in a sitemap index file.",
      },
      {
        q: "Do I still need a sitemap if my site is small?",
        a: "It costs nothing and speeds up discovery of new pages, especially for sites without strong internal linking. Search Console also reports indexing status per submitted URL — free diagnostics.",
      },
      {
        q: "What is the difference between lastmod and changefreq?",
        a: "lastmod is a fact (when the page genuinely changed); changefreq and priority are suggestions engines largely ignore. Keep lastmod honest — fake dates erode trust in the whole file.",
      },
      {
        q: "Should pages with noindex be in the sitemap?",
        a: "No — a sitemap is a recommendation of index-worthy URLs. Submitting noindex pages sends contradictory signals and wastes crawl budget.",
      },
    ],
  },
  "url-slug-generator": {
    howItWorks: [
      "Each line is normalised: accents stripped (café → cafe), punctuation removed, everything lowercased, then whitespace and dashes collapsed into your chosen separator.",
      "Optional stop-word removal drops the, of, in and friends — leaving shorter, more keyword-dense slugs. It is optional because very short slugs can lose meaning (“the-cost-of-x” → “cost-x”).",
      "Length trimming cuts on a word boundary, never mid-word: a 60-character cap trims “ultimate-buyers-guide-for” at the last whole separator, preserving readable words.",
    ],
    example:
      "“Café Racer: The Ultimate Buyer's Guide” becomes cafe-racer-the-ultimate-buyers-guide (36 chars). With stop words removed it tightens to cafe-racer-ultimate-buyers-guide — same meaning, cleaner URL, still unambiguous.",
    faqs: [
      {
        q: "Hyphens or underscores in URLs?",
        a: "Hyphens — Google treats them as word separators; underscores historically join words. tooldeck-example vs tooldeck_example: only one parses as two words.",
      },
      {
        q: "How long should a slug be?",
        a: "3–5 meaningful words. Users read slugs in results and paste them as links; short keyword-dense slugs survive both. Everything after ~60 characters is ignored by most engines.",
      },
      {
        q: "Can I change a slug after publishing?",
        a: "Yes, but always add a 301 redirect from the old URL. Changing a slug without a redirect throws away the page's accumulated link equity and history.",
      },
      {
        q: "Should slugs include dates or categories?",
        a: "Prefer not. Dates expire (“2026 tips” reads stale in 2027) and category prefixes break when you re-organise. Keep the slug about the content itself.",
      },
    ],
  },
  "schema-markup-generator": {
    howItWorks: [
      "JSON-LD is Google's preferred structured-data format: a <script type=\"application/ld+json\"> block describing the page in schema.org vocabulary, separate from the visible HTML.",
      "Each type maps your inputs to the required and recommended properties — Article needs headline, author and dates; Product needs name and an Offer; FAQPage needs question/answer pairs.",
      "The output is a copy-paste snippet for the page's <head> or <body>. Validate it in Google's Rich Results Test — eligibility for stars, FAQ dropdowns and price badges is checked there.",
    ],
    example:
      "The FAQ preset with two question pairs yields a FAQPage block with mainEntity array — the exact structure that wins expandable FAQ results. The Article preset headlines “Email Marketing: The Complete Guide” with author and today's date pre-filled.",
    faqs: [
      {
        q: "Which schema types actually produce rich results?",
        a: "The reliable set: Article, Product (with reviews), FAQPage, HowTo, LocalBusiness, Organization, BreadcrumbList and Event. Google's gallery in Search Central documents each one's eligibility rules.",
      },
      {
        q: "Where do I paste the JSON-LD?",
        a: "Inside the <head> or top of <body> of the specific page. One script block per type; a page can carry several (an article that is also an FAQ gets both).",
      },
      {
        q: "Does schema markup improve rankings?",
        a: "Not directly — it improves how the result looks, which lifts click-through. Rich results occupy more screen space and answer pre-click questions, and that CTR gain compounds like any other.",
      },
      {
        q: "Can I mark up content that isn't visible on the page?",
        a: "No. Structured data must describe content that exists on the page. Hidden FAQ markups trigger manual actions — the FAQ content must be visible to users.",
      },
    ],
  },
  "diff-checker": {
    howItWorks: [
      "Computes line-by-line differences using the Longest Common Subsequence (LCS) algorithm entirely in your browser.",
      "Additions are highlighted in soft green (+), deletions in soft coral (-), and unchanged text remains neutral.",
      "Optional toggles allow you to ignore whitespace variations and case sensitivity for cleaner comparisons.",
    ],
    example:
      "Paste two draft blog posts or contract paragraphs to immediately spot which clauses were edited, added, or deleted without reading line by line.",
    faqs: [
      {
        q: "Is my text uploaded or stored on any server?",
        a: "No. The diff computation runs 100% on your device using client-side JavaScript. Your text never leaves your browser.",
      },
      {
        q: "Can I compare code snippets and JSON?",
        a: "Yes — the monospace diff viewer preserves indentation and shows exact code line deltas.",
      },
    ],
  },
  "word-counter": {
    howItWorks: [
      "Words are counted by whitespace splitting after trimming; characters are counted raw and again without spaces, because both numbers matter — essays ask for one, meta tags ask for the other.",
      "Sentences split on ., ! and ? boundaries; paragraphs on blank lines. Average words per sentence falls out of the two: above ~25 and readers start to drown.",
      "Reading time uses 225 words per minute, the commonly measured adult average for screen reading, rounded up to the minute.",
    ],
    example:
      "Paste a 1,200-word draft and see 6,842 characters (5,498 without spaces), 61 sentences (19 words each — healthy), 9 paragraphs and a 6-minute read. “actually” topping the most-used list is your cue to cut it.",
    faqs: [
      {
        q: "What counts as a word?",
        a: "Anything separated by whitespace — “state-of-the-art” is one word, numbers count. That matches what word processors and submission forms do.",
      },
      {
        q: "How long should a blog post be?",
        a: "Long enough to cover the promise of the title — typically 1,000–2,500 words for guides. Depth beats length: a tight 800 words outperforms a padded 2,000 every time.",
      },
      {
        q: "Why does reading time matter?",
        a: "Readers commit when they know the cost. A “6 min read” label sets expectations and measurably improves completion rates versus no label.",
      },
      {
        q: "What's a healthy average sentence length?",
        a: "15–20 words. Above 25, comprehension drops sharply — split long sentences and your writing instantly feels clearer.",
      },
    ],
  },
  "character-counter": {
    howItWorks: [
      "Every keystroke recounts the text and updates seven platform bars: X (280), meta title (60), meta description (160), SMS (160), Instagram caption (2,200), LinkedIn post (3,000) and YouTube title (100).",
      "Bars fill proportionally and change colour as they approach the limit — green under 90%, amber near it, red over. The over-count shows exactly how many characters to cut.",
      "Counts are raw characters, matching how every platform measures (X's 280, SMS's 160). Emoji can cost more than one character on some legacy systems, but all modern platforms count code points.",
    ],
    example:
      "A 262-character post fills the X bar at 94% — green, one edit of headroom. The same text is 85 characters over YouTube's 100-title limit: cut the clause after the colon and both bars go green.",
    faqs: [
      {
        q: "Why 280 for X / Twitter?",
        a: "X doubled the classic 140 limit in 2017. Long posts are allowed via subscriptions now, but 280 remains what standard posts measure against.",
      },
      {
        q: "Does the meta description limit belong here?",
        a: "Yes — meta descriptions are just text with a display budget of ~160 characters. Writing them inside this counter kills the truncation problem at the source.",
      },
      {
        q: "Do emoji and links count?",
        a: "Emoji count as one or two characters depending on the platform; X counts all URLs as 23 characters regardless of length. Paste your real text and the raw count is close enough to draft against.",
      },
      {
        q: "What about LinkedIn's limit?",
        a: "3,000 characters for a standard post — but the feed truncates around 210 characters with a 'see more' fold. Put the hook in the first two lines regardless of the total.",
      },
    ],
  },
  "reading-time-calculator": {
    howItWorks: [
      "Words are counted from your pasted text (or read from the live count) and divided by your chosen speed: 150 wpm for careful reading, 225 for the measured adult average, 300 for skimmers, 160 for read-aloud pacing.",
      "Results show in minutes and seconds, so a 1,400-word post at 225 wpm reads “6 min 13 sec” — the honest number behind a “6 min read” label.",
      "Read-aloud timing (160 wpm) doubles as a script tool: it estimates podcast or video duration from a written script before you record.",
    ],
    example:
      "A 1,400-word draft: 6 min 13 sec for the average reader, 9 min 20 sec for a slow one, 4 min 40 sec for a skimmer — and 8 min 45 sec read aloud, which is exactly the podcast segment it would produce.",
    faqs: [
      {
        q: "What's the average reading speed?",
        a: "Adults read non-fiction on screens at roughly 200–250 wpm; 225 is the working average. Skilled readers exceed 300, careful readers of dense material drop to 150.",
      },
      {
        q: "What's the ideal blog post reading time?",
        a: "Studies of engagement converge on 5–7 minutes for full reads. Past that, consider structuring with subheads so skimmers can navigate.",
      },
      {
        q: "Should I display reading time on articles?",
        a: "Yes — it sets expectations and improves completion. Publish the rounded-up figure; “7 min read” that takes 5:40 feels like a gift, the reverse feels like a cheat.",
      },
      {
        q: "Does reading speed differ by language?",
        a: "Modestly — English and Romance languages cluster near 200–250 wpm; Chinese and Japanese measure in characters per minute instead. For translation work, time the target-language text directly.",
      },
    ],
  },
  "text-case-converter": {
    howItWorks: [
      "Eight conventions are computed in parallel from one input: UPPERCASE, lowercase, Title Case (with minor words kept lowercase), Sentence case, camelCase, PascalCase, snake_case and kebab-case.",
      "The code formats split on spaces, hyphens and underscores — so “user_account-name” correctly becomes userAccountName, not user_accountName with a stuck underscore.",
      "Title Case follows headline convention: articles and short prepositions (a, the, of, in…) stay lowercase unless they open the line.",
    ],
    example:
      "“the quick brown fox jumps over the lazy dog” becomes “The Quick Brown Fox Jumps Over the Lazy Dog” in Title Case, theQuickBrownFox… in camelCase and the-quick-brown-fox… in kebab-case — three targets, one paste.",
    faqs: [
      {
        q: "Which case for URLs?",
        a: "lowercase kebab-case. URLs are case-sensitive after the domain; lowercase hyphenated slugs are the safest, most readable convention.",
      },
      {
        q: "camelCase or PascalCase for code?",
        a: "camelCase for variables and functions, PascalCase for classes, components and types in most style guides. snake_case dominates Python and database columns.",
      },
      {
        q: "When is Title Case wrong?",
        a: "Sentence case is the modern default for UI copy, emails and body text — Title Case stays for headlines, book titles and formal documents.",
      },
      {
        q: "Does it handle accented characters?",
        a: "Yes — accents pass through unchanged (Éclair → ÉCLAIR in upper). For URL-safe slugs, use the URL Slug Generator, which strips accents first.",
      },
    ],
  },
  "lorem-ipsum-generator": {
    howItWorks: [
      "Text is generated from the classical lorem corpus — the scrambled Cicera passage typesetters have used since the 1500s — with realistic sentence lengths of 8–18 words.",
      "Choose your unit: paragraphs (3–5 sentences each), sentences or raw words. The classic “Lorem ipsum dolor sit amet…” opening is optional so regenerated blocks vary.",
      "Everything is produced locally with each Regenerate click — no two batches are identical, which keeps placeholders from looking like one repeated block in a design.",
    ],
    example:
      "Three paragraphs is the design-review standard: roughly 120 words, filling a card or article layout honestly — long enough to test wrapping, short enough not to hide layout bugs under scroll.",
    faqs: [
      {
        q: "Why lorem ipsum instead of real text?",
        a: "Neutral placeholder keeps reviews on the design: readable English invites line-editing, lorem invites layout critique. It also reveals letter distribution more honestly than 'abc' filler.",
      },
      {
        q: "Is lorem ipsum real Latin?",
        a: "It is scrambled fragments of Cicero's “De Finibus Bonorum et Malorum” (45 BC) — recognisably Latin roots, deliberately meaningless since a typesetter jumbled it in the 1500s.",
      },
      {
        q: "How much should I generate?",
        a: "Match the real content: 3 paragraphs for cards, 6–10 for article pages, exact word counts when the copy is contracted. The unit selector handles all three.",
      },
      {
        q: "Can I regenerate to get different text?",
        a: "Yes — Regenerate reshuffles from the corpus instantly. Distinct batches per slot keep a wireframe from looking copy-pasted.",
      },
    ],
  },
  "headline-analyser": {
    howItWorks: [
      "Six evidence-backed checks run on every headline: 40–70 character length, 6–12 words, a number, a power word (proven, free, complete…), an emotional trigger, and no ALL-CAPS shouting.",
      "Each passed check earns an equal sixth of the score, so the number is a diagnosis, not a mystery: the flagged items are exactly the fixes.",
      "The thresholds come from headline studies that keep finding the same patterns — list posts with numbers, specific promise plus emotion, inside Google's pixel budget.",
    ],
    example:
      "“10 Proven Ways to Double Your Email Open Rates” scores 100: 47 characters, 9 words, a number, “proven” and the emotional “double”. Drop “10” and it loses 17 points — the cheapest fix in copywriting is the one you can see.",
    faqs: [
      {
        q: "What makes a headline score well?",
        a: "Specificity plus stakes: a number or concrete promise, one power word, one emotional word, in 6–12 words. “10 Proven Ways to Double X” is the archetype for a reason.",
      },
      {
        q: "Is a higher score always better?",
        a: "No — the score flags missed opportunities, it doesn't rank creativity. A 70-score headline that perfectly fits its audience beats a formula-perfect 100 aimed at no one.",
      },
      {
        q: "Why does length matter so much?",
        a: "Google truncates around 60 characters, social cards around 70, and readers scan. 40–70 characters is the band where the full promise survives everywhere it is displayed.",
      },
      {
        q: "Should I A/B test headlines?",
        a: "Yes — analyser output is the shortlist, the audience decides. Test the two highest-scoring variants against each other in email subject lines or paid social where feedback is fast.",
      },
    ],
  },
  "contrast-checker": {
    howItWorks: [
      "The tool calculates the relative luminance of both colors using the WCAG 2.2 sRGB formula and determines the contrast ratio from 1:1 up to 21:1.",
      "WCAG 2.2 AA requires a minimum ratio of 4.5:1 for normal text and 3:1 for large text (18pt or 14pt bold).",
      "WCAG 2.2 AAA sets the higher bar at 7:1 for normal text and 4.5:1 for large text. UI icons and buttons require 3:1.",
    ],
    example:
      "A deep green ink (#1f4a3f) on warm cream (#fff6e0) yields a 9.18:1 contrast ratio — passing both WCAG AA and AAA with top marks for effortless readability.",
    faqs: [
      {
        q: "What is the difference between WCAG AA and AAA?",
        a: "AA is the legal and industry standard for public websites. AAA is the highest accessible tier, recommended for essential government, healthcare, or high-readability text.",
      },
      {
        q: "Does button or icon contrast matter?",
        a: "Yes — WCAG 2.1+ requires graphical objects and UI components (like active borders and icons) to achieve at least 3.0:1 contrast against adjacent colors.",
      },
      {
        q: "Can I swap the foreground and background?",
        a: "Yes — mathematically the contrast ratio between two colors is identical whether one is text or background.",
      },
    ],
  },
  "image-compressor": {
    howItWorks: [
      "The image is redrawn onto a canvas and re-encoded at your chosen quality (10–100). Quality 70 is the sweet spot where saving is large and loss invisible.",
      "Optional downscaling caps the width — most web images never render wider than 1,920px, so a 4,000px photo can shed 75% of its pixels before compression even starts.",
      "Output can be JPEG (universal) or WebP (typically 25–35% smaller at equal quality). The before/after sizes and savings percentage update live; download when the balance looks right.",
    ],
    example:
      "A 3.2MB phone photo at quality 70 with a 1,920px cap compresses to roughly 380KB — an 88% saving. Switching the same image to WebP usually lands near 260KB, the difference between a 1.2s and a 0.6s page load.",
    faqs: [
      {
        q: "What quality setting should I use?",
        a: "70 for photos is nearly invisible; 50 still looks good on mobile. Logos and screenshots with text prefer 85+ — flat colours band earlier than photos.",
      },
      {
        q: "JPEG or WebP?",
        a: "WebP wherever the browsers you support allow it — it is smaller at every quality level. Keep JPEG as the universal fallback.",
      },
      {
        q: "Are my images uploaded to a server?",
        a: "No — compression runs entirely in your browser via canvas. Nothing is transmitted, which makes it safe for unreleased product shots.",
      },
      {
        q: "Why did compression make my PNG bigger?",
        a: "PNG re-encoding through canvas loses its optimisation headroom. For flat graphics, compress the PNG to WebP instead, or use the original if it is already optimised.",
      },
    ],
  },
  "image-resizer": {
    howItWorks: [
      "The source is resampled onto a canvas at your target size using high-quality smoothing — downscaling averages real pixels rather than discarding rows, which is what makes it look clean.",
      "Ratio lock derives height from width (or the reverse) from the original's aspect ratio, so a 3:2 photo stays 3:2. Unlock to force exact dimensions — useful for thumbnails that must fit a frame.",
      "Presets (1,920 / 1,200 / 800 / 400px wide) cover the common web targets: hero, article, card and thumb. Output is PNG for lossless results.",
    ],
    example:
      "A 4,032×3,024 phone photo resized to 1,200px wide becomes 1,200×900 — 11% of the original pixels, ready for an article header. The 800px preset makes the card version at 800×600 from the same source in one click.",
    faqs: [
      {
        q: "Why does downscaling look better than upscaling?",
        a: "Downscaling has real information to average; upscaling must invent pixels, which softens edges. Scale down freely, avoid scaling up more than ~110%.",
      },
      {
        q: "What sizes does the web actually need?",
        a: "1,920px for heroes, 1,200 for article images, 800 for cards, 400 for thumbnails — then let srcset serve the right one. Uploading originals straight from the camera is the #1 page-speed leak.",
      },
      {
        q: "Should I resize before compressing?",
        a: "Yes — shrinking dimensions first means fewer pixels for the compressor to encode, and the two savings multiply. This tool pairs with the Image Compressor for exactly that pipeline.",
      },
      {
        q: "Does resizing strip EXIF data?",
        a: "Yes — canvas re-encoding drops EXIF including GPS coordinates. That is usually a feature: no location data leaks in published images.",
      },
    ],
  },
  "image-cropper": {
    howItWorks: [
      "The crop region is defined by four numbers: X and Y (the top-left corner inside the image) and width and height. The overlay draws the selection over the darkened rest of the image.",
      "Every value clamps to the image bounds — X + width can never exceed the natural width — so blind numeric edits can't produce an invalid crop.",
      "Output renders the selected region at its native resolution to PNG. Cropping never resamples: a 400×300 crop of a 4,000px photo is a true 400×300.",
    ],
    example:
      "A 4,032×3,024 photo cropped at X 1,200, Y 500, 1,600×1,600 keeps the subject centre-square for an Instagram post or avatar — the overlay shows the frame before you commit, and 'Kept' reports 21% of the original.",
    faqs: [
      {
        q: "Why numeric crop instead of dragging?",
        a: "Numbers are exact and repeatable: the same X/Y/W/H reproduces the crop across a whole batch, and keyboard-only users get the same power. The overlay keeps it visual.",
      },
      {
        q: "What aspect ratios do social platforms want?",
        a: "1:1 for feed posts, 4:5 for portrait feed, 16:9 for YouTube thumbnails, 9:16 for stories. Set the crop size to those ratios and the export fits without letterboxing.",
      },
      {
        q: "Does cropping lose quality?",
        a: "No — the kept region is copied at native resolution, not resampled. Crop, then resize down if you need smaller: that order preserves maximum detail.",
      },
      {
        q: "Can I crop a precise face or product shot?",
        a: "Zoom the numbers: nudge X and Y by 10–20px steps while watching the overlay. The clamp guarantee means you can push values to the edges without errors.",
      },
    ],
  },
  "colour-palette-generator": {
    howItWorks: [
      "Your hex is converted to HSL, where hue is the colour wheel position. Harmony maths lives in hue: complementary adds 180°, analogous ±30°, triadic ±120°.",
      "The monochromatic row keeps hue and saturation fixed and steps lightness −28% to +28% — five shades of one colour, the safest palette system for UI work.",
      "Click any swatch to copy its hex. Hovering reveals the code so you can grab exactly the shade you pointed at.",
    ],
    example:
      "Base #308F68 (the site's green) yields the complementary #8F3057 for CTAs, analogous #308F39/#30868F for calm variety, a triadic trio #68308F/#8F6830 for illustrations, and a five-step monochrome ramp ready for text/background states.",
    faqs: [
      {
        q: "Which harmony should a website start from?",
        a: "Monochromatic for the system (backgrounds, text, borders) plus one complementary accent for actions. It is nearly impossible to get wrong and reads as intentional.",
      },
      {
        q: "What is the 60-30-10 rule?",
        a: "60% dominant neutral, 30% secondary colour, 10% accent. Map the monochrome ramp to the 60/30 and spend the 10% on the complementary — instant hierarchy.",
      },
      {
        q: "Why work in HSL instead of RGB?",
        a: "HSL separates hue from lightness, which is how designers think: “same blue, darker”. RGB maths makes consistent shades almost accidental.",
      },
      {
        q: "How do I check accessibility on a palette?",
        a: "Contrast is about lightness more than hue — pair the lightness steps (L 20% text on L 95% background) and verify with a contrast checker; the HEX↔RGB tool shows relative luminance.",
      },
    ],
  },
  "hex-to-rgb-converter": {
    howItWorks: [
      "HEX is parsed to red/green/blue bytes (0–255) — #1f4a3f is R 31, G 74, B 63. RGB can be edited directly and the hex updates in sync, so both directions work.",
      "HSL is derived and shown alongside because it is the space where design changes are easy: keep the hue, nudge lightness, get a consistent shade.",
      "Relative luminance (0.299R + 0.587G + 0.114B, weighted for human perception) decides the verdict: above ~0.6 needs dark text, below needs white — the WCAG starting point.",
    ],
    example:
      "#1f4a3f reads RGB(31, 74, 63), HSL(165°, 41%, 21%) with luminance 0.235 — far below 0.6, so white text on top is the correct pairing. The swatch demonstrates it live in the corner.",
    faqs: [
      {
        q: "What's the difference between HEX and RGB?",
        a: "None in colour — HEX is RGB written as hex bytes (#RRGGBB). CSS accepts both; HEX is shorter, RGB supports the alpha() function form.",
      },
      {
        q: "Why do designers prefer HSL?",
        a: "Because its channels match design intent: hue is the colour family, saturation the intensity, lightness the shade. “Darker version of the brand green” is one HSL nudge, not three RGB guesses.",
      },
      {
        q: "How is the text-on-colour recommendation calculated?",
        a: "Relative luminance with perceptual weights (green counts most, blue least), the same weighting WCAG contrast ratios build on. Above 0.6, dark text wins; below, white.",
      },
      {
        q: "Can I convert 3-digit hex like #FFF?",
        a: "This tool takes 6-digit hex — expand shorthand first (#FFF → #FFFFFF). The colour picker always produces the full form.",
      },
    ],
  },
  "aspect-ratio-calculator": {
    howItWorks: [
      "The ratio simplifies by dividing both dimensions by their greatest common divisor: 1920×1080 reduces to 16:9 exactly as fractions do on paper.",
      "The nearest-standard check compares your decimal ratio against 1:1, 4:3, 3:2, 16:9, 21:9 and 9:16 — so you immediately know whether a client's “16:9 image” actually is one.",
      "The new-width calculator multiplies by the decimal ratio: 1,280px wide at 1.778 gives 720px tall — no rounding drift, because the ratio is carried, not the numbers.",
    ],
    example:
      "A 1,920×1,080 screenshot simplifies to 16:9 (0.1% off from 1.778). Enter a new width of 1,280 and the height lands at 720 — the classic 720p frame, resized without a single distorted pixel.",
    faqs: [
      {
        q: "How is aspect ratio calculated?",
        a: "Width ÷ height, then simplify both by their GCD. 1,920×1,080 ÷ 120 gives 16:9. The decimal (1.778) is what the new-width calculator uses under the hood.",
      },
      {
        q: "Why does CSS aspect-ratio matter?",
        a: "aspect-ratio: 16 / 9 reserves the correct height before an image or video loads — eliminating layout shift, which is a Core Web Vitals metric.",
      },
      {
        q: "Which ratio for which platform?",
        a: "16:9 video and heroes, 4:5 or 1:1 Instagram feed, 9:16 stories and reels, 3:2 classic photography, 21:9 cinematic. The nearest-standard check tells you where you already are.",
      },
      {
        q: "My ratio is 1,879:1,062 — why so odd?",
        a: "Odd dimensions are usually crops or exports at non-standard sizes. Simplify to see how far from 16:9 you've drifted — 0.1% is invisible, 5% reads as wrong immediately.",
      },
    ],
  },
  "percentage-change-calculator": {
    howItWorks: [
      "Change is (new − old) ÷ |old| × 100 — the absolute value in the base matters, because percentages relative to a negative base flip meaning.",
      "The multiplier view (new ÷ old) shows the same fact as 1.472×, which is the form budgets and forecasts actually use.",
      "The reverse check computes what percentage drop from the new value returns to the old one — usually a smaller number than the increase, and the source of endless reporting errors.",
    ],
    example:
      "12,500 → 18,400 is +47.2% (1.472×). But falling back from 18,400 to 12,500 is only −32.1%: gains and losses measure against different bases. Report both directions and no one can misquote you.",
    faqs: [
      {
        q: "Why is a +25% gain undone by a −20% loss?",
        a: "Because the bases differ. +25% on 100 gives 125; −20% of 125 is 100 again. Percentage moves are not symmetrical — the reverse check in this tool shows the exact pair.",
      },
      {
        q: "What does percentage change of 100% mean?",
        a: "The value doubled. A 100% increase doubles; a 100% decrease reaches zero. Beyond 100% increase is ordinary — beyond 100% decrease is impossible.",
      },
      {
        q: "How do I annualise a percentage change?",
        a: "Use the multiplier, not the percentage: (1 + change)^(12/months) − 1. A 4% monthly gain compounds to about 60% a year, not 48%.",
      },
      {
        q: "Can the base be zero?",
        a: "No — percentage change from zero is undefined (division by zero). Report the absolute difference instead.",
      },
    ],
  },
  "data-format-converter": {
    howItWorks: [
      "Input format is sniffed automatically: leading { or [ means JSON, otherwise the delimiter that appears most in the first line (comma, semicolon, tab, pipe) wins.",
      "Conversion normalises everything through an internal row model — each format becomes records, records become any output format. Nested objects survive as JSON strings inside cells so nothing is silently dropped.",
      "Output quoting follows RFC-4180: cells containing the delimiter, quotes or line breaks get wrapped in quotes with inner quotes doubled — the detail that breaks naive converters in Excel.",
    ],
    example:
      "A two-campaign JSON array converts to CSV with campaign,spend,revenue columns and two data rows; flipped the other way, a 200-row spreadsheet export becomes an NDJSON stream ready for an API import.",
    faqs: [
      {
        q: "What is NDJSON and why use it?",
        a: "One JSON object per line — the streaming format for logs and bulk API imports. Unlike a JSON array, each line parses independently, so a bad row doesn't kill the whole file.",
      },
      {
        q: "Why does my file open wrong in Excel?",
        a: "Locale. European Excel expects semicolons because commas are decimal separators. Convert to the semicolon variant here and it opens correctly.",
      },
      {
        q: "What happens to nested objects in CSV?",
        a: "They serialise as JSON text inside their cell — lossless but not spreadsheet-friendly. Flatten the data before converting if you need plain columns.",
      },
      {
        q: "Is my data uploaded anywhere?",
        a: "No — parsing and conversion run entirely in your browser. Safe for customer exports and internal data.",
      },
    ],
  },
  "csv-viewer": {
    howItWorks: [
      "The parser handles quoted cells with embedded commas and escaped quotes properly — the RFC-4180 cases that break naive string.split(',').",
      "Delimiter auto-detect scores the first line: whichever of comma, semicolon, tab or pipe appears most often wins. Override it from the dropdown when a file mixes both.",
      "Each column is sampled for numeric content — 80%+ numeric values flags it as a number column, which then right-aligns, giving an instant sense of the data's shape.",
    ],
    example:
      "The four-row sample (date, channel, spend, orders) renders as a sticky-header table with two numeric columns highlighted. 1400 in spend is obviously currency; with 200 rows pasted, the same table scrolls at full speed.",
    faqs: [
      {
        q: "How large a CSV can this handle?",
        a: "Comfortably tens of thousands of rows — the table caps display (default 50, up to 500) while the stats count everything. For millions of rows, use a real data tool; for inspection, this is faster than opening Excel.",
      },
      {
        q: "Why does my file show one wide column?",
        a: "Wrong delimiter — likely semicolons or tabs auto-detected against an unusual first line. Set the delimiter manually from the dropdown.",
      },
      {
        q: "Does it show hidden characters or encoding issues?",
        a: "Yes, visibly: stray quotes and mojibake (Ã©-style sequences) appear in the cells, which is exactly what you want when diagnosing a broken export.",
      },
      {
        q: "Is my data sent anywhere?",
        a: "No — parsing is 100% local in your browser. Paste customer data freely.",
      },
    ],
  },
  "json-to-csv-converter": {
    howItWorks: [
      "The first array element's keys become the header row; every object contributes its values in that order. Keys that appear in later objects are unioned in so no field is dropped.",
      "Nested values (objects, arrays) are serialised to JSON text inside their cell — lossless, and clearly marked so you can flatten deliberately rather than discover it in Excel.",
      "Delimiter choice matters for Excel: comma for most locales, semicolon for European ones where comma is the decimal separator, tab for pasting into tools that expect TSV.",
    ],
    example:
      "Three product objects (product, units, revenue) become a 4-line CSV — header plus 3 rows — with 42-unit desks at $2,814. Download it, open in Excel, and the pivot is one click away.",
    faqs: [
      {
        q: "What if my objects have different keys?",
        a: "The header is the union of all keys; objects missing a key get an empty cell. Nothing is silently discarded.",
      },
      {
        q: "Why does my number look like text in Excel?",
        a: "Usually locale decimals or leading zeros. Keep numbers plain (no currency symbols), use the semicolon delimiter in EU locales, and Excel will parse them as numbers.",
      },
      {
        q: "Can it handle deeply nested JSON?",
        a: "One level of structure works best. Deeply nested API responses should be flattened first (or accept JSON-strings in cells) — this tool never loses the data either way.",
      },
      {
        q: "Is there a row limit?",
        a: "No hard limit — the browser handles tens of thousands of rows locally. Very large exports may take a couple of seconds to encode.",
      },
    ],
  },
  "average-calculator": {
    howItWorks: [
      "Numbers split on spaces, commas and new lines, so pasted spreadsheets, lists and prose tables all work. Non-numeric fragments are ignored rather than erroring.",
      "Mean is the sum over count; median is the middle of the sorted list (averaging the two middles for even counts); mode is the most frequent value, shown only when it actually repeats.",
      "The verdict compares mean and median: when they diverge beyond 20%, outliers are dragging the mean, and the median is the honest 'typical value' to report.",
    ],
    example:
      "Ten scores (82, 91, 78… 90) average 86.6 with median 86 — nearly identical, so the average is trustworthy. Add one 400 and the mean jumps to 122 while the median stays 86: the verdict turns amber and says why.",
    faqs: [
      {
        q: "When should I use median instead of mean?",
        a: "Whenever the data is skewed — incomes, house prices, response times, page loads. One billionaire in the room makes the mean useless; the median barely notices.",
      },
      {
        q: "What if no number repeats — is there a mode?",
        a: "Then there is no mode, and the tool says so. A mode that exists only by coincidence (two values tied once) is noise, not a statistic.",
      },
      {
        q: "Why does my average disagree with Excel's?",
        a: "Check what got excluded: text fragments are ignored here. If Excel included them as zero, its mean is the wrong one.",
      },
      {
        q: "How many decimal places should I report?",
        a: "One more than your data's precision. Scores in whole numbers → one decimal for the mean. Precision beyond the data's is noise dressed as rigour.",
      },
    ],
  },
  "standard-deviation-calculator": {
    howItWorks: [
      "Standard deviation is the square root of the average squared distance from the mean. Sample data divides by n−1 (Bessel's correction — an unbiased estimate); population data divides by n.",
      "Variance is shown alongside in squared units — correct for formulas, useless for intuition, which is why the headline number is the square root.",
      "The coefficient of variation (SD ÷ mean × 100) makes spread comparable across scales: 5 minutes of spread on a 10-minute task is a crisis; on a 3-hour task it is nothing.",
    ],
    example:
      "Eight delivery times (12.8, 13.1 … 13.2 min) give mean 12.96 and sample SD 0.27 min — a CV of 2.1%, tight enough to promise a 13-minute window. The verdict confirms: roughly two-thirds of deliveries land within ±0.27 min.",
    faqs: [
      {
        q: "Sample or population — which do I pick?",
        a: "Almost always sample. You rarely have every observation that could exist; n−1 corrects for what your subset underestimates. Population only when you truly have all of them.",
      },
      {
        q: "What is a 'good' standard deviation?",
        a: "Depends entirely on the mean — hence the coefficient of variation. Under ~10% of the mean is tight; above ~30% the average alone is misleading.",
      },
      {
        q: "Why n−1 for samples?",
        a: "A sample's spread is computed from the same points that estimated its mean, which biases variance low. Dividing by n−1 corrects that bias — it is Bessel's correction.",
      },
      {
        q: "What does '68% within one SD' mean?",
        a: "For roughly normal data, about two-thirds of values fall within ±1 SD of the mean, ~95% within ±2. It turns one number into a picture of the distribution.",
      },
    ],
  },
  "password-generator": {
    howItWorks: [
      "Uses the browser's native Web Cryptography API (window.crypto.getRandomValues) for cryptographically strong pseudo-random numbers.",
      "Calculates Shannon entropy in bits (Length × log2(Pool Size)), rating passwords from Weak up to Cryptographic Grade (90+ bits).",
      "Offers instant batch generation so you can pick from multiple high-security candidates in one click.",
    ],
    example:
      "A 24-character password generated across uppercase, lowercase, numbers, and symbols delivers ~157 bits of entropy — effectively immune to modern brute-force attacks.",
    faqs: [
      {
        q: "Is Math.random() used?",
        a: "No. Math.random() is predictable and unsuitable for security. This tool strictly uses the hardware-seeded WebCrypto API.",
      },
      {
        q: "What are ambiguous characters?",
        a: "Characters that look similar in certain fonts (like 0, O, o, 1, l, I). Excluding them prevents transcription mistakes.",
      },
    ],
  },
  "json-formatter": {
    howItWorks: [
      "Validation runs the browser's native JSON.parse — the same parser your code will use — so a green badge here means valid everywhere. Errors quote position and cause.",
      "Beautify re-serialises at your chosen indent (2 or 4 spaces) with keys preserved in insertion order, so reading order survives formatting.",
      "Minify strips all insignificant whitespace into one compact line — the form you ship in configs, responses and storage. The char counts show exactly what compression bought.",
    ],
    example:
      "A one-line config with 214 characters beautifies to 11 readable lines at 2 spaces (389 chars) and stays 214 minified. The key count (7) confirms nothing was lost in either direction.",
    faqs: [
      {
        q: "What are the most common JSON errors?",
        a: "Trailing commas, single instead of double quotes, unquoted keys, and comments — all legal in JavaScript, all invalid in JSON. The error message names the position.",
      },
      {
        q: "Does formatting change my data?",
        a: "No — whitespace is not data. Parse → re-serialise round-trips every key and value exactly; only the layout changes.",
      },
      {
        q: "2 or 4 spaces?",
        a: "Either — consistency within the team matters more than the choice. 2 spaces is the dominant convention in web tooling; 4 persists in Python-adjacent codebases.",
      },
      {
        q: "Is my data uploaded?",
        a: "No — parsing happens in your browser. Safe for API responses with tokens: paste, inspect, and nothing leaves the page.",
      },
    ],
  },
  "regex-tester": {
    howItWorks: [
      "Your pattern compiles with the selected flags (g, i, m, s, u) and executes against the test string, listing every match with its index and capture groups.",
      "The test string renders with matches highlighted — the fastest way to see greedy vs lazy behaviour and accidental over-matching.",
      "A 500-match guard and 10k-character cap keep catastrophic backtracking from freezing the page; presets for email, URL, ISO dates and hex colours give safe starting points.",
    ],
    example:
      "The email preset [\\w.+-]+@[\\w-]+\\.[\\w.]{2,} with flags g finds all three addresses in the sample sentence, each listed with its position — and 'ana@brightlist.io' highlights the moment you paste your own text.",
    faqs: [
      {
        q: "Why is my match too greedy?",
        a: "Quantifiers grab as much as possible. <.+> swallows a whole tag pair; <.+?> stops at the first >. The highlight shows exactly where each match ends.",
      },
      {
        q: "What do the flags mean?",
        a: "g (all matches, not just the first), i (case-insensitive), m (^/$ match line boundaries), s (dot matches newlines), u (unicode). Toggle them and watch the match count change.",
      },
      {
        q: "How do I match an email exactly?",
        a: "Perfectly is impossible with regex — RFC 5322 is a full page. The preset covers practical addresses; validate truly critical input with a confirmation email instead.",
      },
      {
        q: "Why use named groups?",
        a: "(?<year>\\d{4}) reads as itself in code; \\1 doesn't. The tester shows numbered groups — in production, name them and the consuming code becomes self-documenting.",
      },
    ],
  },
  "base64-encoder-decoder": {
    howItWorks: [
      "Encoding converts your text to UTF-8 bytes, then re-expresses every 3 bytes as 4 Base64 characters — the ~33% size growth shown in the stats is that fixed ratio, not removable overhead.",
      "The URL-safe alphabet swaps + and / for - and _ and drops the padding, which is what tokens and path segments need to survive routing, cookies and query strings.",
      "Decoding reverses the process after repairing common quirks first: whitespace stripped, URL-safe characters mapped back, missing padding rebuilt — then the bytes decode as UTF-8 text.",
    ],
    example:
      "The preloaded 31-character greeting encodes to 48 Base64 characters (SGVsbG8sIFRvb2xEZWNr…) — about 55% growth because of the accents. Switch the mode to Decode and the same string round-trips back to the original text, accents intact.",
    faqs: [
      {
        q: "Is Base64 encryption?",
        a: "No — it is a reversible encoding with no key. Anyone can decode it; use it for transport, not secrecy. Encrypt first, then Base64-encode the ciphertext if it must travel as text.",
      },
      {
        q: "Why does Base64 make things bigger?",
        a: "Three bytes become four characters, so output is about 4/3 of the input plus padding. On binary payloads like images that is exactly the data-URL cost.",
      },
      {
        q: "Standard or URL-safe?",
        a: "Standard wherever the Base64 stays inside JSON or files. URL-safe for JWTs, path segments and query values, where + and / collide with URL syntax.",
      },
      {
        q: "Why does my text decode as garbage?",
        a: "Usually because one side encoded a different character set (UTF-16 or Latin-1 bytes) — not a Base64 failure. Re-encode from the original source in UTF-8 and the round trip is clean.",
      },
    ],
  },
  "url-encoder-decoder": {
    howItWorks: [
      "The Component scope escapes everything that could be mistaken for URL structure — :/?#[]@!&'()*+,;= all become %XX — which is what each query value or path segment needs.",
      "The Full URL scope keeps structural characters (: / ? & =) so a complete URL stays navigable, escaping only the content inside it, like spaces and non-ASCII text.",
      "Decoding runs decodeURIComponent inside a try/catch: a stray % that isn't part of a valid pair is reported as an error instead of crashing your app with a URIError.",
    ],
    example:
      "The preloaded search URL encodes at Component scope to https%3A%2F%2Ftooldeck.example%2Fsearch%3Fq%3Dunit%20converter%26lang%3Den (56 → 73 characters), while Full URL scope keeps the path readable and escapes just the space: q=unit%20converter.",
    faqs: [
      {
        q: "%20 or + for spaces?",
        a: "In percent-encoding, %20. The + convention only exists in application/x-www-form-urlencoded — HTML form submissions and some legacy APIs. decodeURIComponent keeps + literal, and so does this tool.",
      },
      {
        q: "When do I use which scope?",
        a: "Every value you interpolate into a URL: Component. The URL itself: Full URL. Encoding an already-complete URL with the Component scope is the classic double-encoding bug.",
      },
      {
        q: "Why is my decoded text garbage?",
        a: "Someone encoded bytes in another charset, often Latin-1. If you control the source, re-encode as UTF-8; if not, the bytes need manual recovery — no decoder can guess the charset for you.",
      },
      {
        q: "Is encoding a security measure?",
        a: "No. It preserves data integrity in transit, and encoding before concatenation prevents parameter smuggling — but it is not encryption and does not sanitize content.",
      },
    ],
  },
  "uuid-generator": {
    howItWorks: [
      "Each UUID comes from crypto.getRandomValues: 16 bytes of CSPRNG output with six bits overwritten to mark version 4 and the RFC variant — leaving 122 genuinely random bits.",
      "Batches render instantly in your browser; nothing is logged or stored. Every UUID is independently random, so a batch is exactly as safe as generating them one by one.",
      "The formatting options are lossless: uppercase changes case only, and removing hyphens still leaves the 32 hex digits that databases with CHAR(32) columns expect.",
    ],
    example:
      "The default batch of five renders like 3f9c2a4e-8b7d-4c2a-9e1f-6d4b8a2c5e7f — the third group always starts with 4 (the version) and the fourth with 8, 9, a or b (the variant). Generate a fresh batch any time; copy one row or all of them.",
    faqs: [
      {
        q: "Can two UUIDs collide?",
        a: "In theory yes, in practice no: 122 random bits means you would need to generate about 2.7 quintillion UUIDs for a 1-in-a-billion chance of one collision. Storage fills up first.",
      },
      {
        q: "UUID v4 or v7?",
        a: "v4 for pure randomness in IDs and tokens, anywhere unpredictability matters. v7 embeds a timestamp and sorts naturally in database indexes — useful, but its IDs are predictable by design.",
      },
      {
        q: "Are these cryptographically secure?",
        a: "Yes — crypto.getRandomValues is the browser's CSPRNG. That makes v4 UUIDs suitable for session identifiers, though they carry no identity data and still need expiry and rotation around them.",
      },
      {
        q: "Is a GUID the same thing?",
        a: "Microsoft's name for the same 128-bit format. The terms are interchangeable; UUID is the RFC 4122 standard spelling.",
      },
    ],
  },
  "hash-generator": {
    howItWorks: [
      "The Web Crypto API digests your UTF-8 bytes with the chosen algorithm, locally: a genuine one-way function anyone can verify, but nobody can reverse to recover the input.",
      "Flipping a single bit of the input changes roughly half the output bits — the avalanche effect that makes hashes reliable fingerprints for files and payloads.",
      "Output appears in both hex (the form most tools and databases expect) and Base64 (the compact form HTTP headers prefer), so you can cross-check any reference implementation.",
    ],
    example:
      "The preloaded input abc hashes with SHA-256 to ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad — the canonical test vector from the NIST specification. Change one character and every hex digit changes.",
    faqs: [
      {
        q: "Can a hash be reversed?",
        a: "The hash itself cannot — but short or predictable inputs fall to brute force. That is why raw SHA-256 is wrong for passwords: use a slow, salted KDF like Argon2 or bcrypt instead.",
      },
      {
        q: "Is SHA-1 still usable?",
        a: "Only for non-adversarial checksums. Practical collision attacks have existed since 2017 (SHAttered), so anything security-sensitive must use SHA-256 or newer.",
      },
      {
        q: "Which algorithm should I pick?",
        a: "SHA-256 is the default that satisfies almost everything. SHA-512 costs about the same on 64-bit machines and suits longer digests; SHA-384 is a truncated SHA-512.",
      },
      {
        q: "Why does my hash differ from the server's?",
        a: "Nine times out of ten it is the bytes, not the algorithm: a trailing newline, CRLF instead of LF, or UTF-8 versus UTF-16 encoding of text that looks identical on screen.",
      },
    ],
  },
  "pomodoro-timer": {
    howItWorks: [
      "Set focus and break lengths (25 and 5 minutes in the classic cycle) and press start. The countdown runs locally — closing or refreshing the page resets it, so treat a started block as a commitment.",
      "When a block ends, the timer rolls straight into the next phase automatically: focus into break, break back into focus. Each completed focus block adds one pomodoro to the session counter.",
      "The progress bar shows where you are inside the current block, and the focus-time figure accumulates completed pomodoros × your focus length — your deep-work bank for the day.",
    ],
    example:
      "Start with the defaults: 25:00 of focus, an automatic 5-minute break, focus again. Four rounds later the counter reads 4 pomodoros and 100 focus minutes — the canonical deep-work block. Skip jumps phases when a meeting interrupts.",
    faqs: [
      {
        q: "Why 25 minutes?",
        a: "It is short enough that starting feels easy and long enough to finish something real — Cirillo's original interval. 50/10 or 90/20 suit slower-burn work; adjust the two fields and the cycle adapts.",
      },
      {
        q: "Should breaks be screen-free?",
        a: "Ideally yes: stand up, water, window. A break spent scrolling leaves you more tired than when you started, and the next block begins already compromised.",
      },
      {
        q: "What about interruptions?",
        a: "Note the intruder, park it, return. If something genuinely cannot wait, skip to the break and start a fresh block after — a ruined pomodoro does not count, and that is the method working.",
      },
      {
        q: "Where is the sound when time is up?",
        a: "There is none — the timer flips phases and the progress bar restarts. Keep it visible in a pinned tab and glance over; no notification permissions required.",
      },
    ],
  },
  "meeting-cost-calculator": {
    howItWorks: [
      "Cost per meeting = attendees × blended hourly rate × duration. The blended rate is the loaded cost of an average attendee — salary plus ~30% overhead, divided by ~1,800 working hours a year.",
      "The annual projection multiplies by frequency: weekly meetings run 48 weeks a year (people take leave), fortnightly 24, monthly 12. One-off meetings cost once.",
      "The 45-minute variant shows the annual saving if the same meeting shed everything after 45 minutes — usually the least decision-dense part of any long meeting.",
    ],
    example:
      "Six people at a $75 blended rate in a weekly 90-minute stand-up: $675 per session, $2,700 a month, $32,400 a year — a mid-level salary for one status meeting. Compressing it to 45 minutes would save $16,200 of that every year.",
    faqs: [
      {
        q: "What is a blended rate?",
        a: "The average loaded hourly cost across attendees. Finance teams might average $60; executives $200+. Divide annual salary by 1,800 and add ~30% overhead — the calculator takes the final number.",
      },
      {
        q: "Doesn't this demonize meetings?",
        a: "It prices them. A decision meeting that kills a month of misdirected work is the cheapest $675 you will spend; a weekly status update that could be a document is the reverse.",
      },
      {
        q: "Why 48 weeks for weekly meetings?",
        a: "Four working weeks of leave plus holidays on average. If your team's calendar differs, the frequency field is editable — the projection follows it.",
      },
      {
        q: "Should I include prep time?",
        a: "If prep is real — reading a pre-read, building slides — add it to the duration. A 30-minute meeting with 20 minutes of prep each costs as much as a 50-minute one.",
      },
    ],
  },
  "working-days-calculator": {
    howItWorks: [
      "The range walks day by day, counting Mondays through Fridays and setting aside Saturdays and Sundays — the Mon–Fri convention most contracts and SLAs use.",
      "Public holidays are subtracted as a count: enter how many weekday holidays fall inside the range, because a holiday that lands on a Saturday costs nobody a working day.",
      "Working hours apply an 8-hour day and working weeks divide by 5 — handy when translating a deadline into person-weeks of capacity.",
    ],
    example:
      "January 2026 spans 31 calendar days containing 9 weekend days — 22 working days, or 21 once one weekday public holiday is excluded. At 8 hours a day that is 168 working hours, or 4.2 person-weeks of capacity in the month.",
    faqs: [
      {
        q: "Which holidays do I count?",
        a: "Only ones landing on a weekday inside your range. Christmas on a Saturday costs nobody a working day; the following Friday off does — count that one.",
      },
      {
        q: "Does the range include both endpoints?",
        a: "Yes — start and end day both count if they fall on weekdays. Monday to Friday of the same week is 5 working days.",
      },
      {
        q: "Can I count 6-hour days?",
        a: "Count days here, then scale: 22 working days × 6 hours = 132 hours. The 8-hour figure is a default, not a rule.",
      },
      {
        q: "Why not just divide calendar days by 7?",
        a: "Because a 30-day range starting mid-week is 22 working days, not 21.4. The day-by-day walk handles every starting weekday correctly.",
      },
    ],
  },
  "project-cost-calculator": {
    howItWorks: [
      "Labour = estimated hours × blended rate across all roles. Fixed costs — software, contractors, hardware — ride on top, and contingency applies to the sum, because overruns burn fixed costs too.",
      "Burn per week divides total cost by planned duration: your weekly cash commitment, useful for spotting a 12-week project that quietly costs more per week than it bills.",
      "The suggested quote divides cost by (1 − margin): a 30% margin means 30% of the final price is profit — which is a 43% markup on cost, and the two numbers get confused constantly.",
    ],
    example:
      "320 hours at $95 is $30,400 of labour; add $4,500 fixed and 15% contingency ($5,235) for a $40,135 total. That burns $3,345 a week across 12 weeks, and the 30% margin quote prices the job at $57,336 — $17,201 of profit.",
    faqs: [
      {
        q: "How much contingency?",
        a: "15–25% for scoped work with known unknowns; 40%+ for first-of-its-kind builds. Under 10% is wishful thinking — overruns on new scopes cluster at 20–40%.",
      },
      {
        q: "Margin or markup?",
        a: "Margin is profit ÷ price; markup is profit ÷ cost. A 30% margin equals a 43% markup. Quote from margin — what you keep — then sanity-check the markup the client is being asked to wear.",
      },
      {
        q: "Should fixed costs carry contingency?",
        a: "Yes — quotes overrun on licenses and third-party fees as often as on hours, so this tool applies contingency to the labour-plus-fixed total.",
      },
      {
        q: "What if my hours are wrong?",
        a: "They will be — that is what contingency absorbs. Track actuals weekly against the burn figure and re-baseline the moment variance passes 10%.",
      },
    ],
  },
  "deadline-calculator": {
    howItWorks: [
      "Working-day mode advances Monday through Friday only, so 15 working days from a Monday lands on the Monday three weeks later — and the start day itself is never counted.",
      "Calendar-day, week and month modes include weekends. Months clamp to the end of shorter months: January 31 plus one month is February 28, not a date that does not exist.",
      "The result panel shows the deadline's weekday (nobody wants a Friday-4pm delivery), the calendar span, and how many of those days were working days.",
    ],
    example:
      "Kick off Monday, November 2 2026 with 15 working days and the deadline lands on Monday, November 23 — a 21-calendar-day span containing exactly 15 working days. Switch to calendar days and 15 lands earlier, on Tuesday, November 17.",
    faqs: [
      {
        q: "Does the start day count?",
        a: "No. Day one is the first day after kickoff. If the kickoff day itself is a full working day, count from one day earlier.",
      },
      {
        q: "Are holidays skipped in working days?",
        a: "Not here — this tool skips weekends only. Count the holidays inside your window and pad the deadline, or use the working days calculator to see the gap first.",
      },
      {
        q: "Why does the weekday matter?",
        a: "Deliveries land on someone's desk. A Thursday deadline leaves Friday for feedback; a Friday deadline means feedback arrives Monday — five days lost on a two-week project.",
      },
      {
        q: "How are months of different length handled?",
        a: "By clamping to the last real day: Jan 31 + 1 month = Feb 28. That matches how contracts are usually written, even when some date libraries round the other way.",
      },
    ],
  },
  "time-zone-converter": {
    howItWorks: [
      "Enter a wall-clock time in the source zone; the browser's time-zone database resolves the exact instant, then formats it back in every other zone with correct DST handling for that specific date.",
      "Offsets and abbreviations (EST vs EDT, GMT vs BST) come from the same database, so the table is accurate for the date you picked — not an average offset.",
      "Day-shift markers flag zones where the converted time lands on a different calendar day than the source — the detail that ruins '9am for everyone' meeting proposals.",
    ],
    example:
      "14:30 UTC on January 15 2026 is 09:30 in New York (EST, UTC−5), 14:30 in London (GMT), 15:30 in Lagos (WAT), 22:30 in Shanghai and 01:30 in Sydney — marked +1 day, because Sydney has already crossed midnight.",
    faqs: [
      {
        q: "Does this handle daylight saving?",
        a: "Yes — the conversion resolves the exact instant for the date you picked, then applies each zone's rules for that date. January and July will genuinely differ where DST applies.",
      },
      {
        q: "Which zones are covered?",
        a: "Twelve spanning the working world: UTC plus Los Angeles, Denver, New York, São Paulo, London, Berlin, Lagos, Dubai, Shanghai, Tokyo and Sydney.",
      },
      {
        q: "Why does Sydney show a different day?",
        a: "Sydney is UTC+10/11, ahead of Europe. An afternoon UTC meeting happens after midnight there — the +1 day marker is exactly the signal not to schedule it.",
      },
      {
        q: "What about half-hour offsets?",
        a: "Zones like India (UTC+5:30) round-trip through the same database. The offset column shows the true offset, minutes included.",
      },
    ],
  },
  "gpa-calculator": {
    howItWorks: [
      "Each letter grade maps to grade points on the 4.0 scale — A and A+ earn 4.0, A− earns 3.7, stepping down to F at 0 — the scale most institutions publish.",
      "Quality points = grade points × credits, summed across courses, then divided by total credits. A 4-credit B+ moves your GPA more than a 2-credit A− precisely because credits weight it.",
      "Rows with zero or blank credits are ignored, so you can park next semester's courses at the bottom of the list without disturbing the calculation.",
    ],
    example:
      "Five courses — A (3cr), B+ (4cr), B (3cr), A− (2cr), C+ (3cr) — earn 48.5 quality points across 15 credits: a 3.23 GPA. The B+ in the 4-credit course is doing most of the damage; retakes say target the heavy, low courses first.",
    faqs: [
      {
        q: "Is A+ worth 4.0 or 4.3?",
        a: "Here 4.0, the most common convention. Some schools award 4.3 for A+ or run a different A− policy — always check your institution's published scale.",
      },
      {
        q: "What about pass/fail courses?",
        a: "Leave them out: they carry credits but no grade points, and counting them at zero would drag your average unfairly. Zero-credit rows are ignored here for the same reason.",
      },
      {
        q: "Weighted high-school GPA?",
        a: "This is the unweighted 4.0 scale. If your school adds a full point for AP or IB courses, convert those letters mentally — or keep comparing students on the unweighted scale.",
      },
      {
        q: "What grade do I need to raise my GPA?",
        a: "Add a hypothetical row: your expected grade in the next course at its credit weight, then watch the average move. It is the fastest what-if you can run.",
      },
    ],
  },
  "grade-calculator": {
    steps: [
      { label: "Points already earned", working: "82% × 60% weight", result: "49.2" },
      { label: "Points still needed for 85%", working: "85 − 49.2", result: "35.8" },
      { label: "Final exam weight", working: "100% − 60%", result: "40%" },
      { label: "Score needed on the final", working: "35.8 ÷ 0.40", result: "89.5%" },
      { label: "Best case, 100% on the final", working: "49.2 + 100% × 40%", result: "89.2%" },
      { label: "Score needed for a 90% course grade", working: "(90 − 49.2) ÷ 0.40", result: "102%, out of reach" },
    ],
    howItWorks: [
      "Your course grade is a weighted blend: current grade × completed weight + final exam score × final weight. The calculator solves that equation for the final.",
      "Weights must total 100% — if coursework so far counts for 60%, the final is the remaining 40%. The hint shows the remainder as you type.",
      "The target ladder shows what 90, 85, 80 and 70% course grades would each demand, so you can pick an achievable target instead of discovering the math at exam time.",
    ],
    example:
      "Sitting at 82% with 60% of the grade done and chasing 85%: you need 89.5% on the final, which counts for the remaining 40%. Even a perfect final caps the course at 89.2% — so 85% is tight, and an A is out of reach.",
    faqs: [
      {
        q: "What if the needed score is over 100?",
        a: "The target is mathematically gone — the ceiling stat shows your best possible course grade. Redirect that energy to the next course, where the points are still alive.",
      },
      {
        q: "What if it's negative?",
        a: "You have already secured the target: even a zero on the final keeps you above it. The final is upside now, not pressure.",
      },
      {
        q: "Do I include dropped lowest scores?",
        a: "If your syllabus drops the lowest quiz before computing the average, yes — enter the post-drop average and the post-drop weight. The math only works on consistent inputs.",
      },
      {
        q: "What about extra credit?",
        a: "Fold it into the current grade or the final's weight, whichever way your syllabus grants it. Most courses cap at 100%, and so does this calculation.",
      },
    ],
  },
  "percentage-difference-calculator": {
    howItWorks: [
      "Percentage difference divides the gap between two values by their average: |A − B| ÷ ((|A| + |B|) ÷ 2) × 100. The average is the reference, so neither value is treated as the baseline.",
      "Because of that, swapping the two values gives the same answer. Percentage change does not: it measures against the first value, so the answer depends on the direction.",
      "The result is shown alongside the change in each direction, so you can see how the three figures relate.",
    ],
    example:
      "Compare 120 and 150. The gap is 30 and the average is 135, so the percentage difference is 22.22%. By contrast, going from 120 to 150 is +25%, and from 150 to 120 is −20%.",
    faqs: [
      {
        q: "When should I use percentage difference instead of percentage change?",
        a: "Use difference to compare two values on equal terms, such as two suppliers' prices. Use change when one came first, such as last year's sales against this year's.",
      },
      {
        q: "Can the result be over 100%?",
        a: "Yes. It can reach 200%, which happens when one value is zero or when the two have opposite signs.",
      },
      {
        q: "What if both values are zero?",
        a: "They are identical, so the difference is 0%.",
      },
    ],
  },
  "percentage-calculator": {
    steps: [
      { label: "15% of $240", working: "15 × $240 ÷ 100", result: "$36" },
      { label: "$36 is what % of $240", working: "$36 ÷ $240 × 100", result: "15%" },
      { label: "Change from $80 to $100", working: "($100 − $80) ÷ $80", result: "+25%" },
      { label: "Change back from $100 to $80", working: "($80 − $100) ÷ $100", result: "−20%" },
      { label: "Why not −25%", working: "The second change divides by the new, larger base", result: "$20 ÷ $100 = 20%" },
    ],
    howItWorks: [
      "X% of Y multiplies: percent × value ÷ 100 — the discount and tax calculation. The extras show the value after increasing or decreasing Y by X% in one step.",
      "'X is what % of Y' divides: part ÷ whole × 100 — market share, attendance, budget used. The fraction form is shown too, because it is often what you actually need.",
      "Percentage change divides the difference by the original: (new − old) ÷ |old|. The undo figure shows the reverse change — and reveals why +25% is undone by −20%, not −25%.",
    ],
    example:
      "15% of $240 is $36 — a coupon on a $240 order. The same numbers backwards: $36 is 15% of $240. And a price moving $80 → $100 is +25%; undoing it needs −20%, because the second percentage divides by the new, larger base.",
    faqs: [
      {
        q: "Why isn't −25% the undo of +25%?",
        a: "Percentages divide by their own base. +25% on 80 gives 100; taking 25% off 100 gives 75, not 80. The exact undo is 1 ÷ 1.25 − 1 = −20%.",
      },
      {
        q: "Percentage points vs percent?",
        a: "A rate moving from 4% to 5% is +1 percentage point but +25% in relative terms. Financial press usually means points; the change mode here gives relative change.",
      },
      {
        q: "How do I add 15% tax?",
        a: "Multiply by 1.15 — the 'increased by' extra does it directly. And +15% then −15% does not cancel: it lands 2.25% below where you started.",
      },
      {
        q: "Percentage change from zero?",
        a: "Undefined — division by zero. Any change from zero is 'all of it'; use the absolute difference and say so.",
      },
      {
        q: "How do I calculate a percentage increase between two numbers?",
        a: "Subtract the old value from the new one, divide by the old value, then multiply by 100. From 80 to 100: (100 − 80) ÷ 80 × 100 = 25%.",
      },
      {
        q: "How do I find the original price after a discount?",
        a: "Divide the sale price by (1 − discount). If a price after 20% off is $80, the original was $80 ÷ 0.80 = $100. Adding 20% to $80 would give $96, which is wrong.",
      },
      {
        q: "How do I work out a tip?",
        a: "Multiply the bill by the tip rate. An 18% tip on $64 is $64 × 0.18 = $11.52, so the total is $75.52.",
      },
      {
        q: "How do I take a percentage of a percentage?",
        a: "Multiply them as decimals. 20% of 50% is 0.20 × 0.50 = 0.10, or 10%.",
      },
    ],
  },
  "citation-formatter": {
    howItWorks: [
      "Authors parse one per line in either order — 'Ada Lovelace' or 'Lovelace, Ada'. APA renders initials ('Lovelace, A.'), MLA keeps full names, and three or more authors collapse to et al. in MLA.",
      "Source type drives the template: journals carry volume, issue and pages; books carry the publisher; websites carry URL and, for MLA, an access date — each with its own punctuation skeleton.",
      "The in-text form is generated to match: APA parenthesizes author and year ('(Lovelace & Turing, 2026)'), MLA cites with page numbers ('(Lovelace and Turing 44)').",
    ],
    example:
      "Two authors on a journal article in APA 7: 'Lovelace, A., & Turing, A. M. (2026). Designing the analytical engine. The Babbage Review, 12(3), 44–61.' — cited in-text as (Lovelace & Turing, 2026). Switch to MLA 9 and the same fields produce the full-name, quoted-title version.",
    faqs: [
      {
        q: "Which style do I need?",
        a: "APA dominates the social sciences and education; MLA the humanities. Course syllabi usually name one — ask if unclear, because mixing styles in one bibliography is the most-corrected formatting error.",
      },
      {
        q: "Where are the italics?",
        a: "Plain text cannot mark them: in APA italicise the journal or book title; in MLA italicise the container. Apply italics when you paste into your document.",
      },
      {
        q: "How do I handle 21+ authors?",
        a: "APA 7 lists the first 19, an ellipsis, then the final author; MLA uses et al. after the first. For the papers you actually cite, list what you have and the formatter keeps up.",
      },
      {
        q: "Is the access date required?",
        a: "MLA wants access dates for undated web sources; APA dropped the practice. That is why the field only appears for MLA websites.",
      },
    ],
  },
  "years-months-days-calculator": {
    howItWorks: [
      "The calculator counts whole months from the start date first, then counts the days left over. Years are every 12 of those months, so the answer follows the calendar rather than an average month length.",
      "When a month is too short for the start day, the count uses that month's last day. January 31 plus one month lands on February 28 (or 29 in a leap year), and the remaining days are counted from there.",
      "The end date is not counted by default, so one date to the next is 1 day. Choose to count it when both the first and last day should be included, as with a Monday to Friday booking.",
    ],
    example:
      "From January 31 2024 to March 1 2026 is 2 years, 1 month and 1 day. The same span is 25 months and 1 day, 108 weeks and 4 days, or 760 days in total.",
    faqs: [
      {
        q: "Why isn't it just the total days divided by 365?",
        a: "Months run from 28 to 31 days and leap years add a day, so dividing gives an approximation. This tool walks the actual calendar between your two dates.",
      },
      {
        q: "What if the end date is before the start date?",
        a: "The dates are counted in date order and the result says so, so you get the same span either way.",
      },
      {
        q: "Should I count the end date?",
        a: "Leave it off for elapsed time, such as how long ago something happened. Count it for durations where the last day is used, such as a leave period or a contract's final day.",
      },
      {
        q: "How is this different from the Age Calculator?",
        a: "It uses the same calendar counting, but for any two dates. The Age Calculator adds birthday details such as the weekday you were born and your next birthday.",
      },
    ],
  },
  "age-calculator": {
    steps: [
      { label: "Whole years", working: "June 15, 1995 to June 15, 2026", result: "31 years" },
      { label: "Whole months", working: "June 15 to October 15, 2026", result: "4 months" },
      { label: "Remaining days", working: "October 15 to October 31", result: "16 days" },
      { label: "Total days lived", working: "June 15, 1995 to October 31, 2026", result: "11,461 days" },
      { label: "Day of the week born", working: "June 15, 1995", result: "Thursday" },
      { label: "Next birthday", working: "June 15, 2027, counted from October 31, 2026", result: "227 days away" },
    ],
    howItWorks: [
      "Age is calendar arithmetic, not decimal division: from June 15 1995 to October 31 2026 is 31 years, 4 months, 16 days — months borrow from years and days borrow from the previous month's length.",
      "Totals flatten the same span into months, weeks and days — 11,461 days in the worked example — the figure insurance forms and 'days on earth' posts actually want.",
      "The next birthday walks forward to your birth month and day, rolls February 29 to March 1 in common years, and counts the days away from your as-of date.",
    ],
    example:
      "Born June 15 1995, as of October 31 2026: 31 years, 4 months, 16 days — 11,461 days in total, born on a Thursday. The next birthday lands June 15 2027, 227 days out.",
    faqs: [
      {
        q: "Why does the as-of date matter?",
        a: "It is the whole point for legal ages: age at December 31, age at the policy date, age on the first day of school. Enter the date and the breakdown updates instantly.",
      },
      {
        q: "How does a Feb 29 birthday count?",
        a: "The calculator rolls it to March 1 in non-leap years, matching most jurisdictions' convention. In leap years, February 29 itself is the day.",
      },
      {
        q: "Isn't years × 365.25 close enough?",
        a: "For rough age, yes — but it drifts from the calendar by days and misses month boundaries entirely. Forms asking for age want calendar age, and this gives exactly that.",
      },
      {
        q: "Can I check someone else's age?",
        a: "Any birth date works — relatives, historical figures ('how old was Ada Lovelace in 1843?'), fictional characters. The math is identical.",
      },
    ],
  },
  "date-calculator": {
    howItWorks: [
      "Days and weeks walk the calendar directly; months and years move the month while keeping the day of month wherever the target month allows.",
      "Month-end clamping keeps results real: January 31 plus one month is February 28, and the tool flags the clamp so the moved day is never a surprise.",
      "The span readout converts the jump into total days and weeks, with weekend days in the span counted — useful when a 'two month' lease is really 61 days.",
    ],
    example:
      "November 2 2026 plus 30 days lands on Wednesday, December 2 — 30 calendar days later, 10 of them weekend days. The same jump by months (one month) also lands December 2; from January 31 it would clamp to February 28.",
    faqs: [
      {
        q: "Why did my month-end move?",
        a: "Because February has no 31st. Clamping to the last real day is the standard legal convention, and the verdict flags it whenever it happens.",
      },
      {
        q: "Do results include weekends?",
        a: "Yes — this is calendar arithmetic. For deadlines that skip weekends, the deadline calculator in Productivity does the working-day math.",
      },
      {
        q: "Subtracting across a year boundary?",
        a: "Works as expected: November 2 minus 120 days crosses back into July. The weekday readout verifies the landing date.",
      },
      {
        q: "What is the furthest I can go?",
        a: "100,000 days — about 274 years. Enough for lease terms, anniversaries and most historical curiosity; beyond that it becomes archaeology, not planning.",
      },
    ],
  },
  "unit-converter": {
    steps: [
      { label: "Start in the base unit", working: "1 metre is the base for length", result: "1 m" },
      { label: "Feet", working: "1 ÷ 0.3048", result: "3.28084 ft" },
      { label: "Yards", working: "1 ÷ 0.9144", result: "1.09361 yd" },
      { label: "Miles", working: "1 ÷ 1,609.344", result: "0.000621371 mi" },
      { label: "Millimetres", working: "1 × 1,000", result: "1,000 mm" },
      { label: "1 GB in GiB", working: "1,000,000,000 ÷ 1,073,741,824", result: "0.931323 GiB" },
      { label: "A '1 TB' drive in GiB", working: "1,000,000,000,000 ÷ 1,073,741,824", result: "931 GiB" },
    ],
    howItWorks: [
      "Every unit is defined against a base — meters, kilograms, liters, bytes — by an exact factor: 1 inch is 0.0254 m by international agreement, not an approximation.",
      "The value converts to the base once, then fans out to every unit in the family; the row for your input unit reads back your value as a built-in checksum.",
      "Data storage shows both decimal (KB = 1000 B, what drive makers quote) and binary (KiB = 1024 B, what operating systems report) — the reason a '1 TB' drive shows as about 931 GiB (0.91 TiB).",
    ],
    example:
      "1 meter fans out to 3.28084 feet, 1.09361 yards, 0.000621371 miles and 1,000 millimeters at once — no swapping the from-unit and re-converting. Switch to Data storage and 1 GB reads 0.931323 GiB.",
    faqs: [
      {
        q: "US or imperial units?",
        a: "US customary — the pints, gallons and fluid ounces actually used in the United States. True imperial pints (568 ml) differ; UK readers should double-check volume conversions.",
      },
      {
        q: "Why does 1 GB ≠ 1 GiB?",
        a: "Gigabyte is decimal (10⁹ bytes — storage marketing); gibibyte is binary (2³⁰ — memory and OS accounting). Neither is wrong; they answer different questions, and both are shown.",
      },
      {
        q: "How exact are the factors?",
        a: "Exact by definition: 1 inch = 25.4 mm and 1 pound = 0.45359237 kg are internationally fixed. Display rounds to 7 significant digits; the math underneath does not.",
      },
      {
        q: "Can I convert flour to cups?",
        a: "Cups-to-grams needs ingredient density — flour is not water. Convert volumes here; for baking weights use a recipe-specific chart.",
      },
    ],
  },
  "temperature-converter": {
    howItWorks: [
      "The input converts to Celsius first — the bridge scale — then fans out: °F = °C × 9/5 + 32 and K = °C + 273.15, both exact definitions.",
      "The formula line shows the one being applied, so the conversion is auditable rather than a black box, and the reference table anchors all three scales physically.",
      "The verdict checks physical plausibility: below −273.15 °C is below absolute zero and impossible — which catches the classic sign error in Kelvin conversions.",
    ],
    example:
      "100 °C converts to 212 °F and 373.15 K — water boiling at sea level. Run the same input from Fahrenheit mode and 212 °F returns 100 °C and 373.15 K. Body temperature reads 37 °C, 98.6 °F, 310.15 K wherever you start.",
    faqs: [
      {
        q: "Why do two non-metric scales exist?",
        a: "History: Fahrenheit anchors human weather (0 cold, 100 hot); Celsius anchors water (0 freeze, 100 boil). Kelvin is Celsius shifted to start at absolute zero — same degree size.",
      },
      {
        q: "Why can't Kelvin be negative?",
        a: "It measures from absolute zero, where molecular motion stops. A negative Kelvin reading is a conversion error — the verdict flags it.",
      },
      {
        q: "Is −40 the same in both?",
        a: "Yes — the single crossover point, because −40 × 9/5 + 32 = −40. A favourite sanity check: enter −40 and both scales should agree.",
      },
      {
        q: "Oven temperatures?",
        a: "Convert as usual: 180 °C ≈ 356 °F, the 'moderate' oven. Recipes round to 350 °F because ovens are imprecise — the exact 356 never mattered.",
      },
    ],
  },
  "jwt-decoder": {
    howItWorks: [
      "The token is split by periods into header, payload, and signature components.",
      "Base64URL decoding reconstructs the JSON objects without exposing sensitive claims to a backend.",
      "Timestamp claims (exp, iat, nbf) are evaluated against client time to provide instant validity and expiration countdowns."
    ],
    example: "Paste an authentication bearer token to confirm claims like user ID, roles, issuer, and whether the expiration timestamp has lapsed.",
    faqs: [
      { q: "Is it safe to paste private JWTs?", a: "Yes. All decoding occurs 100% inside your browser using client-side Web APIs." },
      { q: "Does this tool verify cryptographic signatures?", a: "It validates token structure and decodes payloads; cryptographic signature verification requires knowledge of your private secret or public key." }
    ],
  },
  "cron-builder": {
    howItWorks: [
      "Inputs for minute, hour, day of month, month, and day of week generate standardized cron expressions.",
      "A parsing engine translates wildcard, step, and range syntax into plain English.",
      "A local lookahead simulator projects future execution times based on the active pattern."
    ],
    example: "Configure '0 9 * * 1-5' to schedule a job every weekday morning at 9:00 AM.",
    faqs: [
      { q: "Which cron format is supported?", a: "Standard POSIX 5-field cron syntax (Minute, Hour, Day of Month, Month, Day of Week)." }
    ],
  },
  "curl-to-code": {
    howItWorks: [
      "Tokenizes command line arguments (-X, -H, -d, --data-raw) into structured HTTP request models.",
      "Formats idiomatic syntax for JavaScript fetch, Node.js axios, Python requests, and Go net/http.",
      "Properly escapes JSON payloads and headers for clean copy-pasting."
    ],
    example: "Paste a curl command from your browser DevTools Network tab to instantly generate Python requests code.",
    faqs: [
      { q: "Can I convert POST requests with JSON payloads?", a: "Yes, both single-line and multiline raw JSON payloads are parsed and formatted." }
    ],
  },
  "timestamp-converter": {
    howItWorks: [
      "Detects seconds (10-digit) vs milliseconds (13-digit) automatically.",
      "Converts to ISO 8601, UTC, and formatted local time.",
      "Provides two-way conversion from a date-time picker back into integer epoch seconds and milliseconds."
    ],
    example: "Enter 1730380000 to see the exact UTC and local date, or pick a date to get the epoch integer for database queries.",
    faqs: [
      { q: "What is Unix epoch time?", a: "The number of seconds that have elapsed since January 1, 1970 00:00:00 UTC." }
    ],
  },
  "box-shadow-generator": {
    howItWorks: [
      "Allows layering multiple shadows for realistic light falloff and elevation.",
      "Computes standard CSS box-shadow declarations and arbitrary Tailwind classes.",
      "Renders live on light cream, pure white, and deep dark backgrounds."
    ],
    example: "Stack a crisp 1px ambient border with a soft 12px blur shadow for modern UI card depth.",
    faqs: [
      { q: "Why use multi-layer shadows?", a: "Real physical lighting has both sharp contact shadows and diffuse ambient shadows; stacking 2 or more layers looks far more natural than 1 harsh shadow." }
    ],
  },
  "svg-to-css": {
    howItWorks: [
      "Strips comments, newlines, and excess whitespace from vector markup.",
      "URL-encodes specific characters (#, %, <, >) to ensure cross-browser CSS validity without bloat.",
      "Generates both lightweight URL-encoded CSS and Base64 strings."
    ],
    example: "Paste an icon SVG to get an inline background-image rule ready for CSS stylesheets.",
    faqs: [
      { q: "Why URL-encode instead of Base64?", a: "URL-encoded SVGs are roughly 20-30% smaller than Base64 and compress better over gzip." }
    ],
  },
  "clamp-calculator": {
    howItWorks: [
      "Takes min/max screen sizes and min/max font sizes in pixels.",
      "Solves the linear equation slope and y-intercept in rem and vw units.",
      "Outputs production-ready clamp(min, preferred, max) rules."
    ],
    example: "Scale headlines from 24px at 375px mobile to 48px at 1440px desktop seamlessly.",
    faqs: [
      { q: "What is CSS clamp?", a: "clamp(min, val, max) constrains an element between minimum and maximum bounds using a responsive preferred value." }
    ],
  },
  "favicon-generator": {
    howItWorks: [
      "Renders custom monograms or uploaded images onto HTML5 Canvas elements.",
      "Simulates real browser tab display to verify legibility at small dimensions.",
      "Exports downloadable PNG assets and HTML link tags."
    ],
    example: "Type 'UT' to generate a matching cream-on-forest favicon set and export PNG files.",
    faqs: [
      { q: "What sizes are required for websites?", a: "At minimum: 16x16 and 32x32 for desktop browsers, and 180x180 for iOS home screens." }
    ],
  },
  "freelance-rate-calculator": {
    howItWorks: [
      "Calculates gross revenue needed to achieve net income after taxes and overhead.",
      "Deducts non-working weeks and applies billable time ratios to determine real productive hours.",
      "Divides gross target revenue by billable capacity to yield minimum hourly and daily rates."
    ],
    example: "Targeting $90,000 take-home with $12,000 expenses and 60% billable ratio requires ~$85/hour.",
    faqs: [
      { q: "What is a realistic billable ratio?", a: "Most solo freelancers spend 50-70% of their working hours on billable client work; the rest is sales, invoicing, and admin." }
    ],
  },
  "mrr-churn-calculator": {
    howItWorks: [
      "Aggregates positive inflows (New MRR, Expansion) against negative outflows (Contraction, Churn).",
      "Calculates Gross Churn %, Net Churn %, and Net Revenue Retention (NRR).",
      "Evaluates growth sustainability using the SaaS Quick Ratio (healthy above 4.0x)."
    ],
    example: "A business with $50k MRR adding $9k new/expansion and losing $2.3k churn maintains 103.4% NRR.",
    faqs: [
      { q: "What is Net Revenue Retention (NRR)?", a: "The percentage of recurring revenue retained from existing customers over a period, including upgrades and downgrades." }
    ],
  },
  "cash-runway-calculator": {
    howItWorks: [
      "Calculates net monthly burn as gross operating expenses minus collected revenue.",
      "Simulates dynamic growth rates for both revenue and expenses over a multi-year horizon.",
      "Identifies the exact month and year when cash reserves hit zero."
    ],
    example: "A business with $250k cash burning $20k net/month has 12.5 months of baseline runway.",
    faqs: [
      { q: "When should a startup begin fundraising?", a: "Standard practice is to begin fundraising when 6 to 9 months of runway remain." }
    ],
  },
  "depreciation-calculator": {
    howItWorks: [
      "Computes the depreciable base as initial cost minus salvage value.",
      "Generates year-by-year beginning book value, depreciation expense, and accumulated write-offs.",
      "Enforces salvage floors so book value never drops below estimated scrap value."
    ],
    example: "A $25,000 asset with $2,500 salvage over 5 years depreciates at $4,500/year under straight-line.",
    faqs: [
      { q: "What is straight-line depreciation?", a: "Spreading the depreciable cost of an asset equally across each year of its useful life." }
    ],
  },
  "utm-builder": {
    howItWorks: [
      "Takes base destination URL and appends URL-encoded UTM query parameters.",
      "Includes presets for Google Ads, Facebook/Meta, Email Newsletters, and LinkedIn.",
      "Validates URL syntax and parameter consistency."
    ],
    example: "Add 'utm_source=newsletter&utm_medium=email&utm_campaign=q4_launch' to track email subscriber conversions.",
    faqs: [
      { q: "Why are UTM parameters necessary?", a: "They tell analytics platforms (like GA4) exactly which ad, email, or post drove a visitor." }
    ],
  },
  "ctor-calculator": {
    howItWorks: [
      "Calculates CTOR as unique clicks divided by unique opens.",
      "Separates subject line performance (open rate) from body copy and CTA effectiveness (CTOR).",
      "Benchmarks your rate against industry standards (15-20% is healthy)."
    ],
    example: "2,800 opens with 420 clicks yields a 15.0% CTOR, indicating healthy copy resonance.",
    faqs: [
      { q: "How does CTOR differ from CTR?", a: "CTR measures clicks over all delivered emails; CTOR measures clicks only among subscribers who actually opened the email." }
    ],
  },
  "viral-coefficient-calculator": {
    howItWorks: [
      "Computes the viral coefficient K as invites sent per user multiplied by conversion rate.",
      "Identifies exponential viral growth when K > 1.0.",
      "Calculates organic customer multipliers for sub-viral acquisition."
    ],
    example: "4 invites per user at 20% conversion gives K = 0.80, expanding initial user cohorts by 5.0x.",
    faqs: [
      { q: "What is a good viral coefficient?", a: "K > 1.0 creates exponential self-sustaining growth; K between 0.4 and 0.8 significantly amplifies paid ad spend." }
    ],
  },
  "target-cpa-calculator": {
    howItWorks: [
      "Deducts COGS, payment fees, and fulfillment from cart value to find gross profit before ad spend.",
      "Calculates break-even CPA where profit is zero.",
      "Deducts target profit margin to establish target CPA and target ROAS goals."
    ],
    example: "On a $120 product with $50 total costs and 25% target profit, target CPA is $40 (3.0x ROAS).",
    faqs: [
      { q: "What happens if actual CPA exceeds break-even CPA?", a: "Your business loses money on every customer order before accounting for repeat purchases." }
    ],
  },
  "video-completion-calculator": {
    howItWorks: [
      "Calculates Video Completion Rate (VCR) as 100% completions divided by video starts.",
      "Computes Cost Per Completed View (CPCV) from campaign ad spend.",
      "Renders audience retention drop-offs across quartiles."
    ],
    example: "$2,500 spend delivering 50k starts and 12k full completions yields 24% VCR at $0.21 CPCV.",
    faqs: [
      { q: "What is a strong Video Completion Rate?", a: "For 15-30 second skippable video ads, 20% to 30% completion is generally considered strong." }
    ],
  },
  "ad-fatigue-estimator": {
    howItWorks: [
      "Estimates unique reach based on impressions and retargeting algorithm concentration.",
      "Calculates average impressions seen per unique user.",
      "Flags fatigue risks and recommends days between creative asset rotations."
    ],
    example: "A 250k audience receiving 20k impressions/day reaches moderate fatigue around day 14.",
    faqs: [
      { q: "What causes ad fatigue?", a: "When audience members see the exact same creative too many times, click-through rates decline and CPA rises." }
    ],
  },
  "unit-economics-calculator": {
    howItWorks: [
      "Deducts COGS, inbound packaging, outbound shipping, gateway fees, and returns from order value.",
      "Computes Contribution Margin 1 (Gross unit profit before marketing).",
      "Subtracts Customer Acquisition Cost (CAC) to reveal true first-order profitability."
    ],
    example: "An $85 order with $36 operational costs and $22 CAC generates $27 net profit (31.8% margin).",
    faqs: [
      { q: "What is Contribution Margin 1 vs 2?", a: "CM1 reflects gross profit after all variable physical costs; CM2 deducts marketing acquisition spend." }
    ],
  },
  "inventory-turnover-calculator": {
    howItWorks: [
      "Calculates average inventory from starting and ending period values.",
      "Divides annual COGS by average inventory to determine annual turns.",
      "Divides 365 days by turnover ratio to calculate average holding days."
    ],
    example: "$360,000 COGS with $60,000 average inventory turns 6.0x per year (61 days to sell).",
    faqs: [
      { q: "Why is high inventory turnover beneficial?", a: "Higher turnover frees up working capital, reduces warehouse holding costs, and minimizes dead stock risks." }
    ],
  },
  "nps-calculator": {
    howItWorks: [
      "Groups 0-10 survey scores into Promoters, Passives, and Detractors.",
      "Subtracts the Detractor percentage from the Promoter percentage to find NPS (-100 to +100).",
      "Displays percentage composition and customer sentiment health."
    ],
    example: "140 promoters, 70 passives, and 30 detractors across 240 responses yields an NPS of +46.",
    faqs: [
      { q: "What is considered a good NPS score?", a: "Any score above 0 is positive; above +50 is excellent, and above +70 is world-class customer loyalty." }
    ],
  },
  "social-share-preview": {
    howItWorks: [
      "Accepts meta title, description, destination URL, and 1200x630 image links.",
      "Renders live responsive card mockups for Twitter, LinkedIn, and Facebook.",
      "Generates production-ready HTML head tags with copy button."
    ],
    example: "Verify title truncation and image cropping before publishing a new blog post.",
    faqs: [
      { q: "What is the recommended Open Graph image size?", a: "1200 × 630 pixels (1.91:1 aspect ratio) displays crisply across all major platforms." }
    ],
  },
  "hreflang-generator": {
    howItWorks: [
      "Validates ISO 639-1 language codes and ISO 3166-1 country codes.",
      "Creates reciprocal alternate link elements for search engines.",
      "Includes required x-default fallback for unmatched visitor languages."
    ],
    example: "Set up localized English and Spanish regional versions for global corporate websites.",
    faqs: [
      { q: "What does x-default do in hreflang?", a: "It tells search engines which page to serve when no specific language matches the user's browser settings." }
    ],
  },
  "redirect-generator": {
    howItWorks: [
      "Parses space- or tab-separated old-to-new URL pairs.",
      "Formats syntax for Nginx rewrite, Apache RedirectMatch, Cloudflare _redirects, or Next.js config.",
      "Supports 301 permanent and 302 temporary HTTP status codes."
    ],
    example: "Migrate 20 blog URLs into Nginx rewrite rules with one click.",
    faqs: [
      { q: "When should I use a 301 vs 302 redirect?", a: "Use 301 for permanent page moves to transfer SEO link equity; use 302 only for temporary maintenance." }
    ],
  },
  "readability-analyzer": {
    howItWorks: [
      "Calculates words, sentences, and syllable distribution algorithmically.",
      "Computes Flesch Reading Ease (0-100) and Flesch-Kincaid Grade Level.",
      "Provides actionable copywriting guidance to simplify dense phrasing."
    ],
    example: "Analyze blog draft copy to ensure it scores between 60-70 for standard consumer readability.",
    faqs: [
      { q: "What is an ideal Flesch Reading Ease score for web copy?", a: "Between 60 and 70 (readable by an 8th-grade student) ensures maximum engagement." }
    ],
  },
  "markdown-converter": {
    howItWorks: [
      "Parses markdown syntax into clean semantic HTML5 markup.",
      "Converts HTML tags back into lightweight Markdown formatting.",
      "Renders client-side without external dependencies or server trips."
    ],
    example: "Convert documentation drafted in Markdown into HTML for CMS posting.",
    faqs: [
      { q: "Are custom HTML tags stripped when converting to Markdown?", a: "Standard structural tags (h1-h6, p, ul, ol, a, strong, em) are converted; unsupported styling tags are cleanly preserved or ignored." }
    ],
  },
  "filename-sanitizer": {
    howItWorks: [
      "Normalizes Unicode diacritics into ASCII equivalents (e.g. café -> cafe).",
      "Strips illegal OS filesystem characters while preserving valid file extensions.",
      "Generates kebab-case, snake_case, camelCase, and PascalCase simultaneously."
    ],
    example: "Turn 'Q4 Report (v2) — Notes!.pdf' into clean 'q4-report-v2-notes.pdf'.",
    faqs: [
      { q: "Why sanitize filenames?", a: "Unsanitized spaces, symbols, and accents cause broken links and transfer errors across different servers and cloud buckets." }
    ],
  },
  "sample-size-calculator": {
    howItWorks: [
      "Applies Cochran's sample size formula for infinite and finite populations.",
      "Supports 90%, 95%, and 99% statistical confidence levels.",
      "Generates trade-off comparisons across alternative margins of error (1% to 10%)."
    ],
    example: "For a 100,000 population with 95% confidence and ±5% margin of error, 383 responses are required.",
    faqs: [
      { q: "Why is 50% used as the default expected proportion?", a: "A 50% proportion assumes maximum variance, ensuring your calculated sample size is large enough for any outcome." }
    ],
  },
  "correlation-calculator": {
    howItWorks: [
      "Calculates sample means, variances, and covariance across paired numerical arrays.",
      "Derives Pearson's correlation coefficient r and coefficient of determination R².",
      "Solves ordinary least squares slope m and intercept b for linear prediction."
    ],
    example: "Input paired ad spend and revenue points to quantify how strongly marketing investment drives return.",
    faqs: [
      { q: "What does an r value near 1.0 mean?", a: "r close to +1.0 indicates strong positive correlation: as X increases, Y increases proportionally." }
    ],
  },
  "data-deduplicator": {
    howItWorks: [
      "Splits input by newlines and evaluates line uniqueness using Set hashing.",
      "Supports trimming whitespace and case-insensitive matching.",
      "Exports clean unique entries and provides duplicate counts."
    ],
    example: "Paste an export of 1,000 newsletter signups to instantly eliminate duplicate emails.",
    faqs: [
      { q: "Is my data uploaded to a server?", a: "No. All list processing and deduplication happens completely inside your browser memory." }
    ],
  },
  "sprint-capacity-planner": {
    howItWorks: [
      "Calculates gross team hours from sprint days and headcount minus PTO holidays.",
      "Deducts meeting overhead (standups, refinement, retros) and applies a focus factor.",
      "Translates net productive hours into recommended story point commitment targets."
    ],
    example: "A 5-engineer team in a 2-week sprint with 2 PTO days and 20% ceremonies has capacity for ~40 story points.",
    faqs: [
      { q: "Why apply an 85% commitment buffer?", a: "A 15% buffer absorbs unexpected bugs and review delays, preventing task spillover into future sprints." }
    ],
  },
  "timesheet-calculator": {
    howItWorks: [
      "Calculates daily duration between clock-in and clock-out minus lunch breaks.",
      "Sums total weekly hours and separates regular time from overtime beyond 40 hours.",
      "Calculates gross earnings at standard and 1.5x overtime rates."
    ],
    example: "Log a standard 40-hour work week plus 2 hours overtime at $45/hr to compute gross earnings.",
    faqs: [
      { q: "How is unpaid lunch break deducted?", a: "Break minutes are automatically subtracted from the total elapsed duration of each work day." }
    ],
  },
  "priority-matrix": {
    howItWorks: [
      "Classifies tasks across two dimensions: Urgency and Importance.",
      "Provides rapid quadrant reassignment and completion tracking.",
      "Exports formatted Markdown checklists for task management apps."
    ],
    example: "Move high-impact strategic projects to Q2 (Schedule) to protect focus time before urgent firefighting strikes.",
    faqs: [
      { q: "What belongs in Quadrant 2?", a: "Tasks that are highly important for long-term goals but have no immediate deadline, like planning, learning, and system architecture." }
    ],
  },
  "final-exam-calculator": {
    howItWorks: [
      "Evaluates current course standing and remaining syllabus weighting.",
      "Solves for the required exam percentage to achieve target letter grades.",
      "Provides status indicators for achievable goals and extra credit requirements."
    ],
    example: "With an 84% course average and a 30% final exam, you need 94.0% to achieve an A (90%).",
    faqs: [
      { q: "What if the required score is above 100%?", a: "That indicates your target letter grade is mathematically out of reach unless extra credit is awarded." }
    ],
  },
  "sig-fig-calculator": {
    howItWorks: [
      "Identifies significant non-zero digits and decimal trailing zeros.",
      "Formats values into standard scientific exponential notation (mantissa x 10^exp).",
      "Rounds numbers to specified significant figure precision."
    ],
    example: "0.004520 has 4 significant figures and formats to 4.520 x 10^-3.",
    faqs: [
      { q: "Are trailing zeros significant?", a: "Yes, if a decimal point is explicitly present (e.g. 50.0 has 3 sig figs, while 50 typically has 1)." }
    ],
  },
  "tip-splitter": {
    howItWorks: [
      "Calculates tip percentage and adds to base bill amount.",
      "Optionally rounds total up to the nearest whole dollar.",
      "Divides bill and tip evenly across any number of dining guests."
    ],
    example: "An $86.50 bill with 18% tip split among 3 people comes out to $34.02 each.",
    faqs: [
      { q: "Does the per-person amount include tip?", a: "Yes, both total per person and tip portion per person are calculated and displayed." }
    ],
  },
  "fuel-cost-calculator": {
    howItWorks: [
      "Calculates total fuel consumption from distance and vehicle efficiency.",
      "Multiplies fuel needed by local price per gallon or liter.",
      "Calculates cost per mile/km and splits total gas expense across passengers."
    ],
    example: "A 320-mile trip at 28 MPG and $3.65/gal costs $41.71 total ($20.86 per person for two).",
    faqs: [
      { q: "Can this calculate round trips?", a: "Yes, toggling Round-Trip automatically doubles the distance and expense calculations." }
    ],
  },
  "countdown-timer": {
    howItWorks: [
      "Calculates millisecond difference between target date-time and client clock.",
      "Breaks delta into days, hours, minutes, and seconds.",
      "Automatically transitions from countdown to elapsed timer once the event passes."
    ],
    example: "Set a countdown for your upcoming product launch or quarterly deadline.",
    faqs: [
      { q: "Does the countdown work across time zones?", a: "Yes, dates are interpreted in your local browser timezone or UTC depending on input format." }
    ],
  },
  "hourly-salary-converter": {
    howItWorks: [
      "Weekly pay is your hourly rate multiplied by the hours you work each week.",
      "Annual pay is weekly pay multiplied by the number of paid weeks in the year. Use 52 if you are paid every week, or fewer if you take unpaid leave.",
      "Monthly pay divides the annual figure by twelve, and daily pay assumes a five-day week. Overtime and tax are not included.",
    ],
    example:
      "At $25 an hour for 40 hours a week and 52 paid weeks, the sample numbers give $1,000 a week, about $200 a day and $52,000 a year, or roughly $4,333 a month before tax.",
    faqs: [
      {
        q: "Is 2,080 hours the right yearly figure?",
        a: "That is 40 hours times 52 weeks, the usual full-time figure with no unpaid time off. Subtract any unpaid leave or sick weeks you take.",
      },
      {
        q: "Does this include overtime?",
        a: "No. Add overtime separately: if you earn time-and-a-half, the extra hours are worth 1.5 times your hourly rate.",
      },
      {
        q: "Why is my salary figure before tax?",
        a: "Hourly and salary figures are gross pay. Use the paycheck calculator to estimate what you take home.",
      },
    ],
  },
  "paycheck-calculator": {
    howItWorks: [
      "Gross pay per paycheck is your annual salary divided by the number of pay periods: 52 for weekly, 26 for every two weeks, 24 for twice a month and 12 for monthly.",
      "Income tax is that gross amount multiplied by your combined effective rate. Social Security and Medicare (FICA) are taken at 7.65% of gross, the employee share.",
      "Retirement contributions are a percentage of gross. Take-home pay is gross minus all three deductions.",
    ],
    example:
      "A $65,000 salary paid every two weeks is $2,500 gross per paycheck. With a 22% effective tax rate, 7.65% FICA and a 5% 401(k), take-home is $1,633.75 per paycheck, or about $42,478 across the year.",
    faqs: [
      {
        q: "What tax rate should I enter?",
        a: "Use your effective rate: total federal and state income tax divided by your gross income. It is lower than your top bracket because each bracket applies only to the income inside it.",
      },
      {
        q: "Why does my real paycheck differ?",
        a: "Pre-tax benefits such as health insurance, HSA contributions and commuter benefits reduce the taxable amount. Some states also tax differently, and the Social Security wage cap can lower FICA for high earners.",
      },
      {
        q: "Is the 401(k) taken before tax?",
        a: "Traditional 401(k) contributions also lower your taxable income, so the tax line here is a little high for them. Roth contributions do not reduce income tax, so the tax line is accurate for them.",
      },
      {
        q: "Can I use this for hourly pay?",
        a: "Yes. Convert your hourly rate to an annual salary with the hourly to salary converter first, then enter that figure.",
      },
    ],
  },
  "home-affordability-calculator": {
    howItWorks: [
      "Lenders usually cap the housing payment at 28% of gross monthly income (the front-end ratio) and total debt payments, housing included, at 36% (the back-end ratio). The calculator uses whichever limit is tighter.",
      "Property tax and insurance come out of the housing budget first. What is left is the principal and interest payment.",
      "That payment is converted into a loan amount using the standard mortgage formula for your rate and term. Adding your down payment gives the maximum price.",
    ],
    example:
      "A $95,000 income with $450 of monthly debts, a $60,000 deposit, a 6.5% rate over 30 years and $450 a month of property tax and insurance gives a housing budget of about $2,217 a month and a maximum price of about $339,500.",
    faqs: [
      {
        q: "What are the 28% and 36% rules?",
        a: "They are common lender guidelines. The 28% rule limits housing costs to 28% of gross monthly income. The 36% rule limits all debt payments, including the new mortgage, to 36%.",
      },
      {
        q: "Does this include mortgage insurance?",
        a: "Not directly. If your deposit is under 20%, add private mortgage insurance to the property tax and insurance figure to see the full housing cost.",
      },
      {
        q: "Is this a mortgage approval?",
        a: "No. It is a planning estimate. Lenders check your credit, savings and full paperwork before approving any loan.",
      },
      {
        q: "Should I aim for the maximum?",
        a: "Many people keep the payment well below the limit so that savings and everyday spending stay comfortable. The maximum is a ceiling, not a target.",
      },
    ],
  },
  "retirement-savings-calculator": {
    howItWorks: [
      "Years to retirement are your retirement age minus your current age. The calculator converts that into months and a monthly return rate.",
      "Current savings grow by compounding every month. Each monthly contribution also grows from the month it is paid until retirement.",
      "The sustainable monthly income is the projected pot times your withdrawal rate, divided by twelve. The 4% rule of thumb is a common starting point, not a guarantee.",
    ],
    example:
      "Saving $800 a month from age 35 with $80,000 already invested, at a 7% return, gives roughly $1.63 million by 65. Drawing 4% of that pot would pay about $5,400 a month before tax.",
    faqs: [
      {
        q: "Is the return rate after inflation?",
        a: "No. The default is a nominal return, so the projection is in future dollars. Lower your return or think in today's money to allow for inflation.",
      },
      {
        q: "Are fees included?",
        a: "No. Fund fees and advice costs reduce returns. Subtract them from the expected return to get a more realistic projection.",
      },
      {
        q: "Why use a 4% withdrawal rate?",
        a: "It is a widely cited rule of thumb for drawing down a portfolio over about 30 years. Your own time horizon and market conditions may call for a different rate.",
      },
      {
        q: "Does this include Social Security or a workplace pension?",
        a: "No. Those add to your retirement income, so the projection here shows only the savings you build.",
      },
    ],
  },
  "electricity-cost-calculator": {
    howItWorks: [
      "Energy use in kilowatt-hours (kWh) is power in watts times hours used, divided by 1,000. A 100 W device running for one hour uses 0.1 kWh.",
      "Cost is energy multiplied by your electricity price per kWh. Find that price on your bill, where it may be split into supply and delivery charges.",
      "The calculator shows cost per hour, per day, per month and per year, so you can compare appliances on the same basis.",
    ],
    example:
      "A 100 W TV used for 8 hours a day for 30 days uses 24 kWh. At $0.16 per kWh that is $3.84 a month, about $46 a year.",
    faqs: [
      {
        q: "Where do I find the wattage?",
        a: "Look for the power rating on the label or the back of the device, or in the manual. Use the rated power, not the plug socket's maximum.",
      },
      {
        q: "Why is my bill different?",
        a: "Your bill also includes standing charges, taxes and fees. The calculator covers only the energy an appliance uses at your unit price.",
      },
      {
        q: "Do heaters and fridges use power all the time?",
        a: "Heaters use their rated power only while they run, so the hours matter. Fridges cycle on and off, so a rated figure overstates their average draw; use a plug-in energy monitor for an exact figure.",
      },
      {
        q: "How do I cut the cost?",
        a: "Find the device with the highest monthly cost first. Reducing hours or switching to a lower-wattage model usually saves more than any small device.",
      },
    ],
  },
  "random-number-generator": {
    howItWorks: [
      "Each number is drawn between your minimum and maximum, both included, using the browser's secure random source (crypto.getRandomValues) rather than a predictable pseudo-random generator.",
      "With no repeats turned on, a drawn number is set aside and cannot appear again in the same batch. The range must hold at least as many values as you ask for.",
      "Nothing is stored or sent anywhere. Each press of Generate draws a fresh set in your browser.",
    ],
    example:
      "With the range 1 to 100 and five numbers with no repeats, every number from 1 to 100 has the same chance of coming up first, and the other four are drawn from the numbers that remain.",
    faqs: [
      {
        q: "Are these numbers truly random?",
        a: "They come from the operating system's cryptographic random source, which is suitable for games, raffles and sampling. They are not a certified random source for legal or regulated draws.",
      },
      {
        q: "Can I include negative numbers?",
        a: "Yes. Enter a negative minimum, such as -10, to draw from a range that includes negative values.",
      },
      {
        q: "Why can't I generate that many unique numbers?",
        a: "Unique numbers need a range at least as large as the count. For example, you cannot draw 20 unique numbers from a range of 1 to 10.",
      },
      {
        q: "Can I roll a dice with this?",
        a: "Yes. Set the range from 1 to 6 for a standard six-sided die, or 1 to 20 for a twenty-sided one.",
      },
    ],
  },
  "fraction-calculator": {
    howItWorks: [
      "Addition and subtraction first bring both fractions to a common denominator by multiplying across. Multiplication multiplies the tops and bottoms. Division multiplies by the reciprocal of the second fraction.",
      "The result is divided by the greatest common divisor of its numerator and denominator, so the answer is always in lowest terms.",
      "The mixed number splits off whole units, and the decimal is the numerator divided by the denominator.",
    ],
    example:
      "3/4 plus 2/5 becomes 15/20 plus 8/20, which is 23/20. That simplifies no further, so the answer is 23/20, or 1 3/20 as a mixed number, or 1.15 as a decimal.",
    faqs: [
      {
        q: "Why does the answer sometimes look different from my workings?",
        a: "Both can be right. Fractions with different denominators have many equal forms, and the calculator always reduces to lowest terms.",
      },
      {
        q: "Can I enter a negative fraction?",
        a: "Yes. Put the minus sign on the numerator, such as -3 over 4. A negative denominator is flipped to the top automatically.",
      },
      {
        q: "What happens if I divide by zero?",
        a: "The calculator stops and tells you. A fraction with a zero denominator is undefined, and so is dividing by a fraction whose numerator is zero.",
      },
    ],
  },
  "hours-between-times-calculator": {
    howItWorks: [
      "Each time is converted to minutes after midnight. The span is the end minus the start.",
      "If the end time is earlier than the start, the shift is taken to cross midnight, so 24 hours are added before subtracting.",
      "The unpaid break is subtracted from the span, and the result is shown as hours and minutes and as decimal hours for payroll.",
    ],
    example:
      "A 09:00 start and 17:30 finish spans 8 hours 30 minutes. Taking a 30-minute unpaid break leaves 8 hours, or 8.00 decimal hours.",
    faqs: [
      {
        q: "How do I enter a shift that finishes after midnight?",
        a: "Enter the real times, such as 22:00 to 06:00. The calculator detects the crossing and counts the extra day.",
      },
      {
        q: "Why are decimal hours useful?",
        a: "Payroll and billing often use decimal hours. Eight hours and 15 minutes is 8.25, so multiplying by an hourly rate is simpler.",
      },
      {
        q: "Does it handle a 24-hour shift?",
        a: "Identical start and end times are rejected because the span is ambiguous. Enter the actual finish time for longer shifts.",
      },
    ],
  },
  "number-base-converter": {
    howItWorks: [
      "Each base uses a set of digits: binary uses 0 and 1, octal uses 0 to 7, decimal uses 0 to 9, and hexadecimal adds A to F for ten to fifteen.",
      "The input is read digit by digit into an exact integer, then written out in each of the four bases.",
      "Hexadecimal is shown in capitals, a common convention for colours and memory addresses.",
    ],
    example:
      "The decimal number 255 is 11111111 in binary, 377 in octal and FF in hexadecimal. Those are the same value written four different ways.",
    faqs: [
      {
        q: "Can I use very large numbers?",
        a: "Yes. The conversion uses exact integer arithmetic, so long values keep every digit.",
      },
      {
        q: "Can I enter negative numbers?",
        a: "Yes. Start the number with a minus sign and the result keeps it.",
      },
      {
        q: "Why does hexadecimal use letters?",
        a: "Each hex digit holds four bits, so it packs binary into fewer characters. The letters A to F stand for ten to fifteen.",
      },
    ],
  },
  "password-strength-checker": {
    howItWorks: [
      "The estimate multiplies the password length by the log of the character pool it draws from. Lowercase, uppercase, digits and symbols add up to a pool of up to 95 characters.",
      "A password containing a common word, such as password or qwerty, or a repeated character, is capped at a low estimate, because attackers try those first.",
      "The score then maps to a band: under 28 bits is very weak, under 60 is fair, and 80 or more is very strong.",
    ],
    example:
      "A 12-character password using all four character types has a pool of 95, which gives about 79 bits and a Strong rating. The same length containing the word password is capped at about 20 bits and rated Very weak.",
    faqs: [
      {
        q: "Is my password sent anywhere?",
        a: "No. The check runs entirely in your browser, and the value is not stored or logged.",
      },
      {
        q: "Does a high score mean my password is safe?",
        a: "It means the password is hard to guess by brute force. It does not detect every pattern, and a password reused on another site is still at risk.",
      },
      {
        q: "Should I use symbols?",
        a: "Length matters more than symbols. A long passphrase of random words is strong and easy to remember.",
      },
      {
        q: "What should I do if my password is weak?",
        a: "Use a password manager to generate and store a unique password for each site. The password generator on this site can create one.",
      },
    ],
  },
  "roman-numeral-converter": {
    howItWorks: [
      "To write a number as a Roman numeral, take the largest symbol values that fit, repeating and subtracting until nothing is left. Values such as 4, 9, 40 and 90 use subtractive pairs like IV and XC.",
      "To read a numeral, add each symbol's value, except when a smaller symbol sits before a larger one, which subtracts.",
      "The converter checks the result by converting it back, so invalid forms such as IIII are rejected.",
    ],
    example:
      "The year 2026 becomes MMXXVI: two thousands, two tens and a six made of V and I.",
    faqs: [
      {
        q: "Why is the range limited to 3,999?",
        a: "The standard form uses M as the largest symbol and cannot write four M's in a row, so 3,999 is the usual upper limit.",
      },
      {
        q: "Why is zero not supported?",
        a: "The Roman system has no symbol for zero.",
      },
      {
        q: "Can I type lowercase letters?",
        a: "Yes. Numerals are converted to capitals, so xiv and XIV give the same result.",
      },
    ],
  },
  "bmi-calculator": {
    howItWorks: [
      "BMI is weight in kilograms divided by height in metres squared. Imperial figures are converted first: pounds divided by 2.2 and inches multiplied by 2.54.",
      "Adult categories are: under 18.5 underweight, 18.5 to 24.9 healthy, 25 to 29.9 overweight and 30 or above obesity. These cut-offs come from the World Health Organization.",
      "The healthy weight range works backwards from the same cut-offs: 18.5 and 24.9 multiplied by your height in metres squared.",
    ],
    example:
      "70 kg at 175 cm gives a BMI of 22.9, which is in the healthy band. For that height, the healthy range runs from 56.7 kg to 76.3 kg.",
    faqs: [
      {
        q: "Is BMI an accurate measure of health?",
        a: "It is a quick population screening tool. It does not tell muscle from fat, and it says little about where fat sits. Waist measurement and other checks give a fuller picture.",
      },
      {
        q: "Why does BMI not suit athletes?",
        a: "Muscle weighs more than fat, so a muscular person can score as overweight while being lean. A body fat measure is a better guide for them.",
      },
      {
        q: "Should I see a doctor about my BMI?",
        a: "A clinician can weigh the result with your history, blood pressure, blood sugar and family health. Raise it with them if you are worried.",
      },
    ],
  },
  "calorie-calculator": {
    howItWorks: [
      "Resting energy (BMR) comes from the Mifflin-St Jeor equation: 10 times weight in kg, plus 6.25 times height in cm, minus 5 times age, plus 5 for men or minus 161 for women.",
      "Maintenance calories multiply BMR by an activity factor from 1.2 for little exercise up to 1.9 for very hard training or a physical job.",
      "Losing about 0.5 kg a week means eating roughly 500 calories below maintenance, because a kilogram of fat holds roughly 7,700 calories. Gaining is set more gently, at 250 calories above.",
    ],
    example:
      "A 30-year-old man weighing 75 kg, 175 cm tall and training 3 to 5 days a week has a resting energy of about 1,699 kcal and maintenance near 2,633 kcal. Losing 0.5 kg a week means about 2,133 kcal a day.",
    faqs: [
      {
        q: "Why are my results different from a fitness tracker?",
        a: "Trackers estimate activity separately and can overcount. Choose the activity level honestly and track your weight for a few weeks to check the estimate.",
      },
      {
        q: "How quickly should I lose weight?",
        a: "About 0.5 to 1 kg a week is a common, sustainable pace. Faster losses usually cost muscle and are harder to keep off.",
      },
      {
        q: "Is there a minimum safe intake?",
        a: "The calculator warns when a target falls below about 1,200 kcal for women or 1,500 kcal for men. Intakes that low should be supervised by a clinician.",
      },
    ],
  },
  "pregnancy-due-date-calculator": {
    howItWorks: [
      "Pregnancy is counted from the first day of your last menstrual period. Adding 280 days (40 weeks) gives an estimated due date, using Naegele's rule for a 28-day cycle.",
      "If your cycles are longer or shorter, the due date moves by the difference from 28 days, since ovulation and conception shift with the cycle.",
      "Conception is estimated at about two weeks after the first day of the last period, and week 20 falls 140 days after it.",
    ],
    example:
      "A last period starting 1 March 2026 with a 28-day cycle gives a due date of 6 December 2026. Conception is estimated around 15 March, and week 20 falls around 19 July.",
    faqs: [
      {
        q: "How accurate is a due date?",
        a: "Only about 4 in 100 babies are born on their due date. Most arrive in the weeks either side, so treat it as an estimate.",
      },
      {
        q: "Is an early scan more accurate?",
        a: "Yes. An ultrasound in the first trimester measures the baby and often gives a more reliable date than a period calculation.",
      },
      {
        q: "What if I do not remember my last period?",
        a: "Your midwife or doctor can estimate the date from an early scan. Use the result of the scan rather than this calculator.",
      },
    ],
  },
  "body-fat-calculator": {
    howItWorks: [
      "The US Navy method uses height, neck and waist for men, and adds hip for women. It works from logarithms of the measurements, so small changes in tape position shift the result.",
      "Men measure the waist at the navel. Women measure the narrowest part of the waist and the widest part of the hips. Neck is measured just below the larynx.",
      "The result is compared with bands for essential fat, athletic, fitness, average and above average. Those bands follow common fitness guidelines for each sex.",
    ],
    example:
      "A 178 cm man with a 38 cm neck and an 88 cm waist has an estimated body fat of about 25.3%, which falls in the above average band.",
    faqs: [
      {
        q: "How accurate is the tape method?",
        a: "It usually lands within about 3 to 4 percentage points of a DEXA scan, and more if the tape is placed inconsistently. Measure the same way each time to track change.",
      },
      {
        q: "When should I measure?",
        a: "In the morning before eating, at the same point each time. Water retention after salty or large meals can add centimetres to the waist.",
      },
      {
        q: "Is a low body fat always good?",
        a: "Not necessarily. Very low levels can affect hormones and health. Essential fat is needed for normal body function.",
      },
    ],
  },
  "target-heart-rate-calculator": {
    howItWorks: [
      "Maximum heart rate is estimated as 220 minus your age. It is a rough average, and individuals can differ by 10 or more beats in either direction.",
      "Each training zone is a percentage of that maximum. Zone 2 is 60 to 70 percent and suits long, easy sessions. Zone 4 is 80 to 90 percent and suits hard intervals.",
      "Zones are a guide. Breathing, how talking feels and perceived effort tell you as much as the numbers do.",
    ],
    example:
      "A 35-year-old has an estimated maximum of 185 bpm. Zone 2, for easy aerobic work, runs from 111 to 130 bpm.",
    faqs: [
      {
        q: "Is 220 minus age accurate?",
        a: "It is a widely used average, but it is imprecise. A field test or a lab test gives a better maximum if you train hard.",
      },
      {
        q: "Do medicines affect my heart rate?",
        a: "Yes. Beta blockers and some other medicines lower heart rate, so zones based on age may not suit you. Ask your prescriber before intense training.",
      },
      {
        q: "Which zone should I train in?",
        a: "Most people benefit from mostly easy sessions in Zone 2 with some harder work in Zone 4. Build up gradually.",
      },
    ],
  },
  "basic-calculator": {
    howItWorks: [
      "Type a sum straight into the expression field or tap the keypad. The answer updates as you type, and multiplication and division are worked out before addition and subtraction.",
      "Percent follows the phone-calculator rule: 200 + 15% adds 15% of 200, giving 230. On its own, or after × or ÷, a percent is simply divided by 100.",
      "Press = or Enter to keep an answer. It moves into the history, where you can tap it to use it again. Results are shown to 12 significant figures, which hides floating-point noise such as 0.1 + 0.2 = 0.30000000000000004.",
    ],
    example:
      "The calculator opens on 1250 + 15%. The percent is taken of 1,250, which is 187.5, and added on, so the answer is 1,437.5. That is a price with 15% VAT or a bill with a 15% tip in one step.",
    faqs: [
      {
        q: "Can I use my keyboard?",
        a: "Yes. Click into the expression and type digits, + − * / % and brackets. Enter gives the answer, Esc clears and Backspace deletes.",
      },
      {
        q: "Why does 100 − 10% give 90 and not 99.9?",
        a: "After + or −, a percent is taken of the number before it. So 100 − 10% means 100 minus 10% of 100. To subtract one tenth of a unit, type 100 − 0.1.",
      },
      {
        q: "What happens after I press equals?",
        a: "The answer stays in the display. Typing an operator carries on from it, and typing a digit starts a new sum.",
      },
      {
        q: "Is my history saved?",
        a: "Only while the page is open. Nothing is sent anywhere, and closing or reloading the page clears it.",
      },
    ],
  },
  "scientific-calculator": {
    howItWorks: [
      "Write the whole expression the way you would on paper, such as 2sin(30) + √16. Brackets, powers (^), roots, logs, factorials (!), π, e and mod are all understood, and a number next to a bracket or function multiplies it.",
      "Trig functions use degrees or radians, set by the Angles menu. Results at exact angles are snapped so sin(30°) gives 0.5 and sin(180°) gives 0, not a tiny rounding error.",
      "Powers group right to left, so 2^3^2 is 2^9 = 512, and −2^2 is −4 because the power applies before the minus sign. log is base 10 and ln is the natural log. Write 1.5E3 for 1.5 × 10³ and use Ans for the last answer.",
    ],
    example:
      "The calculator opens on 2sin(30) + √16 in degrees. sin(30°) is 0.5, so 2sin(30) is 1. The square root of 16 is 4, and 1 + 4 gives 5.",
    faqs: [
      {
        q: "Why do I get a different answer for sin(30) than my phone?",
        a: "Your phone is probably in radians, where 30 means 30 radians. Switch the Angles menu, or your phone, so both use the same unit.",
      },
      {
        q: "What does the error message mean?",
        a: "It says what stopped the sum: a bracket that doesn't match, dividing by zero, the log of a negative number or a factorial of a fraction. Fix that part and press = again.",
      },
      {
        q: "How large can numbers get?",
        a: "Up to about 1.8 × 10³⁰⁸, the largest standard double-precision number. Factorials work up to 170!, the largest that fits.",
      },
      {
        q: "Does it use eval or send my sums anywhere?",
        a: "No. Expressions are read by a small parser in your browser that only understands numbers, operators and the listed functions, so nothing else can run.",
      },
    ],
  },
  "ratio-calculator": {
    howItWorks: [
      "A proportion says two ratios are equal: A : B = C : D. Cross-multiplying gives A × D = B × C, so the missing value is D = B × C ÷ A.",
      "To simplify a ratio, both sides are divided by their greatest common divisor. Decimals are first scaled up to whole numbers, so 1.5 : 2.25 becomes 150 : 225 and then 2 : 3.",
      "The share lines show each side as a percentage of the total, which is how ratios are often quoted for mixtures and splits.",
    ],
    example:
      "A recipe uses flour and water in the ratio 3 : 5, and you have 12 cups of flour. The missing value is 5 × 12 ÷ 3 = 20, so you need 20 cups of water. The scale factor is 4×.",
    faqs: [
      {
        q: "Does the order of the numbers matter?",
        a: "Yes. 3 : 5 is not the same as 5 : 3. Keep each kind of thing in the same position on both sides: flour first, water second.",
      },
      {
        q: "How do I simplify a screen size like 1920 × 1080?",
        a: "Choose Simplify a ratio and enter 1920 and 1080. The answer is 16 : 9.",
      },
      {
        q: "Can I use this for map scales?",
        a: "Yes. For a 1 : 25,000 map, enter 1 and 25000 as A and B, then the distance on the map as C. The result is the real distance in the same unit.",
      },
    ],
  },
  "rounding-calculator": {
    howItWorks: [
      "Rounding to decimal places looks at the first digit you are dropping. Under the usual half-up rule, 5 or more rounds up and 4 or less rounds down. Negative numbers round away from zero, so −2.5 becomes −3.",
      "Banker's rounding (half to even) sends an exact half to the nearest even digit, so 2.5 becomes 2 and 3.5 becomes 4. Over many values the ups and downs cancel out, which is why it is used in accounting and statistics.",
      "Ceiling, floor and truncate ignore the size of the remainder. Rounding to a multiple divides by the step, rounds to a whole number, then multiplies back, so 7.33 to the nearest 0.05 is 7.35.",
    ],
    example:
      "1,234.5678 rounded half up to two decimal places is 1,234.57, because the next digit is 7. The table shows that every rule gives 1,234.57 except always down and truncate, which give 1,234.56.",
    faqs: [
      {
        q: "Why does 1.005 round to 1.01 here but 1.00 in some spreadsheets?",
        a: "1.005 can't be stored exactly in binary, so a plain computer rounding sees 1.00499999…. This calculator rounds the number as you typed it.",
      },
      {
        q: "How do I round to the nearest 10 or 100?",
        a: "Choose Nearest ten or Nearest hundred under Precision, or switch to Nearest multiple and enter any step you like.",
      },
      {
        q: "What is the difference between truncate and always down?",
        a: "They only differ for negative numbers. Truncate moves towards zero (−2.7 to −2), while always down moves towards minus infinity (−2.7 to −3).",
      },
    ],
  },
  "quadratic-equation-solver": {
    howItWorks: [
      "A quadratic equation has the form ax² + bx + c = 0. Its roots come from the quadratic formula, x = (−b ± √(b² − 4ac)) ÷ 2a.",
      "The discriminant, b² − 4ac, decides the kind of answer. Positive gives two real roots, zero gives one repeated root, and negative gives two complex roots written as p ± qi.",
      "The vertex is the turning point of the parabola, at x = −b ÷ 2a. With real roots r₁ and r₂, the equation factors as a(x − r₁)(x − r₂). The roots are computed in a way that stays accurate even when b is very large compared with a and c.",
    ],
    example:
      "For 2x² − 4x − 6 = 0, the discriminant is (−4)² − 4 × 2 × (−6) = 64. Its square root is 8, so x = (4 ± 8) ÷ 4, which gives x = −1 or x = 3. The vertex is at (1, −8), and the factored form is 2(x + 1)(x − 3).",
    faqs: [
      {
        q: "What if my equation isn't equal to zero?",
        a: "Move every term to one side first. For example, x² = 5x − 6 becomes x² − 5x + 6 = 0, so a = 1, b = −5 and c = 6.",
      },
      {
        q: "What does i mean in the answer?",
        a: "i is the square root of −1. A complex answer means the parabola never crosses the x-axis, so there is no real x that solves the equation.",
      },
      {
        q: "What happens if a is 0?",
        a: "Then there is no x² term and the equation is linear. The solver gives its single root, x = −c ÷ b.",
      },
    ],
  },
  "gcd-lcm-calculator": {
    howItWorks: [
      "Each number is split into prime factors. The greatest common divisor multiplies the primes that every number shares, each at its lowest power. The least common multiple multiplies every prime that appears, each at its highest power.",
      "In practice the GCD is found with Euclid's algorithm, which repeatedly replaces the larger number with the remainder of dividing it by the smaller. The LCM of each pair is a × b ÷ GCD, carried across the list.",
      "The LCM is computed with exact big integers, so it stays correct even when it grows far beyond the numbers you entered.",
    ],
    example:
      "For 12, 18 and 30, the factorisations are 2² × 3, 2 × 3² and 2 × 3 × 5. The shared primes at their lowest powers give 2 × 3 = 6, the GCD. Every prime at its highest power gives 2² × 3² × 5 = 180, the LCM.",
    faqs: [
      {
        q: "Is GCD the same as HCF or GCF?",
        a: "Yes. Greatest common divisor, highest common factor and greatest common factor are three names for the same number.",
      },
      {
        q: "When do I need the LCM?",
        a: "To add fractions, the LCM of the denominators is the lowest common denominator. It also tells you when repeating events line up, such as buses every 12 and 18 minutes meeting every 36.",
      },
      {
        q: "What does coprime mean?",
        a: "Two numbers are coprime when their GCD is 1, so they share no prime factor. 8 and 15 are coprime even though neither is prime.",
      },
    ],
  },
  "prime-factorization-calculator": {
    howItWorks: [
      "Small prime factors are removed by trial division. Whatever remains is tested with the Miller–Rabin test, which is exact for every number this tool accepts, and split with Pollard's rho method if it is not prime. Even 16-digit numbers answer instantly.",
      "Every whole number above 1 has exactly one prime factorisation. A number is prime when that factorisation is just the number itself.",
      "The divisor count multiplies one more than each exponent, so 2³ × 3² × 5 has 4 × 3 × 2 = 24 divisors. The nearest primes on either side are found by testing each neighbour in turn.",
    ],
    example:
      "360 is 2³ × 3² × 5, so it is not prime. It has 24 divisors, which add up to 1,170. The nearest primes are 359 below and 367 above.",
    faqs: [
      {
        q: "Is 1 a prime number?",
        a: "No. A prime needs exactly two different divisors, and 1 has only one. Leaving it out is also what makes every factorisation unique.",
      },
      {
        q: "How big a number can I check?",
        a: "Any whole number up to 9,007,199,254,740,991, the largest integer a browser can hold exactly.",
      },
      {
        q: "Why is 2 the only even prime?",
        a: "Every other even number can be divided by 2, which gives it a third divisor.",
      },
    ],
  },
  "permutation-combination-calculator": {
    howItWorks: [
      "Combinations count groups where order doesn't matter: C(n, r) = n! ÷ (r! (n − r)!). Permutations count arrangements where order matters: P(n, r) = n! ÷ (n − r)!.",
      "With repetition allowed, arrangements number nʳ, since every pick has n choices. Groups with repetition are counted with the stars-and-bars formula, C(n + r − 1, r).",
      "Every result is calculated with exact big integers, so the answer stays exact even when it runs to thousands of digits. The chance line assumes every outcome is equally likely.",
    ],
    example:
      "A poker hand is 5 cards from a 52-card deck, with order ignored and no repeats. That gives C(52, 5) = 2,598,960 hands, so any particular hand has a 1 in 2,598,960 chance. If order mattered, there would be 311,875,200 arrangements.",
    faqs: [
      {
        q: "How do I know whether order matters?",
        a: "Ask whether swapping two picks gives a different result. A race podium (first, second, third) is a permutation. A committee of three is a combination.",
      },
      {
        q: "How many 4-digit PINs are there?",
        a: "Set n to 10 and r to 4, with order mattering and repetition allowed. That gives 10⁴ = 10,000 PINs.",
      },
      {
        q: "What are my lottery odds?",
        a: "For a 6-from-49 draw, enter n = 49 and r = 6 with order ignored. There are 13,983,816 possible tickets, so one ticket has a 1 in 13,983,816 chance.",
      },
    ],
  },
  "pythagorean-theorem-calculator": {
    howItWorks: [
      "In a right-angled triangle, the squares of the two shorter sides (the legs a and b) add up to the square of the longest side (the hypotenuse c): a² + b² = c².",
      "To find the hypotenuse, take the square root of a² + b². To find a leg, take the square root of c² minus the other leg squared. The hypotenuse must always be the longest side.",
      "The angles come from the inverse tangent of the legs. The area is half of a × b, because the two legs are the base and the height.",
    ],
    example:
      "With legs of 3 and 4, the hypotenuse is √(9 + 16) = √25 = 5. Angle A is 36.87° and angle B is 53.13°. The area is 6 and the perimeter is 12.",
    faqs: [
      {
        q: "Does this work for any triangle?",
        a: "No, only for triangles with a 90° angle. For other triangles, use the three-sides option in the area calculator, or the law of cosines.",
      },
      {
        q: "How do I check a corner is square?",
        a: "Measure 3 units along one side and 4 along the other. If the diagonal between the marks is exactly 5, the corner is 90°. Builders call this the 3-4-5 rule.",
      },
      {
        q: "What is a Pythagorean triple?",
        a: "Three whole numbers that fit a² + b² = c², such as 3-4-5, 5-12-13 and 8-15-17. Any multiple of a triple, like 6-8-10, is a triple too.",
      },
    ],
  },
  "area-calculator": {
    howItWorks: [
      "Each shape uses its standard formula: length × width for a rectangle, ½ × base × height for a triangle, πr² for a circle, ½ × (a + b) × height for a trapezoid and π × a × b for an ellipse.",
      "For a triangle where you only know the three sides, Heron's formula works out the area from the half-perimeter s: √(s(s − a)(s − b)(s − c)).",
      "Area is reported in square units and perimeter in plain units. The ellipse perimeter uses Ramanujan's approximation, because there is no exact simple formula.",
    ],
    example:
      "A rectangular room 8 m long and 5 m wide has an area of 8 × 5 = 40 m² and a perimeter of 2 × (8 + 5) = 26 m. That is 0.004 hectares.",
    faqs: [
      {
        q: "What is the height of a triangle?",
        a: "The perpendicular distance from the base to the opposite corner, measured at a right angle to the base. It is not the length of a sloping side.",
      },
      {
        q: "How do I find the area of an L-shaped room?",
        a: "Split it into two rectangles, work out each area, and add them together.",
      },
      {
        q: "How do I convert square feet to square metres?",
        a: "Multiply square feet by 0.0929. Each unit is squared, so a length conversion factor has to be squared too.",
      },
    ],
  },
  "volume-calculator": {
    howItWorks: [
      "Prisms and cylinders have a volume equal to the base area times the height. Cones and pyramids hold exactly one third of the matching prism or cylinder. A sphere holds ⁴⁄₃πr³.",
      "Surface area adds up every face: for a cylinder, two circles plus the curved side (2πr(r + h)). For a cone, the curved side uses the slant height √(r² + h²).",
      "Capacity in litres is shown when you choose a unit: 1,000 cm³ is one litre and one cubic metre is 1,000 litres.",
    ],
    example:
      "A cylinder 5 cm in radius and 25 cm tall holds π × 5² × 25 ≈ 1,963.5 cm³, which is about 1.96 litres or 0.52 US gallons. Its surface area is 2π × 5 × 30 ≈ 942.5 cm².",
    faqs: [
      {
        q: "I have the diameter. What do I enter?",
        a: "Enter half of it as the radius. A pipe 10 cm across has a radius of 5 cm.",
      },
      {
        q: "How much concrete or soil do I need?",
        a: "Use the box shape with all measurements in metres. The answer in cubic metres is how suppliers usually sell it, so add 5–10% for waste.",
      },
      {
        q: "Why is a cone exactly a third of a cylinder?",
        a: "A cone narrows evenly to a point, and adding up its circular slices gives exactly one third of the cylinder with the same base and height. Pyramids follow the same rule.",
      },
    ],
  },
  "merge-pdf": {
    howItWorks: [
      "Each PDF is opened in your browser and its pages are copied, in the order listed, into a new document. Text stays selectable and images keep their original quality, because pages are copied rather than re-printed.",
      "Use the arrows to change the order. A file that can't be read, such as a password-protected PDF, is marked in the list and skipped.",
      "Nothing leaves your device: the merged file is built in the page and handed straight to your downloads.",
    ],
    example:
      "Add a 2-page cover letter, a 3-page CV and a 1-page reference, in that order. The merged PDF has 6 pages: the letter first, then the CV, then the reference.",
    faqs: [
      {
        q: "Are my PDFs uploaded anywhere?",
        a: "No. They are read and merged by code running in your browser tab, so they never reach a server.",
      },
      {
        q: "Why is a file marked as password-protected?",
        a: "Encrypted PDFs can't be copied without the password. Open it in your PDF reader, save a copy without the password, and add that copy.",
      },
      {
        q: "Do bookmarks and form fields survive?",
        a: "Page content, links and images do. The bookmark outline of each file and interactive form fields are not carried into the merged file.",
      },
    ],
  },
  "split-pdf": {
    howItWorks: [
      "Extract mode copies the pages you list into one new PDF. Ranges such as 1-3, single pages such as 5, and open ranges such as 8- (page 8 to the end) can be mixed, and pages come out in the order you type them.",
      "Every-page mode makes one PDF per page. Every-N mode makes a PDF for each block of N pages, with a shorter last file if the pages don't divide evenly.",
      "When there is more than one file, they are downloaded together in a single ZIP, named after the pages each one holds.",
    ],
    example:
      "A 10-page report split with 1-3, 5 gives one 4-page PDF holding pages 1, 2, 3 and 5. Split every 4 pages instead, and you get three files: pages 1-4, 5-8 and 9-10.",
    faqs: [
      {
        q: "Can I reverse or repeat pages?",
        a: "Yes. 3-1 puts pages 3, 2 and 1 in that order, and 2, 2 includes page 2 twice.",
      },
      {
        q: "Does splitting reduce quality?",
        a: "No. Pages are copied as they are, so text, vector graphics and images are unchanged.",
      },
      {
        q: "How do I remove a single page?",
        a: "List every page except that one, such as 1-4, 6- to drop page 5. The PDF page organizer lets you do the same by clicking.",
      },
    ],
  },
  "pdf-page-organizer": {
    howItWorks: [
      "Each page is drawn as a small thumbnail so you can see what you are moving. The arrows move a page earlier or later, the rotate buttons turn it a quarter at a time, and the bin removes it.",
      "Saving copies the pages you kept, in the new order, into a fresh PDF, adding your rotation to any rotation the page already had.",
      "Start over discards your changes and reloads the pages from the original file.",
    ],
    example:
      "A scanned 4-page contract has page 3 upside down and a blank page 4. Rotate page 3 twice, remove page 4 and save: the new PDF has 3 pages, all the right way up.",
    faqs: [
      {
        q: "Does rotating change the content?",
        a: "No. Rotation is stored as a page setting, so the text and images are untouched and can be rotated back later.",
      },
      {
        q: "Is there a page limit?",
        a: "The organizer draws a thumbnail for every page, so it handles up to 300 pages. Split longer documents first.",
      },
      {
        q: "Can I combine pages from different PDFs?",
        a: "Merge them with the Merge PDF tool first, then reorder the merged file here.",
      },
    ],
  },
  "jpg-to-pdf": {
    howItWorks: [
      "Each image becomes one page. With A4 or Letter pages, the image is scaled down to fit inside the margin and centred, never stretched or cropped. With image-sized pages, the page takes the size of the image at 96 pixels per inch.",
      "Orientation can follow each image, so a wide photo gets a landscape page and a tall one a portrait page, or be fixed for every page.",
      "Rotation saved by your phone's camera is applied first, so photos come out the right way up.",
    ],
    example:
      "Three phone photos of a receipt, taken upright, become a 3-page A4 PDF with a quarter-inch margin, one receipt photo per page, in the order you listed them.",
    faqs: [
      {
        q: "Which image types work?",
        a: "JPG, PNG, WebP, GIF and BMP. HEIC photos from iPhones open only in browsers that support HEIC, so convert them to JPG first if they are refused.",
      },
      {
        q: "Will the PDF be large?",
        a: "Roughly the size of the images added together. Shrink them first with the image compressor if you need a smaller file for email.",
      },
      {
        q: "Are my photos uploaded?",
        a: "No. The PDF is assembled in your browser and downloaded directly.",
      },
    ],
  },
  "pdf-to-jpg": {
    howItWorks: [
      "Each page is drawn onto a canvas at the resolution you choose and saved as an image. 72 DPI matches a screen, 150 DPI is sharp enough for most uses and 300 DPI suits printing.",
      "PNG keeps text crisp and suits documents. JPG makes much smaller files and suits pages that are mostly photos.",
      "Leave Pages empty to convert every page, or enter a range such as 1-3, 5. Up to 100 pages can be converted at a time.",
    ],
    example:
      "A US Letter page is 8.5 × 11 inches, so at 150 DPI it becomes an image 1,275 × 1,650 pixels. Converting pages 1-3 gives three images, downloaded together as a ZIP.",
    faqs: [
      {
        q: "Why does my image look blurry?",
        a: "The resolution is too low for how large you are showing it. Choose 300 DPI for print or zooming in.",
      },
      {
        q: "Can I get the text out instead?",
        a: "Not with this tool, which makes pictures of the pages. Copy text from the PDF in your reader instead.",
      },
      {
        q: "Is the PDF uploaded?",
        a: "No. Pages are rendered in your browser and the images go straight to your downloads.",
      },
    ],
  },
  "zip-file-creator": {
    howItWorks: [
      "Pick files, or a whole folder to keep its structure, and choose ZIP, TAR.GZ or plain TAR. The archive is built in your browser and downloaded directly.",
      "ZIP compresses each file on its own and opens natively on Windows and macOS. TAR.GZ bundles the files and compresses them together, which usually comes out smaller and is the norm on Linux and servers.",
      "Two files with the same name get (2), (3) and so on added, so nothing is overwritten.",
    ],
    example:
      "A folder of 40 text and spreadsheet files totalling 12 MB might pack into a ZIP of about 3 MB, a 75% saving. A folder of JPG photos barely shrinks, because the photos are already compressed.",
    faqs: [
      {
        q: "Can I password-protect the ZIP?",
        a: "Not here. Browsers can't create encrypted ZIPs safely, so use your operating system's archive tool or 7-Zip for that.",
      },
      {
        q: "How large can the archive be?",
        a: "Up to 500 MB of files at a time. Everything happens in memory, and larger jobs can crash a browser tab, especially on a phone.",
      },
      {
        q: "Which compression level should I use?",
        a: "Normal is the best balance. Maximum saves a little more on text at the cost of time, and None is fastest for files that are already compressed.",
      },
    ],
  },
  "archive-extractor": {
    howItWorks: [
      "The archive's type is read from the file's own bytes rather than its name, so a renamed file still opens. ZIP, TAR, TAR.GZ, TGZ and single-file GZ are supported.",
      "Every file inside is listed with its path and size. Save the ones you need individually, or download the whole contents of a TAR as a ZIP.",
      "Folders that hold no files are skipped, and so are links and device entries in TAR archives.",
    ],
    example:
      "A project-1.4.tar.gz downloaded from GitHub opens to show its 120 source files. Save just README.md, or download everything as project-1.4.zip to open on Windows.",
    faqs: [
      {
        q: "Can it open RAR or 7z files?",
        a: "Not yet. RAR and 7z use formats browsers can't decode without a large add-on, so open those with 7-Zip or The Unarchiver.",
      },
      {
        q: "Why won't my ZIP open?",
        a: "It is either damaged, password-protected, or uses a compression method other than the standard one. The message says which.",
      },
      {
        q: "Is the archive uploaded?",
        a: "No. It is opened entirely inside your browser tab.",
      },
    ],
  },
  "tar-to-zip-converter": {
    howItWorks: [
      "The archive is unpacked in your browser and every file is repacked in the format you choose: ZIP, TAR.GZ or plain TAR.",
      "File names, folder paths and modified dates carry over. Unix permissions, symbolic links and empty folders are not kept.",
      "When you open a ZIP, the target switches to TAR.GZ, and any other archive defaults to ZIP, since those are the usual reasons to convert.",
    ],
    example:
      "A backup.tar.gz from a Linux server holding 300 files becomes backup.zip, which opens with a double-click on Windows. Going the other way, a ZIP becomes a .tar.gz ready to extract with tar -xzf.",
    faqs: [
      {
        q: "What is the difference between TAR and TAR.GZ?",
        a: "TAR bundles files into one without compressing them. TAR.GZ is a TAR that has been gzip-compressed, so it is smaller.",
      },
      {
        q: "Will scripts still be executable after converting?",
        a: "No, permissions are not carried over. Run chmod +x on scripts after extracting the converted archive.",
      },
      {
        q: "How big an archive can I convert?",
        a: "Up to 500 MB, since the original and the converted copy both sit in your browser's memory.",
      },
    ],
  },
  "excel-to-csv": {
    howItWorks: [
      "The workbook is opened in your browser and the chosen sheet is written out row by row. Each value is saved as Excel displays it, so 01/03/2026 stays a date in that format and $1,250.00 keeps its currency sign. Formulas are replaced by their results.",
      "Fields that contain the separator, quotes or line breaks are wrapped in quotes, following the CSV standard. The file starts with a byte-order mark by default, which tells Excel to read accented letters and symbols correctly.",
      "Choose Every sheet to get one CSV per sheet, downloaded together as a ZIP.",
    ],
    example:
      "A workbook with a Sales sheet of 1,200 rows and a Returns sheet of 85 rows gives sales.csv when you pick Sales, or a ZIP holding Sales.csv and Returns.csv when you pick Every sheet.",
    faqs: [
      {
        q: "Why do accented letters look wrong when I open the CSV?",
        a: "The program is reading it with the wrong encoding. Keep the UTF-8 for Excel option, which adds the marker Excel needs.",
      },
      {
        q: "Which separator should I use?",
        a: "Comma for most English-language software. Where decimals are written with a comma, as in much of Europe, Excel expects semicolons.",
      },
      {
        q: "Can it open old .xls files?",
        a: "Yes. .xlsx, .xlsm, .xls and OpenDocument .ods files all open. Password-protected workbooks need an unprotected copy first.",
      },
    ],
  },
  "csv-to-excel": {
    howItWorks: [
      "Each CSV is read with the separator detected from its first lines: comma, semicolon, tab or pipe. Quoted fields, including ones with line breaks inside, are handled the standard way.",
      "Plain numbers are stored as numbers so you can sum and sort them. Codes with leading zeros and numbers longer than 15 digits stay as text, because Excel would otherwise drop the zeros or round the digits. You can also keep every value as text.",
      "Every file becomes its own sheet named after the file, and column widths are set to fit the content.",
    ],
    example:
      "orders.csv, with a ZIP code column holding 02134, becomes orders.xlsx with one sheet named orders. Totals such as 18.50 are real numbers, while 02134 stays exactly as written.",
    faqs: [
      {
        q: "Will text starting with = become a formula?",
        a: "No. Every value is stored as plain text or a number, so a cell like =SUM(A1:A9) appears as written and nothing runs when the workbook opens.",
      },
      {
        q: "Can I combine several CSVs into one workbook?",
        a: "Yes. Add them all and each becomes a sheet, in the order listed.",
      },
      {
        q: "Are dates converted?",
        a: "Dates stay as the text in the CSV, so nothing is misread between day-first and month-first formats. Excel can convert them with Text to Columns.",
      },
    ],
  },
  "excel-to-json": {
    howItWorks: [
      "In Objects mode the first row supplies the keys and every following row becomes one object. Repeated header names get _1, _2 added, so no value is lost.",
      "Typed values keep numbers as numbers, TRUE and FALSE as booleans and dates as ISO 8601 text. Text as shown gives every value exactly as Excel displays it, formatting included.",
      "Empty cells become null, so every object has the same keys. Arrays mode returns each row as a plain list instead.",
    ],
    example:
      "A sheet with headers name, price and in_stock and a row Tea, 2.5, TRUE becomes [{\"name\": \"Tea\", \"price\": 2.5, \"in_stock\": true}].",
    faqs: [
      {
        q: "Why is my date one day off?",
        a: "Dates are written in UTC. A date with no time is midnight, which can fall on the previous day in time zones west of UTC. Choose Text as shown to keep the date exactly as displayed.",
      },
      {
        q: "Can I convert a CSV to JSON here?",
        a: "Yes, CSV files open too. The JSON to CSV converter in Data goes the other way.",
      },
      {
        q: "Is the spreadsheet uploaded?",
        a: "No. It is read and converted inside your browser tab.",
      },
    ],
  },
  "excel-to-pdf": {
    howItWorks: [
      "The sheet is laid out as a table across the full page width: each column gets space in proportion to its longest value, so a wide table shrinks to fit and a narrow one spreads out. Text that still doesn't fit is cut short with an ellipsis.",
      "Rows flow onto as many pages as needed. With a header row, it is shaded and repeated at the top of every page, and each page is numbered in the footer.",
      "Values print as Excel displays them, and numbers line up on the right. The built-in PDF font covers Western European alphabets, so other scripts print as question marks and the tool tells you how many.",
    ],
    example:
      "A price list with 6 columns and 300 rows, printed landscape on A4 at 9 point, fits on 10 pages with the header on each one.",
    faqs: [
      {
        q: "Does it keep my cell colours and borders?",
        a: "No. The PDF is a clean table of the values. For an exact copy of the formatting, use Excel's own Save as PDF.",
      },
      {
        q: "How do I fit more columns on a page?",
        a: "Switch to landscape and lower the text size. Very wide sheets are easier to read split into narrower sheets first.",
      },
      {
        q: "Can I print Chinese, Arabic or Cyrillic text?",
        a: "Not yet. The built-in font only covers Latin script, so those characters print as question marks.",
      },
    ],
  },
  "qr-code-generator": {
    howItWorks: [
      "Your details are written in the standard text format phone cameras recognise: a web address, WIFI:… for networks, a vCard for contacts, or mailto:, tel: and SMSTO: links. That text is then encoded as a QR code.",
      "Error correction adds redundancy so a code still scans when part of it is dirty, scratched or covered. Higher levels make the grid denser, so use Medium for screens and High for print, stickers or a logo in the middle.",
      "The quiet zone is the blank border scanners need to find the code. Keep the standard 4 modules unless the code will sit on a plain light background anyway.",
    ],
    example:
      "The generator opens with https://sumly.cc at Medium error correction, which makes a 25 × 25 grid. Download it as a 1024-pixel PNG for screens, or as SVG to print it at any size without blur.",
    faqs: [
      {
        q: "Do these QR codes expire?",
        a: "No. The content is stored in the code itself, not behind a redirect service, so it works for as long as the link or details inside it do.",
      },
      {
        q: "Is my Wi-Fi password sent anywhere?",
        a: "No. The code is drawn in your browser, and the details aren't saved in the page address either, so a shared link never contains your password.",
      },
      {
        q: "Can I change the colours?",
        a: "Yes, as long as the code stays clearly darker than the background. Light codes on dark backgrounds and low-contrast pairs fail in many camera apps, and the tool warns you about both.",
      },
      {
        q: "How small can I print it?",
        a: "About 2 × 2 cm for a short link scanned from close up. Codes holding more data, or scanned from further away, need to be larger.",
      },
    ],
  },
  "qr-code-reader": {
    howItWorks: [
      "The image is decoded in your browser: it is scanned for the three square finder patterns that mark a QR code, then the grid between them is read and its error correction applied.",
      "Large photos are first checked at a reduced size for speed, then at full resolution if nothing was found. Light-on-dark codes are tried too.",
      "The text is then recognised: links show the site they lead to, Wi-Fi codes show the network and password, and contact cards are laid out field by field.",
    ],
    example:
      "A screenshot of a café's Wi-Fi poster reads as Network name CafeGuest, Security WPA/WPA2/WPA3 and its password, with a button to copy the password straight into your laptop's Wi-Fi settings.",
    faqs: [
      {
        q: "Why isn't my QR code found?",
        a: "It's usually blur, glare or a code cut off at the edge. Take a closer, sharper photo with the whole code and some space around it.",
      },
      {
        q: "Is it safe to open the link?",
        a: "Check the site name first. Fake QR stickers placed over real ones on parking meters and posters are a common scam, so the reader shows where the link goes before you open it.",
      },
      {
        q: "Can it scan with my camera?",
        a: "Not yet. Take a photo or screenshot and open it here, or paste a screenshot with Ctrl+V or ⌘V.",
      },
    ],
  },
  "paint-calculator": {
    steps: [
      { label: "Wall perimeter", working: "2 × (4 m + 3.5 m)", result: "15 m" },
      { label: "Wall area before openings", working: "15 m × 2.4 m", result: "36 m²" },
      { label: "Take off a door and a window", working: "36 − 1.9 − 1.5", result: "32.6 m²" },
      { label: "Area for two coats", working: "32.6 × 2", result: "65.2 m²" },
      { label: "Paint needed", working: "65.2 ÷ 10 m² per litre", result: "6.52 L" },
      { label: "Tins to buy", working: "Cheapest mix that covers 6.52 L", result: "5 L + 2.5 L (7.5 L)" },
    ],
    howItWorks: [
      "The wall area is the room's perimeter times the wall height, less a typical door (1.9 m², about 20 ft²) and window (1.5 m², about 16 ft²) for each one you enter. The ceiling's length × width is added if you include it.",
      "Paint needed is the area times the number of coats, divided by the coverage printed on the tin. Most interior emulsions cover 10–12 m² per litre, or 350–400 ft² per US gallon.",
      "The tin suggestion picks the mix of 5, 2.5 and 1 litre tins (or gallons and quarts) likely to cost least, since bigger tins are cheaper per litre.",
    ],
    example:
      "A 4 × 3.5 m bedroom with 2.4 m walls, one door and one window has 32.6 m² of wall. Two coats at 10 m² per litre need 6.5 litres, so buy one 5 L and one 2.5 L tin.",
    faqs: [
      {
        q: "Do I need two coats?",
        a: "Usually. One coat can do when refreshing the same colour; a big change from dark to light can need three, or a primer first.",
      },
      {
        q: "Why is my real usage higher?",
        a: "Fresh plaster, bare wood and textured walls absorb more. Thin the first coat as a mist coat on new plaster and allow 10–20% extra.",
      },
      {
        q: "Should I subtract windows?",
        a: "Yes for big ones. The calculator takes off a standard size per window; for a whole glazed wall, reduce the room length instead.",
      },
    ],
  },
  "tile-calculator": {
    howItWorks: [
      "Each tile covers its own size plus one grout joint in each direction, so a 30 × 60 cm tile with a 3 mm joint takes up 30.3 × 60.3 cm of floor or wall.",
      "The area is divided by that, then the waste allowance is added for cut pieces and breakages: about 10% for a standard room, more for diagonal layouts and patterns.",
      "If you give the tiles per box, the count is rounded up to whole boxes.",
    ],
    example:
      "A 3 × 2.5 m bathroom floor is 7.5 m². With 30 × 60 cm tiles, 3 mm joints and 10% waste, that's 46 tiles, or 6 boxes of 8.",
    faqs: [
      {
        q: "How much spare should I keep?",
        a: "A few tiles from the same batch. If one cracks later, a new batch may differ slightly in colour or size.",
      },
      {
        q: "What waste allowance should I use?",
        a: "5% for a plain rectangular room with large tiles laid straight, 10% as a default, 15% for diagonal layouts or many corners, 20% for herringbone.",
      },
      {
        q: "Does it work for walls?",
        a: "Yes. Enter the wall's width and height as the area, and subtract windows by working out each tiled section separately.",
      },
    ],
  },
  "flooring-calculator": {
    howItWorks: [
      "The floor area is length times width. Waste is added for the laying pattern: about 7% for straight boards, 15% for diagonal and 20% for herringbone, since angled cuts leave more offcuts.",
      "That area is divided by the coverage printed on each pack and rounded up to whole packs.",
      "The skirting or baseboard length is the room's perimeter, before taking off doorways.",
    ],
    example:
      "A 5 × 4 m living room is 20 m². Laid straight with 7% waste that's 21.4 m², so with packs covering 2.2 m² you need 10 packs. The skirting runs 18 m before doorways.",
    faqs: [
      {
        q: "Does this work for laminate, vinyl and engineered wood?",
        a: "Yes. They're all sold by the pack with the coverage printed on it.",
      },
      {
        q: "How do I handle an L-shaped room?",
        a: "Split it into two rectangles, calculate each, and add the packs together.",
      },
      {
        q: "Should I buy an extra pack?",
        a: "One spare pack is worth having for repairs, since the same product can be discontinued within a few years.",
      },
    ],
  },
  "concrete-calculator": {
    steps: [
      { label: "Slab volume", working: "3 m × 3 m × 0.10 m", result: "0.9 m³" },
      { label: "Add 10% for waste", working: "0.9 × 1.10", result: "0.99 m³" },
      { label: "Weight of concrete", working: "0.99 m³ × 2,100 kg per m³", result: "2,079 kg" },
      { label: "25 kg bags", working: "2,079 ÷ 25 = 83.2, rounded up", result: "84 bags" },
    ],
    howItWorks: [
      "A slab, path or footing is length × width × thickness. Round post holes are π × radius² × depth for each hole.",
      "An allowance is added for spillage, formwork that bows and uneven ground: 10% is standard.",
      "Bags are counted from their weight, since mixed concrete weighs about 2,100 kg per m³. That gives about 0.012 m³ per 25 kg bag, and 0.6 ft³ per 80 lb bag, matching the yields printed on the bags.",
    ],
    example:
      "A 3 × 3 m shed base 10 cm thick is 0.9 m³, or 0.99 m³ with 10% extra. In 25 kg bags of premix that's 84 bags, which is when a mixer or ready-mix delivery starts to make sense.",
    faqs: [
      {
        q: "How thick should a slab be?",
        a: "Around 10 cm (4 in) for sheds, paths and patios, and 15 cm (6 in) or more with reinforcement for driveways and garages.",
      },
      {
        q: "Bags or ready-mix?",
        a: "Bags are handy up to about 1 m³ (1.3 yd³). Beyond that, a ready-mix truck is usually cheaper and gives a more even pour.",
      },
      {
        q: "How much concrete does a fence post need?",
        a: "Choose round posts, enter the hole size and depth, and the number of posts. Subtract a little for the post itself if it's large.",
      },
    ],
  },
  "roofing-calculator": {
    howItWorks: [
      "The footprint is the roof seen from above, eaves included. A sloped roof has more surface than that: the footprint is multiplied by √(1 + (rise ÷ 12)²) for its pitch.",
      "Roofing is sold by the square, which covers 100 ft². Waste is added for cuts: about 10% for a simple gable roof and 15% for hips and valleys.",
      "Standard asphalt shingles come three bundles to the square, so bundles are squares × 3, rounded up.",
    ],
    example:
      "A 12 × 9 m footprint at a 6 in 12 pitch (26.6°) has 120.7 m² of roof surface. With 10% waste for a gable roof that's 14.3 squares, or 43 bundles of shingles.",
    faqs: [
      {
        q: "How do I find the pitch?",
        a: "Hold a level horizontally against a rafter, measure 12 inches along it, then measure straight up to the roof. That height is the rise in 12.",
      },
      {
        q: "Does this include ridge caps and starter strip?",
        a: "No. Buy those by length: the ridge and hips for caps, and the eaves and rakes for starter strip.",
      },
      {
        q: "What about metal or tile roofs?",
        a: "The roof surface area is the same; divide it by the coverage of the sheet or tile you're using instead of using the bundle count.",
      },
    ],
  },
  "wallpaper-calculator": {
    howItWorks: [
      "Each drop is a strip of paper the height of the wall plus one pattern repeat, so the pattern can be lined up with the strip next to it.",
      "A roll gives as many whole drops as fit its length; offcuts too short for a full drop go above doors and windows. The room needs one drop per roll-width of wall.",
      "Rolls are the drops needed divided by drops per roll, rounded up. Only skip the width of doors and full-height windows: ordinary windows are papered over and trimmed.",
    ],
    example:
      "A 4 × 3.5 m room with 2.4 m walls and one 0.9 m door has 14.1 m of wall. That's 27 drops of 0.53 m paper; a 10.05 m roll gives 4 drops, so you need 7 rolls. With a 53 cm pattern repeat, each roll gives only 3 drops and you need 9.",
    faqs: [
      {
        q: "Where do I find the pattern repeat?",
        a: "On the roll's label, usually as a number in centimetres or inches. Plain and random-match papers have no repeat.",
      },
      {
        q: "Why are batch numbers important?",
        a: "Rolls from different print runs can differ slightly in shade, which shows on the wall. Buy all rolls with the same batch number, plus a spare.",
      },
      {
        q: "Does it include the ceiling?",
        a: "No. Treat the ceiling as a separate wall whose width is the room's width and height is its length.",
      },
    ],
  },
  "gravel-mulch-calculator": {
    howItWorks: [
      "The volume is the area times the depth. Weight is that volume times the material's typical loose density: about 1.6 tonnes per m³ for gravel, 1.3 for topsoil and 0.35 for bark mulch.",
      "Bags sold by weight are counted from the weight; bags sold by volume, and bulk loads, from the volume.",
      "Densities are averages for dry, loose material. Wet loads are heavier, so allow for it when checking a trailer's limit.",
    ],
    example:
      "A 5 × 4 m gravel area 5 cm deep needs 1 m³ of gravel, which weighs about 1.6 tonnes: 64 bags of 25 kg, or one or two bulk bags.",
    faqs: [
      {
        q: "How deep should gravel be?",
        a: "About 5 cm (2 in) for paths and topping up a drive, and 10–15 cm (4–6 in) of compacted sub-base under a new driveway.",
      },
      {
        q: "How deep should mulch be?",
        a: "About 7.5 cm (3 in) to keep weeds down and hold moisture. Keep it clear of plant stems and tree trunks.",
      },
      {
        q: "Is a bulk bag a full tonne?",
        a: "Not always. Many hold about 0.75 m³, which is around 1.2 tonnes of gravel but far less of mulch. Check the supplier's stated volume.",
      },
    ],
  },
  "jpg-to-png": {
    howItWorks: [
      "Each JPG is decoded and saved again as a PNG at its full pixel size. PNG is lossless, so the new file holds exactly the pixels of the JPG, with no further quality loss.",
      "A JPG is already compressed, so converting it to PNG cannot bring back detail the JPG lost. The PNG is usually several times larger, which is the price of the lossless format.",
      "Photos saved with a camera rotation come out the right way up.",
    ],
    example:
      "A 2 MB JPG photo of 4,000 × 3,000 pixels becomes a PNG of the same 4,000 × 3,000 pixels. Expect the PNG to be roughly 8 to 15 MB, because PNG compresses photographs poorly.",
    faqs: [
      {
        q: "Why is the PNG so much bigger?",
        a: "PNG stores every pixel without losing anything, and it compresses photos poorly. JPG throws away detail the eye is unlikely to miss to get small files.",
      },
      {
        q: "Will it look better than the JPG?",
        a: "No. It will look the same. Convert to PNG when an app needs PNG, or before editing and re-saving repeatedly, not to improve quality.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "png-to-jpg": {
    howItWorks: [
      "Each PNG is drawn onto a canvas and saved as a JPG at the quality you choose. 90% is near-identical to the eye for most pictures, and lower values give smaller files.",
      "JPG cannot hold transparency, so transparent areas are filled with white. A logo with a see-through background will come out on a white one.",
      "Screenshots, text and sharp-edged graphics can show faint blur around edges in a JPG. For those, PNG or WebP is usually the better format.",
    ],
    example:
      "A 3.4 MB PNG photo saved as a JPG at 90% quality is typically a few hundred kilobytes, around a tenth of the size, with no difference you can see at normal viewing size.",
    faqs: [
      {
        q: "Why did my transparent background turn white?",
        a: "JPG has no transparency. Transparent pixels are filled with white so they do not turn black. Keep the PNG, or use WebP, if you need transparency.",
      },
      {
        q: "What quality should I pick?",
        a: "Use 90% for the best look, 80% for a good balance and 60% when small size matters most. Check the file size shown after converting.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "webp-to-png": {
    howItWorks: [
      "Each WebP is decoded and saved as a PNG at its full pixel size. Transparency in the WebP is kept, so a cut-out logo stays cut out.",
      "PNG is lossless, so the PNG holds exactly the pixels of the WebP. If the WebP was lossy, its lost detail does not come back, and the PNG is usually larger.",
      "Only the first frame of an animated WebP is converted.",
    ],
    example:
      "A 120 KB WebP banner of 1,200 × 600 pixels becomes a 1,200 × 600 pixel PNG, often 3 to 6 times larger, with the same look and any transparency intact.",
    faqs: [
      {
        q: "Why convert WebP to PNG?",
        a: "Many older editors, upload forms and document tools still reject WebP files. PNG is accepted almost everywhere.",
      },
      {
        q: "Is an animated WebP kept animated?",
        a: "No. The result is one still image from the first frame. PNG in this tool is a single picture.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "webp-to-jpg": {
    howItWorks: [
      "Each WebP is decoded and saved as a JPG at the quality you choose. 90% looks the same as the original for most pictures.",
      "JPG cannot hold transparency, so transparent areas are filled with white. To keep transparency, convert to PNG instead.",
      "Only the first frame of an animated WebP is converted.",
    ],
    example:
      "A 150 KB WebP photo of 1,600 × 1,200 pixels saved as a JPG at 90% quality is typically 250 to 450 KB, because JPG is a bit less efficient than WebP for the same look.",
    faqs: [
      {
        q: "Why is the JPG bigger than the WebP?",
        a: "WebP compresses more efficiently, so the same picture takes less space. Lower the quality slider if you need the JPG smaller.",
      },
      {
        q: "Where does the transparency go?",
        a: "JPG has none, so see-through areas become white. Use WebP to PNG if you need to keep it.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "png-to-webp": {
    howItWorks: [
      "Each PNG is saved as a WebP at the quality you choose. Transparency is kept, which JPG cannot do, so this suits logos, icons and cut-outs on the web.",
      "WebP is lossy at this setting. 90% looks the same to the eye in most cases, and lower values give smaller files. Photos shrink the most, often by well over half.",
      "If a browser cannot save WebP, the tool says so instead of handing you a file with the wrong format.",
    ],
    example:
      "A 1.2 MB PNG screenshot of 1,920 × 1,080 pixels saved as a WebP at 90% quality is typically 100 to 250 KB, with transparency intact.",
    faqs: [
      {
        q: "Is WebP supported everywhere?",
        a: "All current browsers display it. Some older desktop programs, email clients and upload forms still reject it, so keep the PNG for those.",
      },
      {
        q: "Will it look worse than the PNG?",
        a: "At 90% you are unlikely to see a difference. Lowering the quality shrinks the file further and makes softness around sharp edges more noticeable.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "jpg-to-webp": {
    howItWorks: [
      "Each JPG is saved as a WebP at the quality you choose. WebP files are usually 25 to 35% smaller than a JPG of the same look, which makes pages load faster.",
      "Converting an already-compressed JPG compresses it a second time, so each save loses a little detail. Convert from the original photo if you have it, and keep the JPG as a backup.",
      "Photos saved with a camera rotation come out the right way up.",
    ],
    example:
      "A 500 KB JPG photo saved as a WebP at 80% quality is typically 250 to 350 KB, a saving of about a third to a half with no change you would notice.",
    faqs: [
      {
        q: "What quality gives the best saving?",
        a: "Try 80%, the usual sweet spot for photos. Go lower for thumbnails and higher for detailed images. The tool shows the size of each file so you can compare.",
      },
      {
        q: "Do I have to switch my whole site to WebP?",
        a: "No. You can serve WebP to browsers that accept it and keep the JPG as a fallback for the few that do not.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "heic-to-jpg": {
    howItWorks: [
      "iPhones and iPads save photos as HEIC, a compact format that most Windows programs, websites and email attachments cannot open. This tool decodes each HEIC and saves it as a JPG that opens anywhere.",
      "Browsers other than Safari cannot read HEIC, so a small decoder is loaded the first time you convert one. That first conversion takes a moment, and large photos take a few seconds each.",
      "The photo keeps its pixel size and comes out the right way up. Choose a quality of 90% for the best look or lower for smaller files.",
    ],
    example:
      "A 2.1 MB iPhone HEIC photo of 4,032 × 3,024 pixels becomes a JPG of the same size, typically 2 to 4 MB at 90% quality, ready to attach to an email or upload to a form.",
    faqs: [
      {
        q: "Why won't my iPhone photo open on my PC?",
        a: "HEIC is the iPhone's default photo format, and Windows needs an extra codec to open it. Converting to JPG gives a file that opens everywhere.",
      },
      {
        q: "Will Live Photos or burst photos convert?",
        a: "Only the main still image is converted. Videos and extra frames in the file are left out.",
      },
      {
        q: "Why is the JPG bigger than the HEIC?",
        a: "HEIC compresses roughly twice as well as JPG, so the same photo takes more space as a JPG.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "heic-to-png": {
    howItWorks: [
      "iPhones and iPads save photos as HEIC, which most Windows programs and websites cannot open. This tool decodes each HEIC and saves it as a lossless PNG.",
      "Browsers other than Safari cannot read HEIC, so a small decoder is loaded the first time you convert one. Large photos take a few seconds each.",
      "PNG keeps every pixel but is much larger than JPG for photos. Choose HEIC to JPG instead unless you need PNG.",
    ],
    example:
      "A 2.1 MB iPhone HEIC photo of 4,032 × 3,024 pixels becomes a PNG of the same size, typically 15 to 25 MB, because PNG stores photographs without compression loss.",
    faqs: [
      {
        q: "Should I pick PNG or JPG?",
        a: "JPG for sharing and uploading, since the files are far smaller. PNG when you plan to edit the photo and re-save it, or an app requires PNG.",
      },
      {
        q: "Why is the PNG so big?",
        a: "PNG is lossless and compresses photos poorly. A photo that is 2 MB as HEIC can easily reach 20 MB as PNG.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "pdf-to-text": {
    howItWorks: [
      "The text layer of every page is read from the PDF. Each piece of text carries its position on the page, so lines are rebuilt from the fragments that share a height, in reading order from top to bottom.",
      "Lines are joined into paragraphs, and a larger-than-usual gap starts a new one. A word split by a hyphen at the end of a line is joined back together. Pages are separated by a blank line, or by a marker line if you prefer.",
      "Only text a PDF already contains can be read. Scanned pages, text drawn as pictures and text inside images produce nothing.",
    ],
    example:
      "A 3-page report with about 1,500 words becomes a plain .txt file of roughly 9 KB. Paragraphs are separated by blank lines and headings stand on their own lines.",
    faqs: [
      {
        q: "Does it work on scanned PDFs?",
        a: "No. A scan is a picture of a page with no text in it, so there is nothing to read. Converting it needs OCR (text recognition), which these tools do not do. If you can select and copy text in your PDF reader, it will work.",
      },
      {
        q: "Why is the order of the text wrong?",
        a: "Pages with several columns, sidebars or text boxes store the text in the order the PDF was made, not always the order you read it. Copy the section you need, or try the Word converter, which keeps paragraphs together.",
      },
      {
        q: "Is there a page limit?",
        a: "Up to 500 pages at a time. Split longer files with the Split PDF tool first.",
      },
      {
        q: "Is the PDF uploaded?",
        a: "No. It is read and converted inside your browser tab, and the result is saved straight from it.",
      },
      {
        q: "What about password-protected PDFs?",
        a: "Remove the password in your PDF reader first and save a copy, then open that copy here.",
      },
    ],
  },
  "pdf-to-csv": {
    howItWorks: [
      "The text on each page is read with its position. Text on the same line becomes one row, and text that starts at the same distance from the left edge on several lines becomes one column.",
      "This suits simple tables such as statements, price lists and exports, where the columns line up. Tables with merged cells, wrapped text in a cell, or no clear columns need tidying afterward, so check the preview.",
      "Columns are worked out page by page and the rows are stacked in order. Cells that begin with a character spreadsheets treat as a formula, such as =, +, - or @, are prefixed with an apostrophe so nothing runs when you open the file.",
    ],
    example:
      "A 2-page price list with columns Item, Size and Price becomes a CSV with one row per line and three columns, ready for a spreadsheet. A line of text with only a heading becomes a row with one filled cell.",
    faqs: [
      {
        q: "Does it work on scanned PDFs?",
        a: "No. A scan is a picture of a page with no text in it, so there is nothing to read. Converting it needs OCR (text recognition), which these tools do not do. If you can select and copy text in your PDF reader, it will work.",
      },
      {
        q: "Why are two columns merged into one?",
        a: "Columns are found from where text starts. If two columns sit very close together, or text in one runs into the next, they can merge. Split them in your spreadsheet with Text to Columns.",
      },
      {
        q: "Which separator should I choose?",
        a: "Comma suits most programs. Semicolon opens correctly in Excel in countries that use a decimal comma, and tab suits text that contains commas.",
      },
      {
        q: "Is the PDF uploaded?",
        a: "No. It is read and converted inside your browser tab, and the result is saved straight from it.",
      },
    ],
  },
  "pdf-to-excel": {
    howItWorks: [
      "The text on each page is read with its position. Text on the same line becomes one row, and text that starts at the same distance from the left edge on several lines becomes one column.",
      "Choose one sheet for the whole PDF, or one sheet per page. Plain numbers are stored as real numbers so you can add and sort them, while codes with leading zeros and numbers longer than 15 digits stay as text so Excel does not change them.",
      "This suits simple tables such as statements and price lists. Tables with merged cells or wrapped text in a cell need tidying afterward, so check the preview. Text is never stored as a formula.",
    ],
    example:
      "A 4-page bank statement with columns Date, Description and Amount becomes a workbook with one sheet, a row per line and three columns, with the amounts stored as numbers.",
    faqs: [
      {
        q: "Does it work on scanned PDFs?",
        a: "No. A scan is a picture of a page with no text in it, so there is nothing to read. Converting it needs OCR (text recognition), which these tools do not do. If you can select and copy text in your PDF reader, it will work.",
      },
      {
        q: "Will dates become Excel dates?",
        a: "No. Dates stay as the text in the PDF so that day-first and month-first dates are never misread. Excel can convert them with Text to Columns.",
      },
      {
        q: "Why are two columns merged into one?",
        a: "Columns are found from where text starts. If two columns sit very close together they can merge. Split them with Text to Columns in Excel.",
      },
      {
        q: "Is the PDF uploaded?",
        a: "No. It is read and converted inside your browser tab, and the result is saved straight from it.",
      },
      {
        q: "What about password-protected PDFs?",
        a: "Remove the password in your PDF reader first and save a copy, then open that copy here.",
      },
    ],
  },
  "pdf-to-word": {
    howItWorks: [
      "The text of each page is read with its position and size. Lines are joined into paragraphs, and short lines set in clearly larger type become headings, which Word shows in its Heading 1 style so you get a working outline.",
      "The result is a clean .docx you can edit, reuse and reflow, not a copy of the page. Columns, images, tables, headers, footers and fonts are not carried over.",
      "Only text a PDF already contains can be read. Scanned pages have no text and need OCR first.",
    ],
    example:
      "A 5-page article with three section titles becomes a Word document with three headings and the paragraphs between them in order, about 20 KB with no images.",
    faqs: [
      {
        q: "Does it work on scanned PDFs?",
        a: "No. A scan is a picture of a page with no text in it, so there is nothing to read. Converting it needs OCR (text recognition), which these tools do not do. If you can select and copy text in your PDF reader, it will work.",
      },
      {
        q: "Will it keep my layout, images and tables?",
        a: "No. Only the text, paragraphs and headings are kept. For a layout-faithful conversion you need desktop software, which is a different kind of tool.",
      },
      {
        q: "Can I open it in Google Docs?",
        a: "Yes. Upload the .docx to Google Drive and open it with Google Docs, or use File then Open in Docs. The same applies to Pages and LibreOffice.",
      },
      {
        q: "What about the older .doc format?",
        a: "The file is a modern .docx, which Word, Google Docs, Pages and LibreOffice all open. Use Save As in Word if you need a .doc.",
      },
      {
        q: "Is the PDF uploaded?",
        a: "No. It is read and converted inside your browser tab, and the result is saved straight from it.",
      },
    ],
  },
  "pdf-to-epub": {
    howItWorks: [
      "The text of each page is read with its position and size. Lines are joined into paragraphs, and short lines in clearly larger type become headings. Pages are grouped into chapters of the length you choose, and a contents page links to each.",
      "The EPUB is reflowable: the text wraps to the screen and the reader can change the font and size. Images, tables and the original page layout are not carried over.",
      "Only text a PDF already contains can be read. Scanned books have no text and need OCR first.",
    ],
    example:
      "A 60-page report converted with a chapter every 10 pages becomes an EPUB with 6 chapters, titled Pages 1–10 through Pages 51–60, plus a contents page.",
    faqs: [
      {
        q: "Does it work on scanned PDFs?",
        a: "No. A scan is a picture of a page with no text in it, so there is nothing to read. Converting it needs OCR (text recognition), which these tools do not do. If you can select and copy text in your PDF reader, it will work.",
      },
      {
        q: "Which apps open it?",
        a: "Apple Books, Google Play Books, Kobo, Calibre and most e-readers. Amazon Kindles accept EPUB through Send to Kindle.",
      },
      {
        q: "Why do chapters have page-range names?",
        a: "A PDF does not record where chapters start. Pages are grouped by count instead. Choose the whole book as one chapter if you prefer, and set a title.",
      },
      {
        q: "Is the PDF uploaded?",
        a: "No. It is read and converted inside your browser tab, and the result is saved straight from it.",
      },
      {
        q: "What about password-protected PDFs?",
        a: "Remove the password in your PDF reader first and save a copy, then open that copy here.",
      },
    ],
  },
  "avif-to-jpg": {
    howItWorks: [
      "Each AVIF is decoded by your browser and saved as a JPG at the quality you choose. AVIF is a modern format with small files, but many editors, upload forms and older programs still reject it.",
      "JPG cannot hold transparency, so transparent areas are filled with white. 90% quality looks the same as the original for most pictures.",
      "Browsers that are too old to open AVIF cannot convert it, and the tool tells you which file failed.",
    ],
    example:
      "A 180 KB AVIF photo of 2,000 × 1,333 pixels saved as a JPG at 90% quality is typically 400 to 700 KB, because AVIF compresses more efficiently than JPG for the same look.",
    faqs: [
      {
        q: "Why is the JPG bigger than the AVIF?",
        a: "AVIF compresses much better than JPG, so the same picture takes more space. Lower the quality slider if you need the JPG smaller.",
      },
      {
        q: "Is an animated AVIF kept animated?",
        a: "No. The result is a still image from the first frame.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "gif-to-jpg": {
    howItWorks: [
      "Each GIF is decoded and its first frame is saved as a JPG at the quality you choose. An animated GIF therefore becomes a single still picture, not a set of frames.",
      "GIFs hold at most 256 colours, so a JPG made from one may be larger than the GIF while looking identical. JPG cannot hold transparency, so transparent areas are filled with white.",
      "To keep the animation, leave the file as a GIF or convert it to a video.",
    ],
    example:
      "A 400 × 300 pixel animated GIF becomes a 400 × 300 pixel JPG showing its first frame, typically 20 to 60 KB.",
    faqs: [
      {
        q: "Can I get every frame of the GIF?",
        a: "Not with this tool. It saves the first frame only.",
      },
      {
        q: "Why do my GIF colours look different?",
        a: "A GIF uses a limited palette and a JPG blends colours smoothly, so flat areas can show faint banding or noise at low quality. Use a higher quality setting, or convert to PNG.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "svg-to-png": {
    howItWorks: [
      "An SVG is a drawing made of shapes and text, so it has no fixed pixel size. You choose the width, from 256 to 4096 pixels, and the height follows the drawing's shape. The browser draws it at that size, so lines and curves stay sharp.",
      "The PNG keeps any transparent background in the SVG, which suits logos and icons.",
      "The SVG is loaded as a picture, so scripts inside it do not run and files it links to are not fetched. Fonts that are not embedded in the file may be replaced by a default font.",
    ],
    example:
      "A 24 × 24 icon drawn at 1024 pixels wide becomes a 1,024 × 1,024 pixel PNG with the same crisp edges and a transparent background.",
    faqs: [
      {
        q: "What size should I choose?",
        a: "Choose the largest size you will need. Screens and web pages are usually fine with 512 or 1024 pixels, and print or high-density displays need 2048 or 4096. An SVG can be redrawn at any size, so you can convert again.",
      },
      {
        q: "Why does my text look different?",
        a: "If the SVG uses a font that is not embedded in the file, your browser replaces it. Convert the text to outlines in your drawing program first to keep it exact.",
      },
      {
        q: "Why can't I choose an exact height?",
        a: "The height follows the shape of the drawing so nothing is stretched. Choose the width you need and the height is worked out.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "svg-to-jpg": {
    howItWorks: [
      "An SVG is a drawing made of shapes and text, so it has no fixed pixel size. You choose the width, from 256 to 4096 pixels, and the height follows the drawing's shape. The browser draws it at that size, so lines and curves stay sharp.",
      "JPG cannot hold transparency, so the drawing is placed on a white or black background of your choice.",
      "The SVG is loaded as a picture, so scripts inside it do not run and files it links to are not fetched. Fonts that are not embedded in the file may be replaced by a default font.",
    ],
    example:
      "A logo SVG with a 3:1 shape drawn at 1024 pixels wide becomes a 1,024 × 341 pixel JPG on a white background.",
    faqs: [
      {
        q: "What size should I choose?",
        a: "Choose the largest size you will need. Screens and web pages are usually fine with 512 or 1024 pixels, and print or high-density displays need 2048 or 4096. An SVG can be redrawn at any size, so you can convert again.",
      },
      {
        q: "What if my SVG has a transparent background?",
        a: "It is placed on the background you choose. Use SVG to PNG to keep the transparency.",
      },
      {
        q: "Why does my text look different?",
        a: "If the SVG uses a font that is not embedded in the file, your browser replaces it. Convert the text to outlines in your drawing program first to keep it exact.",
      },
      {
        q: "Why can't I choose an exact height?",
        a: "The height follows the shape of the drawing so nothing is stretched. Choose the width you need and the height is worked out.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "tiff-to-jpg": {
    howItWorks: [
      "Browsers cannot open TIFF files, so a small decoder is loaded the first time you convert one. Each TIFF is decoded and saved as a JPG at the quality you choose.",
      "TIFF files often come from scanners and cameras and can be very large. The JPG is usually many times smaller, and 90% quality looks the same for most pictures.",
      "Only the first page of a multi-page TIFF is converted. JPG cannot hold transparency, so transparent areas are filled with white.",
    ],
    example:
      "A 24 MB scanned page saved as a TIFF at 2,480 × 3,508 pixels becomes a JPG of the same size, typically 1 to 2 MB at 90% quality.",
    faqs: [
      {
        q: "What about multi-page TIFFs?",
        a: "Only the first page is converted. Split the pages first if you need each one.",
      },
      {
        q: "Why won't my TIFF convert?",
        a: "A few unusual TIFF types, such as some 16-bit, CMYK or heavily compressed files, are not supported by the decoder. Re-save it as a standard TIFF or PNG in an image editor.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add as many as you like, convert them together, then save them one by one or all in a single ZIP.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. The conversion runs in your browser tab and the result is saved straight from it, so the files never leave your device.",
      },
    ],
  },
  "merge-images": {
    howItWorks: [
      "Add the images in the order you want them, then choose a layout. Top to bottom scales every image to the same width and stacks them. Left to right scales every image to the same height and lines them up in a row. Nothing is cropped or stretched.",
      "A grid fits each image inside equal cells, centred, with the columns you choose. Spacing adds a gap between images, and the background fills the gaps and any space around images in the grid.",
      "Match the largest image to keep the most detail, or the smallest to keep the result small. If the merged picture would be too large for a browser to draw, it is scaled down to fit and the tool says so.",
    ],
    example:
      "Three 1,200 × 800 pixel photos stacked top to bottom with 20 pixels of spacing make one 1,200 × 2,440 pixel image.",
    faqs: [
      {
        q: "Can I change the order?",
        a: "Yes. Use the up and down buttons beside each image.",
      },
      {
        q: "Is there a size limit?",
        a: "Browsers can draw an image up to about 16,000 pixels on a side or 100 million pixels in all. Beyond that the result is scaled down automatically.",
      },
      {
        q: "How do I keep a transparent background?",
        a: "Choose Transparent as the background and save as PNG or WebP. JPG cannot hold transparency, so the format switches to PNG.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. They are merged in your browser tab and saved straight from it.",
      },
    ],
  },
  "compress-pdf": {
    howItWorks: [
      "The compressor renders each PDF page onto an off-screen canvas in your browser at your chosen DPI scale and re-encodes it as a compressed JPEG inside a new PDF.",
      "Because everything runs locally with pdf.js and pdf-lib, your documents are never uploaded to a server.",
    ],
    example: "A 12 MB scanned report compressed at Balanced (0.72 quality, 90 DPI) typically drops to 2–4 MB while staying readable.",
    faqs: [
      { q: "Are my PDFs uploaded?", a: "No. All rendering and compression happen locally in your browser." },
      { q: "Does it work on scanned PDFs?", a: "Yes. Scanned image-heavy PDFs see the largest file size reductions." },
    ],
  },
  "rotate-pdf": {
    howItWorks: [
      "Rotate PDF updates the page rotation metadata on every page by 90°, 180°, or 270° clockwise using pdf-lib.",
      "No text or images are re-encoded, so the output stays 100% lossless.",
    ],
    example: "A landscape-scanned 5-page contract rotated 90° clockwise exports immediately at the exact same quality.",
    faqs: [
      { q: "Does rotating reduce quality?", a: "No. Page rotation is lossless and preserves all vector text and images." },
    ],
  },
  "watermark-pdf": {
    howItWorks: [
      "Stamps your custom text diagonally across the center of every page with your chosen font size and opacity.",
    ],
    example: "Adding 'CONFIDENTIAL' at 48 pt and 0.22 opacity marks every page clearly without obscuring the text underneath.",
    faqs: [
      { q: "Can I adjust transparency?", a: "Yes, set opacity anywhere from 0.05 (very subtle) to 0.90 (bold)." },
    ],
  },
  "pdf-page-numbers": {
    howItWorks: [
      "Embeds clean Helvetica page numbers onto every page in either 'Page 1 of N' or numeric format, starting from your chosen number.",
    ],
    example: "Numbering a 20-page proposal at bottom-center starting at 1 adds 'Page 1 of 20' through 'Page 20 of 20'.",
    faqs: [
      { q: "Can I start numbering from a number other than 1?", a: "Yes, set Starting number to any positive integer." },
    ],
  },
  "sign-pdf": {
    howItWorks: [
      "Draw your signature on the HTML5 canvas pad, choose the target page and X/Y position, and stamp it directly onto the PDF in your browser.",
    ],
    example: "Drawing a signature and placing it at 65% horizontal, 14% from bottom on page 1 signs a standard contract footer.",
    faqs: [
      { q: "Is my signature saved?", a: "No. Your signature and PDF stay in browser memory and are cleared when you leave." },
    ],
  },
  "redact-pdf": {
    howItWorks: [
      "Renders the PDF pages, burns a solid black rectangle over your specified coordinates on the target page, and rebuilds a flattened PDF.",
      "Flattening ensures underlying text cannot be selected or copied.",
    ],
    example: "Redacting 10% left, 70% from bottom, 40% width, 6% height blacks out a sensitive header line.",
    faqs: [
      { q: "Can the redacted text be recovered?", a: "No. The page is rasterized and flattened so the original text layer is removed." },
    ],
  },
  "auto-loan-calculator": {
    howItWorks: [
      "Calculates your loan principal after down payment, trade-in value, and sales tax, then applies the standard monthly amortization formula.",
    ],
    example: "A $32,000 car with $5,000 down, 7% sales tax, and 6.5% APR over 60 months costs about $572/month.",
    faqs: [
      { q: "Is sales tax included in the loan?", a: "Yes, sales tax is added to the financed amount after subtracting trade-in value." },
    ],
  },
  "rent-vs-buy-calculator": {
    howItWorks: [
      "Compares total compounded rent paid over your stay horizon against the net cost of buying (down payment, mortgage payments, 1.5%/yr tax & maintenance, minus projected home equity after 6% selling costs).",
    ],
    example: "Over 7 years, a $400,000 home at 6.5% vs. $2,200/month rent shows which option builds more net wealth.",
    faqs: [
      { q: "What selling costs are assumed?", a: "The model assumes 6% of the future home value for agent fees and closing costs." },
    ],
  },
  "fire-calculator": {
    howItWorks: [
      "Divides your annual retirement expenses by your safe withdrawal rate (e.g. 4%) to find your FIRE number, then simulates monthly compounding until your portfolio reaches that target.",
    ],
    example: "At $48,000/year expenses and a 4% withdrawal rate, your FIRE number is $1,200,000.",
    faqs: [
      { q: "What are Lean FIRE and Fat FIRE?", a: "Lean FIRE is 75% of your target; Fat FIRE is 150% for extra lifestyle margin." },
    ],
  },
  "payment-fee-calculator": {
    howItWorks: [
      "Uses the exact gross-up formula (Target + Fixed) / (1 - Rate) when passing fees to customers, or subtracts Rate + Fixed when absorbing fees.",
    ],
    example: "To keep $1,000 after Stripe's 2.9% + $0.30 fee, invoice $1,030.18.",
    faqs: [
      { q: "Can I use custom fee rates?", a: "Yes, select Custom fee rate to enter any percentage and fixed fee." },
    ],
  },
  "receipt-generator": {
    howItWorks: [
      "Formats your business name, customer, payment method, line item, and tax into a clean printable HTML receipt you can save or print to PDF.",
    ],
    example: "A $250 consultation with 0% tax generates a ready-to-send receipt numbered REC-1042.",
    faqs: [
      { q: "How do I save it as a PDF?", a: "Open the downloaded HTML file in your browser and choose Print → Save as PDF." },
    ],
  },
  "quote-generator": {
    howItWorks: [
      "Generates a clean project quote HTML document with validity window, scope, total estimate, and deposit split.",
    ],
    example: "A $3,500 website redesign quote with a 50% deposit shows $1,750 due on acceptance and $1,750 on completion.",
    faqs: [
      { q: "Can I customize the deposit percentage?", a: "Yes, set any deposit percentage from 0% to 100%." },
    ],
  },
  "sleep-cycle-calculator": {
    howItWorks: [
      "Counts backward or forward in 90-minute REM sleep cycles from your target time, factoring in your average minutes to fall asleep.",
    ],
    example: "To wake up at 7:00 AM after 5 cycles (7.5 hours) with 15 minutes to fall asleep, aim for bed at 11:15 PM.",
    faqs: [
      { q: "How many sleep cycles do adults need?", a: "Most adults feel best with 5 to 6 full cycles (7.5 to 9 hours)." },
    ],
  },
  "macro-calculator": {
    howItWorks: [
      "Splits your daily calorie target into grams of protein (4 kcal/g), carbohydrates (4 kcal/g), and fat (9 kcal/g) based on your chosen diet ratio.",
    ],
    example: "At 2,200 kcal/day on a Balanced 30/40/30 split, targets are 165 g protein, 220 g carbs, and 73 g fat.",
    faqs: [
      { q: "Which split is best?", a: "Balanced (30/40/30) works for general fitness; High Protein (40/35/25) suits strength training." },
    ],
  },
  "water-intake-calculator": {
    howItWorks: [
      "Estimates baseline daily hydration at 33 ml per kg of body weight, plus 350 ml for every 30 minutes of daily exercise.",
    ],
    example: "A 70 kg person exercising 30 minutes/day needs about 2.7 liters (90 fl oz) of water.",
    faqs: [
      { q: "Does this include water from food?", a: "It estimates total fluid target; roughly 20% typically comes from food." },
    ],
  },
  "ovulation-calculator": {
    howItWorks: [
      "Estimates ovulation by subtracting a 14-day luteal phase from your average cycle length, then highlights the 6-day fertile window.",
    ],
    example: "With a 28-day cycle starting November 1, estimated ovulation is November 15.",
    faqs: [
      { q: "Is this medical or contraceptive advice?", a: "No. Cycle lengths vary; use this for general planning only." },
    ],
  },
  "webcam-test": {
    howItWorks: [
      "Requests camera access via the browser MediaDevices API and displays a local live preview along with your camera's reported resolution.",
    ],
    example: "Click Start Camera Test to verify your webcam works before a video call.",
    faqs: [
      { q: "Is any video recorded?", a: "No. The stream stays strictly in your browser tab." },
    ],
  },
  "microphone-test": {
    howItWorks: [
      "Connects your microphone to a Web Audio API AnalyserNode to measure real-time volume and peak input levels.",
    ],
    example: "Speak normally after clicking Start Microphone Test to confirm the level bar responds.",
    faqs: [
      { q: "Does it record audio?", a: "No. Audio is analyzed in memory only and never saved or uploaded." },
    ],
  },
  "keyboard-tester": {
    howItWorks: [
      "Listens for keydown and keyup events in your browser, highlighting pressed keys in real time and marking tested keys green.",
    ],
    example: "Press each key on your keyboard to verify switches and check for stuck keys.",
    faqs: [
      { q: "Does it work on laptops and external keyboards?", a: "Yes, it works with any keyboard connected to your device." },
    ],
  },
  "dead-pixel-test": {
    howItWorks: [
      "Displays solid black, white, red, green, and blue fullscreen backgrounds so you can spot stuck or dead subpixels.",
    ],
    example: "Launch Fullscreen Test and click anywhere to cycle through all 5 solid colors.",
    faqs: [
      { q: "How do I exit fullscreen?", a: "Click the Exit button in the bottom bar at any time." },
    ],
  },
  "typing-speed-test": {
    howItWorks: [
      "Starts a timer on your first keystroke, calculates words per minute (characters / 5 / minutes), and tracks character-by-character accuracy.",
    ],
    example: "Type the displayed sentence as accurately as possible to see your live WPM.",
    faqs: [
      { q: "How is WPM calculated?", a: "Standard WPM counts 5 characters (including spaces) as one word." },
    ],
  },
  "exif-remover": {
    howItWorks: [
      "Draws your image onto a fresh HTML5 canvas and exports a new file, which strips all EXIF, GPS location, camera model, and timestamp metadata.",
    ],
    example: "Drop a smartphone JPEG to download a clean copy with zero GPS coordinates.",
    faqs: [
      { q: "Are my photos uploaded?", a: "No. Metadata stripping happens 100% locally in your browser." },
    ],
  },
  "passport-photo-maker": {
    howItWorks: [
      "Scales and center-crops your portrait photo to official 300 DPI pixel dimensions for US (2×2 in), UK/EU/Schengen (35×45 mm), or Canada (50×70 mm).",
    ],
    example: "Select US Passport (600×600 px) and drop a portrait to download a properly sized JPEG.",
    faqs: [
      { q: "What background should my photo have?", a: "Use a plain white or light-colored background with even lighting." },
    ],
  },
  "blur-image": {
    howItWorks: [
      "Applies a CSS/Canvas Gaussian blur filter at your chosen pixel radius and exports a clean PNG.",
    ],
    example: "Set blur radius to 14 px to quickly soften a background image or hide sensitive text.",
    faqs: [
      { q: "What format does it export?", a: "It exports a lossless PNG file." },
    ],
  },
  "css-gradient-generator": {
    howItWorks: [
      "Generates copy-ready CSS linear-gradient or radial-gradient code with a live preview.",
    ],
    example: "A 135° linear gradient from #6366f1 to #ec4899 produces `background: linear-gradient(135deg, #6366f1, #ec4899);`.",
    faqs: [
      { q: "Does it support radial gradients?", a: "Yes, switch Gradient type to Radial." },
    ],
  },
  "glassmorphism-generator": {
    howItWorks: [
      "Builds frosted-glass CSS using rgba() backgrounds, backdrop-filter: blur(), and subtle translucent borders.",
    ],
    example: "12 px blur with 0.22 fill opacity and 0.30 border opacity creates a modern glass card.",
    faqs: [
      { q: "Does it include Safari support?", a: "Yes, it includes both `backdrop-filter` and `-webkit-backdrop-filter`." },
    ],
  },
  "ai-token-cost-calculator": {
    howItWorks: [
      "Multiplies your average input and output tokens per request by the model's per-1M-token rates and scales by daily request volume (30 days per month).",
      "Includes standard non-cached, non-batch published rates for current OpenAI, Anthropic, and Google models as of December 2026.",
    ],
    example: "1,000 requests/day with 2,000 input and 600 output tokens on GPT-5 mini ($0.25 / $2.00 per 1M) costs $0.0017 per request, $1.70/day, or $51.00/month.",
    faqs: [
      { q: "Are these official prices?", a: "They reflect published standard API list rates as of December 2026. Gemini 3.8 Flash uses its standard Jan 2027 rate ($1.50 / $7.50 per 1M). Check your provider for prompt-caching, batch (typically 50% off), and long-context pricing." },
    ],
  },
  "sql-formatter": {
    howItWorks: [
      "Normalizes whitespace and places major SQL clauses (SELECT, FROM, JOIN, WHERE, GROUP BY, ORDER BY, LIMIT) on clean new lines.",
    ],
    example: "Paste a single-line query to get an indented, readable SQL statement.",
    faqs: [
      { q: "Is my SQL sent to a server?", a: "No. Formatting runs locally in your browser." },
    ],
  },
  "yaml-json-converter": {
    howItWorks: [
      "Converts JSON objects/arrays to indented YAML or parses simple key-value YAML into formatted JSON.",
    ],
    example: "Paste a JSON config object to get clean YAML ready for Docker or CI workflows.",
    faqs: [
      { q: "Can I convert both directions?", a: "Yes, use the Direction selector to switch between JSON → YAML and YAML → JSON." },
    ],
  },
  "cidr-subnet-calculator": {
    howItWorks: [
      "Applies bitwise IPv4 subnet masking to compute network address, broadcast address, subnet mask, and usable host range.",
    ],
    example: "192.168.1.10/24 gives network 192.168.1.0/24, mask 255.255.255.0, and 254 usable hosts.",
    faqs: [
      { q: "Does it support /31 and /32?", a: "Yes, /31 and /32 are handled for point-to-point and single-host routes." },
    ],
  },
  "chmod-calculator": {
    howItWorks: [
      "Sums Read (4), Write (2), and Execute (1) bits for Owner, Group, and Public to produce the 3-digit octal code and symbolic string.",
    ],
    example: "Owner rwx (7), Group r-x (5), Public r-x (5) outputs `755` (`rwxr-xr-x`).",
    faqs: [
      { q: "What is 755 vs 644?", a: "755 is standard for directories and executables; 644 is standard for regular files." },
    ],
  },
  "bpm-tapper": {
    howItWorks: [
      "Averages the time intervals between your recent taps to calculate beats per minute (BPM), and uses the Web Audio API for a low-jitter metronome.",
    ],
    example: "Tapping every 500 ms yields 120 BPM.",
    faqs: [
      { q: "Does the metronome work offline?", a: "Yes, it runs 100% locally in your browser." },
    ],
  },
  "tone-generator": {
    howItWorks: [
      "Uses a Web Audio OscillatorNode to synthesize sine, square, triangle, or sawtooth waves at your chosen frequency.",
    ],
    example: "440 Hz sine wave produces the standard A4 tuning pitch.",
    faqs: [
      { q: "What frequency range is supported?", a: "20 Hz to 20,000 Hz." },
    ],
  },
  "video-frame-extractor": {
    howItWorks: [
      "Loads your video into a local HTML5 video element and draws the current frame onto a full-resolution canvas for PNG export.",
    ],
    example: "Pause at 0:12.5 and click Capture Current Frame to save a PNG.",
    faqs: [
      { q: "Is my video uploaded?", a: "No, it stays strictly on your device." },
    ],
  },
  "audio-trimmer": {
    howItWorks: [
      "Decodes your audio file with AudioContext.decodeAudioData, slices the sample range between start and end seconds, and encodes a lossless WAV.",
    ],
    example: "Trimming 0s to 10s exports a 10-second WAV clip.",
    faqs: [
      { q: "What formats can I trim?", a: "Any format your browser can decode, including MP3, WAV, M4A, and OGG." },
    ],
  },
  "marketplace-fee-calculator": {
    howItWorks: [
      "Subtracts marketplace percentage + fixed transaction fees, COGS, shipping, and ad spend from your selling price to show true net profit.",
    ],
    example: "A $49.99 Shopify order with $16 COGS, $5 shipping, and $8 ad spend nets $19.24 (38.5% margin).",
    faqs: [
      { q: "Which platforms are included?", a: "Shopify Payments, Amazon Referral, Etsy, and eBay." },
    ],
  },
  "landed-cost-calculator": {
    howItWorks: [
      "Sums product cost, freight, customs duty, insurance, and handling fees, then divides by total units.",
    ],
    example: "500 units at $8.50 plus $650 freight, 7.5% duty, $85 insurance, and $120 fees equals $10.85/unit.",
    faqs: [
      { q: "Why does landed cost matter?", a: "Using supplier price alone overstates profit margins by ignoring freight and tariffs." },
    ],
  },
  "bundle-pricing-calculator": {
    howItWorks: [
      "Applies your bundle discount to the combined retail price and subtracts combined COGS and shipping.",
    ],
    example: "A $120 retail bundle at 15% off sells for $102 and leaves $54 gross profit.",
    faqs: [
      { q: "What discount is typical for bundles?", a: "10% to 20% usually drives higher conversion without eroding margin." },
    ],
  },
  "nda-generator": {
    howItWorks: [
      "Populates a standard mutual or one-way Non-Disclosure Agreement with your party names, term length, and governing law.",
    ],
    example: "A 2-year mutual NDA between Acme Corp and Jane Doe exports as a ready-to-review TXT file.",
    faqs: [
      { q: "Is this legal advice?", a: "No. It is a starting template; have a lawyer review for high-stakes deals." },
    ],
  },
  "privacy-policy-generator": {
    howItWorks: [
      "Builds a straightforward privacy policy covering your site name, URL, analytics usage, and contact email.",
    ],
    example: "Entering your domain and contact email generates a ready-to-paste privacy policy.",
    faqs: [
      { q: "Does it cover AdSense?", a: "Yes, it includes a standard third-party advertising cookies clause." },
    ],
  },
  "overtime-calculator": {
    howItWorks: [
      "Multiplies regular hours by your base rate and overtime hours by 1.5× or 2×, then sums total gross pay.",
    ],
    example: "40 regular hours + 6 overtime hours at $28/hr (1.5×) equals $1,372 gross pay.",
    faqs: [
      { q: "What is effective hourly rate?", a: "Total gross pay divided by total hours worked." },
    ],
  },
  "pto-accrual-calculator": {
    howItWorks: [
      "Converts annual PTO days into hours and divides by pay periods per year to show accrual per paycheck.",
    ],
    example: "15 days/year (120 hours) on a semi-monthly schedule accrues 5 hours per pay period.",
    faqs: [
      { q: "Can I change hours per workday?", a: "Yes, adjust Hours per workday for part-time or 10-hour shifts." },
    ],
  },
  "jet-lag-planner": {
    howItWorks: [
      "Uses the standard circadian adjustment rule of ~1 day per time zone eastbound and ~0.67 days per time zone westbound.",
    ],
    example: "Crossing 6 time zones eastbound takes roughly 6 days to fully adjust.",
    faqs: [
      { q: "Why is eastbound harder?", a: "Advancing your body clock earlier is harder than delaying it later." },
    ],
  },
  "group-expense-splitter": {
    howItWorks: [
      "Sums everyone's payments, divides by the number of people, and shows each person's net balance.",
    ],
    example: "If Alice pays $120, Bob $60, and Cara $30, the equal share is $70 — Alice gets back $50.",
    faqs: [
      { q: "Can I add people who paid $0?", a: "Yes, enter `Name: 0` on its own line." },
    ],
  },
  "shoe-size-converter": {
    howItWorks: [
      "Converts your input size to EU sizing as a pivot, then computes US Men's, US Women's, UK, and centimeter equivalents.",
    ],
    example: "US Men's 10 converts to EU 43, UK 9.5, US Women's 11.5, and ~27.3 cm.",
    faqs: [
      { q: "Do brands vary?", a: "Yes, athletic and dress shoes can vary by half a size; check centimeter length when unsure." },
    ],
  },
};
