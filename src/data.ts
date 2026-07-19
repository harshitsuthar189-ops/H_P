import { Project, Skill, MarketTicker } from './types';

export const PERSONAL_INFO = {
  name: 'Harshit N. Suthar',
  title: 'Full-Stack Developer & Quantitative Trader',
  bio: 'I bridge the gap between elegant high-performance code and quantitative market analysis. Specializing in Node.js, modern JavaScript frameworks, responsive CSS architecture, and technical trading systems.',
  phone: '9978157260',
  email: 'harshitsuthar189@gmail.com',
  instagram: 'bhavani33.33',
  github: 'harshitsuthar189-ops',
  location: 'India',
};

export const PROJECTS: Project[] = [
  {
    id: 'porsche-web',
    title: 'Porsche Premium Web Concept',
    description: 'A luxurious interactive website concept for Porsche, engineered with impeccable UI/UX, fluid transitions, and a futuristic dark aesthetic.',
    url: 'https://porscheweb-qqxxrm6q.manus.space/',
    category: 'development',
    tech: ['React', 'Tailwind CSS', 'UI/UX Design', 'motion', 'Responsive'],
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 'purani-cricket',
    title: 'Puranic Cricket Academy Rajpipla',
    description: 'Full-fledged sports academy website showcasing coaching schedules, training regimens, and an interactive contact system.',
    url: 'https://puranicricketacademy.github.io/cricket-rajpipla-/',
    category: 'landing-page',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
    image: 'https://images.unsplash.com/photo-1531415080290-bc9b8998073a?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 'portfolio-v2',
    title: 'Modern Personal Portfolio v2',
    description: 'An advanced web-based resume highlighting professional developer competencies, custom styled-components, and contact routes.',
    url: 'https://harshitsuthar189-ops.github.io/portfolio_My/',
    category: 'development',
    tech: ['HTML', 'CSS', 'JavaScript', 'CSS Animations'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'portfolio-v1',
    title: 'Minimalist Web Portfolio v1',
    description: 'The foundational portfolio structure laying out core credentials, skills progression bars, and responsive media queries.',
    url: 'https://harshitsuthar189-ops.github.io/my-portfolio/',
    category: 'development',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
  },
];

export const SKILLS: Skill[] = [
  // Development
  { name: 'Node.js', category: 'development', proficiency: 92, iconName: 'Server' },
  { name: 'JavaScript (main.js)', category: 'development', proficiency: 95, iconName: 'Code' },
  { name: 'React / Vite', category: 'development', proficiency: 88, iconName: 'Cpu' },
  { name: 'HTML5 / CSS3', category: 'development', proficiency: 95, iconName: 'FileCode' },
  { name: 'Tailwind CSS', category: 'development', proficiency: 90, iconName: 'Wind' },
  
  // Trading
  { name: 'Technical Analysis', category: 'trading', proficiency: 90, iconName: 'TrendingUp' },
  { name: 'Price Action', category: 'trading', proficiency: 88, iconName: 'Activity' },
  { name: 'Risk Management', category: 'trading', proficiency: 94, iconName: 'ShieldAlert' },
  { name: 'Backtesting & Execution', category: 'trading', proficiency: 85, iconName: 'Terminal' },

  // UI/UX Design
  { name: 'UI/UX Design', category: 'design', proficiency: 89, iconName: 'Layout' },
  { name: 'Responsive Architecture', category: 'design', proficiency: 93, iconName: 'Smartphone' },
  { name: 'Interaction Animation', category: 'design', proficiency: 87, iconName: 'Zap' },
];

export const INITIAL_TICKERS: MarketTicker[] = [
  {
    symbol: 'BTC/USD',
    name: 'Bitcoin',
    price: 64230.50,
    change: 1245.20,
    changePercent: 1.98,
    history: [62100, 62400, 62900, 62500, 63100, 63800, 64230.5],
    category: 'crypto'
  },
  {
    symbol: 'ETH/USD',
    name: 'Ethereum',
    price: 3450.75,
    change: -45.10,
    changePercent: -1.29,
    history: [3560, 3540, 3510, 3520, 3490, 3480, 3450.75],
    category: 'crypto'
  },
  {
    symbol: 'SPY',
    name: 'S&P 500 ETF',
    price: 542.80,
    change: 3.40,
    changePercent: 0.63,
    history: [538, 539, 541, 540, 541, 542, 542.8],
    category: 'stocks'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 224.50,
    change: 12.10,
    changePercent: 5.70,
    history: [205, 208, 212, 215, 214, 218, 224.5],
    category: 'stocks'
  },
  {
    symbol: 'EUR/USD',
    name: 'Euro / US Dollar',
    price: 1.0845,
    change: 0.0022,
    changePercent: 0.20,
    history: [1.081, 1.082, 1.083, 1.082, 1.083, 1.084, 1.0845],
    category: 'forex'
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 118.25,
    change: -2.40,
    changePercent: -1.99,
    history: [122, 121, 120, 121, 119, 117, 118.25],
    category: 'stocks'
  }
];
