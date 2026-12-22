import { MediaImage } from "@/components/media-image";
import { pageTitle, seo } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/cta-band";
import { PageHero, PageShell } from "@/components/page-shell";
import { PreflightSection } from "@/components/preflight-section";
import { ProcessStrip } from "@/components/process-strip";
import { Reveal } from "@/components/reveal";
import { trustNightSlot } from "@/content/site-slots";
import { disclaimer, trustChecks } from "@/data/site";

export const Route = createFileRoute("/trust")({
  component: TrustPage,
  head: () =>
    seo({
      title: pageTitle("Trust + Safety"),
      description:
        "Preflight planning at Baron Aerial Media: LAANC authorization around EWR, TFR and NOTAM checks, and site and weather screening.",
      path: "/trust",
    }),
});

function TrustPage() {
  return (
    <PageShell tone="light">
      <PageHero
        eyebrow="Trust, Safety + Compliance"
        title="Clear status before, during, and after the flight."
        lead="A requested date is planning input. Weather, access, National Security Events, people on the ground, and airspace authorization can still change what is operationally possible."
      />

      <ProcessStrip tone="light" />
      <PreflightSection tone="light" />

      <section className="site-container grid items-start gap-10 py-16 md:grid-cols-2 md:py-24">
        <Reveal>
          <div className="media-frame min-h-[22rem] overflow-hidden rounded-lg md:min-h-[28rem]">
            <MediaImage
              slot={trustNightSlot()}
              src="/media/featured-night.webp"
              alt="Lit parking lot, cars, and neighborhood streets after dark"
              className="ken-burns"
            />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="eyebrow">Operating discipline</p>
          <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.6rem)]">
            What gets reviewed before a flight is committed.
          </h2>
          <ul className="mt-6 grid gap-3">
            {trustChecks.map((item) => (
              <li
                key={item}
                className="border-b border-paper-line pb-3 font-display text-ink-text last:border-0"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-ink-muted">
            Baron Aerial Media is owner-operated and serves New Jersey, New York, and the Northeast.
            Kevin M. Baron is an FAA Part 107 certified remote pilot and supervises every flight.
            Flights go only when the environment, authorization, and requested deliverables line up.
          </p>
          <p className="mt-4 text-ink-muted">
            If a mission is not approved automatically, an FAA waiver or airspace authorization can
            be requested, and local, state, and federal authorities are coordinated with before
            flight day. Approval is never promised. Flights follow FAA Part 107 and the
            authorizations issued for the site. Authorizations that need full FAA approval can take
            many weeks. Some of those missions may need special equipment at additional cost. State
            and local approvals may need extra permitting and cost, depending on the location and
            the authorizations required.
          </p>
          <p className="mt-4 text-ink-muted">
            {disclaimer} Visual documentation is not an engineering inspection, survey plat, or
            condition certification unless a written scope says otherwise.
          </p>
          <Button asChild className="mt-8">
            <Link to="/contact">Get a Quote</Link>
          </Button>
        </Reveal>
      </section>
      <CtaBand />
    </PageShell>
  );
}
