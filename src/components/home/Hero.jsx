'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiSearch,
  FiShield,
  FiPackage,
  FiLock,
  FiMail,
  FiCheck,
} from 'react-icons/fi';

const QUICK_LINKS = [
  { label: 'K2 Paper', href: '/products?category=k2-paper-sheets' },
  { label: 'Liquid Spray', href: '/products?category=k2-liquid-spray' },
  { label: 'K2 Powder', href: '/products?category=k2-powder' },
  { label: 'Etomidate', href: '/products?category=etomidate' },
  { label: 'K-Pods', href: '/products?category=vapes-kpods' },
];

const STATS = [
  { value: '12k+', label: 'Orders shipped' },
  { value: '50+', label: 'Countries served' },
  { value: '72h', label: 'Dispatch window' },
  { value: '4.9', label: 'Average rating' },
];

const GUARANTEES = [
  { icon: FiShield, text: 'Vacuum-sealed, scent-proof & unbranded' },
  { icon: FiPackage, text: 'Tracked international delivery worldwide' },
  { icon: FiLock, text: 'Private Bitcoin (BTC) settlement' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?search=${encodeURIComponent(q)}` : '/products');
  };

  return (
    <section className="relative overflow-hidden border-b border-line/60">
      {/* Banner background photo + editorial dark crimson overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-lab.jpg"
          alt=""
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center scale-[1.03] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night-950/85 via-night-900/75 to-night-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-night-950/90 via-night-950/55 to-night-950/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(225,29,72,0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-grid-faint [background-size:56px_56px] opacity-35" />
      </div>

      <div className="wrap relative z-10 py-14 sm:py-20 lg:py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-12"
        >
          {/* Left: Editorial headline, search, quick filters, CTAs */}
          <div>
            <motion.div
              variants={item}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-night-950/65 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-bone backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-volt animate-pulse2 shadow-[0_0_10px_rgba(225,29,72,0.9)]" />
              <span>Trusted supplier since 2019</span>
              <span className="text-white/25">&middot;</span>
              <span className="text-volt">72h dispatch</span>
            </motion.div>

            <motion.h1
              variants={item}
              className="h-display text-[clamp(2.4rem,5.2vw,4.35rem)] leading-[1.03] tracking-[-0.03em]"
            >
              Premium K2 products,
              <br />
              <span className="gradient-text">delivered discreetly</span>
              <br />
              worldwide.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg"
            >
              K2SolutionStore supplies research-grade K2 paper sheets, liquid spray, cannabinoid powder,
              etomidate and K-Pods — sealed, batch-coded and tracked to your door.
            </motion.p>

            {/* Frosted glass search bar */}
            <motion.form
              variants={item}
              onSubmit={handleSearch}
              className="mt-8 flex max-w-xl items-center rounded-full border border-white/15 bg-night-950/70 p-1.5 shadow-navy backdrop-blur-xl transition-all focus-within:border-volt/70 focus-within:shadow-glow-sm"
            >
              <FiSearch className="ml-4 h-4 w-4 shrink-0 text-bone-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search paper, spray, powder, etomidate…"
                className="w-full border-0 bg-transparent px-3 py-2.5 text-sm text-bone placeholder:text-bone-muted/80 focus:outline-none focus:ring-0"
                aria-label="Search products"
              />
              <button type="submit" className="btn-volt !py-2.5 !px-6 shrink-0">
                Search
              </button>
            </motion.form>

            {/* Quick category chips */}
            <motion.div variants={item} className="mt-4 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-faint mr-1">
                Quick jump:
              </span>
              {QUICK_LINKS.map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  className="rounded-full border border-white/10 bg-night-950/55 px-3 py-1 text-xs font-medium text-bone/80 backdrop-blur-md transition-colors hover:border-volt/60 hover:text-white"
                >
                  {chip.label}
                </Link>
              ))}
            </motion.div>

            {/* Primary CTAs */}
            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/products" className="btn-bone shadow-navy">
                Browse catalog <FiArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/17406027691"
                target="_blank"
                rel="noopener noreferrer"
                className="btn border-white/15 bg-night-950/55 text-bone backdrop-blur-md hover:border-volt/70 hover:bg-night-900/80"
              >
                Chat on WhatsApp
              </a>
              <a
                href="mailto:info@k2solutionstore.com?subject=Order%20request"
                aria-label="Email us"
                title="info@k2solutionstore.com"
                className="grid h-[46px] w-[46px] place-items-center rounded-full border border-white/15 bg-night-950/55 text-bone backdrop-blur-md transition-colors hover:border-volt/70 hover:text-volt"
              >
                <FiMail size={18} />
              </a>
            </motion.div>
          </div>

          {/* Right: Advanced frosted-glass live dispatch & metrics card */}
          <motion.div variants={item} className="relative">
            <div aria-hidden className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-volt/15 blur-3xl opacity-60" />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-night-950/70 p-6 sm:p-7 shadow-navy backdrop-blur-2xl">
              <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt to-transparent" />

              {/* Card header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-faint">
                    K2SolutionStore
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-bone">
                    Live Dispatch &amp; Fulfillment
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-volt/35 bg-volt/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-volt">
                  <span className="h-1.5 w-1.5 rounded-full bg-volt animate-pulse2" />
                  In stock
                </span>
              </div>

              {/* 2x2 Metrics */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {STATS.map(({ value, label }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 transition-colors hover:border-volt/40"
                  >
                    <p className="font-display text-2xl font-bold text-bone sm:text-3xl">
                      <span className="gradient-text">{value}</span>
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-bone-muted">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Guarantees list */}
              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                {GUARANTEES.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-3 text-sm text-bone/85">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-volt/15 text-volt">
                      <FiCheck className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[13px]">{text}</span>
                  </li>
                ))}
              </ul>

              {/* Direct support footer */}
              <a
                href="https://wa.me/17406027691"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 flex items-center justify-between rounded-2xl border border-volt/30 bg-brand-gradient-soft px-4 py-3.5 transition-all hover:border-volt/70"
              >
                <div>
                  <p className="text-xs font-semibold text-bone">Direct order desk</p>
                  <p className="font-mono text-[11px] text-bone-muted">Replies in minutes · 7 days a week</p>
                </div>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-volt text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <FiArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
