import type { DomainSlug } from "./types";

export interface DomainGuideSection {
  heading: string;
  body: string[];
}

export interface DomainGuide {
  title: string;
  intro: string;
  sections: DomainGuideSection[];
  disclaimer?: string;
}

/**
 * Editorial guides displayed below the tool grid on domain hub pages
 * that benefit from practical context alongside their calculators.
 */
export const DOMAIN_GUIDES: Partial<Record<DomainSlug, DomainGuide>> = {
  education: {
    title: "How to plan grades, GPAs, and citations accurately",
    intro:
      "Academic numbers look simple until weighting, credit hours, or citation rules get in the way. The four tools above cover the checks students and researchers run most often — without sending transcripts or draft bibliographies to a server.",
    sections: [
      {
        heading: "Weighted grades vs. simple averages",
        body: [
          "Most college and high-school syllabi weight assignments differently: weekly quizzes might count for 15%, labs for 25%, and the final exam for 30%. Taking a plain average treats a short quiz the same as a major project and hides where your grade actually stands.",
          "Start with the Grade Calculator to enter each completed category and its weight. Once you know your current standing, switch to the Final Exam Grade Calculator to see the exact score needed on the last assessment to hit your target letter grade — and whether that target is realistically reachable.",
        ],
      },
      {
        heading: "How GPA weighting works across terms",
        body: [
          "Grade point average multiplies each course's grade points (for example, 4.0 for an A or 3.0 for a B on a standard U.S. 4.0 scale) by its credit hours, then divides by total credits attempted. A 4-credit lab science moves your GPA twice as much as a 2-credit seminar.",
          "When combining multiple semesters, always use total quality points divided by total credits rather than averaging term GPAs. If a school uses plus/minus grading or weighted AP/IB honors points, match those exact point values in the GPA Calculator before comparing to an official transcript.",
        ],
      },
      {
        heading: "Keeping APA 7 and MLA 9 citations consistent",
        body: [
          "Mixing citation styles within a single bibliography is one of the most common formatting deductions. Social sciences and education courses typically require APA 7 (author-date in-text citations and sentence-case titles), while humanities courses lean on MLA 9 (author-page citations and title case).",
          "In the Citation Formatter, check italics after pasting into your document: plain text cannot preserve italic formatting for journal names, book titles, or website containers. For undated web sources, include the access date in MLA 9; APA 7 omits access dates unless the content is designed to change over time.",
        ],
      },
    ],
  },
  construction: {
    title: "Estimating materials without over-buying or running short",
    intro:
      "Every renovation estimate starts with net area or volume, then adds a realistic waste allowance for cuts, pattern matching, and uneven surfaces. Use these guides alongside the calculators above to double-check your takeoff before you place a supplier order.",
    sections: [
      {
        heading: "Measuring surfaces and subtracting openings",
        body: [
          "Measure each wall, floor, or roof section in consistent units — feet and inches or metres and centimetres — and record doors, windows, and fixed cabinets separately. For rooms with alcoves or L-shapes, split the space into simple rectangles and add the areas together rather than estimating visually.",
          "With paint and wallpaper, subtracting standard openings prevents ordering extra gallons or rolls you cannot return. For tile and flooring, keep the net footprint close to reality and rely on the waste factor to absorb awkward doorway cuts and closet transitions.",
        ],
      },
      {
        heading: "Choosing the right waste factor",
        body: [
          "Straight-lay tile or plank flooring in a square room usually needs 5%–10% extra. Diagonal layouts, herringbone patterns, large-format tiles, or rooms with many corners push real waste to 15%–20%. Wallpaper with a large vertical repeat also needs extra length per drop so patterns align at every seam.",
          "Order all material from the same dye lot or batch number when possible. Buying one extra box of flooring or roll of wallpaper up front is almost always cheaper than trying to match a discontinued batch mid-project.",
        ],
      },
      {
        heading: "Ordering bulk materials like concrete, gravel, and mulch",
        body: [
          "Concrete, topsoil, gravel, and mulch are sold by volume (cubic yards or cubic metres), so small errors in depth multiply quickly over wide patios and garden beds. Measure thickness in at least three spots if the sub-base is uneven and enter the average depth.",
          "For structural concrete pours — footings, slabs, or load-bearing walls — verify thickness, reinforcement, and mix strength (PSI) against local building codes and your supplier's guidance before ordering ready-mix trucks.",
        ],
      },
    ],
    disclaimer:
      "Quantity estimates are for planning and budgeting only. Confirm structural loads, slopes, and material specifications with a licensed contractor or supplier before ordering.",
  },
  health: {
    title: "Understanding health estimates and their real-world limits",
    intro:
      "Health calculators translate population-level formulas into quick starting points you can track over time. None of them measure your individual medical history, so treat every number here as a reference baseline rather than a diagnosis.",
    sections: [
      {
        heading: "Body metrics: BMI vs. body composition",
        body: [
          "Body Mass Index (BMI) compares weight to height squared. It is fast and consistent for population screening, but it cannot distinguish muscle mass from body fat or show where fat is stored. Strength athletes, older adults, and pregnant individuals often see misleading BMI categories.",
          "Pairing BMI with the Body Fat Percentage Calculator (which uses circumference measurements) gives a clearer picture of lean mass versus fat mass. Tracking the trend across weeks under similar morning conditions is far more useful than fixating on a single reading.",
        ],
      },
      {
        heading: "Calories, macros, and hydration as moving targets",
        body: [
          "Daily calorie calculators estimate Basal Metabolic Rate (BMR) and multiply by an activity factor to approximate Total Daily Energy Expenditure (TDEE). Most people overestimate weekly exercise slightly, so start with a conservative activity level and adjust by 100–200 calories if your weight trend stays flat for two to three weeks.",
          "The Macro Calculator splits that daily calorie target into protein, carbohydrates, and fats to match your goal, while the Water Intake Calculator sets a baseline fluid target that should scale up in hot weather, high humidity, or during prolonged endurance training.",
        ],
      },
      {
        heading: "Heart-rate zones, pregnancy dates, and cycle tracking",
        body: [
          "Target heart-rate formulas use age-based estimates of maximum heart rate (such as 220 − age). Actual maximum heart rate can vary by 15 beats per minute or more between healthy adults of the same age, so use the zones alongside perceived exertion — especially when building an aerobic base.",
          "Pregnancy due-date and ovulation calculators assume regular cycle lengths and average ovulation timing. Because cycles vary naturally, clinicians confirm gestational age with early ultrasound measurements and use tracking tools as helpful planning calendars rather than guaranteed dates.",
        ],
      },
    ],
    disclaimer:
      "These tools provide educational estimates only and do not constitute medical advice, diagnosis, or treatment. Consult a qualified healthcare professional for decisions about your health.",
  },
};
