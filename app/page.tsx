import type { Metadata } from "next"
import Image from "next/image"
import Footer from "@/components/footer"
import SponsorTiers from "@/components/sponsor-tiers"
import ShowcasingCompaniesSection from "@/components/showcasing-companies-section"
import SpeakersSection, { speakers } from "@/components/speakers-section"
import SiteMenu from "@/components/site-menu"
import { pageMetadata } from "@/lib/site-metadata"
import { buildEventSchema, jsonLd } from "@/lib/event-schema"

export const metadata: Metadata = pageMetadata({
  title: "Made Here 2026 | A Manufacturing Showcase",
  description:
    "December 9, 2026 at the Manahan Orthopaedic Capital Center® in Winona Lake, Indiana. An exclusive evening of networking, discovery, and industry leadership in the Orthopedic Capital of the World®.",
  path: "/",
})

const NAVY = "#26235d"
const ORANGE = "lab(54.8% 66.8 56.8)"
const FONT =
  'var(--font-roboto-condensed), "Avenir Next Condensed", "Avenir", -apple-system, BlinkMacSystemFont, sans-serif'

type Sponsor = {
  name: string
  src?: string
  alt?: string
  /** Intrinsic pixel size of the (padding-trimmed) logo file */
  width?: number
  height?: number
  /** Overrides the tier's height cap, for round or square marks that would otherwise render too small to read */
  maxHeight?: number
  /** Sponsor's website, for the search-engine structured data */
  url?: string
}

type SponsorTier = {
  label: string
  /** Larger, navy tier label (top tiers and the After-Party Sponsor) */
  prominent?: boolean
  /** Thin rule above the tier, for a sponsorship that is separate from the regular tiers */
  divider?: boolean
  /**
   * Visual weight for every logo in the tier: the geometric mean of the rendered
   * width and height in px. Equal weight ≈ equal perceived size regardless of
   * aspect ratio. Step the number down per tier so the hierarchy reads at a glance.
   */
  weight: number
  /** Clamps so very tall or very wide logos don't blow out the row */
  maxHeight: number
  maxWidth: number
  /** Caps the logo row width (px) so a tier wraps into even rows instead of leaving one logo alone */
  rowMaxWidth?: number
  sponsors: Sponsor[]
}

const sponsorTiers: SponsorTier[] = [
  {
    label: "Titanium Sponsors",
    prominent: true,
    weight: 140,
    maxHeight: 110,
    maxWidth: 340,
    // Six logos don't fit on one row; this wraps them three and three
    rowMaxWidth: 1040,
    sponsors: [
      {
        name: "1Factory",
        src: "/1factory-logo.png",
        width: 960,
        height: 340,
      },
      {
        name: "Precision Medical Technologies",
        src: "/companies/precision-medical-technologies-logo.png",
        width: 657,
        height: 160,
      },
      {
        name: "Network Partners Group",
        src: "/network-partners-group-logo.jpg",
        alt: "NPG – Network Partners Group",
        width: 800,
        height: 125,
      },
      {
        name: "Split Road Media",
        url: "https://splitroadmedia.com",
        src: "/split-road-media-logo.png",
        width: 2622,
        height: 796,
      },
      // Confirmed per the organizers, 11/23/2026
      {
        name: "NSF IMPACT",
        src: "/nsf-impact-logo.png",
        alt: "NSF | IMPACT",
        width: 1400,
        height: 395,
      },
      // Confirmed per the organizers, 11/25/2026
      {
        name: "Don Wood Foundation",
        src: "/don-wood-foundation-logo.png",
        width: 2250,
        height: 451,
      },
    ],
  },
  {
    label: "Stainless Steel Sponsor",
    prominent: true,
    weight: 105,
    maxHeight: 80,
    maxWidth: 260,
    sponsors: [
      {
        name: "Viant Medical",
        src: "/viant-medical-logo.png",
        alt: "Viant",
        width: 470,
        height: 86,
      },
    ],
  },
  {
    label: "Nitinol Sponsor",
    prominent: true,
    weight: 92,
    maxHeight: 70,
    maxWidth: 225,
    sponsors: [
      // Confirmed per the organizers, 12/2/2026
      {
        name: "Zimmer Biomet",
        src: "/zimmer-biomet-logo.png",
        width: 1600,
        height: 288,
      },
    ],
  },
  {
    label: "Polyethylene Sponsors",
    weight: 80,
    maxHeight: 60,
    maxWidth: 190,
    // Eleven logos: this wraps them four, four and three instead of leaving one alone on a third row
    rowMaxWidth: 912,
    sponsors: [
      {
        name: "ARCO Design/Build",
        src: "/arco-design-build-logo.png",
        width: 584,
        height: 253,
      },
      {
        name: "Micropulse",
        src: "/micropulse-logo.png",
        alt: "Micropulse Incorporated",
        width: 1730,
        height: 356,
      },
      {
        name: "Illumina Strategy Group",
        src: "/illumina-strategy-group-logo.png",
        width: 1392,
        height: 372,
      },
      {
        name: "Lake City Logistics",
        src: "/lake-city-logistics-logo.png",
        width: 298,
        height: 87,
      },
      {
        name: "Assurance Technologies Inc.",
        src: "/assurance-technologies-logo.png",
        alt: "ATI – Assurance Technologies, Inc.",
        width: 1650,
        height: 323,
      },
      {
        name: "Paragon Medical",
        src: "/Paragon-Medical-logo-RGB-compact-horizontal.png",
        width: 4000,
        height: 1607,
      },
      {
        name: "Lake City Bank",
        src: "/lake-city-bank-logo.png",
        width: 1169,
        height: 192,
      },
      // Moved up from Supporting Sponsors per Kayla Bailey, 11/12/2026
      {
        name: "Lewis Salvage",
        src: "/lewis-salvage-logo.png",
        alt: "Lewis Salvage – Warsaw + Rochester",
        width: 262,
        height: 262,
        maxHeight: 84,
      },
      // Added per the organizers, 11/17/2026
      {
        name: "Medartis",
        src: "/medartis-logo.png",
        width: 1259,
        height: 226,
      },
      // Confirmed per the organizers, 12/4/2026
      {
        name: "PT Solutions",
        src: "/pt-solutions-logo.png",
        width: 1513,
        height: 345,
      },
      // Added per the organizers, 12/8/2026
      {
        name: "Enovis",
        src: "/enovis-logo.png",
        width: 1613,
        height: 392,
      },
    ],
  },
  {
    label: "Supporting Sponsors",
    weight: 60,
    maxHeight: 44,
    maxWidth: 150,
    sponsors: [
      { name: "Amnovis" },
      { name: "DANCO" },
      // Logo not yet received (per KEDCO 10/28)
      { name: "LH Industries" },
      { name: "Red Star Contract Manufacturing" },
      // Added per Kayla Bailey, 11/11/2026; names as shown on youthefan.com and wvpa.com
      { name: "YouTheFan" },
      { name: "Wabash Valley Power Alliance" },
      // Added per the organizers, 11/19/2026
      { name: "Clover Machinery Movers" },
      // Added per the organizers, 12/7/2026
      { name: "The Classic Cottage LLC" },
    ],
  },
  // Separate sponsorship; listed after the regular tiers per the organizers (11/2/2026)
  {
    label: "After-Party Sponsor",
    prominent: true,
    divider: true,
    weight: 150,
    maxHeight: 110,
    maxWidth: 360,
    sponsors: [
      {
        name: "JPMorgan Chase",
        src: "/jpmorgan-chase-logo.png",
        alt: "JPMorgan Chase & Co.",
        width: 1600,
        height: 454,
      },
    ],
  },
]

/** Rendered width (px) for a logo so its visual weight matches its tier. */
function logoWidth(sp: Sponsor, tier: SponsorTier) {
  if (!sp.width || !sp.height) return tier.maxWidth
  const ratio = sp.width / sp.height
  let w = tier.weight * Math.sqrt(ratio)
  w = Math.min(w, tier.maxWidth, (sp.maxHeight ?? tier.maxHeight) * ratio)
  return Math.round(w)
}

// Search-engine structured data, filled in from the sponsor and speaker lists on this page
const eventSchema = buildEventSchema({ sponsorTiers, speakers })

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(eventSchema) }} />
      <SiteMenu />

      {/* ── Hero ── */}
      <section
        className="relative flex flex-col items-center justify-center text-center px-6 py-16 sm:py-24 short:pt-10 short:pb-12"
        style={{ backgroundColor: "#26235d" }}
      >
        <p
          className="text-sm sm:text-base font-bold uppercase tracking-widest mb-6 short:mb-3"
          style={{ color: "oklch(0.75 0.05 264)", fontFamily: FONT }}
        >
          If it's Orthopedics,
        </p>
        <h1
          className="text-5xl sm:text-7xl md:text-8xl short:text-7xl font-black uppercase leading-none mb-8 short:mb-2"
          style={{ fontFamily: FONT, letterSpacing: "0.01em" }}
        >
          <span className="text-white">It's </span>
          <span style={{ color: ORANGE }}>Made Here</span>
        </h1>

        <Image
          src="/made-here-logo-white.png"
          alt="Made Here: A Manufacturing Showcase 2026"
          width={300}
          height={390}
          className="w-48 sm:w-64 md:w-72 h-auto my-8 drop-shadow-2xl short:w-auto short:h-[clamp(150px,26vh,300px)] short:my-5"
          priority
        />

        {/* Event details */}
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 mt-4 short:mt-0 text-white">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📅</span>
            <span className="font-bold text-lg sm:text-xl" style={{ fontFamily: FONT }}>
              December 9, 2026
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">📍</span>
            <span className="font-bold text-lg sm:text-xl text-left" style={{ fontFamily: FONT }}>
              Manahan Orthopaedic Capital Center (MOCC)<br />
              <span className="font-normal text-base opacity-80">Winona Lake, Indiana</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🕒</span>
            <span className="font-bold text-lg sm:text-xl" style={{ fontFamily: FONT }}>
              3:00 pm – 9:00 pm
            </span>
          </div>
        </div>

        {/* Tags */}
        <div
          className="mt-10 short:mt-6 flex flex-wrap justify-center gap-x-1 gap-y-1 sm:gap-0 sm:divide-x divide-white/30 rounded-2xl sm:rounded-full border border-white/20 px-4 sm:px-6 py-3"
          style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
        >
          {["Networking", "Showcase", "Dinner", "After Party"].map((tag) => (
            <span
              key={tag}
              className="px-3 sm:px-4 py-0.5 text-xs sm:text-base font-bold uppercase tracking-wider text-white whitespace-nowrap"
              style={{ fontFamily: FONT }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-10 short:mt-6 flex flex-col sm:flex-row items-center gap-4">
          <a
            href="https://www.zeffy.com/en-US/ticketing/made-here-manufacturing-showcase-2026-draft"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 font-black uppercase text-xl rounded-xl transition-opacity hover:opacity-90"
            style={{ fontFamily: FONT, backgroundColor: ORANGE, color: "white", letterSpacing: "0.06em" }}
          >
            Purchase Tickets
          </a>
          <a
            href="#sponsorship"
            className="inline-block px-10 py-4 font-black uppercase text-xl rounded-xl transition-opacity hover:opacity-90"
            style={{ fontFamily: FONT, backgroundColor: ORANGE, color: "white", letterSpacing: "0.06em" }}
          >
            Sponsorship
          </a>
        </div>
      </section>

      {/* ── Why Attend + About ── */}
      <section className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">

          {/* Left: Why Attend */}
          <div className="flex flex-col">
            <h2
              className="text-4xl sm:text-5xl font-black uppercase mb-8"
              style={{ fontFamily: FONT, color: NAVY, letterSpacing: "0.02em" }}
            >
              Why Attend?
            </h2>
            <div className="space-y-7">
              {[
                { icon: "👥", title: "Meet", sub: "Qualified Suppliers" },
                { icon: "🔍", title: "Discover", sub: "New Manufacturing Partners" },
                { icon: "🤝", title: "Connect", sub: "With Industry Leaders" },
                { icon: "⚙️", title: "Experience", sub: "Ecosystem Intelligence & Insights" },
              ].map(({ icon, title, sub }) => (
                <div key={title} className="flex items-start gap-4">
                  <span className="text-3xl mt-0.5">{icon}</span>
                  <div>
                    <p className="text-xl font-black uppercase" style={{ fontFamily: FONT, color: NAVY }}>
                      {title}
                    </p>
                    <p className="text-muted-foreground">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="/why-attend"
              className="group mt-8 inline-flex items-center gap-2 self-start rounded-lg px-6 py-3 text-base font-black uppercase tracking-wide text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: NAVY, fontFamily: FONT }}
            >
              Why Attend MADE HERE
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </a>

            {/* Event Structure */}
            <div className="mt-10">
              <h3
                className="text-xl font-black uppercase mb-4"
                style={{ fontFamily: FONT, color: NAVY }}
              >
                Event Structure & Experience
              </h3>
              <ul className="space-y-2">
                {[
                  "Open Networking & Manufacturing Showcase",
                  "Contract Manufacturing Exhibits",
                  "Panel Discussion with Industry Leaders & World Renown Surgeon",
                  "Ecosystem and Talent Visibility",
                  "Regional Supplier and Capability Discovery",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span style={{ color: ORANGE }} className="shrink-0 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 2025 Recap callout */}
            <a
              href="/2025"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 flex-1 group flex flex-col justify-center rounded-xl p-6 transition-opacity hover:opacity-90"
              style={{ backgroundColor: ORANGE }}
            >
              <p
                className="text-xs font-bold uppercase tracking-widest mb-1 text-white/90"
                style={{ fontFamily: FONT }}
              >
                Missed Last Year?
              </p>
              <p
                className="text-2xl sm:text-3xl font-black uppercase text-white leading-tight mb-2"
                style={{ fontFamily: FONT }}
              >
                Watch the 2025 Recap
              </p>
              <p className="text-white/90 text-sm leading-relaxed mb-4">
                See last year&apos;s showcase, the participating companies, and
                video highlights from the event.
              </p>
              <span
                className="inline-flex items-center gap-2 text-white font-black uppercase text-sm tracking-wide"
                style={{ fontFamily: FONT }}
              >
                View 2025 Showcase
                <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
              </span>
            </a>
          </div>

          {/* Right: About */}
          <div className="flex flex-col">
            <p
              className="text-3xl sm:text-4xl font-black uppercase leading-tight mb-6"
              style={{ fontFamily: FONT, color: NAVY }}
            >
              Connect.<br />Collaborate.<br />
              <span style={{ color: ORANGE }}>Create What's Next.</span>
            </p>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                MADE HERE 2026 is a regional orthopedic manufacturing showcase bringing together the
                Midwest's strongest orthopedic ecosystem with OEMs from across the country. Hosted by{" "}
                <strong style={{ color: NAVY }}>KEDCO</strong>,{" "}
                <strong style={{ color: NAVY }}>OrthoWorx</strong>, and{" "}
                <strong style={{ color: NAVY }}>Priority Medical</strong>, this one-night showcase highlights
                the depth, diversity, and technical excellence of orthopedic manufacturing while
                celebrating that the epicenter of the industry remains Kosciusko County, Warsaw,
                Indiana: <strong style={{ color: ORANGE }}>The Orthopedic Capital of the World®</strong>.
              </p>
              <p>
                Building on the success of last year's inaugural MADE HERE, the 2026 showcase expands the lens
                beyond county lines to emphasize the Midwest orthopedic manufacturing ecosystem,
                reinforcing why this region continues to set the global standard for orthopedic
                innovation, production, and scale.
              </p>
              <p>
                Whether you're seeking a strategic supplier, a technical partner, or a glimpse into
                the future of orthopedic manufacturing, MADE HERE is where it begins.
              </p>
            </div>

            {/* 2026 Technical Focus. Grows to match the Why Attend column on desktop. */}
            <div
              className="mt-8 flex flex-1 flex-col justify-center rounded-xl p-6"
              style={{ backgroundColor: NAVY }}
            >
              <p
                className="text-xs font-bold uppercase tracking-widest mb-1"
                style={{ color: ORANGE, fontFamily: FONT }}
              >
                2026 Technical Focus
              </p>
              <p
                className="text-xl font-black uppercase text-white mb-3"
                style={{ fontFamily: FONT }}
              >
                Advanced Axis CNC Milling
              </p>
              <p className="text-white/80 text-sm leading-relaxed">
                Demonstrating how multi-axis precision machining enables complex geometries, tighter
                tolerances, improved throughput, and next-generation orthopedic solutions — from
                implants to instrumentation and enabling technologies.
              </p>
            </div>
          </div>
        </div>

        {/* Last year's story. Wording from Matt Deuel's Why Attend copy, approved 11/10/2026. */}
        <a
          href="/why-attend"
          className="group mt-14 flex flex-col gap-6 rounded-xl p-6 sm:p-9 md:flex-row md:items-center md:gap-10 transition-shadow hover:shadow-md"
          style={{
            backgroundColor: "oklch(0.975 0.004 264)",
            border: "1px solid oklch(0.9 0 0)",
            borderLeft: `5px solid ${ORANGE}`,
          }}
        >
          <div className="md:flex-1">
            <p
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: ORANGE, fontFamily: FONT }}
            >
              Last Year at MADE HERE
            </p>
            <p
              className="text-2xl sm:text-4xl font-black uppercase leading-tight"
              style={{ fontFamily: FONT, color: NAVY }}
            >
              &ldquo;We feel like you made this event for us.&rdquo;
            </p>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              One visiting OEM at last year&apos;s inaugural event, which brought together
              approximately 300 industry professionals.
            </p>
          </div>
          <span
            className="inline-flex items-center gap-2 self-start md:self-center whitespace-nowrap text-sm sm:text-base font-black uppercase tracking-wide"
            style={{ fontFamily: FONT, color: NAVY }}
          >
            See Why to Attend
            <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1" style={{ color: ORANGE }}>→</span>
          </span>
        </a>

        {/* Banner */}
        <div
          className="mt-6 rounded-xl px-8 py-5 text-center"
          style={{ backgroundColor: NAVY }}
        >
          <p
            className="text-white text-lg sm:text-2xl font-black uppercase tracking-wide sm:tracking-widest"
            style={{ fontFamily: FONT }}
          >
            The <span style={{ color: ORANGE }}>Orthopedic</span> Capital of the World®
          </p>
        </div>
      </section>

      {/* ── Showcasing Companies ── */}
      <ShowcasingCompaniesSection />

      {/* ── Program & Speakers ── */}
      <SpeakersSection />

      {/* ── Sponsorship ── */}
      <SponsorTiers />

      {/* ── Divider ── */}
      <div className="max-w-5xl mx-auto px-6">
        <hr style={{ borderColor: "oklch(0.88 0 0)" }} />
      </div>

      {/* ── Agenda ── */}
      <section id="agenda" className="py-16 sm:py-24 px-6 scroll-mt-8" style={{ backgroundColor: NAVY }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="text-sm font-bold uppercase tracking-widest mb-2"
              style={{ color: ORANGE, fontFamily: FONT }}
            >
              Schedule of Events
            </p>
            <h2
              className="text-4xl sm:text-6xl font-black uppercase text-white"
              style={{ fontFamily: FONT, letterSpacing: "0.02em" }}
            >
              Agenda
            </h2>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {[
              {
                time: "3:00 – 5:30 p.m.",
                label: "Networking Event",
                details: [
                  "Connect with orthopedic manufacturers, suppliers, and industry leaders.",
                  "Explore new relationships and business opportunities.",
                ],
              },
              {
                time: "5:45 p.m.",
                label: "Program, Dinner & Distinguished Panel",
                details: [
                  "Enjoy dinner and hear from Enovis leaders Matthew Hunley, Louie Vogt, and Ann Vu, in a panel moderated by Dr. Mark A. Klaassen.",
                  "Gain insights into industry trends, challenges, and opportunities.",
                ],
              },
              {
                time: "7:30 p.m.",
                label: "Showcase",
                details: [
                  "See participating manufacturers demonstrate their capabilities and expertise.",
                  "Discover the innovation, technology, and craftsmanship behind orthopedic manufacturing.",
                ],
              },
              {
                time: "8:40 p.m.",
                label: "Close",
                details: ["Closing remarks and event wrap-up."],
              },
              {
                time: "9:00 p.m.",
                label: "After-party at Anthology Whiskey Room",
                details: [
                  "Keep the conversations going in a relaxed setting with fellow attendees and industry partners.",
                  "Included with registration, featuring admission and a complimentary drink.",
                ],
              },
            ].map(({ time, label, details }) => (
              <div
                key={time}
                className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-7 rounded-xl px-5 sm:px-7 py-4 sm:py-5 transition-colors hover:bg-white/10"
                style={{
                  backgroundColor: "rgba(255,255,255,0.05)",
                  borderLeft: `5px solid ${ORANGE}`,
                }}
              >
                <span
                  className="text-2xl sm:text-3xl font-black shrink-0 sm:w-52 whitespace-nowrap"
                  style={{ color: ORANGE, fontFamily: FONT }}
                >
                  {time}
                </span>
                <div className="min-w-0">
                  <p
                    className="text-lg sm:text-2xl font-bold uppercase text-white leading-tight"
                    style={{ fontFamily: FONT }}
                  >
                    {label}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {details.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm sm:text-base text-white/75 leading-snug">
                        <span aria-hidden="true" className="shrink-0 mt-[0.45em] size-1.5 rounded-full" style={{ backgroundColor: ORANGE }} />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm sm:text-base text-white/70">
            General admission includes the full program, dinner buffet, and after-party.{" "}
            <a
              href="https://www.zeffy.com/en-US/ticketing/made-here-manufacturing-showcase-2026-draft"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline underline-offset-4 hover:opacity-80"
              style={{ color: ORANGE }}
            >
              Purchase tickets
            </a>
          </p>
        </div>
      </section>

      {/* ── Hosted By ── */}
      <section className="py-12 px-6 text-center border-t" style={{ borderColor: "oklch(0.88 0 0)" }}>
        <p
          className="text-sm font-bold uppercase tracking-widest mb-6"
          style={{ color: "oklch(0.55 0.02 264)", fontFamily: FONT }}
        >
          Hosted By
        </p>
        <div className="flex flex-col xl:flex-row items-center justify-center gap-8 xl:gap-12">
          <Image
            src="/kedco-horizontal-logo.png"
            alt="KEDCO – Kosciusko Economic Development Corporation"
            width={1500}
            height={310}
            className="w-60 h-auto object-contain"
          />
          <span className="hidden xl:inline text-muted-foreground text-2xl">|</span>
          <Image
            src="/orthoworx-logo.png"
            alt="OrthoWorx"
            width={200}
            height={80}
            className="w-72 h-auto object-contain"
          />
          <span className="hidden xl:inline text-muted-foreground text-2xl">|</span>
          <Image
            src="/priority-medical-logo.png"
            alt="Priority Medical – First Things First"
            width={1200}
            height={150}
            className="w-72 h-auto object-contain"
          />
        </div>
        <p
          className="text-sm font-bold uppercase tracking-widest mt-12 mb-10"
          style={{ color: "oklch(0.55 0.02 264)", fontFamily: FONT }}
        >
          Sponsored By
        </p>
        <div className="flex flex-col gap-14 max-w-5xl mx-auto">
          {sponsorTiers.map((tier) => (
            <div
              key={tier.label}
              className={tier.divider ? "pt-14 border-t" : undefined}
              style={tier.divider ? { borderColor: "oklch(0.9 0 0)" } : undefined}
            >
              <p
                className={`font-bold uppercase tracking-[0.2em] mb-6 ${tier.prominent ? "text-sm" : "text-xs"}`}
                style={{ color: tier.prominent ? NAVY : "oklch(0.45 0.02 264)", fontFamily: FONT }}
              >
                {tier.label}
              </p>
              <div
                className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8 px-4 mx-auto"
                style={tier.rowMaxWidth ? { maxWidth: tier.rowMaxWidth } : undefined}
              >
                {tier.sponsors.map((sp) =>
                  sp.src ? (
                    <Image
                      key={sp.name}
                      src={sp.src}
                      alt={sp.alt ?? sp.name}
                      width={sp.width}
                      height={sp.height}
                      className="h-auto max-w-full object-contain"
                      style={{ width: logoWidth(sp, tier) }}
                    />
                  ) : (
                    <span
                      key={sp.name}
                      className="text-2xl font-bold tracking-tight"
                      style={{ color: NAVY, fontFamily: FONT }}
                    >
                      {sp.name}
                    </span>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
