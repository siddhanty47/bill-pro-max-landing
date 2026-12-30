import type { IconName } from "../shared/Icon";

export type FeatureId = "challan" | "photo" | "bill" | "payments" | "profit" | "assistant" | "staff" | "mobile";

/** The feature tour, in order. Keep the words short and simple. */
export const FEATURES: ReadonlyArray<{
  id: FeatureId;
  icon: IconName;
  label: string;
  title: string;
  points: readonly [string, string, string];
}> = [
  {
    id: "challan",
    icon: "doc",
    label: "Challan",
    title: "Make a challan. Stock updates by itself.",
    points: ["Delivery and return", "See what is at each site", "Download as PDF"],
  },
  {
    id: "photo",
    icon: "cam",
    label: "Photo",
    title: "Take a photo. The challan is ready.",
    points: ["Reads handwriting", "30 photos at one time", "You check, then save"],
  },
  {
    id: "bill",
    icon: "bill",
    label: "GST bill",
    title: "Rent is counted. GST is added.",
    points: ["Bill all sites together", "See which site has no bill", "Send by email"],
  },
  {
    id: "payments",
    icon: "cash",
    label: "Payments",
    title: "Know who has to pay you.",
    points: ["See late payments", "A score for every party", "Send a statement link"],
  },
  {
    id: "profit",
    icon: "chart",
    label: "Profit",
    title: "See your real profit.",
    points: ["Every month", "After salary and expenses", "Cash and bank balance"],
  },
  {
    id: "assistant",
    icon: "spark",
    label: "Assistant",
    title: "Just ask. It does the work.",
    points: ["Type or speak", "Change many challans at once", "Asks you before big changes"],
  },
  {
    id: "staff",
    icon: "cal",
    label: "Staff",
    title: "Attendance and salary in one place.",
    points: ["Mark absent in one tap", "Salary is counted for you", "Staff can ask for leave"],
  },
  {
    id: "mobile",
    icon: "mob",
    label: "Mobile",
    title: "Use it on your phone.",
    points: ["No app store needed", "Use it at the yard or site", "Same data on phone and computer"],
  },
];
