import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shadcn/tabs";
import { CaseStudyTile, PhoneShot, type CaseStudyTileProps } from "@/components/home/case-study-tile";
import { MotionTile } from "@/components/home/motion-tile";
import { BeforeAfterTile } from "@/components/home/before-after-tile";
import { PhoneCard, PhoneVideoCard, card } from "@/components/home/phone-card";
import { Lightbox } from "@/components/site/lightbox";
import { ScreenshotThemeCard, ThemeCompareCard } from "@/components/home/theme-cards";
import type { Shot } from "@/components/site/before-after";

/**
 * The case studies. One line each: the problem and the impact, marked Measured or Projected
 * where there is an outcome (handoff). Oshap and NawNaw have no outcome on the page until
 * their tests run, so they carry no tag.
 */
const caseStudies: CaseStudyTileProps[] = [
  {
    title: "Shappay",
    line: "Redesigned the ways to pay. Paying by scan rose from 5/8 to 8/8 testers.",
    href: "/work/shappay",
    outcome: "measured",
    cover: {
      kind: "video",
      src: "/assets/shappay/motion/shappay-pay-by-scan_3x5_1080x1800.mp4",
      poster: "/assets/shappay/motion/shappay-pay-by-scan_3x5_1080x1800_poster.webp",
      label: "Paying by scan in Shappay: from Home, scan Adaeze Bakery's code, enter ₦2,500, review, enter the PIN, sent.",
    },
  },
  {
    title: "Oshap",
    line: "A design system that turns one restaurant colour into readable tokens across four web apps.",
    href: "/work/oshap",
    cover: {
      kind: "video",
      src: "/assets/oshap/motion/oshap-order-flow_3x5_1080x1800.mp4",
      poster: "/assets/oshap/motion/oshap-order-flow_3x5_1080x1800_poster.webp",
      label: "Ordering in Oshap in a phone browser: a dish with choices, a drink, the cart, confirm, then paying by bank transfer and claiming the payment.",
    },
  },
  {
    title: "NawNaw",
    line: "A cart that does the maths, for sub-15-minute grocery delivery in Nigeria.",
    href: "/work/nawnaw",
    cover: {
      kind: "video",
      src: "/assets/nawnaw/motion/nawnaw-cart_3x5_1080x1800.mp4",
      poster: "/assets/nawnaw/motion/nawnaw-cart_3x5_1080x1800_poster.webp",
      label: "Filling a NawNaw cart: the ₦700 small-cart fee goes once the basket passes ₦3,000, then a bar counts down to free delivery at ₦9,000, and checkout shows delivery FREE.",
    },
  },
];

const [shappay, oshap, nawnaw] = caseStudies;

/**
 * UI to JSON has no case study: its card links to the plugin on Figma Community instead
 * (Haye, 2026-11-21). It shows in Everything, not in the Case studies tab.
 */
const uiToJson: CaseStudyTileProps = {
  title: "UI to JSON",
  line: "A Figma plugin that turns a design into code-ready JSON. 300+ users.",
  href: "https://www.figma.com/community/plugin/1638581049555435822",
  cta: "View on Figma Community",
  outcome: "measured",
  // The plugin's own Figma Community cover (Haye, 2026-11-24).
  cover: {
    kind: "image",
    src: "/assets/ui-to-json/ui-to-json-community-cover.webp",
    alt: "UI to JSON's Figma Community cover: Turn Figma designs into AI-ready semantic JSON. A selected Figma frame points to its semantic.json output, above five features: Semantic Structure, Design Tokens, Layout Intelligence, Component Awareness and AI-Ready Output",
    width: 1920,
    height: 1080,
  },
};

// Captured from the Shappay web build with sample data at its full 430 width, scaled to the
// iPhone 16 Pro Max screen (1320 x 2868),
// with the iPhone safe area and a status bar, so they sit in the frame like the real app.
const screen = (name: string, alt: string): Shot => ({ src: `/assets/shappay/screens/${name}.png`, alt });

// Oshap, captured from master on sample data (Aji's Kitchen): guest screens at ec423b6
// (2026-11-17; unchanged at 081e218), staff screens in light and dark at 081e218 (2026-11-21).
// Guest screens in mobile Safari at 440 x 956 @3x, staff screens at 1440 x 900 @2x.
const oshapScreen = (name: string) => `/assets/oshap/screens/${name}`;

/**
 * Three masonry columns, after the Stephen Jude reference: every card stands alone, small
 * cards are landscape and tall cards hold one phone. Below lg the columns dissolve. On phones
 * the cards stack row by row, as desktop reads across: the first card of each column, then
 * the second, and so on (Haye, 2026-12-12). From md to lg they flow into two columns in the
 * order written here.
 */
/**
 * The usability widget: its task card open over Shappay's Home, from the Shappay usability-test
 * build on sample data, with the widget in preview mode (nothing saved). Tapping opens it larger.
 */
// TODO(redesign): a loop from the motion session: task brief, timer, the task, the 1 to 10 ease rating.
const widgetShot = {
  src: "/assets/usability-widget/widget-task-card.png",
  alt: "The usability widget over Shappay's Home: a Task tab with a 4:06 timer on the left edge, and the open task card reading Pay Adaeze Bakery ₦2,500 using the QR code at their counter, with Hide task and I'm stuck",
};
const WIDGET_TILE = (
  <figure key="widget" className={card}>
    <div className="flex justify-center px-g17 pt-g44">
      <PhoneShot src={widgetShot.src} alt={widgetShot.alt} className="w-[62%] max-w-[260px] shrink-0" />
    </div>
    <Lightbox label="Usability testing widget">
      <PhoneShot src={widgetShot.src} alt={widgetShot.alt} sizes="(min-width: 768px) 460px, 90vw" className="w-[min(84vw,calc(82dvh*1470/3000),470px)] shrink-0" />
    </Lightbox>
    <figcaption className="flex flex-col gap-g6 p-g17">
      <h3 className="text-title text-foreground">Usability testing widget</h3>
      <p className="text-body text-muted-foreground">The tool behind the Shappay tests: tasks, timing, recording and scoring in one script.</p>
    </figcaption>
  </figure>
);

const columns: ReactNode[][] = [
  [
    <CaseStudyTile key="shappay" {...shappay} />,
    <ThemeCompareCard
      key="amount"
      label="Shappay · Send money"
      light={screen("shappay-send-amount-light", "Light mode: Send money, ₦5,000 to Tsoji Adeyemi, with the amount keypad")}
      dark={screen("shappay-send-amount", "Dark mode: Send money, ₦5,000 to Tsoji Adeyemi, with the amount keypad")}
    />,
    <ScreenshotThemeCard
      key="oshap-tables"
      label="Oshap · Tables"
      light={{ src: oshapScreen("oshap-staff-waiter-light.webp"), alt: "Light mode: Oshap's staff dashboard. Stat and table cards stay neutral; Review payments and Restock 2 items rows appear where action is due. T1 waits for staff to verify a transfer, T2 and T3 still owe, and ten free tables sit in a row below" }}
      dark={{ src: oshapScreen("oshap-staff-waiter-dark.webp"), alt: "Dark mode: the same staff dashboard" }}
      width={2880}
      height={1800}
    />,
    // Jiya's live home page in dark mode, one full turn of its photo wheels (Haye, 2026-12-12).
    <MotionTile
      key="jiya-website"
      title="Jiya website"
      line="Guests scan a QR code and add their photos to the event's shared gallery. No app, no sign-up."
      src="/assets/jiya/motion/jiya-hero_16x9_1920x1080.mp4"
      poster="/assets/jiya/motion/jiya-hero_16x9_1920x1080_poster.webp"
      label="Jiya's home page in dark mode: two wheels of wedding photos turn on either side of the headline Every photo from your event, in one place."
      link={{ href: "https://jiya.binjobiz.com/", text: "Visit site" }}
    />,
    <CaseStudyTile key="ui-to-json" {...uiToJson} />,
    WIDGET_TILE,
  ],
  [
    <MotionTile
      key="website"
      title="Shappay website"
      line="The footer's tiles drop into place, filmed from the live site's own code."
      src="/assets/shappay/motion/shappay-footer-loop_16x9_1920x1080.mp4"
      poster="/assets/shappay/motion/shappay-footer-loop_16x9_1920x1080_poster.webp"
      label="The Shappay website footer: coloured geometric tiles roll into a row along the bottom."
      link={{ href: "https://useshappay.com/", text: "Visit site" }}
      focus="bottom"
    />,
    <BeforeAfterTile
      key="home"
      label="Shappay · Home"
      before={{ src: "/assets/shappay/redesign/before-01-home.png", alt: "Shappay home before the redesign: Fund, Send, Split and Request" }}
      after={{ src: "/assets/shappay/redesign/after-01-home.png", alt: "Shappay home after the redesign: Scan to pay, Send to ShapID, Send to bank and Add money" }}
    />,
    <PhoneCard
      key="cant-read"
      label="Shappay · Scan"
      shot={screen("shappay-cant-read", "Scan: Can't read this code, with Send to bank first and Send to ShapID second, over a shop's sign")}
    />,
    <CaseStudyTile key="oshap" {...oshap} />,
    <CaseStudyTile key="nawnaw" {...nawnaw} />,
  ],
  [
    // Jiya's guest flow on the demo wedding, from a local build with sample data. The camera
    // is simulated (Haye, 2026-12-12). It tops this column so the first row shows two products.
    <PhoneVideoCard
      key="jiya-share"
      label="Jiya · Share a memory"
      src="/assets/jiya/motion/jiya-share-memory_3x5_1080x1800.mp4"
      poster="/assets/jiya/motion/jiya-share-memory_3x5_1080x1800_poster.webp"
      description="Sharing a photo at Sarah and Emmanuel's wedding in Jiya: the event page, Share a Memory, the camera, a caption from Tolu, sharing, Memory Shared, then the photo in the gallery. The camera is simulated."
    />,
    <PhoneVideoCard
      key="onboarding"
      label="Shappay · Onboarding"
      src="/assets/shappay/motion/shappay-onboarding_3x5_1080x1800.mp4"
      poster="/assets/shappay/motion/shappay-onboarding_3x5_1080x1800_poster.webp"
      description="Signing up to Shappay: phone number, code, BVN, selfie check, ShapID, PIN and Face ID, then Home."
    />,
    <PhoneCard
      key="review"
      label="Shappay · Review and send"
      shot={screen("shappay-send-review", "Review and send: ₦5,000 to Tsoji Adeyemi, the fee and the balance after")}
    />,
    <PhoneCard
      key="oshap-pay"
      label="Oshap · Pay by transfer"
      shot={{ src: oshapScreen("oshap-guest-pay-transfer-hd.png"), alt: "Oshap's Pay Bill in a phone browser: the restaurant's bank details, a reference to copy, and I've Sent the Money" }}
    />,
    <ScreenshotThemeCard
      key="oshap-kitchen"
      label="Oshap · Kitchen"
      light={{ src: oshapScreen("oshap-staff-kitchen-light.webp"), alt: "Light mode: Oshap's kitchen display, with new orders from tables T2 and T3, each with its choices and a Start button" }}
      dark={{ src: oshapScreen("oshap-staff-kitchen-dark.webp"), alt: "Dark mode: the same kitchen display" }}
      width={2880}
      height={1800}
    />,
  ],
];

/** Work comes straight after the hero (Figma notes): Everything shows range, Case studies only the four. */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-[1280px] scroll-mt-g72 px-g17 pb-g116 md:px-g27 lg:px-g44">
      <Tabs defaultValue="everything" className="gap-g17">
        <div className="flex flex-wrap items-center justify-between gap-g17">
          <h2 id="work-heading" className="text-title text-foreground">
            Selected work
          </h2>
          <TabsList aria-label="Filter work">
            <TabsTrigger value="everything">Everything</TabsTrigger>
            <TabsTrigger value="case-studies">Case studies</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="everything">
          <div className="flex flex-col gap-g10 md:block md:columns-2 lg:flex lg:flex-row lg:items-start">
            {columns.map((column, i) => (
              <div key={i} className="contents lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-g10">
                {column.map((cardNode, j) => (
                  // `order` puts phones in row order. It changes nothing in md's columns, and in
                  // lg's columns it keeps each column's own order.
                  <div key={j} className="break-inside-avoid md:mb-g10 lg:mb-0" style={{ order: j * columns.length + i }}>
                    {cardNode}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="case-studies">
          <div className="grid grid-cols-1 gap-g10 md:grid-cols-2">
            {caseStudies.map((study) => (
              <CaseStudyTile key={study.title} {...study} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
