import * as React from 'react';
import styles from './NxpDashboard.module.scss';
import type { INxpDashboardProps } from './INxpDashboardProps';

// ── Animated Counter Hook ───────────────────────────────────────────────
function useAnimatedCounter(end: number, duration: number, start: boolean): number {
  const [value, setValue] = React.useState(0);
  React.useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    let rafId: number;
    const step = (ts: number): void => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setValue(Math.floor(progress * end));
      if (progress < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [end, duration, start]);
  return value;
}

// ── KPI Card Sub-Component ─────────────────────────────────────────────
interface IKpiCardProps {
  icon: string;
  label: string;
  value: number;
  suffix: string;
  color: string;
  animate: boolean;
}

const KpiCard: React.FC<IKpiCardProps> = ({ icon, label, value, suffix, color, animate }) => {
  const displayValue = useAnimatedCounter(value, 2000, animate);
  return (
    <div className={styles.kpiCard} style={{ borderTopColor: color }}>
      <div className={styles.kpiIcon} style={{ color }}>{icon}</div>
      <div className={styles.kpiValue}>
        {displayValue.toLocaleString()}{suffix}
      </div>
      <div className={styles.kpiLabel}>{label}</div>
    </div>
  );
};

// ── Product Card Sub-Component ──────────────────────────────────────────
interface IProductCardProps {
  icon: string;
  title: string;
  description: string;
  highlights: string[];
  accentColor: string;
}

const ProductCard: React.FC<IProductCardProps> = ({ icon, title, description, highlights, accentColor }) => (
  <div className={styles.productCard}>
    <div className={styles.productIconWrap} style={{ background: accentColor }}>
      <span className={styles.productIcon}>{icon}</span>
    </div>
    <h3 className={styles.productTitle}>{title}</h3>
    <p className={styles.productDesc}>{description}</p>
    <ul className={styles.productHighlights}>
      {highlights.map((h, i) => <li key={i}>{h}</li>)}
    </ul>
  </div>
);

// ── News Item Sub-Component ────────────────────────────────────────────
interface INewsItemProps {
  date: string;
  category: string;
  title: string;
  summary: string;
  categoryColor: string;
}

const NewsItem: React.FC<INewsItemProps> = ({ date, category, title, summary, categoryColor }) => (
  <div className={styles.newsItem}>
    <div className={styles.newsDate}>{date}</div>
    <div className={styles.newsContent}>
      <span className={styles.newsCategory} style={{ background: categoryColor }}>{category}</span>
      <h4 className={styles.newsTitle}>{title}</h4>
      <p className={styles.newsSummary}>{summary}</p>
    </div>
  </div>
);

// ── Quick Link Sub-Component ───────────────────────────────────────────
interface IQuickLinkProps {
  icon: string;
  label: string;
  description: string;
}

const QuickLink: React.FC<IQuickLinkProps> = ({ icon, label, description }) => (
  <div className={styles.quickLink}>
    <span className={styles.quickLinkIcon}>{icon}</span>
    <div>
      <div className={styles.quickLinkLabel}>{label}</div>
      <div className={styles.quickLinkDesc}>{description}</div>
    </div>
    <span className={styles.quickLinkArrow}>→</span>
  </div>
);

// ── DATA ────────────────────────────────────────────────────────────────
const KPI_DATA: IKpiCardProps[] = [
  { icon: '💰', label: 'Annual Revenue (USD)', value: 13276, suffix: 'M', color: '#f9a825', animate: true },
  { icon: '👥', label: 'Employees Worldwide', value: 34500, suffix: '+', color: '#1565c0', animate: true },
  { icon: '📜', label: 'Active Patents', value: 11000, suffix: '+', color: '#2e7d32', animate: true },
  { icon: '🏭', label: 'Manufacturing Sites', value: 25, suffix: '', color: '#6a1b9a', animate: true },
];

const PRODUCT_DATA: IProductCardProps[] = [
  {
    icon: '🚗', title: 'Automotive',
    description: 'Market leader in automotive semiconductor solutions powering the vehicles of tomorrow.',
    highlights: ['ADAS & Autonomous Driving', 'Vehicle Networking (CAN/LIN/Ethernet)', 'Electrification & Battery Management', 'In-Vehicle Infotainment'],
    accentColor: 'linear-gradient(135deg, #f9a825, #ff8f00)'
  },
  {
    icon: '📡', title: 'Industrial & IoT',
    description: 'Enabling smart connections across industrial automation and edge intelligence.',
    highlights: ['Edge Processing & AI/ML', 'Industrial Ethernet & TSN', 'Secure Element Solutions', 'Sensor Fusion Platforms'],
    accentColor: 'linear-gradient(135deg, #1565c0, #0d47a1)'
  },
  {
    icon: '📱', title: 'Mobile & Communications',
    description: 'Secure, connected experiences for mobile devices and communication infrastructure.',
    highlights: ['NFC & Secure Transactions', 'Ultra-Wideband (UWB)', 'eSIM & Embedded SIM', '5G Infrastructure'],
    accentColor: 'linear-gradient(135deg, #2e7d32, #1b5e20)'
  },
  {
    icon: '🌐', title: 'Communication Infrastructure',
    description: 'High-performance processing for network edge, access, and core infrastructure.',
    highlights: ['Layerscape® Processors', 'RF Power Amplifiers', 'Network Processing', 'Baseband Solutions'],
    accentColor: 'linear-gradient(135deg, #6a1b9a, #4a148c)'
  },
];

const NEWS_DATA: INewsItemProps[] = [
  { date: 'Feb 28, 2026', category: 'Innovation', title: 'NXP Launches Next-Gen S32 Automotive Platform', summary: 'New vehicle computer architecture unifies ADAS, gateway, and zone control in a single scalable platform.', categoryColor: '#f9a825' },
  { date: 'Feb 15, 2026', category: 'Sustainability', title: 'Carbon Neutral Operations Target Reached in EMEA Facilities', summary: 'All European manufacturing sites now operate at net-zero carbon emissions ahead of 2027 schedule.', categoryColor: '#2e7d32' },
  { date: 'Feb 03, 2026', category: 'Partnership', title: 'Expanded Collaboration with Top-Tier OEMs for EV Solutions', summary: 'Strategic partnerships accelerate battery management and powertrain solutions for next-generation electric vehicles.', categoryColor: '#1565c0' },
  { date: 'Jan 20, 2026', category: 'Technology', title: 'UWB Technology Adopted in Smart Factory Standard', summary: 'NXP Ultra-Wideband platform selected as foundation for Industry 4.0 precise positioning standard.', categoryColor: '#6a1b9a' },
];

const QUICK_LINKS: IQuickLinkProps[] = [
  { icon: '📊', label: 'Quarterly Earnings', description: 'View latest financial results' },
  { icon: '🔬', label: 'R&D Innovation Hub', description: 'Explore research initiatives' },
  { icon: '📋', label: 'Project Tracker', description: 'Monitor program milestones' },
  { icon: '🎓', label: 'Learning Portal', description: 'Training & certifications' },
  { icon: '🤝', label: 'Supplier Center', description: 'Supply chain management' },
  { icon: '🛡️', label: 'Security Center', description: 'Policies & compliance' },
];

// ── Main Dashboard Component ────────────────────────────────────────────
const NxpDashboard: React.FC<INxpDashboardProps> = (props) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState<string>('all');
  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  React.useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const filteredNews = activeTab === 'all'
    ? NEWS_DATA
    : NEWS_DATA.filter((n) => n.category.toLowerCase() === activeTab);

  return (
    <div className={`${styles.nxpDashboard} ${isVisible ? styles.visible : ''}`}>

      {/* ══ HERO SECTION ══ */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroParticles}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className={styles.particle} style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }} />
          ))}
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>🔶 NXP SEMICONDUCTORS</div>
          <h1 className={styles.heroTitle}>
            Secure Connections<br />
            <span className={styles.heroHighlight}>for a Smarter World</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Welcome back, <strong>{props.userDisplayName}</strong> — here is your NXP intranet dashboard
          </p>
          <div className={styles.heroMeta}>
            <span>📅 {currentDate}</span>
            <span className={styles.heroDot}>•</span>
            <span>📍 Eindhoven, Netherlands</span>
            <span className={styles.heroDot}>•</span>
            <span className={styles.heroLive}>● Live Data</span>
          </div>
        </div>
        <div className={styles.heroWave}>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="#f5f7fa" />
          </svg>
        </div>
      </section>

      {/* ══ KPI SECTION ══ */}
      <section className={styles.kpiSection}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionIcon}>📈</span>
          Key Performance Indicators
        </h2>
        <div className={styles.kpiGrid}>
          {KPI_DATA.map((kpi, i) => (
            <KpiCard key={i} {...kpi} animate={isVisible && props.showAnimations} />
          ))}
        </div>
      </section>

      {/* ══ PRODUCTS SECTION ══ */}
      <section className={styles.productsSection}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionIcon}>🧩</span>
          Product Portfolio
        </h2>
        <p className={styles.sectionSubtitle}>
          World-leading semiconductor solutions across four strategic market segments
        </p>
        <div className={styles.productGrid}>
          {PRODUCT_DATA.map((product, i) => (
            <ProductCard key={i} {...product} />
          ))}
        </div>
      </section>

      {/* ══ NEWS + QUICK LINKS SECTION ══ */}
      <section className={styles.bottomSection}>
        <div className={styles.newsPanel}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionIcon}>📰</span>
            Latest Announcements
          </h2>
          <div className={styles.newsTabs}>
            {['all', 'innovation', 'sustainability', 'partnership', 'technology'].map((tab) => (
              <button
                key={tab}
                className={`${styles.newsTab} ${activeTab === tab ? styles.newsTabActive : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div className={styles.newsList}>
            {filteredNews.map((news, i) => (
              <NewsItem key={i} {...news} />
            ))}
          </div>
        </div>

        <div className={styles.quickLinksPanel}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionIcon}>⚡</span>
            Quick Access
          </h2>
          <div className={styles.quickLinksList}>
            {QUICK_LINKS.map((link, i) => (
              <QuickLink key={i} {...link} />
            ))}
          </div>

          {/* ── Mini Stock Ticker ── */}
          <div className={styles.stockTicker}>
            <div className={styles.stockHeader}>
              <span>NXPI</span>
              <span className={styles.stockExchange}>NASDAQ</span>
            </div>
            <div className={styles.stockPrice}>$248.35</div>
            <div className={styles.stockChange}>▲ $3.12 (1.27%)</div>
            <div className={styles.stockMeta}>Last updated: Market close</div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <span>© 2026 NXP Semiconductors N.V. — SharePoint Intranet</span>
          <span className={styles.footerEnv}>{props.environmentMessage}</span>
        </div>
      </footer>
    </div>
  );
};

export default NxpDashboard;
