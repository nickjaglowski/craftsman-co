"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  Zap,
  Droplets,
  Grid,
  Paintbrush,
  Package,
  Star,
  Phone,
  ArrowRight,
  CheckCircle2,
  Wrench,
} from "lucide-react";

/* ─── Animation helpers ──────────────────────────────────────────── */

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Data ───────────────────────────────────────────────────────── */

const SERVICES = [
  {
    icon: Home,
    name: "Home Repair",
    desc: "Drywall patching, door fixes, caulking, weatherstripping — the stuff that's been on your list for months.",
    tag: "Most popular",
  },
  {
    icon: Droplets,
    name: "Plumbing",
    desc: "Leaky faucets, toilet repairs, fixture swaps, and minor pipe work handled fast and cleanly.",
    tag: "Fast turnaround",
  },
  {
    icon: Zap,
    name: "Electrical",
    desc: "Outlet installs, ceiling fans, light fixtures, and switch replacements by licensed professionals.",
    tag: "Licensed & insured",
  },
  {
    icon: Grid,
    name: "Flooring & Tile",
    desc: "Hardwood, laminate, tile, and grout work. Installs, repairs, and full replacements.",
    tag: "Free estimate",
  },
  {
    icon: Paintbrush,
    name: "Painting",
    desc: "Interior and exterior painting — walls, trim, ceilings, decks. Clean lines, proper prep, lasting finish.",
    tag: "Interior & exterior",
  },
  {
    icon: Package,
    name: "Assembly & Installs",
    desc: "Furniture assembly, TV mounts, shelving, appliance hookups — we handle the tedious stuff.",
    tag: "Same-day available",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Tell us what you need",
    desc: "Call, text, or fill out our form. Tell us what's broken, what you need built, or what's been sitting on your list.",
  },
  {
    num: "02",
    title: "Get a straight quote",
    desc: "A clear, flat price — no hidden fees, no vague estimates. You know the number before we start.",
  },
  {
    num: "03",
    title: "We show up on time",
    desc: "Our crew arrives at the agreed time, respects your space, and gets to work. No wasted half-days waiting.",
  },
  {
    num: "04",
    title: "Clean finish, every time",
    desc: "We clean up and don't leave until the job looks exactly like it should. Then we check in after.",
  },
];

const REVIEWS = [
  {
    text: "Finally found someone I can actually trust in my home. Called about a leak and they had it fixed the same afternoon. No runaround, no upselling. Just fixed it.",
    name: "Sarah C.",
    location: "Ogden, UT",
    initials: "SC",
    featured: true,
  },
  {
    text: "Showed up on time, explained everything they were doing, and the work looks spotless. Already booked them again.",
    name: "Marcus R.",
    location: "Provo, UT",
    initials: "MR",
    featured: false,
  },
  {
    text: "Rebuilt our back deck from scratch. Fair quote, accurate timeline, and craftsmanship better than I expected. Neighbors keep asking who did it.",
    name: "Tom H.",
    location: "South Jordan, UT",
    initials: "TH",
    featured: false,
  },
  {
    text: "Came out the next day, gave us a real quote, and knocked it out in two days. Absolutely worth every dollar.",
    name: "Jenna L.",
    location: "Provo, UT",
    initials: "JL",
    featured: false,
  },
  {
    text: "I've used four different handymen over the years and none compared. These guys are my go-to now.",
    name: "Amy W.",
    location: "Orem, UT",
    initials: "AW",
    featured: false,
  },
  {
    text: "We've had them out three times. Each time felt like working with a neighbor, not a contractor. Rare.",
    name: "David K.",
    location: "Orem, UT",
    initials: "DK",
    featured: false,
  },
];

const PHOTOS = [
  { label: "Complete bathroom renovation — Orem, UT", span: "row-span-2" },
  { label: "Deck build — Provo, UT", span: "" },
  { label: "Tile & flooring — West Jordan, UT", span: "" },
  { label: "Exterior painting — Ogden, UT", span: "" },
  { label: "Lighting install — Orem, UT", span: "" },
];

/* ─── Page ───────────────────────────────────────────────────────── */

export default function HandymanLanding() {
  return (
    <main className="bg-[#0c0c0b] text-[#f0ede8] font-sans antialiased overflow-x-hidden">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 h-[60px] bg-[#0c0c0b]/85 backdrop-blur-md border-b border-white/[0.07]">
        <div className="flex items-center gap-2 font-bold text-lg tracking-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
          <div className="w-7 h-7 bg-[#d4a853] rounded-[6px] flex items-center justify-center">
            <Wrench className="w-4 h-4 text-[#0c0c0b]" />
          </div>
          D&P Handyman Heroes
        </div>
        <ul className="flex gap-8 list-none">
          {["Services", "How it works", "Reviews", "Our work"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-sm text-[#8a877f] hover:text-[#f0ede8] transition-colors">
                {item}
              </a>
            </li>
          ))}
        </ul>
        <Button className="bg-[#d4a853] text-[#0c0c0b] hover:bg-[#d4a853]/90 font-semibold text-sm rounded-lg h-9 px-4">
          Get a quote
        </Button>
      </nav>

      {/* HERO */}
      <section className="relative pt-44 pb-36 px-10 max-w-[1160px] mx-auto text-center">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,168,83,0.10)_0%,transparent_70%)] pointer-events-none" />
        <FadeUp>
          <Badge className="mb-8 bg-[rgba(212,168,83,0.08)] text-[#d4a853] border border-[rgba(212,168,83,0.2)] rounded-full px-4 py-1.5 text-xs font-medium tracking-[0.08em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4a853] mr-2 animate-pulse" />
            Serving Orem &amp; Northern Utah
          </Badge>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h1 className="text-[clamp(44px,7vw,80px)] font-extrabold leading-[1.02] tracking-[-0.03em] mb-6" style={{ fontFamily: "'Syne', sans-serif" }}>
            Done right.<br />
            <span className="text-[#d4a853]">Every time.</span>
          </h1>
        </FadeUp>
        <FadeUp delay={0.2}>
          <p className="text-[#8a877f] text-lg max-w-[540px] mx-auto mb-12 font-light leading-[1.65]">
            Reliable handyman services for homeowners who value their time. No runaround, no surprises — just quality work from people you can trust.
          </p>
        </FadeUp>
        <FadeUp delay={0.3} className="flex gap-3 justify-center flex-wrap">
          <Button className="bg-[#d4a853] text-[#0c0c0b] hover:bg-[#d4a853]/90 font-semibold text-[15px] rounded-[10px] h-12 px-7 gap-2">
            <ArrowRight className="w-4 h-4" /> Book a service
          </Button>
          <Button variant="outline" className="border-white/[0.12] text-[#f0ede8] bg-transparent hover:bg-[#1e1e1c] font-medium text-[15px] rounded-[10px] h-12 px-7 gap-2">
            <Star className="w-4 h-4" /> Read reviews
          </Button>
        </FadeUp>
      </section>

      {/* STATS */}
      <FadeUp className="max-w-[1160px] mx-auto px-10 pb-20">
        <div className="grid grid-cols-3 divide-x divide-white/[0.07] border border-white/[0.07] rounded-2xl overflow-hidden">
          {[
            { num: "500+", label: "Jobs completed" },
            { num: "4.9★", label: "Average rating" },
            { num: "2yr", label: "Years in business" },
          ].map((s) => (
            <div key={s.label} className="bg-[#111110] py-8 px-7 text-center">
              <span className="block text-[40px] font-extrabold tracking-[-0.03em] text-[#f0ede8]" style={{ fontFamily: "'Syne', sans-serif" }}>
                {s.num}
              </span>
              <div className="text-[13px] text-[#8a877f] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </FadeUp>

      {/* OUR WORK / PHOTOS */}
      <section id="our-work" className="max-w-[1160px] mx-auto px-10 pb-20">
        <FadeUp><div className="text-xs font-medium tracking-[0.1em] uppercase text-[#8a877f] mb-4 flex items-center gap-2.5">Our work <span className="flex-1 max-w-[60px] h-px bg-white/[0.12]" /></div></FadeUp>
        <FadeUp delay={0.1}><h2 className="text-[clamp(28px,4vw,44px)] font-bold tracking-[-0.025em] mb-4 leading-[1.1]" style={{ fontFamily: "'Syne', sans-serif" }}>Built with pride,<br />finished with care.</h2></FadeUp>
        <FadeUp delay={0.2}><p className="text-[#8a877f] text-base font-light mb-14">Every job we take on is treated like it's our own home.</p></FadeUp>
        <FadeUp delay={0.2}>
          <div className="grid grid-cols-3 grid-rows-2 gap-2.5" style={{ height: "480px" }}>
            {PHOTOS.map((photo, i) => (
              <div
                key={i}
                className={`relative rounded-2xl overflow-hidden bg-[#181817] border border-white/[0.07] ${i === 0 ? "row-span-2" : ""}`}
              >
                {/* Replace these divs with <Image> tags pointing to your actual photos */}
                <div className="w-full h-full flex items-center justify-center opacity-20">
                  <Home className="w-12 h-12" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-10 bg-gradient-to-t from-[#0c0c0b]/80 to-transparent text-[13px] font-medium">
                  {photo.label}
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      <div className="max-w-[1160px] mx-auto px-10"><div className="h-px bg-white/[0.07]" /></div>

      {/* SERVICES */}
      <section id="services" className="max-w-[1160px] mx-auto px-10 pt-24 pb-4">
        <FadeUp><div className="text-xs font-medium tracking-[0.1em] uppercase text-[#8a877f] mb-4 flex items-center gap-2.5">What we do <span className="flex-1 max-w-[60px] h-px bg-white/[0.12]" /></div></FadeUp>
        <FadeUp delay={0.1}><h2 className="text-[clamp(28px,4vw,44px)] font-bold tracking-[-0.025em] mb-4 leading-[1.1]" style={{ fontFamily: "'Syne', sans-serif" }}>Every corner<br />of your home.</h2></FadeUp>
        <FadeUp delay={0.2}><p className="text-[#8a877f] text-base font-light mb-14">No job too small, no project too ambitious. We're your one call for it all.</p></FadeUp>

        <div className="grid grid-cols-3 divide-x divide-y divide-white/[0.07] border border-white/[0.07] rounded-2xl overflow-hidden">
          {SERVICES.map((s, i) => (
            <FadeUp key={s.name} delay={i * 0.07}>
              <div className="bg-[#111110] p-8 hover:bg-[#181817] transition-colors h-full">
                <div className="w-11 h-11 rounded-[10px] bg-[rgba(212,168,83,0.08)] border border-[rgba(212,168,83,0.18)] flex items-center justify-center text-[#d4a853] mb-5">
                  <s.icon className="w-5 h-5" />
                </div>
                <div className="font-semibold text-[16px] text-[#f0ede8] mb-2 tracking-[-0.01em]" style={{ fontFamily: "'Syne', sans-serif" }}>{s.name}</div>
                <div className="text-[14px] text-[#8a877f] font-light leading-[1.6] mb-5">{s.desc}</div>
                <Badge className="bg-[rgba(212,168,83,0.08)] text-[#d4a853] border border-[rgba(212,168,83,0.15)] rounded-full text-[11px] font-medium tracking-[0.06em] uppercase px-2.5 py-1">
                  {s.tag}
                </Badge>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      <div className="max-w-[1160px] mx-auto px-10 pt-20"><div className="h-px bg-white/[0.07]" /></div>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="max-w-[1160px] mx-auto px-10 pt-24 pb-4">
        <FadeUp><div className="text-xs font-medium tracking-[0.1em] uppercase text-[#8a877f] mb-4 flex items-center gap-2.5">How it works <span className="flex-1 max-w-[60px] h-px bg-white/[0.12]" /></div></FadeUp>
        <FadeUp delay={0.1}><h2 className="text-[clamp(28px,4vw,44px)] font-bold tracking-[-0.025em] mb-4 leading-[1.1]" style={{ fontFamily: "'Syne', sans-serif" }}>Simple from the<br />first call to cleanup.</h2></FadeUp>
        <FadeUp delay={0.2}><p className="text-[#8a877f] text-base font-light mb-14">No confusion, no surprises. Here's what to expect when you work with us.</p></FadeUp>
        <div className="grid grid-cols-4 gap-6">
          {STEPS.map((step, i) => (
            <FadeUp key={step.num} delay={i * 0.1}>
              <div className="text-[48px] font-extrabold text-[rgba(212,168,83,0.12)] tracking-[-0.05em] leading-none mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>{step.num}</div>
              <div className="font-semibold text-[15px] text-[#f0ede8] mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>{step.title}</div>
              <div className="text-[14px] text-[#8a877f] font-light leading-[1.6]">{step.desc}</div>
            </FadeUp>
          ))}
        </div>
      </section>

      <div className="max-w-[1160px] mx-auto px-10 pt-20"><div className="h-px bg-white/[0.07]" /></div>

      {/* REVIEWS */}
      <section id="reviews" className="max-w-[1160px] mx-auto px-10 pt-24 pb-4">
        <FadeUp><div className="text-xs font-medium tracking-[0.1em] uppercase text-[#8a877f] mb-4 flex items-center gap-2.5">What people say <span className="flex-1 max-w-[60px] h-px bg-white/[0.12]" /></div></FadeUp>
        <FadeUp delay={0.1}><h2 className="text-[clamp(28px,4vw,44px)] font-bold tracking-[-0.025em] mb-4 leading-[1.1]" style={{ fontFamily: "'Syne', sans-serif" }}>Trusted by<br />homeowners across Utah.</h2></FadeUp>
        <FadeUp delay={0.2}><p className="text-[#8a877f] text-base font-light mb-14">Don't take our word for it. Here's what our customers have to say.</p></FadeUp>
        <div className="grid grid-cols-3 gap-3">
          {REVIEWS.map((r, i) => (
            <FadeUp key={r.name} delay={i * 0.08}>
              <div className={`rounded-2xl p-7 border transition-colors h-full ${r.featured ? "bg-[#1e1e1c] border-[rgba(212,168,83,0.22)]" : "bg-[#111110] border-white/[0.07] hover:border-white/[0.12]"}`}>
                <div className="flex text-[#d4a853] gap-0.5 mb-4 text-sm">{"★★★★★"}</div>
                <p className="text-[14px] text-[#f0ede8] font-light leading-[1.7] mb-5">{r.text}</p>
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-semibold flex-shrink-0 ${r.featured ? "bg-[rgba(212,168,83,0.15)] text-[#d4a853]" : "bg-white/[0.05] text-[#8a877f]"}`}>
                    {r.initials}
                  </div>
                  <div>
                    <div className="text-[13px] font-medium text-[#f0ede8]">{r.name}</div>
                    <div className="text-[12px] text-[#8a877f]">{r.location}</div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-10 py-24">
        <FadeUp>
          <div className="max-w-[1160px] mx-auto bg-[#111110] border border-white/[0.07] rounded-3xl px-16 py-20 text-center relative overflow-hidden">
            <div className="absolute top-[-60px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[radial-gradient(ellipse,rgba(212,168,83,0.1)_0%,transparent_70%)] pointer-events-none" />
            <h2 className="text-[clamp(32px,5vw,56px)] font-extrabold tracking-[-0.03em] mb-4 relative" style={{ fontFamily: "'Syne', sans-serif" }}>
              Ready to finally<br />get it done?
            </h2>
            <p className="text-[#8a877f] text-[17px] font-light max-w-[440px] mx-auto mb-10 relative">
              Book a free estimate today. We'll be in touch within 24 hours to schedule your job.
            </p>
            <div className="flex gap-3 justify-center relative">
              <Button className="bg-[#d4a853] text-[#0c0c0b] hover:bg-[#d4a853]/90 font-semibold text-[15px] rounded-[10px] h-12 px-7 gap-2">
                <ArrowRight className="w-4 h-4" /> Book a free estimate
              </Button>
              <Button variant="outline" className="border-white/[0.12] text-[#f0ede8] bg-transparent hover:bg-[#1e1e1c] font-medium text-[15px] rounded-[10px] h-12 px-7 gap-2">
                <Phone className="w-4 h-4" /> Call (208) 604-1645
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-[13px] text-[#8a877f] relative">
              {["Licensed & insured", "No hidden fees", "100% satisfaction guarantee"].map((t) => (
                <div key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#d4a853]" /> {t}
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </section>

      {/* FOOTER */}
      <footer className="max-w-[1160px] mx-auto px-10 py-10 flex items-center justify-between border-t border-white/[0.07]">
        <div className="text-[14px] text-[#8a877f]">© 2026 D&P Handyman Heroes — Orem, Utah</div>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Contact"].map((l) => (
            <a key={l} href="#" className="text-[13px] text-[#8a877f] hover:text-[#f0ede8] transition-colors">{l}</a>
          ))}
        </div>
      </footer>
    </main>
  );
}
