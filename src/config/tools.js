import { lazy } from 'react';

export const tools = [
  {
    id: 'email-signature',
    name: 'Email Signature Generator',
    description: 'Create polished HTML and plain text email signatures with live previews.',
    icon: '✉️',
    category: 'Productivity',
    component: lazy(() => import('../tools/EmailSignature.jsx'))
  },
  {
    id: 'aspect-ratio',
    name: 'Aspect Ratio Calculator',
    description: 'Resize dimensions while preserving ratio and quickly apply common presets.',
    icon: '📐',
    category: 'Design',
    component: lazy(() => import('../tools/AspectRatio.jsx'))
  },
  {
    id: 'cron-explainer',
    name: 'Cron Expression Explainer',
    description: 'Explain, build, and preview cron schedules with upcoming run times.',
    icon: '⏱️',
    category: 'Developer',
    component: lazy(() => import('../tools/CronExplainer.jsx'))
  },
  {
    id: 'privacy-policy',
    name: 'Privacy Policy Generator',
    description: 'Generate privacy policy and terms text for apps, websites, and products.',
    icon: '🛡️',
    category: 'Productivity',
    component: lazy(() => import('../tools/PrivacyPolicyGenerator.jsx'))
  },
  {
    id: 'timezone-planner',
    name: 'Timezone Meeting Planner',
    description: 'Compare meeting times across cities and find overlapping work-hour windows.',
    icon: '🌍',
    category: 'Productivity',
    component: lazy(() => import('../tools/TimezonePlanner.jsx'))
  },
  {
    id: 'text-diff',
    name: 'Text Diff Checker',
    description: 'Compare two text blocks line by line with added, removed, and changed lines.',
    icon: '🧾',
    category: 'Developer',
    component: lazy(() => import('../tools/TextDiff.jsx'))
  },
  {
    id: 'loan-calculator',
    name: 'Loan / Mortgage Calculator',
    description: 'Calculate payments, interest, amortization, and chart principal vs interest.',
    icon: '💸',
    category: 'Finance',
    component: lazy(() => import('../tools/LoanCalculator.jsx'))
  },
  {
    id: 'favicon-generator',
    name: 'Favicon Generator',
    description: 'Resize images into common favicon sizes and export individual files or ZIPs.',
    icon: '🖼️',
    category: 'Design',
    component: lazy(() => import('../tools/FaviconGenerator.jsx'))
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism UI Generator',
    description: 'Tune glass UI settings visually and copy CSS or approximate Tailwind classes.',
    icon: '🪟',
    category: 'Design',
    component: lazy(() => import('../tools/Glassmorphism.jsx'))
  },
  {
    id: 'resume-builder',
    name: 'CV / Resume Builder',
    description: 'Build a print-ready resume with templates, autosave, and PDF printing.',
    icon: '📄',
    category: 'Productivity',
    component: lazy(() => import('../tools/ResumeBuilder.jsx'))
  }
];

export const categories = ['All', ...Array.from(new Set(tools.map((tool) => tool.category)))];
