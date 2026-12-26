import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Layers,
  Sparkles,
  User,
} from "lucide-react";
import { AboutHeroArt } from "@/components/about/AboutHeroArt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Discover Jordan — a university Multimedia project created by a team of four students to showcase Jordan's iconic heritage and landscapes.",
};

const PROJECT_PILLARS = [
  {
    icon: Layers,
    title: "Rich Multimedia",
    description:
      "Combines curated photography, 360° panoramas, custom SVG scenery, and interactive visuals for an engaging digital journey.",
  },
  {
    icon: Compass,
    title: "Eight Iconic Landmarks",
    description:
      "Highlights Jordan's diverse heritage — from Petra and Jerash to the Dead Sea, Ajloun, and Wadi Rum.",
  },
  {
    icon: Sparkles,
    title: "Day & Night Atmosphere",
    description:
      "Reflects Jordan's natural contrast between warm sunlit sandstone by day and starlit desert skies by night.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* ---- 1. Cartoon Jordan Panorama Hero Section (Pure SVG + CSS) --- */}
      <section
        aria-labelledby="about-hero-title"
        className="relative isolate flex min-h-[380px] items-center overflow-hidden border-b border-border sm:min-h-[430px] lg:min-h-[460px]"
      >
        <AboutHeroArt />

        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8">
          <h1
            id="about-hero-title"
            className="page-hero-enter font-display text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl"
            style={{ "--enter-delay": "0ms" } as React.CSSProperties}
          >
            About Discover Jordan
          </h1>

          <p
            className="page-hero-enter mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ "--enter-delay": "120ms" } as React.CSSProperties}
          >
            An interactive digital showcase celebrating Jordan&apos;s timeless
            history, vibrant culture, and breathtaking natural landscapes.
          </p>
        </div>
      </section>

      {/* ---- 2 & 3. About Our Project & Our Mission --------------------- */}
      <section
        aria-labelledby="project-story-title"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <SectionHeading
          id="project-story-title"
          eyebrow="Our Story & Purpose"
          title="Why We Built Discover Jordan"
          description="Created collaboratively by four university students as part of a Multimedia course to bring Jordan's most treasured destinations to life on the web."
        />

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {/* About Our Project */}
          <article className="flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-soft transition-colors duration-200 hover:border-primary/30 sm:p-8">
            <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              About Our Project
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-text">
              A Multimedia Window into Jordan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              <strong className="font-semibold text-text">
                Discover Jordan
              </strong>{" "}
              is a university multimedia web project developed by a team of four
              students. We designed it to showcase Jordan&apos;s natural beauty,
              deep historical roots, and cultural landmarks through a modern,
              cohesive digital experience.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              By combining vivid photography, concise historical storytelling,
              and custom animated visuals, the website makes exploring Jordan
              both informative and enjoyable across every device.
            </p>
          </article>

          {/* Our Mission */}
          <article className="flex flex-col rounded-2xl border border-border bg-surface p-7 shadow-soft transition-colors duration-200 hover:border-primary/30 sm:p-8">
            <span className="inline-flex w-fit items-center rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
              Our Mission
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-text">
              Inspiring Exploration Through Design
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Our mission is to introduce visitors from around the world to
              Jordan&apos;s eight most iconic destinations through an engaging,
              accessible, and intuitive web experience.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              From the rose-red cliffs of Petra and Roman streets of Jerash to
              the healing waters of the Dead Sea, we aim to present each
              destination with visual warmth, clarity, and cultural respect.
            </p>
          </article>
        </div>

        {/* Concise Multimedia Highlights */}
        <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-6">
          {PROJECT_PILLARS.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="rounded-2xl border border-border bg-surface/60 p-6 transition-colors duration-200 hover:border-primary/30"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-text">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---- 4. Meet Our Team (2x2 Grid) -------------------------------- */}
      <section
        id="team"
        aria-labelledby="team-title"
        className="border-t border-border bg-surface/50"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            id="team-title"
            eyebrow="Our Team"
            title="Meet the Four Students Behind the Project"
            description="A collaborative team of four students combining frontend engineering, visual design, multimedia curation, and cultural research."
          />

          <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-7 sm:grid-cols-2 lg:gap-8">
            {teamMembers.map((member, index) => {
              const isHighlightedMember = member.id === "member-1";
              return (
                <li
                  key={member.id}
                  className={`group relative flex flex-col items-center overflow-hidden rounded-2xl p-7 text-center transition-colors duration-200 ${
                    isHighlightedMember
                      ? "royal-gold-card"
                      : "border border-border bg-surface shadow-soft hover:border-primary/35"
                  }`}
                >
                  {/* Realistic subtle golden gloss sweep & micro lens-flare glints (Yousef Al Hammad only) */}
                  {isHighlightedMember && (
                    <>
                      <span
                        aria-hidden="true"
                        className="royal-card-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/2"
                      />
                      <svg
                        viewBox="0 0 360 360"
                        preserveAspectRatio="xMidYMid slice"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <defs>
                          <radialGradient
                            id="gold-glint-halo"
                            cx="50%"
                            cy="50%"
                            r="50%"
                          >
                            <stop
                              offset="0%"
                              stopColor="#fffdf0"
                              stopOpacity="0.9"
                            />
                            <stop
                              offset="40%"
                              stopColor="#ffd966"
                              stopOpacity="0.4"
                            />
                            <stop
                              offset="100%"
                              stopColor="#f5b92a"
                              stopOpacity="0"
                            />
                          </radialGradient>
                        </defs>
                        {[
                          { x: 32, y: 30, s: 0.82, dur: "4.6s", d: "0.2s" },
                          { x: 326, y: 38, s: 0.9, dur: "5.2s", d: "1.6s" },
                          { x: 222, y: 58, s: 0.65, dur: "4.2s", d: "2.9s" },
                          { x: 138, y: 108, s: 0.58, dur: "4.8s", d: "0.9s" },
                          { x: 332, y: 322, s: 0.78, dur: "5.0s", d: "2.3s" },
                          { x: 30, y: 318, s: 0.68, dur: "4.4s", d: "3.5s" },
                        ].map((sp, i) => (
                          <g
                            key={i}
                            transform={`translate(${sp.x}, ${sp.y}) scale(${sp.s})`}
                          >
                            <g
                              className="royal-card-sparkle"
                              style={
                                {
                                  "--sp-dur": sp.dur,
                                  "--sp-delay": sp.d,
                                } as React.CSSProperties
                              }
                            >
                              {/* Soft warm pinpoint glow */}
                              <circle
                                cx="0"
                                cy="0"
                                r="5.5"
                                fill="url(#gold-glint-halo)"
                              />
                              {/* Fine secondary diagonal flare */}
                              <path
                                d="M0 -4 Q0.28 -0.28 4 0 Q0.28 0.28 0 4 Q-0.28 0.28 -4 0 Q-0.28 -0.28 0 -4 Z"
                                transform="rotate(45)"
                                fill="#ffe580"
                                opacity="0.55"
                              />
                              {/* Razor-fine primary 4-point light glint */}
                              <path
                                d="M0 -8.5 Q0.38 -0.38 8.5 0 Q0.38 0.38 0 8.5 Q-0.38 0.38 -8.5 0 Q-0.38 -0.38 0 -8.5 Z"
                                fill="#fffbe6"
                              />
                              {/* Crisp white-hot pinpoint center */}
                              <circle cx="0" cy="0" r="1.15" fill="#ffffff" />
                            </g>
                          </g>
                        ))}
                      </svg>
                    </>
                  )}
                  {/* Profile Image Placeholder */}
                  <div
                    className={`relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full transition-colors duration-200 ${
                      isHighlightedMember
                        ? "royal-gold-ring"
                        : "border-2 border-border bg-gradient-to-br from-primary/15 via-background to-secondary/15 group-hover:border-primary/40"
                    }`}
                  >
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    ) : isHighlightedMember ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-8 w-8 drop-shadow-[0_1px_6px_rgba(245,184,40,0.55)]"
                      >
                        <defs>
                          <linearGradient
                            id="royal-user-gold"
                            gradientUnits="userSpaceOnUse"
                            spreadMethod="repeat"
                            x1="0"
                            y1="0"
                            x2="48"
                            y2="0"
                          >
                            <stop offset="0%" stopColor="#9b5d09" />
                            <stop offset="25%" stopColor="#e8a822" />
                            <stop offset="50%" stopColor="#fff7cc" />
                            <stop offset="75%" stopColor="#e8a822" />
                            <stop offset="100%" stopColor="#9b5d09" />
                            <animateTransform
                              attributeName="gradientTransform"
                              type="translate"
                              from="0 0"
                              to="48 0"
                              dur="4s"
                              repeatCount="indefinite"
                            />
                          </linearGradient>
                        </defs>
                        <path
                          d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
                          stroke="url(#royal-user-gold)"
                        />
                        <circle
                          cx="12"
                          cy="7"
                          r="4"
                          stroke="url(#royal-user-gold)"
                        />
                      </svg>
                    ) : (
                      <User
                        className="h-8 w-8 text-primary/75 transition-colors duration-200 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Role Badge */}
                  <span
                    className={`mt-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                      isHighlightedMember
                        ? "border border-[#e5ad2d]/45 bg-[#f5be2c]/15"
                        : "bg-secondary/10 text-secondary"
                    }`}
                  >
                    {isHighlightedMember ? (
                      <span className="royal-gold-text">{member.role}</span>
                    ) : (
                      member.role
                    )}
                  </span>

                  {/* Name */}
                  <h3
                    className={`mt-3 font-display text-xl font-bold transition-colors duration-200 ${
                      isHighlightedMember
                        ? "royal-gold-text"
                        : "text-text group-hover:text-primary"
                    }`}
                  >
                    {member.name}
                  </h3>

                  {/* Contribution */}
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isHighlightedMember
                        ? "royal-gold-text font-medium"
                        : "text-muted"
                    }`}
                  >
                    {member.contribution}
                  </p>

                  <span
                    className={`mt-auto pt-4 text-xs uppercase tracking-widest ${
                      isHighlightedMember
                        ? "royal-gold-text font-semibold"
                        : "font-medium text-muted/70"
                    }`}
                  >
                    Member 0{index + 1}
                  </span>
                </li>
              );
            })}
          </ul>

          {/* Subtle CTA back to Destinations */}
          <div className="mt-14 flex justify-center">
            <Link
              href="/#destinations"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-colors duration-200 hover:bg-primary/90"
            >
              Explore Jordan&apos;s Destinations
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
