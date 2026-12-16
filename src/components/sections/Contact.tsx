import { hasUrl } from "@/lib/projects";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { DrawRule } from "@/components/ui/DrawRule";
import { Illustration } from "@/components/ui/Illustration";

export function Contact() {
  return (
    <section id="contact" className="section-block bg-paper" aria-labelledby="contact-title">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal y={20}>
          <div className="grid gap-10 border border-ink p-6 md:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="page-mark">09 / Back cover</p>
                  <h2 id="contact-title" className="mega mt-4 text-6xl md:text-8xl">
                    Let&apos;s
                    <span className="block font-serif italic normal-case tracking-normal text-[0.42em] leading-tight text-ink-soft">work together</span>
                  </h2>
                </div>
                <Illustration name="mail" className="hidden w-24 shrink-0 opacity-70 sm:block md:w-28" />
              </div>
              <DrawRule className="mt-6 max-w-[160px] bg-ink/35" delay={0.1} />
              <p className="mt-8 max-w-md font-serif text-2xl leading-relaxed text-ink-soft">
                If you are hiring for a first internship in IT support or infrastructure, I would be glad to hear from you.
              </p>
              <div className="mt-10">
                <a
                  href={`mailto:${profile.email}`}
                  className="lift-btn inline-flex min-h-11 items-center border border-ink bg-ink px-6 py-3 text-[0.68rem] font-semibold tracking-[0.2em] text-paper uppercase"
                >
                  Email me
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-ink/20 lg:pl-10">
              <dl className="grid gap-6 sm:grid-cols-2">
                <div className="border-t border-ink/20 pt-4">
                  <dt className="kicker text-ink-soft">Email</dt>
                  <dd className="mt-2 text-sm break-all"><a className="line-link" href={`mailto:${profile.email}`}>{profile.email}</a></dd>
                </div>
                <div className="border-t border-ink/20 pt-4">
                  <dt className="kicker text-ink-soft">Phone</dt>
                  <dd className="mt-2 text-sm"><a className="line-link" href={`tel:${profile.phone}`}>{profile.phone}</a></dd>
                </div>
                <div className="border-t border-ink/20 pt-4">
                  <dt className="kicker text-ink-soft">LinkedIn</dt>
                  <dd className="mt-2 text-sm"><a className="line-link" href={profile.linkedinUrl} target="_blank" rel="noreferrer">{profile.linkedinLabel}</a></dd>
                </div>
                <div className="border-t border-ink/20 pt-4">
                  <dt className="kicker text-ink-soft">Location</dt>
                  <dd className="mt-2 text-sm">{profile.location}</dd>
                </div>
                {hasUrl(profile.githubUrl) ? (
                  <div className="border-t border-ink/20 pt-4">
                    <dt className="kicker text-ink-soft">GitHub</dt>
                    <dd className="mt-2 text-sm">
                      <a className="line-link" href={profile.githubUrl} target="_blank" rel="noreferrer">{profile.githubLabel || profile.githubUrl}</a>
                    </dd>
                  </div>
                ) : null}
                <div className="border-t border-ink/20 pt-4">
                  <dt className="kicker text-ink-soft">CV</dt>
                  <dd className="mt-2 text-sm"><a className="line-link" href={profile.cvPath} download>Download PDF</a></dd>
                </div>
              </dl>
              <p className="mt-10 font-note text-5xl text-ink-soft">Syifa Alfi Zahrah</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
