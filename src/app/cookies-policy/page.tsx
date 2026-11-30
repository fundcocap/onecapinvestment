import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Cookies Policy",
  description:
    "How OneCap Investment Limited uses cookies on onecapinvestment.ng, and how to accept or reject them.",
};

export default function CookiesPolicy() {
  return (
    <>
      <PageHero breadcrumb="Legal" title="Cookies Policy" />

      <section className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
        <div className="space-y-10 text-text-secondary leading-relaxed">
          <div>
            <h2 className="text-lg font-semibold text-brand mb-2">
              Our use of cookies
            </h2>
            <p>
              onecapinvestment.ng does not currently use any tracking,
              advertising, or analytics cookies. We do not run third-party
              tracking scripts, and we do not sell or share visitor data with
              advertisers.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-brand mb-2">
              The cookie banner
            </h2>
            <p>
              When you visit this site, a banner lets you accept or reject
              cookies. Your choice is stored in your browser so that the
              banner does not appear again on repeat visits. This is a
              standard notice shown for transparency, consistent with how the
              site may evolve in future — it does not currently change what
              information is collected about you.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-brand mb-2">
              Possible future use
            </h2>
            <p>
              If we introduce functional cookies in future — for example, to
              remember a display preference or improve site performance — we
              will update this policy to describe them honestly, rather than
              introducing tracking or advertising cookies without notice.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-brand mb-2">
              Questions
            </h2>
            <p>
              If you have questions about this policy, contact us at{" "}
              <a
                href="mailto:info@onecapinvestment.ng"
                className="font-semibold text-brand hover:underline"
              >
                info@onecapinvestment.ng
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
