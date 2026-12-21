'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiShield,
  FiPackage,
  FiLock,
  FiMessageCircle,
  FiStar,
  FiLayers,
  FiDroplet,
  FiHexagon,
  FiActivity,
  FiWind,
  FiCrosshair,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { HiOutlineEnvelope } from 'react-icons/hi2';
import Hero from '@/components/home/Hero';
import ProductCard from '@/components/product/ProductCard';
import SEOKeywords from '@/components/seo/SEOKeywords';
import HomeSEOContent from '@/components/seo/HomeSEOContent';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

function SectionHead({ tag, title, text, action, center = false }) {
  return (
    <div className={`mb-11 flex flex-col gap-5 ${center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'}`}>
      <div className="max-w-2xl">
        <p className="tag mb-3.5">{tag}</p>
        <h2 className="h-display text-3xl sm:text-4xl tracking-[-0.025em]">{title}</h2>
        {text && <p className="mt-3 text-bone-muted text-[15px] leading-relaxed">{text}</p>}
      </div>
      {action}
    </div>
  );
}

/* ---------- Categories ---------- */

const CATEGORIES = [
  {
    slug: 'k2-paper-sheets',
    name: 'K2 Paper Sheets',
    short: 'Infused A4 sheets',
    desc: 'Evenly infused A4 sheets with consistent strength across every square inch, sealed flat for discreet delivery.',
    specs: ['A4 Format', 'Even Saturation', 'Scent-Proof Seal'],
    icon: FiLayers,
    accent: '01',
  },
  {
    slug: 'k2-liquid-spray',
    name: 'K2 Liquid Spray',
    short: 'Sealed liquid bottles',
    desc: 'High-strength liquid formulations bottled in leak-proof, tamper-evident containers ready for immediate use.',
    specs: ['High Potency', 'Tamper-Sealed', 'Batch-Coded'],
    icon: FiDroplet,
    accent: '02',
  },
  {
    slug: 'k2-powder',
    name: 'K2 Powder',
    short: 'Pure cannabinoid powder',
    desc: 'Lab-verified cannabinoid powders and precursor kits supplied by gram or bulk weight for custom preparation.',
    specs: ['99%+ Purity', '25g to 1kg', 'COA Available'],
    icon: FiHexagon,
    accent: '03',
  },
  {
    slug: 'etomidate',
    name: 'Etomidate',
    short: 'Powder & crystal grade',
    desc: 'Research-grade etomidate in crystalline and fine powder forms, verified by HPLC with full batch traceability.',
    specs: ['Crystal & Powder', 'HPLC Tested', 'Vacuum Packed'],
    icon: FiActivity,
    accent: '04',
  },
  {
    slug: 'vapes-kpods',
    name: 'Vapes / K-Pods',
    short: 'Pre-filled pods & kits',
    desc: 'Factory-sealed K-Pods, disposables, and starter kits engineered with clean hardware and consistent draw.',
    specs: ['Pre-Filled Pods', 'Starter Kits', 'Freshness Sealed'],
    icon: FiWind,
    accent: '05',
  },
  {
    slug: 'opioids',
    name: 'Opioids',
    short: 'Analytical reference standards',
    desc: 'High-purity reference compounds for forensic, toxicological, and analytical laboratory screening.',
    specs: ['Reference Grade', '50g to 1kg', 'Tracked Dispatch'],
    icon: FiCrosshair,
    accent: '06',
  },
];

function Categories() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = CATEGORIES[activeIdx];
  const ActiveIcon = active.icon;

  return (
    <section className="wrap py-20 sm:py-24">
      <SectionHead
        tag="Categories"
        title={<>Shop by <span className="gradient-text">format</span></>}
        text="Batch-verified formats across every line — hover to inspect or select any category to browse."
        action={
          <Link href="/products" className="btn-ghost shrink-0">
            Full catalog <FiArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
        {/* Left: Interactive architectural index */}
        <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-night-800/60 shadow-card">
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            const isActive = idx === activeIdx;
            return (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                className={`group relative flex items-center justify-between gap-4 px-6 py-5 transition-all duration-300 ${
                  isActive ? 'bg-night-700/60' : 'hover:bg-night-800/90'
                }`}
              >
                {/* Left crimson indicator bar */}
                <span
                  aria-hidden
                  className={`absolute inset-y-3 left-0 w-[3px] rounded-r-full transition-all duration-300 ${
                    isActive ? 'bg-volt shadow-[0_0_12px_rgba(225,29,72,0.85)]' : 'bg-transparent'
                  }`}
                />

                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`font-mono text-xs tracking-[0.18em] transition-colors ${
                      isActive ? 'text-volt' : 'text-bone-faint'
                    }`}
                  >
                    {cat.accent}
                  </span>

                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-all duration-300 ${
                      isActive
                        ? 'border-volt/50 bg-volt/15 text-volt'
                        : 'border-line bg-night-900/70 text-bone-muted group-hover:border-line-strong'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <div className="min-w-0">
                    <h3
                      className={`font-display text-base sm:text-lg font-semibold tracking-tight transition-colors ${
                        isActive ? 'text-white' : 'text-bone'
                      }`}
                    >
                      {cat.name}
                    </h3>
                    <p className="truncate text-xs sm:text-sm text-bone-muted">{cat.short}</p>
                  </div>
                </div>

                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                    isActive
                      ? 'border-volt bg-volt text-white translate-x-0.5'
                      : 'border-line text-bone-faint group-hover:border-volt/50 group-hover:text-volt'
                  }`}
                >
                  <FiArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Right: Live detail showcase panel */}
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-night-800/80 p-9 shadow-card">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-volt/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt/70 to-transparent" />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative flex h-full flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl border border-volt/35 bg-brand-gradient-soft text-volt shadow-glow-sm">
                    <ActiveIcon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-6xl font-bold tracking-tighter text-white/[0.06] select-none">
                    {active.accent}
                  </span>
                </div>

                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-volt">
                  Category {active.accent} / 06
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-bone">
                  {active.name}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-bone-muted">
                  {active.desc}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {active.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-line-strong bg-night-900/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bone/90"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 border-t border-line pt-6">
                <Link href={`/products?category=${active.slug}`} className="btn-volt w-full justify-between px-6">
                  <span>Explore {active.name}</span>
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------- Featured ---------- */

function Featured({ products }) {
  if (!products || products.length === 0) return null;

  return (
    <section className="relative border-t border-line/60 py-20 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt/40 to-transparent" />
      <div className="wrap">
        <SectionHead
          tag="Featured stock"
          title={<>Currently <span className="gradient-text">in stock</span></>}
          action={
            <Link href="/products" className="btn-ghost shrink-0">
              View all <FiArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <motion.div
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {products.slice(0, 8).map((product) => (
            <motion.div key={product._id || product.slug} variants={fadeUp}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Why us ---------- */

const PROMISES = [
  { icon: FiShield, title: 'Discreet by default', text: 'Vacuum-sealed, scent-proof packaging with zero external branding or product references.' },
  { icon: FiPackage, title: 'Tracked worldwide', text: 'Every order ships with tracking. Dispatch within 72 hours of confirmed payment.' },
  { icon: FiLock, title: 'Bitcoin (BTC)', text: 'Pay with BTC — instructions sent with your order confirmation.' },
  { icon: FiMessageCircle, title: 'Human support', text: 'WhatsApp and email, seven days a week. Real answers, not ticket queues.' },
];

function WhyUs() {
  return (
    <section className="border-t border-line/60 py-20 sm:py-24">
      <div className="wrap">
        <SectionHead
          tag="Why K2SolutionStore"
          title={<>Built around <span className="gradient-text">trust</span> and consistency</>}
          text="Four promises we keep on every single order — from the moment you message us to the moment it lands."
        />
        <motion.div
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROMISES.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-2xl border border-line bg-night-800/60 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-volt/40"
            >
              <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-volt/0 to-transparent transition-all duration-300 group-hover:via-volt/80" />
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient-soft border border-volt/25 text-volt">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-base font-semibold text-bone">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bone-muted">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Process ---------- */

const STEPS = [
  { n: '01', title: 'Select', text: 'Browse the catalog, pick your format and quantity. No account required.' },
  { n: '02', title: 'Confirm', text: 'Send your order via WhatsApp or email. We confirm stock and total in minutes.' },
  { n: '03', title: 'Pay', text: 'Settle with Bitcoin (BTC). Your payment is verified before dispatch.' },
  { n: '04', title: 'Receive', text: 'Sealed, tracked package dispatched within 72 hours. Delivered to your door.' },
];

function Process() {
  return (
    <section className="wrap py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-night-800/60 p-8 sm:p-12 lg:p-14 shadow-card">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt/50 to-transparent" />
        <SectionHead
          center
          tag="How it works"
          title={<>From message to mailbox in <span className="gradient-text">four steps</span></>}
        />
        <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-gradient-to-r from-volt/10 via-volt/50 to-volt/10 lg:block" />
          {STEPS.map((step) => (
            <motion.li
              key={step.n}
              variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
              className="relative flex flex-col items-start border-t border-line pt-5 lg:items-center lg:border-t-0 lg:pt-0 lg:text-center"
            >
              <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-volt/40 bg-night-900 font-mono text-xs font-bold text-volt shadow-glow-sm">
                {step.n}
              </span>
              <h3 className="mt-5 font-display text-base font-semibold text-bone">{step.title}</h3>
              <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-bone-muted">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */

const TESTIMONIALS = [
  { quote: 'Third order in. Sheets landed in 6 days, packaging completely bland — exactly as described. Strength is consistent every time.', name: 'Verified buyer', meta: 'K2 paper sheets · EU', avatar: '/images/avatar-1.jpg' },
  { quote: 'The spray is legitimately strong. Replied on WhatsApp within minutes and sent tracking the next morning. No complaints.', name: 'Verified buyer', meta: 'K2 liquid spray · US', avatar: '/images/avatar-2.jpg' },
  { quote: 'Ordered powder to make my own blends. Purity checked out, batch code matched the COA they sent. Professional operation.', name: 'Verified buyer', meta: 'K2 powder · CA', avatar: '/images/avatar-3.jpg' },
];

function Testimonials() {
  return (
    <section className="border-t border-line/60 py-20 sm:py-24">
      <div className="wrap">
        <SectionHead
          center
          tag="Customer reviews"
          title={<>Rated <span className="gradient-text">4.9 / 5</span> by verified buyers</>}
        />
        <motion.div
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <motion.blockquote
              key={t.meta}
              variants={fadeUp}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-line bg-night-800/60 p-7 shadow-card"
            >
              <span aria-hidden className="pointer-events-none absolute right-5 top-3 font-display text-6xl leading-none text-volt/10 select-none">
                &ldquo;
              </span>
              <div className="flex gap-1 text-volt">
                {[...Array(5)].map((_, i) => <FiStar key={i} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <p className="relative mt-4 flex-1 text-sm leading-relaxed text-bone-muted">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.avatar} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-volt/40" />
                <div>
                  <p className="text-sm font-semibold text-bone">{t.name}</p>
                  <p className="text-[12px] text-bone-faint">{t.meta}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */

function CTA() {
  return (
    <section className="wrap pt-6 pb-10">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-night-800 px-8 py-14 sm:px-14 sm:py-18 shadow-navy">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-lab.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night-950/95 via-night-900/85 to-night-950/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(225,29,72,0.22),transparent_60%)]" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt to-transparent" />
        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="tag mb-4">Ready when you are</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-bone sm:text-4xl">
              Stock moves fast. <span className="gradient-text">Lock yours in today.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-bone/75 sm:text-base">
              Message us for stock confirmation and payment details — BTC only, replies in minutes, seven days a week.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/products" className="btn-volt">
              Shop now <FiArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/17406027691"
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-white/15 bg-night-950/60 text-bone backdrop-blur-md hover:border-volt/70"
            >
              <FaWhatsapp /> WhatsApp
            </a>
            <a
              href="mailto:info@k2solutionstore.com?subject=Order%20request"
              className="btn border-white/15 bg-night-950/60 text-bone backdrop-blur-md hover:border-volt/70"
            >
              <HiOutlineEnvelope size={17} /> Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Page assembly ---------- */

export default function HomeClient({ featuredProducts }) {
  return (
    <div className="min-h-screen">
      <SEOKeywords />
      <Hero />
      <Categories />
      <Featured products={featuredProducts} />
      <WhyUs />
      <Process />
      <Testimonials />
      <HomeSEOContent />
      <CTA />
    </div>
  );
}
