export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://www.k2solutionstore.com'),
  title: 'FAQ — Ordering, Shipping & BTC Payments',
  description: 'Answers about buying K2 paper sheets, liquid spray, powder, etomidate and K-Pods, 72h discreet worldwide shipping, and Bitcoin payments at K2SolutionStore.',
  keywords: [
    'k2 FAQ', 'buy k2 online FAQ',
    'k2 paper sheets', 'k2 liquid spray', 'k2 powder',
    'etomidate', 'etomidate powder', 'buy etomidate',
    'etomidate vape', 'k-pods', 'vape pods',
    'k2 shipping', 'payment methods',
    'K2SolutionStore support',
  ],
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    title: 'FAQ | Buy K2, Etomidate & K-Pods Online | K2SolutionStore',
    description: 'Get answers about ordering, shipping, payments and product quality at K2SolutionStore.',
    url: '/faq',
    type: 'website',
  },
};

export default function FAQLayout({ children }) {
  return children;
}
