// All case study content lives here. To add a new project:
// 1. Drop images into src/assets/work/<slug>/ and import them below.
// 2. Add a new object to the `caseStudies` array following the shape of
//    the examples already here.
// 3. The CaseStudyPage template renders `sections` generically, so any
//    ordered combination of the block types below will just work.
//
// Supported section block types:
//   { type: 'heading', text }
//   { type: 'paragraph', text }
//   { type: 'list', items: [text, ...] }
//   { type: 'image', src, alt, caption }
//   { type: 'quote', text, attribution }
//   { type: 'stats', items: [{ value, label }, ...] }

import biCover from '../assets/work/bi-intelligence-hub/cover.svg'
import biDetail from '../assets/work/bi-intelligence-hub/detail-1.svg'
import mobileOneCover from '../assets/work/mobile-app-one/cover.svg'
import mobileOneDetail from '../assets/work/mobile-app-one/detail-1.svg'
import marketplaceCover from '../assets/work/marketplace-project/cover.svg'
import marketplaceDetail from '../assets/work/marketplace-project/detail-1.svg'
import mobileTwoCover from '../assets/work/mobile-app-two/cover.svg'
import mobileTwoDetail from '../assets/work/mobile-app-two/detail-1.svg'

export const caseStudies = [
  {
    slug: 'bi-intelligence-hub',
    title: 'BI Intelligence Hub',
    subtitle: 'Consolidating four fragmented reporting tools into one B2B analytics platform.',
    accentColor: '#3A5A7D',
    coverImage: biCover,
    meta: {
      role: 'Lead Product Designer',
      timeline: 'Jan 2024 – Aug 2024',
      team: '1 designer, 2 PMs, 6 engineers',
      tools: 'Figma, Maze, Notion',
    },
    sections: [
      {
        type: 'paragraph',
        text: 'Placeholder intro paragraph. Summarise the business problem: internal teams relied on four disconnected reporting tools, causing duplicated work and inconsistent metrics across the org.',
      },
      { type: 'heading', text: 'The problem' },
      {
        type: 'paragraph',
        text: 'Placeholder body text describing the research and discovery phase. Replace with findings from stakeholder interviews, usage analytics, and support ticket themes.',
      },
      {
        type: 'list',
        items: [
          'Placeholder finding: teams built duplicate dashboards for the same metrics.',
          'Placeholder finding: no shared definition of "active user" across tools.',
          'Placeholder finding: onboarding a new hire took two weeks across four tools.',
        ],
      },
      {
        type: 'quote',
        text: 'Placeholder quote from a stakeholder interview describing the pain point in their own words.',
        attribution: 'Placeholder Name, Head of Revenue Ops',
      },
      { type: 'heading', text: 'Approach' },
      {
        type: 'paragraph',
        text: 'Placeholder paragraph on the design process: information architecture workshops, low-fidelity flows, and the iteration process with engineering to scope a shared data model.',
      },
      {
        type: 'image',
        src: biDetail,
        alt: 'Placeholder screenshot of the consolidated dashboard interface',
        caption: 'Placeholder caption describing this screen and the decisions behind it.',
      },
      { type: 'heading', text: 'Outcome' },
      {
        type: 'paragraph',
        text: 'Placeholder summary of the shipped result and its impact on the business.',
      },
      {
        type: 'stats',
        items: [
          { value: '4→1', label: 'Reporting tools consolidated' },
          { value: '68%', label: 'Reduction in duplicate dashboards' },
          { value: '3 days', label: 'New-hire onboarding time (from 2 weeks)' },
        ],
      },
    ],
  },
  {
    slug: 'mobile-app-one',
    title: 'Project Name — Mobile App',
    subtitle: 'Placeholder one-line summary of this mobile app project.',
    accentColor: '#B5654A',
    coverImage: mobileOneCover,
    meta: {
      role: 'Product Designer',
      timeline: 'Mar 2023 – Sep 2023',
      team: '2 designers, 1 PM, 4 engineers',
      tools: 'Figma, UserTesting, Linear',
    },
    sections: [
      {
        type: 'paragraph',
        text: 'Placeholder intro paragraph describing the mobile app project, the target users, and the core problem it set out to solve.',
      },
      { type: 'heading', text: 'Context' },
      {
        type: 'paragraph',
        text: 'Placeholder paragraph on the market and product context that led to this project being prioritised.',
      },
      {
        type: 'list',
        items: [
          'Placeholder constraint: had to ship on a legacy design system.',
          'Placeholder constraint: needed parity across iOS and Android within one quarter.',
        ],
      },
      { type: 'heading', text: 'Design process' },
      {
        type: 'image',
        src: mobileOneDetail,
        alt: 'Placeholder screenshot of the onboarding flow',
        caption: 'Placeholder caption describing the onboarding flow redesign.',
      },
      {
        type: 'quote',
        text: 'Placeholder quote from a usability test participant.',
        attribution: 'Placeholder Name, Beta tester',
      },
      { type: 'heading', text: 'Results' },
      {
        type: 'stats',
        items: [
          { value: '+24%', label: 'Onboarding completion rate' },
          { value: '4.6★', label: 'App store rating post-launch' },
        ],
      },
    ],
  },
  {
    slug: 'marketplace-project',
    title: 'Project Name — Marketplace',
    subtitle: 'Placeholder one-line summary of this online marketplace project.',
    accentColor: '#4C7A5E',
    coverImage: marketplaceCover,
    meta: {
      role: 'Senior Product Designer',
      timeline: 'Jun 2022 – Feb 2023',
      team: '1 designer, 1 researcher, 5 engineers',
      tools: 'Figma, Dovetail, Amplitude',
    },
    sections: [
      {
        type: 'paragraph',
        text: 'Placeholder intro paragraph describing the marketplace, its two-sided user base (buyers and sellers), and the opportunity behind this project.',
      },
      { type: 'heading', text: 'Discovery' },
      {
        type: 'paragraph',
        text: 'Placeholder paragraph summarising research with both buyers and sellers, and the tension between their needs.',
      },
      {
        type: 'list',
        items: [
          'Placeholder insight: sellers abandoned listing creation at step 3.',
          'Placeholder insight: buyers distrusted listings without verified photos.',
          'Placeholder insight: search relevance was the top driver of conversion.',
        ],
      },
      { type: 'heading', text: 'Solution' },
      {
        type: 'paragraph',
        text: 'Placeholder paragraph describing the redesigned listing flow and trust signals introduced on the buyer side.',
      },
      {
        type: 'image',
        src: marketplaceDetail,
        alt: 'Placeholder screenshot of a marketplace listing detail page',
        caption: 'Placeholder caption describing the new listing detail layout.',
      },
      {
        type: 'quote',
        text: 'Placeholder quote from a seller describing the improved listing experience.',
        attribution: 'Placeholder Name, Power seller',
      },
      { type: 'heading', text: 'Impact' },
      {
        type: 'stats',
        items: [
          { value: '+31%', label: 'Listing completion rate' },
          { value: '-18%', label: 'Buyer-reported trust issues' },
          { value: '+12%', label: 'Search-to-purchase conversion' },
        ],
      },
    ],
  },
  {
    slug: 'mobile-app-two',
    title: 'Project Name — Mobile App 2',
    subtitle: 'Placeholder one-line summary of this second mobile app project.',
    accentColor: '#8A5A9E',
    coverImage: mobileTwoCover,
    meta: {
      role: 'Product Designer',
      timeline: 'Oct 2021 – Apr 2022',
      team: '1 designer, 1 PM, 3 engineers',
      tools: 'Figma, Hotjar, Jira',
    },
    sections: [
      {
        type: 'paragraph',
        text: 'Placeholder intro paragraph describing this second mobile app case study and what makes it distinct from the first.',
      },
      { type: 'heading', text: 'The challenge' },
      {
        type: 'paragraph',
        text: 'Placeholder paragraph describing the specific UX challenge — e.g. a complex checkout flow with a high drop-off rate.',
      },
      {
        type: 'list',
        items: [
          'Placeholder data point: 42% of users abandoned checkout at payment.',
          'Placeholder data point: support tickets cited unclear error states.',
        ],
      },
      { type: 'heading', text: 'Iteration' },
      {
        type: 'image',
        src: mobileTwoDetail,
        alt: 'Placeholder screenshot of the redesigned checkout flow',
        caption: 'Placeholder caption describing the redesigned checkout flow.',
      },
      {
        type: 'quote',
        text: 'Placeholder quote from an internal stakeholder on the redesign process.',
        attribution: 'Placeholder Name, Engineering Lead',
      },
      { type: 'heading', text: 'Results' },
      {
        type: 'stats',
        items: [
          { value: '-27%', label: 'Checkout drop-off rate' },
          { value: '-40%', label: 'Payment-related support tickets' },
        ],
      },
    ],
  },
]

export function getCaseStudyBySlug(slug) {
  return caseStudies.find((study) => study.slug === slug)
}
