/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChartColumn,
  Check,
  ChevronDown,
  Clock3,
  CodeXml,
  Database,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  LockKeyhole,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { ToolLogo, type ToolLogoKey } from './components/ToolLogos';

interface FooterLink {
  label: string;
  href: string;
}

interface ModuleItem {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  logo?: ToolLogoKey;
  image?: string;
  featured?: boolean;
  bonus?: boolean;
}

interface ToolItem {
  name: string;
  description: string;
  logo: ToolLogoKey;
}

interface FaqItem {
  question: string;
  answer: string;
}

const FOOTER_LINKS: FooterLink[] = [
  { label: 'Contact', href: '' },
  { label: 'Privacy Policy', href: '' },
  { label: 'Terms and Conditions', href: '' },
  { label: 'Refund Policy', href: '' },
];

const PROBLEM_CARDS = [
  {
    title: 'Organise',
    description: 'Bring information into a clearer view.',
    icon: Layers,
  },
  {
    title: 'Find patterns',
    description: 'Explore what the numbers may reveal.',
    icon: TrendingUp,
  },
  {
    title: 'Share insights',
    description: 'Turn findings into useful reports.',
    icon: ChartColumn,
  },
  {
    title: 'Build practical skills',
    description: 'Develop skills that are valuable across different industries.',
    icon: Workflow,
  },
];

const MODULES: ModuleItem[] = [
  {
    number: '01',
    title: 'EXCEL',
    description: 'Organise and analyse data',
    icon: FileSpreadsheet,
    logo: 'excel',
    featured: true,
  },
  {
    number: '02',
    title: 'SQL',
    description: 'Work with databases',
    icon: Database,
    logo: 'sql',
    featured: true,
  },
  {
    number: '03',
    title: 'POWER BI',
    description: 'Build interactive reports',
    icon: ChartColumn,
    logo: 'powerbi',
    featured: true,
  },
  {
    number: '04',
    title: 'PYTHON',
    description: 'Explore data with code',
    icon: CodeXml,
    logo: 'python',
    featured: true,
  },
  {
    number: '05',
    title: '100+ DASHBOARDS',
    description: 'Ready-to-use templates to explore and study',
    icon: Layers,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_22.50.01_72da7abb.jpeg',
    bonus: true,
  },
];

const TOOLS: ToolItem[] = [
  { name: 'Microsoft Excel', description: 'Organise and analyse data', logo: 'excel' },
  { name: 'SQL', description: 'Work with databases', logo: 'sql' },
  { name: 'Power BI', description: 'Build interactive reports', logo: 'powerbi' },
  { name: 'Python', description: 'Explore data with code', logo: 'python' },
];

const CORE_TOPICS = [
  'Introduction to Data Analytics',
  'Excel for Data Analysis',
  'SQL and Database Management',
  'Power BI and Data Visualization',
];

const PRACTICE_TOPICS = [
  'Python for Data Analytics',
  'Data Cleaning and Organization',
  'Working with Data and Creating Reports',
  '100+ Ready-to-Use Dashboards',
];

const OUTCOMES = [
  'Introduction to Data Analytics',
  'Excel for Data Analysis',
  'SQL and Database Management',
  'Power BI and Data Visualization',
  'Python for Data Analytics',
  'Data Cleaning and Organization',
  'Working with Data and Creating Reports',
  '100+ Ready-to-Use Dashboards',
];

const AUDIENCE = [
  {
    title: 'Built for beginners',
    description: 'Start learning data analytics even if you have no previous experience.',
  },
  {
    title: 'Learn at your own pace',
    description: 'Your learning journey doesn’t have to follow anyone else’s schedule.',
  },
  {
    title: 'Video lessons in English',
    description: 'Practical online lessons ready whenever it suits you.',
  },
  {
    title: 'Lifetime access',
    description: 'Revisit your lessons and training materials whenever necessary.',
  },
  {
    title: 'Certificate of Completion',
    description: 'Receive a certificate to acknowledge your completed learning journey.',
  },
];

const STEPS = [
  'One-time payment',
  'Receive your instructions',
  'Access link via WhatsApp',
  'Start learning',
];

const OFFER_INCLUDES = [
  'Complete Data Analytics Training',
  'Excel, SQL, Power BI and Python',
  'Video lessons in English',
  'Certificate of Completion',
  'Lifetime access',
  '100+ Ready-to-Use Dashboards',
  'WhatsApp Course Access',
];

const FAQS: FaqItem[] = [
  {
    question: 'Do I need previous experience in data analytics?',
    answer:
      'No. The training is designed to help beginners start learning data analytics step by step.',
  },
  {
    question: 'Which tools will I learn?',
    answer: 'You will learn Excel, SQL, Power BI and Python.',
  },
  {
    question: 'Are the lessons in English?',
    answer: 'Yes. All video lessons are in English.',
  },
  {
    question: 'How long will I have access to the course?',
    answer: 'You receive lifetime access to the training.',
  },
  {
    question: 'Will I receive a certificate?',
    answer: 'Yes. You will receive a Certificate of Completion after completing the training.',
  },
  {
    question: 'What are the 100+ dashboards?',
    answer:
      'They are ready-to-use dashboard templates that you can explore, study and use as references in your own projects.',
  },
  {
    question: 'How will I access the course?',
    answer:
      'After purchase, you will receive instructions to access your training. You will also receive a course access link through WhatsApp.',
  },
  {
    question: 'Is this a one-time payment?',
    answer: 'Yes. The price is R97, paid once. There are no recurring subscription fees.',
  },
];

const CHECKOUT_URL = 'https://checkout.escalepay.com/8570640';

export default function App() {
  const [notice, setNotice] = useState('');
  const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([0]);

  const handleFooterLink = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string,
  ) => {
    if (!href) {
      event.preventDefault();
      setNotice(`${label} destination will be added when its link is available.`);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
    );
  };

  return (
    <main className="sales-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-inner page-width">
          <a className="wordmark" href="#top" id="top" aria-label="Data Analytics home">
            <span className="brand-icon">
              <ChartColumn size={18} aria-hidden="true" />
            </span>
            <span className="wordmark-text">
              <span className="wordmark-kicker">DATA ANALYTICS</span>
              <span className="wordmark-name">
                FROM ZERO <i>TO</i> PROFESSIONAL
              </span>
            </span>
          </a>

          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="eyebrow-dot" /> PRACTICAL SKILLS. CLEAR INSIGHTS.
              </span>
              <h1>
                MASTER DATA ANALYTICS <span>FROM ZERO</span> — LEARN EXCEL, SQL, PYTHON &amp;
                POWER BI.
              </h1>
              <p className="hero-description">
                Learn how to analyse data, create professional dashboards and turn raw information
                into meaningful business insights — even if you have no previous experience.
              </p>

              <div className="hero-banner-wrap">
                <img
                  className="hero-banner-image"
                  src="/assets/aistudio/Data_Analytics_Professional_Course_Banner_de25fbc6.png"
                  alt="Data Analytics – From Zero to Professional course banner covering Excel, SQL, Python and Power BI with 100+ dashboards bonus"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="bonus-highlight">
                <Sparkles size={16} aria-hidden="true" />
                <span>Includes 100+ ready-to-use dashboards &amp; WhatsApp course access</span>
              </div>

              <div className="hero-cta-wrap">
                <a href="#offer" className="button button-primary">
                  GET INSTANT ACCESS NOW — R97 <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="microcopy">
                One-time payment · Lifetime access · Video lessons in English
              </p>
            </div>

            <div className="hero-visual" aria-label="Illustrative data analytics dashboard preview">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />

              <div className="dashboard-window">
                <div className="dashboard-topbar">
                  <div className="window-dots">
                    <b />
                    <b />
                    <b />
                  </div>
                  <span>Analytics workspace</span>
                  <span className="dashboard-menu-dots">•••</span>
                </div>

                <div className="dashboard-content">
                  <div className="dashboard-sidebar">
                    <span className="sidebar-mark">
                      <ChartColumn size={15} aria-hidden="true" />
                    </span>
                    <i className="side-line active" />
                    <i className="side-line" />
                    <i className="side-line" />
                    <i className="side-line short" />
                    <div className="sidebar-bottom">
                      <i />
                      <i />
                    </div>
                  </div>

                  <div className="dashboard-main">
                    <div className="dashboard-heading">
                      <div>
                        <small>OVERVIEW / SAMPLE DATA</small>
                        <h3>Business insights</h3>
                      </div>
                      <div className="period-chip">
                        Last 12 months <span>⌄</span>
                      </div>
                    </div>

                    <div className="metric-row">
                      <div className="metric-card">
                        <span>Revenue</span>
                        <strong>R 482.4k</strong>
                        <em>↗ 12.8%</em>
                      </div>
                      <div className="metric-card">
                        <span>Orders</span>
                        <strong>1,284</strong>
                        <em>↗ 8.3%</em>
                      </div>
                      <div className="metric-card">
                        <span>Avg. order</span>
                        <strong>R 375.70</strong>
                        <em className="metric-flat">↗ 2.1%</em>
                      </div>
                    </div>

                    <div className="chart-panel">
                      <div className="chart-heading">
                        <span>Performance over time</span>
                        <span className="chart-legend">
                          <i /> Revenue
                        </span>
                      </div>

                      <div className="chart-area">
                        <div className="chart-y-labels">
                          <span>500k</span>
                          <span>350k</span>
                          <span>200k</span>
                          <span>50k</span>
                        </div>
                        <div className="chart-lines">
                          <i />
                          <i />
                          <i />
                          <i />
                          <svg viewBox="0 0 520 132" preserveAspectRatio="none" aria-hidden="true">
                            <defs>
                              <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor="currentColor" stopOpacity=".23" />
                                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <path
                              className="chart-area-fill"
                              d="M0 108 C28 98 37 102 58 89 S91 88 111 92 S147 71 169 79 S199 82 223 62 S255 72 278 61 S319 69 341 42 S372 54 394 43 S430 25 450 38 S489 18 520 9 L520 132 L0 132 Z"
                            />
                            <path
                              className="chart-line"
                              d="M0 108 C28 98 37 102 58 89 S91 88 111 92 S147 71 169 79 S199 82 223 62 S255 72 278 61 S319 69 341 42 S372 54 394 43 S430 25 450 38 S489 18 520 9"
                            />
                          </svg>
                        </div>
                      </div>

                      <div className="chart-months">
                        <span>Jan</span>
                        <span>Mar</span>
                        <span>May</span>
                        <span>Jul</span>
                        <span>Sep</span>
                        <span>Nov</span>
                      </div>
                    </div>

                    <div className="dashboard-bottom-row">
                      <span>Top categories</span>
                      <div className="mini-bars">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <span className="demo-chip">DEMO</span>
                    </div>
                  </div>
                </div>

                <div className="sample-stamp">ILLUSTRATIVE SAMPLE DATA</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Problem Section */}
      <section className="content-section" aria-labelledby="problem-title">
        <div className="page-width">
          <div className="section-heading">
            <h2 id="problem-title">
              The World Runs on Data. <span>Do You Know How to Work With It?</span>
            </h2>
            <p>
              Every day, businesses collect enormous amounts of data. But data alone is not enough.
              Companies need people who can organise information, identify patterns, understand
              numbers and transform complex data into clear insights.
            </p>
          </div>

          <p className="problem-intro">
            Learning data analytics can help you develop practical skills that are valuable across
            different industries.
          </p>

          <div className="problem-grid">
            {PROBLEM_CARDS.map(({ title, description, icon: Icon }) => (
              <article className="problem-card" key={title}>
                <span className="problem-card-icon">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="center-action">
            <a href="#offer" className="button button-primary">
              EXPLORE THE PROGRAMME <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Modules / Tools Section (5-col cards) */}
      <section id="programme" className="content-section tinted-section" aria-labelledby="programme-title">
        <div className="page-width">
          <div className="section-heading">
            <h2 id="programme-title">
              Introducing <span>Data Analytics</span> — From Zero to Professional
            </h2>
            <p>
              A complete online training programme to help you build practical data analytics
              skills, step by step.
            </p>
          </div>

          <div className="modules-grid">
            {MODULES.map(({ number, title, description, icon: Icon, logo, image, featured, bonus }) => (
              <article
                className={`module-card${featured ? ' module-featured' : ''}${image ? ' module-has-image' : ''}`}
                key={number}
              >
                <div className="module-card-top">
                  <span className={`module-card-icon${logo ? ` module-logo-tile logo-bg-${logo}` : ''}`}>
                    {logo ? (
                      <ToolLogo tool={logo} size={24} />
                    ) : (
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    )}
                  </span>
                  <span>{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                {image ? (
                  <div className="module-image-preview">
                    <img
                      src={image}
                      alt={`${title} preview`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : null}
                {bonus ? <span className="bonus-label">BONUS</span> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Main Course / Curriculum Section */}
      <section id="curriculum" className="content-section" aria-labelledby="curriculum-title">
        <div className="page-width">
          <div className="course-heading">
            <span className="eyebrow">YOUR LEARNING PATH</span>
            <h2 id="curriculum-title">Everything you need to start learning data analytics.</h2>
            <p>Excel, SQL, Power BI and Python — from zero to professional</p>
          </div>

          <div className="course-grid">
            <div className="course-visual-card">
              <div className="curriculum-note-box">
                <BookOpen size={20} aria-hidden="true" />
                <span>
                  <strong>Learn one step at a time</strong>
                  <small>Video lessons in English, ready when you are.</small>
                </span>
              </div>

              <div className="course-visual-tools">
                {TOOLS.map(({ name, logo }) => (
                  <div className="course-mini-tool" key={name}>
                    <ToolLogo tool={logo} size={22} />
                    <span>{name}</span>
                  </div>
                ))}
              </div>

              <p className="course-footnote">
                Topic categories shown. Specific lesson titles can be added as the course outline is
                finalised.
              </p>
            </div>

            <div className="course-list-grid">
              <article className="course-list-card">
                <Database aria-hidden="true" />
                <h3>CORE FOUNDATIONS</h3>
                <ul>
                  {CORE_TOPICS.map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="course-list-card">
                <TrendingUp aria-hidden="true" />
                <h3>ANALYSIS &amp; REPORTING</h3>
                <ul>
                  {PRACTICE_TOPICS.map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>

          <div className="center-action course-action">
            <a href="#offer" className="button button-primary">
              GET INSTANT ACCESS NOW <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Bonuses Section */}
      <section className="content-section tinted-section" aria-labelledby="bonus-title">
        <div className="page-width">
          <div className="section-heading">
            <span className="eyebrow">MORE TO SUPPORT YOUR LEARNING</span>
            <h2 id="bonus-title">
              And that’s not all... <span>You also get 2 exclusive bonuses.</span>
            </h2>
            <p className="aqua-copy">
              Extra resources to help you learn from real-looking examples and get to your course
              access with ease.
            </p>
          </div>

          <div className="bonus-grid">
            <article className="bonus-course-card">
              <div className="bonus-visual-stage bonus-visual-stage-image">
                <span className="included-label">INCLUDED</span>
                <img
                  className="bonus-demo-image"
                  src="/assets/aistudio/WhatsApp_Image_2026-12-27_at_22.50.01_72da7abb.jpeg"
                  alt="100+ Power BI Premium Templates dashboard preview"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="bonus-course-copy">
                <span className="bonus-index">BONUS 01</span>
                <h3>100+ Ready-to-Use Dashboards</h3>
                <p>
                  Get access to a collection of more than 100 dashboard templates to explore, study
                  and use as references in your own data analytics projects.
                </p>
                <span className="bonus-includes">
                  <Check size={15} aria-hidden="true" /> Explore. Study. Use as a reference.
                </span>
              </div>
            </article>

            <article className="bonus-course-card">
              <div className="bonus-visual-stage">
                <span className="included-label">INCLUDED</span>
                <div
                  className="phone-scene"
                  aria-label="Illustration of a WhatsApp course access message"
                >
                  <div className="phone-glow" />
                  <div className="phone-frame">
                    <div className="phone-speaker" />
                    <div className="phone-screen">
                      <div className="chat-header">
                        <span className="chat-back">‹</span>
                        <span className="chat-avatar">DA</span>
                        <span className="chat-title">
                          <strong>Course access</strong>
                          <small>business account</small>
                        </span>
                        <MessageCircle size={12} aria-hidden="true" />
                      </div>
                      <div className="chat-day">TODAY</div>
                      <div className="chat-bubble">
                        Your course access is ready.
                        <br />
                        <br />
                        Tap below to open your training.
                        <small>09:41</small>
                      </div>
                      <div className="chat-link-card">
                        <span className="chat-link-icon">
                          <Play size={11} fill="currentColor" aria-hidden="true" />
                        </span>
                        <span>
                          <strong>Open your course</strong>
                          <small>Course access link</small>
                        </span>
                        <ArrowRight size={11} aria-hidden="true" />
                      </div>
                      <div className="chat-input">
                        <span>Message</span>
                        <i>
                          <ArrowRight size={9} aria-hidden="true" />
                        </i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bonus-course-copy">
                <span className="bonus-index">BONUS 02</span>
                <h3>WhatsApp Course Access</h3>
                <p>
                  Receive your course access link directly through WhatsApp, making it convenient to
                  find and access your training whenever you need it.
                </p>
                <span className="bonus-includes">
                  <Check size={15} aria-hidden="true" /> Your course access link, conveniently
                  shared.
                </span>
              </div>
            </article>
          </div>

          <p className="bonus-footnote">
            WhatsApp is used to share your course access link. It is not a live support service or
            delivery of the full course as chat messages.
          </p>
        </div>
      </section>

      {/* 6. Outcomes Section (4x2 grid) */}
      <section className="content-section outcomes-section" aria-labelledby="outcomes-title">
        <div className="page-width">
          <h2 id="outcomes-title">What you’ll explore in the programme</h2>
          <ul className="outcomes-grid">
            {OUTCOMES.map((item) => (
              <li key={item}>
                <span className="check-bubble">
                  <Check aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Audience Section (5-col cards) */}
      <section
        className="content-section tinted-section audience-section"
        aria-labelledby="audience-title"
      >
        <div className="page-width">
          <h2 id="audience-title">Learn at your own pace. Access for a lifetime.</h2>
          <div className="audience-grid">
            {AUDIENCE.map(({ title, description }) => (
              <article className="audience-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Journey Highlight Section */}
      <section className="journey-section" aria-labelledby="journey-title">
        <div className="journey-inner page-width">
          <div className="section-heading">
            <h2 id="journey-title">
              Start building practical data skills — even if you have no previous experience.
            </h2>
            <p>
              Build your understanding from the fundamentals, then explore the tools and techniques
              used to work with data and communicate what you find.
            </p>
          </div>
          <p className="reassurance">Learn one step at a time.</p>
          <div className="learning-path" aria-label="Learning path">
            <span>FROM ZERO</span>
            <ArrowRight aria-hidden="true" />
            <span>FUNDAMENTALS</span>
            <ArrowRight aria-hidden="true" />
            <span>PRACTICE</span>
            <ArrowRight aria-hidden="true" />
            <span>PROFESSIONAL</span>
          </div>
          <div className="center-action">
            <a href="#offer" className="button button-primary">
              START LEARNING <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 9. Steps Section */}
      <section className="content-section" aria-labelledby="steps-title">
        <div className="page-width">
          <div className="section-heading">
            <h2 id="steps-title">How you will access the course</h2>
            <p>
              After purchase, you will receive instructions to access your training. You will also
              receive a course access link through WhatsApp.
            </p>
          </div>
          <div className="steps-grid">
            {STEPS.map((step, index) => (
              <article className="step-card" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
          <div className="whatsapp-note-pill">
            <MessageCircle aria-hidden="true" />
            <span>ACCESS LINK SHARED ON WHATSAPP</span>
          </div>
        </div>
      </section>

      {/* 10. Value / Tools Overview Section */}
      <section className="content-section tinted-section" aria-labelledby="value-title">
        <div className="page-width">
          <div className="section-heading">
            <h2 id="value-title">Four essential tools together in one straightforward offer</h2>
          </div>
          <div className="value-grid">
            {TOOLS.map(({ name, description, logo }) => (
              <article className="value-card" key={name}>
                <div className={`value-card-visual value-logo-stage logo-stage-${logo}`}>
                  <div className="value-logo-frame">
                    <ToolLogo tool={logo} size={78} />
                  </div>
                </div>
                <div className="value-card-body">
                  <p>{name}</p>
                  <small>{description}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Centered Offer Section */}
      <section className="offer-section" id="offer" aria-labelledby="offer-title">
        <div className="offer-card">
          <div className="offer-card-heading">
            <span>A COMPLETE STARTING POINT</span>
            <h2 id="offer-title">Data Analytics</h2>
            <strong>+ 2 EXCLUSIVE BONUSES</strong>
            <p>100+ Ready-to-Use Dashboards + WhatsApp Course Access</p>
          </div>

          <div className="offer-card-body">
            <h3>Here’s what’s included</h3>
            <ul>
              {OFFER_INCLUDES.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="price-block">
              <span>ONE-TIME PAYMENT</span>
              <strong>
                <span>R</span>97
              </strong>
              <span>No subscriptions. No recurring payments.</span>
            </div>

            <a href={CHECKOUT_URL} className="button button-primary offer-cta">
              GET INSTANT ACCESS NOW <ArrowRight size={17} aria-hidden="true" />
            </a>

            <div className="trust-list">
              <span>
                <LockKeyhole aria-hidden="true" /> Secure checkout
              </span>
              <span>
                <Clock3 aria-hidden="true" /> Lifetime access
              </span>
              <span>
                <ShieldCheck aria-hidden="true" /> Digital access
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Guarantee / Certificate Strip */}
      <section className="guarantee-section tinted-section" aria-labelledby="certificate-strip-title">
        <div className="guarantee-inner page-width">
          <div className="guarantee-icon">
            <ShieldCheck aria-hidden="true" />
          </div>
          <div>
            <h2 id="certificate-strip-title">Complete your training and receive your certificate.</h2>
            <p>
              After completing the training programme, you will receive a Certificate of Completion
              to acknowledge your completed learning journey.
            </p>
          </div>
        </div>
      </section>

      {/* 13. FAQ Section */}
      <section id="faq" className="content-section" aria-labelledby="faq-title">
        <div className="faq-inner">
          <h2 id="faq-title">A few questions, answered.</h2>
          <div>
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndices.includes(index);
              return (
                <article className="faq-item" key={faq.question}>
                  <button
                    className="faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`faq-chevron${isOpen ? ' faq-chevron-open' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? <p className="faq-answer">{faq.answer}</p> : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. Final CTA Section */}
      <section className="final-cta-section" aria-labelledby="final-cta-title">
        <div className="final-cta-inner page-width">
          <div className="certificate-stage" aria-label="Illustrative Certificate of Completion">
            <div className="certificate-glow" />
            <div className="certificate-paper">
              <div className="certificate-corner corner-tl" />
              <div className="certificate-corner corner-tr" />
              <div className="certificate-corner corner-bl" />
              <div className="certificate-corner corner-br" />
              <div className="certificate-content">
                <div className="certificate-emblem">
                  <ChartColumn size={18} aria-hidden="true" />
                </div>
                <span className="certificate-brand">DATA ANALYTICS</span>
                <span className="certificate-rule" />
                <span className="certificate-label">CERTIFICATE OF</span>
                <strong>Completion</strong>
                <span className="certificate-subtitle">
                  DATA ANALYTICS — FROM ZERO TO PROFESSIONAL
                </span>
                <span className="certificate-recipient">
                  Presented upon completion of the training programme
                </span>
                <div className="certificate-signature">
                  <i />
                  <span>Course programme</span>
                </div>
                <span className="certificate-seal">
                  <GraduationCap size={16} aria-hidden="true" />
                </span>
              </div>
            </div>
            <span className="certificate-caption">ILLUSTRATIVE CERTIFICATE PREVIEW</span>
          </div>

          <div className="final-cta-copy">
            <h2 id="final-cta-title">
              Your data analytics learning <span>journey starts here.</span>
            </h2>
            <p>
              Start developing practical skills in Excel, SQL, Python and Power BI with a complete
              online training programme designed for learners starting from zero.
            </p>
            <strong>
              <span>R</span>97
            </strong>
            <a href="#offer" className="button button-primary">
              GET INSTANT ACCESS NOW <ArrowRight size={17} aria-hidden="true" />
            </a>
            <p className="microcopy">One-time payment · Lifetime access · Digital training</p>
          </div>
        </div>
      </section>

      {/* 15. Footer */}
      <footer id="footer-links" className="site-footer">
        <div className="footer-inner page-width">
          <a href="#top" className="footer-brand">
            <ChartColumn size={16} aria-hidden="true" />
            <span>Data Analytics – From Zero to Professional</span>
          </a>

          <nav className="footer-links" aria-label="Footer links">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href || '#footer-links'}
                onClick={(event) => handleFooterLink(event, link.href, link.label)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#offer" className="footer-cta-link">
            R97 · START LEARNING <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="footer-bottom page-width">
          <span>© {new Date().getFullYear()} Data Analytics – From Zero to Professional</span>
          <p>
            This programme is educational and does not guarantee employment, income or specific
            career outcomes.
          </p>
        </div>
      </footer>

      {notice && (
        <div className="notice-toast" role="status" aria-live="polite">
          <span className="notice-icon">
            <Check size={16} aria-hidden="true" />
          </span>
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice('')} aria-label="Dismiss message">
            ×
          </button>
        </div>
      )}
    </main>
  );
}
