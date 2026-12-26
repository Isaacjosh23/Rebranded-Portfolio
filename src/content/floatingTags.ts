import type { FloatingTag } from "@/ui/FloatingTags";

// Decorative HTML tags scattered in the empty space beside the content.
// Positions are measured from each empty area, so they never touch text.
// Vertical tags turn around their top-left corner, so they always use `left`
// and sit just right of the point they're placed at.

type Extra = Partial<Pick<FloatingTag, "isVertical" | "isAccent">>;

function tagAt(
  tag: string,
  top: string,
  side: { left: string } | { right: string },
  motion: FloatingTag["motion"],
  seconds: number,
  delay: number,
  extra: Extra = {},
): FloatingTag {
  return { tag, top, ...side, motion, seconds, delay, ...extra };
}

const VERTICAL: Extra = { isVertical: true };
const ACCENT: Extra = { isAccent: true };
const VERTICAL_ACCENT: Extra = { isVertical: true, isAccent: true };

// --- Wide screens -----------------------------------------------------------

// The hero's sides: whatever is left beside the widest line of the headline
// (8em of the 106 px hero size, about 53rem).
const heroSide = (fraction: number) => `calc((100% - 53rem) / 2 * ${fraction})`;
const heroSideFromRight = (fraction: number) =>
  `calc(100% - (100% - 53rem) / 2 * ${fraction})`;

// The outer margins beside the 1152 px content column.
const margin = (fraction: number) => `calc((100% - 72rem) / 2 * ${fraction})`;
const marginFromRight = (fraction: number) =>
  `calc(100% - (100% - 72rem) / 2 * ${fraction})`;

// The space under the About label, left of the 760 px statement.
const underLabel = (fraction: number) => `calc((100% - 49.5rem) * ${fraction})`;

export const heroTags: readonly FloatingTag[] = [
  tagAt("<h1>", "4%", { left: heroSide(0.2) }, "rise", 6, 2),
  tagAt("<br />", "20%", { left: heroSide(0.55) }, "spin", 10, 7, ACCENT),
  tagAt("<em>", "34%", { left: heroSide(0.3) }, "bob", 5, 4, VERTICAL),
  tagAt("</>", "52%", { left: heroSide(0.48) }, "wander", 8, 3),
  tagAt("<a>", "68%", { left: heroSide(0.22) }, "sink", 6, 1, ACCENT),
  tagAt("<section>", "86%", { left: heroSide(0.08) }, "rise", 7, 5),
  tagAt("</h1>", "8%", { right: heroSide(0.3) }, "sink", 7, 5),
  tagAt("<p>", "25%", { right: heroSide(0.12) }, "wander", 9, 3, ACCENT),
  tagAt(
    "<strong>",
    "38%",
    { left: heroSideFromRight(0.55) },
    "bob",
    6,
    2,
    VERTICAL,
  ),
  tagAt("<>", "60%", { right: heroSide(0.15) }, "spin", 11, 0),
  tagAt("</a>", "74%", { right: heroSide(0.5) }, "rise", 6, 4),
  tagAt("<div>", "90%", { right: heroSide(0.2) }, "wander", 8, 6, ACCENT),
];

export const workTags: readonly FloatingTag[] = [
  tagAt("<ul>", "8%", { left: margin(0.2) }, "wander", 8, 3),
  tagAt("<li>", "30%", { left: margin(0.55) }, "bob", 5, 1, VERTICAL_ACCENT),
  tagAt("</p>", "56%", { left: margin(0.15) }, "spin", 10, 4),
  tagAt("<code>", "80%", { left: margin(0.25) }, "rise", 6, 2),
  tagAt("<img />", "14%", { right: margin(0.25) }, "sink", 7, 5),
  tagAt("</em>", "38%", { right: margin(0.2) }, "wander", 9, 2),
  tagAt(
    "<span>",
    "60%",
    { left: marginFromRight(0.45) },
    "bob",
    6,
    3,
    VERTICAL_ACCENT,
  ),
  tagAt("</div>", "88%", { right: margin(0.2) }, "rise", 7, 0),
];

export const aboutTags: readonly FloatingTag[] = [
  tagAt("<nav>", "50%", { left: underLabel(0.06) }, "wander", 8, 3),
  tagAt("</strong>", "64%", { left: underLabel(0.5) }, "spin", 12, 7, ACCENT),
  tagAt("<button>", "88%", { left: underLabel(0.22) }, "rise", 6, 1),
];

// --- Phones and tablets -----------------------------------------------------
// The 22 px side gutters hold vertical tags that only bob up and down, and a
// few horizontal ones sway in the gaps beside short lines.

const GUTTER_LEFT = "18px";
const GUTTER_RIGHT = "calc(100% - 4px)";

export const heroTagsSmall: readonly FloatingTag[] = [
  tagAt("<h1>", "6%", { left: GUTTER_LEFT }, "bob", 5, 1, VERTICAL),
  tagAt("<em>", "58%", { left: GUTTER_LEFT }, "bob", 6, 3, VERTICAL_ACCENT),
  tagAt("</h1>", "22%", { left: GUTTER_RIGHT }, "bob", 5, 4, VERTICAL_ACCENT),
  tagAt("<p>", "78%", { left: GUTTER_RIGHT }, "bob", 6, 2, VERTICAL),
];

// Section-relative; the heading row is the top 80 px of the section.
export const workTagsSmall: readonly FloatingTag[] = [
  tagAt("</>", "30px", { left: "64%" }, "sway", 5, 2, ACCENT),
  tagAt("<ul>", "22%", { left: GUTTER_LEFT }, "bob", 6, 1, VERTICAL),
  tagAt("<li>", "48%", { left: GUTTER_RIGHT }, "bob", 5, 3, VERTICAL_ACCENT),
  tagAt("</a>", "76%", { left: GUTTER_LEFT }, "bob", 6, 4, VERTICAL),
];

// Inside the About label row, to the right of the label.
export const aboutTagsSmall: readonly FloatingTag[] = [
  tagAt("<nav>", "0px", { left: "48%" }, "sway", 5, 1),
  tagAt("<b>", "0px", { left: "80%" }, "sway", 6, 3, ACCENT),
];

// Inside the Contact label row, to the right of the label.
export const contactLabelTagsSmall: readonly FloatingTag[] = [
  tagAt("<form>", "0px", { left: "50%" }, "sway", 6, 2, ACCENT),
  tagAt("</>", "0px", { left: "84%" }, "sway", 5, 4),
];

// Beside the Email button, measured from the button's own box.
export const emailTagsSmall: readonly FloatingTag[] = [
  tagAt("<a>", "4px", { left: "calc(100% + 36px)" }, "sway", 5, 1),
  tagAt("@", "22px", { left: "calc(100% + 120px)" }, "spin", 9, 3, ACCENT),
  tagAt("</a>", "8px", { left: "calc(100% + 170px)" }, "sway", 6, 4),
];
