// All content for Arun's portfolio

export const nav = {
  wordmark: 'ARUN',
  links: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Stats', href: '#stats' },
    { label: 'Arsenal', href: '#arsenal' },
    { label: 'Contact', href: '#contact' },
  ],
  resume: { label: 'Resume', href: '/Arun_Resume.pdf' },
};

export const hero = {
  name: 'Arun',
  topLabel: 'AI ENGINEER | IIIT VADODARA',
  quote: { text: 'Trained on curiosity, ', em: 'rendered', rest: ' in light.' },
  quoteAlternates: [
    'Carved in code, *rendered* in light',
    'Every epoch, a little less *noise*',
    'Learned from *data*, shaped by light',
  ],
  detail: '52,000 points of light. Move through me and watch me come back.',
  scrollHint: 'Scroll',
};

export const about = {
  heading: { text: 'I build AI systems that ', em: 'act', rest: ', not just answer.' },
  supportingText: "Currently exploring agentic architectures where AI tools don't replace human judgment; they augment it. My work sits at the intersection of multi-agent orchestration, voice interfaces, and competitive problem-solving.",
  facts: [
    { index: '01', label: 'Studying', value: 'B.Tech CSE (AI/ML), IIIT Vadodara, batch 2025–2029' },
    { index: '02', label: 'Building', value: 'multi-agent pipelines, voice-controlled desktop AI, LLM tooling' },
    { index: '03', label: 'Competing', value: 'LeetCode Guardian (rating 2,142), top 1.28% globally' },
    { index: '04', label: 'Interested in', value: 'agentic AI, systems that keep a human in the loop' },
  ],
  resumeLink: { label: 'Download resume ↓', href: '/Arun_Resume.pdf' },
  marqueeWords: ['Agents', 'DSA', 'Gemini', 'MCP', 'C++', 'Python'],
};

export const projects = {
  heading: { text: 'Selected ', em: 'work' },
  items: [
    {
      number: '01',
      title: 'PTG Orchestrator',
      pitch: 'Pluggable Task Graph bug-fixing pipeline',
      tags: ['Multi-agent', 'MCP', 'Gemini', 'Vanilla JS'],
      bullets: [
        'Architect emits a typed JSON task graph',
        'Executor reads/writes the workspace through a pluggable MCP layer',
        'A Human-in-the-Loop gate shows a live side-by-side diff before any write, and the Auditor gives a PASS/FAIL security + logic verdict',
      ],
      github: 'https://github.com/Arunhere1907/ptg-orchestrator',
      live: 'https://arunhere1907.github.io/ptg-orchestrator/',
    },
    {
      number: '02',
      title: 'ADVENT 2.0',
      pitch: 'A voice-controlled AI assistant for Windows',
      tags: ['Python', 'Electron', 'Gemini / GPT', 'WebSockets', 'Voice'],
      bullets: [
        'floating arc-reactor widget with chat panel and visual states',
        'system automation, WhatsApp messaging/scheduling, screenshot analysis with vision AI',
        'LeetCode stats, productivity reports and custom command learning',
      ],
      github: 'https://github.com/Arunhere1907/ADVENT-2.0',
      live: null,
    },
  ],
};

export const stats = {
  marqueeText: 'LEETCODE · GUARDIAN · 2142 · C++ · DSA ·',
  numbers: [
    { value: 2142, label: 'contest rating (Guardian)' },
    { value: 1.28, label: 'Top % globally', prefix: 'Top ', suffix: '%' },
    { value: 11019, label: 'global rank' },
    { value: 33, label: 'contests' },
    { value: 858, label: 'problems solved' },
    { value: 271, label: 'Easy', parent: 'problems solved' },
    { value: 469, label: 'Medium', parent: 'problems solved' },
    { value: 118, label: 'Hard', parent: 'problems solved' },
    { value: 12, label: 'badges' },
    { value: 1285, label: 'submissions in the past year' },
    { value: 199, label: 'day max streak' },
  ],
  link: { label: 'View LeetCode profile ↗', href: 'https://leetcode.com/u/Arunhere_1907/' },
};

export const arsenal = {
  heading: { text: 'Technical ', em: 'arsenal' },
  caption: 'scroll | the spiral turns with you',
  tiles: [
    { name: 'C', category: 'LANGUAGE' },
    { name: 'C++', category: 'LANGUAGE' },
    { name: 'Python', category: 'LANGUAGE' },
    { name: 'JavaScript', category: 'LANGUAGE' },
    { name: 'TypeScript', category: 'LANGUAGE' },
    { name: 'HTML/CSS', category: 'LANGUAGE' },
    { name: 'SQL', category: 'LANGUAGE' },
    { name: 'React', category: 'WEB' },
    { name: 'Vite', category: 'WEB' },
    { name: 'Node.js', category: 'WEB' },
    { name: 'Three.js', category: 'WEB' },
    { name: 'GSAP', category: 'WEB' },
    { name: 'Electron', category: 'WEB' },
    { name: 'WebSockets', category: 'WEB' },
    { name: 'Gemini API', category: 'AI' },
    { name: 'OpenAI API', category: 'AI' },
    { name: 'MCP', category: 'AI' },
    { name: 'LLM Agents', category: 'AI' },
    { name: 'Prompt Engineering', category: 'AI' },
    { name: 'Machine Learning', category: 'AI' },
    { name: 'SQLite', category: 'DATA' },
    { name: 'PostgreSQL', category: 'DATA' },
    { name: 'Git', category: 'TOOLS' },
    { name: 'GitHub', category: 'TOOLS' },
    { name: 'Linux', category: 'TOOLS' },
    { name: 'Vercel', category: 'TOOLS' },
    { name: 'DSA', category: 'CORE' },
    { name: 'Competitive Programming', category: 'CORE' },
    { name: 'Operating Systems (xv6)', category: 'CORE' },
    { name: 'CTFs', category: 'CORE' },
  ],
  mobileCount: 16,
};

export const contact = {
  heading: { text: "Let's ", em: 'talk', rest: '.' },
  links: [
    { label: 'Email', href: 'mailto:arun.here01@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arungill-1907-yo/' },
    { label: 'GitHub', href: 'https://github.com/Arunhere1907' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/Arunhere_1907/' },
    { label: 'Resume (PDF)', href: '/Arun_Resume.pdf' },
  ],
};

export const footer = {
  copyright: '© 2026 Arun | Built with code and light',
  backToTop: 'Back to top',
};

// Inline SVG grain pattern data-URI
export const grainDataURI = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E`;
