import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Award, Users, Clock, Factory, FileCheck, Wrench } from "lucide-react";
import { Layout } from "@/components/roar/Layout";
import { PageHero } from "@/components/roar/PageHero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/roar/Reveal";
import about4 from "@/assets/about-4.jpg";
import about1 from "@/assets/about-1.jpg";

const values = [
  { Icon: ShieldCheck, title: "No Shortcuts", desc: "Every system is supplied, installed, tested, and maintained the right way — no compromise on standards." },
  { Icon: Award, title: "Certified Equipment", desc: "ISI-marked products from manufacturers we personally vet, meeting BIS and NBC compliance." },
  { Icon: Users, title: "Honest Guidance", desc: "We simplify fire safety compliance for our clients — clearer, simpler, and more dependable." },
  { Icon: Clock, title: "Long-Term Support", desc: "From first installation to annual AMC — we stay with you for the life of your system." },
];

const milestones = [
  {
    year: "2013",
    Icon: ShieldCheck,
    title: "Where It All Began",
    desc: "Started as a fire and safety service company in Gujarat — focused on supplying, installing, testing, and maintaining firefighting systems the right way.",
  },
  {
    year: "2017",
    Icon: FileCheck,
    title: "Private Limited & NOC Consultancy",
    desc: "Formalized as a Private Limited company and extended services to include Fire NOC Consultancy, helping factories, commercial complexes, and residential projects navigate compliance.",
  },
  {
    year: "2019",
    Icon: Factory,
    title: "Started Manufacturing",
    desc: "Began manufacturing our own range — FRP Fire Hose Boxes, Fire Extinguisher Boxes, SCBA Boxes, Trolleys, and accessories — built by people who know exactly what quality should look like.",
  },
  {
    year: "Today",
    Icon: Wrench,
    title: "Full-Service Fire Safety",
    desc: "Fire Extinguishers, Hydrant Systems, Conventional and Addressable Alarm Systems — from the first installation to long-term AMC across industries of all sizes.",
  },
];

const About = () => (
  <Layout>
    <PageHero
      eyebrow="About Us"
      title="Built On Trust."
      highlight="Driven By Safety."
      subtitle="Since 2013, we have been in the business of keeping people safe — no shortcuts, no compromise."
      breadcrumb={[{ label: "Home", to: "/" }, { label: "About" }]}
    />

    {/* Our Story */}
    <section className="bg-background py-20">
      <div className="container-roar grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="label-eyebrow">Our Story</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] text-foreground md:text-6xl">
            12+ Years Of<br />Quiet Vigilance.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-[1.8] text-muted-foreground">
            <p>
              We started as a fire and safety service company in Gujarat, focused on what matters most — making sure firefighting systems are supplied, installed, tested, and maintained the right way.
            </p>
            <p>
              Over the years, that founding commitment has shaped everything we have grown into. We work with clients across industries, and we take every project seriously, regardless of its size.
            </p>
            <p>
              We are proud of the trust our clients place in us. And we understand that in this field, trust is earned through consistency, honesty, and showing up when it matters most.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative">
            <img src={about4} alt="Roar safety team" loading="lazy" className="h-[480px] w-full rounded-lg object-cover" />
            <div className="absolute -bottom-6 -left-6 rounded-lg border border-border bg-surface-elevated p-6 shadow-red">
              <p className="font-display text-5xl text-primary">2013</p>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">Year Founded</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    {/* Milestones */}
    <section className="bg-surface-elevated py-20">
      <div className="container-roar">
        <Reveal className="text-center">
          <p className="label-eyebrow">Our Journey</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-6xl">How We Got Here</h2>
        </Reveal>
        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map(({ year, Icon, title, desc }) => (
            <StaggerItem key={year}>
              <div className="h-full rounded-lg border border-border bg-background p-7 transition-all hover:border-primary/40 hover:shadow-red">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-display text-3xl text-primary">{year}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>

    {/* Values */}
    <section className="bg-background py-20">
      <div className="container-roar">
        <Reveal className="text-center">
          <p className="label-eyebrow">What We Stand For</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-6xl">Our Values</h2>
        </Reveal>
        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ Icon, title, desc }) => (
            <StaggerItem key={title}>
              <div className="h-full rounded-lg border border-border bg-surface-elevated p-7 transition-all hover:border-primary/40 hover:shadow-red">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>

    {/* Mission strip */}
    <section className="bg-surface-elevated py-20">
      <div className="container-roar grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <img src={about1} alt="Technician installing fire extinguisher" loading="lazy" className="h-[420px] w-full rounded-lg object-cover" />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="label-eyebrow">Our Mission</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] text-foreground md:text-6xl">
            Make Safety<br />Effortless.
          </h2>
          <p className="mt-6 text-base leading-[1.8] text-muted-foreground">
            For many of our clients — whether running a factory, managing a commercial complex, or developing a residential project — navigating fire safety compliance can be overwhelming. We stepped in to make that process simpler, clearer, and more dependable.
          </p>
          <Link
            to="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-button transition-all hover:scale-[1.02] hover:shadow-red-strong"
          >
            Talk To An Expert
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  </Layout>
);

export default About;



