import { MediaImage } from "@/components/media-image";
import { pageTitle, seo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/cta-band";
import { PageHero, PageShell } from "@/components/page-shell";
import { TrademarkText } from "@/components/trademark";
import { TiltCard } from "@/components/tilt-card";
import { aboutBannerSlot } from "@/content/site-slots";
import { brand, process } from "@/data/site";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    seo({
      title: pageTitle("About"),
      description:
        "Owner-operated, FAA Part 107 commercial drone work serving New Jersey, New York, and the Northeast. The flight is only one part of the work.",
      path: "/about",
    }),
});

function AboutPage() {
  return (
    <PageShell tone="light">
      <PageHero
        eyebrow="Owner-operated"
        title="The flight is only one part of the work."
        lead={
          <>
            <TrademarkText text={brand.tagline} />
            {`. ${brand.name} plans the capture, screens the operating environment, and organizes media around a real decision, not just a flight.`}
          </>
        }
      />

      <section className="site-container grid items-start gap-10 pb-16 md:grid-cols-2">
        <div>
          <MediaImage
            src="/brand/logo-lockup.webp"
            alt={`${brand.name}, ${brand.tagline}`}
            className="mb-8 max-w-[16rem]"
          />
          <h2 className="text-[clamp(1.7rem,3vw,2.6rem)]">
            Aerial work with a purpose behind every flight.
          </h2>
          <p className="mt-4 text-ink-muted">
            Kevin Baron runs Baron Aerial Media, an owner-operated commercial drone practice serving
            New Jersey, New York, and the Northeast. He is FAA Part 107 certified. Every project
            starts with the outcome: a listing that sells, a site that's documented, an asset that's
            inspected without putting a crew on a roof.
          </p>
          <p className="mt-4 text-ink-muted">
            From there the flight is planned, airspace is screened (LAANC, TFRs, and local permits),
            media is captured and processed, and the packet is handed off the way you work. Visible
            conditions are documented. Engineering condition is not certified, and a requested date
            is planning input, not a flight commitment, until airspace, access, and weather clear.
            If your site needs an FAA waiver or airspace authorization, the request goes in before flight day.
          </p>
          <Button asChild className="mt-8">
            <Link to="/contact">Get a Quote</Link>
          </Button>
        </div>
        <TiltCard max={5}>
          <MediaImage
            slot={aboutBannerSlot()}
            src="/media/about-panorama.webp"
            alt="Coastal aerial with marina slips, a pier, and high-rises"
            className="media-frame min-h-[22rem] w-full rounded-lg object-cover md:min-h-[32rem]"
          />
        </TiltCard>
      </section>

      <div className="site-container grid gap-3 pb-16 sm:grid-cols-3">
        {[
          ["107", "Part 107 Remote Pilot"],
          ["EWR", "Newark Class B screened"],
          ["E2E", "Brief → Deliver"],
        ].map(([k, v]) => (
          <div
            key={k}
            className="rounded-lg bg-fg px-5 py-6 shadow-[0_0_0_1px_var(--color-paper-line)]"
          >
            <p className="font-display text-3xl text-ink-text">{k}</p>
            <p className="mt-1 font-display text-xs tracking-[0.12em] text-green-deep uppercase">
              {v}
            </p>
          </div>
        ))}
      </div>

      <section className="site-container py-16 md:py-24">
        <p className="eyebrow">How a job runs</p>
        <h2 className="mt-2 mb-10 text-[clamp(1.7rem,3vw,2.6rem)]">Six stages, every mission.</h2>
        <ol className="grid gap-6 md:grid-cols-2">
          {process.map((s) => (
            <li
              key={s.n}
              className="rounded-lg bg-fg p-6 shadow-[0_0_0_1px_var(--color-paper-line)]"
            >
              <p className="font-display text-sm text-green-deep">{s.n}</p>
              <h3 className="mt-1 text-xl">{s.title}</h3>
              <p className="mt-2 text-ink-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <CtaBand />
    </PageShell>
  );
}
