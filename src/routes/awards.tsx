import { createFileRoute } from "@tanstack/react-router";
import { Lightbox, useLightbox } from "@/components/Lightbox";
import { Breadcrumbs, Reveal, SectionHeading } from "@/components/ui-kit";
import engroRecognition from "@/assets/images/awards/engro_cert.jpeg";

const recognitionAlt =
  "Original Engro Polymer & Chemicals appreciation letter addressed to MashaAllah Engineering Enterprises.";

export const Route = createFileRoute("/awards")({
  component: AwardsPage,
  head: () => ({
    meta: [
      { title: "Awards & Recognition | MEEC" },
      {
        name: "description",
        content: "View the original Engro Company recognition document for MashaAllah Engineering Enterprises.",
      },
      { property: "og:title", content: "Awards & Recognition | MEEC" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/awards" },
    ],
    links: [{ rel: "canonical", href: "/awards" }],
  }),
});

function AwardsPage() {
  const lightbox = useLightbox();
  const items = [{ src: engroRecognition, alt: recognitionAlt }];

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border bg-gradient-to-b from-primary-light/40 via-white to-white pt-32 pb-12 lg:pt-38 lg:pb-16">
        <div className="shell">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Awards & Recognition" },
            ]}
          />
          <SectionHeading
            eyebrow="MEEC"
            title="Awards & Recognition"
            align="center"
          />
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="shell max-w-5xl">
          <Reveal>
            <figure className="overflow-hidden rounded-2xl border border-border bg-white p-3 shadow-lift sm:p-5">
              <button
                type="button"
                onClick={() => lightbox.open(0)}
                aria-label="View the original Engro recognition document full size"
                className="block w-full cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <img
                  src={engroRecognition}
                  alt={recognitionAlt}
                  loading="eager"
                  decoding="async"
                  className="mx-auto h-auto max-h-[82vh] w-full object-contain"
                />
              </button>
              <figcaption className="pt-4 text-center text-xs font-bold tracking-widest text-muted-foreground uppercase">
                Click the image to view full size
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <Lightbox
        items={items}
        index={lightbox.index}
        onClose={lightbox.close}
        onIndexChange={lightbox.setIndex}
      />
    </>
  );
}
