import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Zap, Wrench, Phone, Award } from "lucide-react";
import extinguisher from "@/assets/extinguisher.png";
import about1 from "@/assets/about-1.jpg";
import about2 from "@/assets/about-2.jpg";
import about3 from "@/assets/about-3.jpg";
import about4 from "@/assets/about-4.jpg";
import pExt from "@/assets/p-extinguisher.jpg";
import pAlarm from "@/assets/p-alarm.jpg";
import pSprinkler from "@/assets/p-sprinkler.jpg";
import pEmer from "@/assets/p-emergency.jpg";
import pSign from "@/assets/p-signage.jpg";
import pAmc from "@/assets/p-amc.jpg";
import { Layout } from "@/components/roar/Layout";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/roar/Reveal";
import { CountUp } from "@/components/roar/CountUp";

const products = [
  { tag: "Equipment", title: "Fire Extinguishers", desc: "ABC, CO₂, foam & water mist — for every fire class.", img: pExt },
  { tag: "Detection", title: "Fire Alarm Systems", desc: "Addressable & conventional alarm panels with 24/7 monitoring.", img: pAlarm },
  { tag: "Suppression", title: "Sprinkler Systems", desc: "Wet, dry & pre-action sprinklers built to NBC standards.", img: pSprinkler },
  { tag: "Lighting", title: "Emergency Lighting", desc: "Battery-backed exit lights & evacuation guidance.", img: pEmer },
  { tag: "Compliance", title: "Fire Safety Signage", desc: "Photoluminescent signage that meets BIS norms.", img: pSign },
  { tag: "Service", title: "AMC Services", desc: "Annual maintenance contracts to keep gear inspection-ready.", img: pAmc },
];

const reasons = [
  { Icon: Zap, title: "Fast Delivery & Installation", desc: "On-site within 48 hours across the region." },
  { Icon: Award, title: "Certified Equipment", desc: "Every product carries ISI mark and BIS certification." },
  { Icon: Wrench, title: "Annual Maintenance", desc: "Comprehensive AMC contracts for round-the-clock readiness." },
  { Icon: Phone, title: "24/7 Emergency Support", desc: "Real humans, real fast — anytime you need us." },
];

const testimonials = [
  { q: "Roar equipped our entire warehouse within 48 hours. Fast, professional, and fully compliant.", name: "Rahul M.", role: "Warehouse Manager", company: "Logistics" },
  { q: "Their AMC service gives us complete peace of mind. Highly recommended for any commercial space.", name: "Priya S.", role: "Office Admin", company: "Tech Park" },
  { q: "Best fire safety company in the region. Honest pricing, no upselling. Genuinely care about safety.", name: "Kiran D.", role: "Factory Owner", company: "Manufacturing" },
];

const Index = () => (
  <Layout>
    {/* HERO */}
    <section className="relative min-h-screen overflow-hidden noise-overlay">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute right-[5%] top-[10%] h-[600px] w-[600px] rounded-full bg-primary-dim/30 blur-[120px] animate-pulse-glow" />

      <div className="container-roar relative grid min-h-screen items-center gap-12 pb-20 pt-32 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
        {/* Left */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="label-eyebrow"
          >
            Certified Fire Safety Solutions
          </motion.p>

          <h1 className="mt-6 font-display text-[64px] leading-[0.92] text-foreground sm:text-[88px] lg:text-[110px]">
            {["PROTECT", "WHAT", "MATTERS."].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`block ${word === "MATTERS." ? "text-primary" : ""}`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
            className="mt-8 h-[3px] bg-primary"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 max-w-md text-[17px] leading-[1.7] text-muted-foreground"
          >
            Complete fire safety equipment & maintenance services. Built for businesses that can't afford to compromise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-sm bg-primary px-8 py-4 text-[15px] font-semibold text-primary-foreground shadow-button transition-all hover:scale-[1.02] hover:shadow-red-strong"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-sm border border-foreground/80 px-8 py-4 text-[15px] font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
            >
              See Our Products
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] uppercase tracking-[0.12em] text-muted-foreground"
          >
            {["ISO Certified", "10+ Years Experience", "24/7 Emergency Response"].map((t, i) => (
              <span key={t} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {t}
                {i < 2 && <span className="ml-3 hidden h-3 w-px bg-border sm:inline-block" />}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right - Extinguisher */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center"
        >
          <div className="absolute inset-0 m-auto h-[400px] w-[400px] rounded-full bg-primary-dim/40 blur-[100px]" />
          <img
            src={extinguisher}
            alt="Premium ABC fire extinguisher"
            width={832}
            height={1216}
            className="relative z-10 h-auto max-h-[600px] w-auto animate-float drop-shadow-[0_40px_60px_rgba(232,25,26,0.25)]"
          />
        </motion.div>
      </div>
    </section>

    {/* STATS */}
    <section className="relative h-[120px] bg-primary noise-overlay">
      <div className="container-roar grid h-full grid-cols-2 items-center md:grid-cols-4">
        {[
          { num: 500, suffix: "+", label: "Installations Completed" },
          { num: 15, suffix: "+", label: "Years in Business" },
          { num: 100, suffix: "%", label: "Certified Equipment" },
          { num: 24, suffix: "/7", label: "Emergency Support" },
        ].map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col items-center justify-center py-4 text-center text-primary-foreground ${
              i > 0 ? "md:border-l md:border-white/20" : ""
            }`}
          >
            <span className="font-display text-4xl">
              <CountUp end={s.num} suffix={s.suffix} />
            </span>
            <span className="mt-1 text-[11px] uppercase tracking-[0.12em] opacity-80">{s.label}</span>
          </div>
        ))}
      </div>
    </section>

    {/* ABOUT STRIP */}
    <section className="bg-surface-elevated py-24">
      <div className="container-roar grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <p className="label-eyebrow">Who We Are</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] text-foreground md:text-6xl">
            Your Trusted Local<br />Fire Safety Partner
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Roar Fire Safety has been protecting businesses and properties across the region with certified, reliable fire safety equipment and expert installation services. We're a locally rooted company committed to your safety — every time.
          </p>
          <Link
            to="/about"
            className="group mt-8 inline-flex items-center gap-2 rounded-sm border border-foreground/80 px-7 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
          >
            About Us
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <StaggerGroup className="grid grid-cols-2 gap-4">
          {[about1, about2, about3, about4].map((src, i) => (
            <StaggerItem key={i} className={`relative overflow-hidden rounded-md ${i === 1 ? "row-span-2" : ""}`}>
              <img
                src={src}
                alt="Roar fire safety installation"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              {i === 0 && (
                <>
                  <span className="absolute left-0 top-0 h-1 w-10 bg-primary" />
                  <span className="absolute left-0 top-0 h-10 w-1 bg-primary" />
                </>
              )}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>

    {/* PRODUCTS OVERVIEW */}
    <section className="bg-background py-24">
      <div className="container-roar">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Reveal>
            <p className="label-eyebrow">What We Offer</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] text-foreground md:text-7xl">
              Fire Safety<br />Solutions
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-muted-foreground lg:text-right">
              From extinguishers to full suppression systems — we supply, install and maintain everything your space needs.
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <StaggerItem key={p.title}>
              <Link
                to="/products"
                className="group block overflow-hidden rounded-lg border border-border bg-surface-elevated transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-red"
              >
                <div className="relative h-[200px] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-sm bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-foreground">
                    {p.tag}
                  </span>
                  <div className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/10" />
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    View Products <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>

    {/* WHY ROAR (light section) */}
    <section className="bg-surface-light py-24">
      <div className="container-roar">
        <Reveal>
          <p className="label-eyebrow">Why Roar</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] text-[hsl(var(--text-dark))] md:text-7xl">
            Safety You Can<br />Count On.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-lg bg-surface-darker p-12">
              <ShieldCheck className="h-14 w-14 text-primary" strokeWidth={1.6} />
              <p className="mt-8 text-lg leading-[1.7] text-foreground">
                Every product we supply meets <span className="text-primary font-semibold">BIS & NBC compliance</span> standards. No shortcuts. No compromises. Only equipment we'd trust to protect our own families.
              </p>
              <div className="mt-8 flex items-center gap-4 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                <span className="h-px w-12 bg-primary" />
                Certified Excellence
              </div>
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {reasons.map(({ Icon, title, desc }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-lg border border-[#E0DDD8] bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-red">
                  <div className="-ml-7 mb-5 h-px w-12 bg-primary" style={{ borderLeft: "3px solid hsl(var(--primary))", height: "auto", padding: 0 }} />
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[hsl(var(--text-dark))]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555]">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>

    {/* TESTIMONIALS */}
    <section className="bg-background py-24">
      <div className="container-roar">
        <Reveal className="text-center">
          <p className="label-eyebrow">Testimonials</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-foreground md:text-6xl">
            Trusted By Businesses
          </h2>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <div className="h-full rounded-lg border border-border bg-surface-elevated p-10 transition-all hover:border-primary/40 hover:shadow-red">
                <div className="font-display text-6xl leading-none text-primary/40">"</div>
                <p className="mt-2 text-base italic leading-[1.7] text-foreground">{t.q}</p>
                <div className="my-6 h-px bg-border" />
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                    {t.name[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                  <span className="rounded-sm bg-primary px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                    {t.company}
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>

    {/* CTA BANNER */}
    <section className="relative bg-primary noise-overlay">
      <div className="container-roar flex flex-col items-center justify-center gap-8 py-20 text-center text-primary-foreground">
        <Reveal>
          <h2 className="font-display text-4xl leading-[0.95] md:text-7xl">
            Ready To Protect<br />Your Space?
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="max-w-xl text-base opacity-90 md:text-lg">
            Get a free consultation from our certified safety experts.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-white px-8 py-4 text-[15px] font-semibold text-primary transition-all hover:scale-[1.02]"
            >
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 rounded-sm border border-white px-8 py-4 text-[15px] font-semibold text-white transition-all hover:bg-white hover:text-primary"
            >
              <Phone className="h-4 w-4" /> Call Us Now
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  </Layout>
);

export default Index;
