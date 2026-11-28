/* Page content that the scripts render. Edit copy and image paths here, not in the section scripts.
   Image paths follow assets/images/<section>/<desktop|mobile>/ (see docs/ASSETS.md). */

const IMG = 'assets/images';

/* Logo widths are set for equal visual weight, not equal height: each logo gets about the same inked area
   (width × height ≈ 3000px²), nudged up for light or thin marks and down for dense ones.
   Wide wordmarks come out shorter, compact marks taller. They render at 66.6% of these widths (56.6% on mobile), and never wider than their cell. */
export const LOGOS = [
  ['amazon', 'Amazon', 95], ['microsoft', 'Microsoft', 122], ['oracle', 'Oracle', 136], ['walmart', 'Walmart', 117], ['havells', 'Havells', 118],
  ['techmahindra', 'Tech Mahindra', 105], ['syngene', 'Syngene', 111], ['gehealthcare', 'GE HealthCare', 146], ['commbank', 'Commonwealth Bank', 72]
].map(([file, alt, w]) => ({ src: `${IMG}/logos/logo-${file}.svg`, alt, w }));

export const REASONS = [
  { name: 'Connect', title: "Build connections you can count on", text: "Connect with verified HR heads, founders and CXOs who understand your professional challenges. Exchange perspectives, seek advice and learn how others approach similar decisions.", points: ["Members-only peer discussions", "Priority access to IHRC events", "Verified network of HR and business leaders"], quote: 'The conversations you cannot have on LinkedIn.', alt: 'You at the centre of the table, connecting to the seats around you and the wider network behind each one' },
  { name: 'Learn', title: "Learn what works from those who've tried it", text: "Get first-hand insights from experienced HR professionals through webinars, expert-led sessions and industry research.", points: ["Exclusive webinars and learning sessions", "Insights from past India HR Conclaves", "Industry research and member-written articles"], quote: 'Real answers from people who have been there.', alt: 'One seat at the table speaking while signals travel across the room' },
  { name: 'Grow', title: "Make your voice heard across the HR community", text: "Share your perspectives on important HR issues, publish your articles and build recognition among industry peers through IHRC to reach a wider audience.", points: ["Publish your articles on IHRC", "Contribute to discussions on current HR issues", "Get recognised for your contributions"], quote: 'Be known for how you think, not just your title.', alt: 'One seat moving to the centre of the table as every other seat points to it' },
  { name: 'Thrive', title: "Bring financial wellbeing into your workplace", text: "IHRC helps you explore ways to improve employees' financial awareness through expert-led sessions on taxation, salary structures and financial planning. You can also extend these learning opportunities to your organisation.", points: ["Expert-led financial wellbeing sessions", "Practical insights on tax and financial planning", "Opportunities to organise sessions for your employees"], stat: '2 in 3 professionals say personal finances add to their stress during work hours.', source: '1 Finance workplace survey, 2026 (637 professionals, six metros)', alt: 'A steady pulse running across the table with every seat lit' }
];

export const REASON_ICONS = [
  '<rect x="20" y="4" width="8" height="8"/><rect x="4" y="36" width="8" height="8"/><rect x="36" y="36" width="8" height="8"/><path d="M24 12v12M24 24L8 36M24 24l16 12"/>',
  '<path d="M10 4h20l8 8v32H10z"/><path d="M30 4v8h8M16 22h16M16 29h16M16 36h10"/>',
  '<rect x="18" y="6" width="12" height="22" rx="6"/><path d="M12 24a12 12 0 0 0 24 0M24 36v6M18 42h12"/>',
  '<path d="M6 26h9l4-9 6 18 5-12 3 3h9"/>'
];

/* Off the record cards. type: 'question' (from the community), 'opinion' (from the community) or 'quote' (from a Conclave).
   Mix the three freely. Only the first 6 show (SHOW in js/sections/record.js); the last row fades out. */
export const FILE_TYPES = { question: 'Community question', opinion: 'Community opinion', quote: 'Conclave quote' };
/* Bottom line of each card: where it came from. */
export const FILE_SOURCE = { question: 'Raised at', opinion: 'Shared in', quote: 'Said at' };

/* PLACEHOLDER: the opinion and quote cards below are sample text until Nikita's team shares the real ones. */
export const FILES = [
  { type: 'question', no: '014', a: 'Is the ', x: '70-hour', b: ' work week a breakthrough, or a burnout plan?', where: 'India HR Conclave 2025', tag: 'The 70-hour week' },
  { type: 'opinion', placeholder: true, a: 'Most ', x: 'wellness programmes', b: ' fail because nobody asks employees what they actually need.', where: 'Community discussion' },
  { type: 'quote', placeholder: true, a: 'The best HR decision I made this year was ', x: 'saying no', b: ' to a policy everyone wanted.', where: 'India HR Conclave 2026' },
  { type: 'question', no: '027', a: 'When ', x: 'AI', b: ' can do the rest, what do we still need people for?', where: 'India HR Conclave 2026', tag: 'AI and people' },
  { type: 'question', no: '031', a: 'Our people earn well. So why are they ', x: 'running short', b: ' every month?', where: 'India HR Mixer 2024', tag: 'Money stress' },
  { type: 'opinion', placeholder: true, a: 'Hybrid work did not break culture. ', x: 'Weak managers', b: ' did.', where: 'Community discussion' },
  { type: 'question', no: '038', a: 'How do you convince the board that ', x: 'burnout', b: ' is a business problem?', where: 'Closed-door session', tag: 'Burnout' },
  { type: 'question', no: '042', a: 'Which ', x: 'benefits', b: ' are worth keeping when everyone is cutting costs?', where: 'Closed-door session', tag: 'Benefits' },
  { type: 'question', no: '049', a: 'What does an inclusive workplace look like when ', x: 'nobody', b: ' is watching?', where: 'India HR Conclave 2025', tag: 'Inclusion' }
];

export const SPEAKER_PHOTOS = {
  'S. Ramann': 'speaker-ramann.jpg', 'Dilip Sinha': 'speaker-sinha.jpg', 'Prabir Jha': 'speaker-jha.jpg',
  'Mussarat Hussain': 'speaker-hussain.jpg', 'Padma Priya Saraswatula': 'speaker-saraswatula.jpg', 'Mukesh Jain': 'speaker-jain.jpg'
};
export const speakerSrc = (file) => `${IMG}/gatherings/speakers/${file}`;

export const EDITIONS = [
  { file: 'gatherings-conclave-2026.jpg', pos: '50% 14%', label: 'INDIA HR CONCLAVE 2026', title: 'The Human Edge', watch: 'Watch India HR Conclave 2026', meta: '500+ founders, HR heads & CXOs | 20+ speakers',
    intro: 'As AI takes on more tasks, what remains uniquely human? The Human Edge explored the judgement, empathy and trust that shape leadership, employee wellbeing and the future of work.',
    peopleLabel: 'SPEAKERS', people: [['S. Ramann', 'Chairperson, PFRDA'], ['Dilip Sinha', 'President & CHRO, Jindal Steel Ltd'], ['Prabir Jha', 'Founder & CEO, Prabir Jha People Advisory'], ['Mussarat Hussain', 'Head of HR, Suzuki R&D Center, India'], ['Padma Priya Saraswatula', 'Partner & Executive Director, IBM Consulting'], ['Mukesh Jain', 'CTO & Executive Vice President, Capgemini']] },
  { file: 'gatherings-conclave-2025.jpg', pos: '50% 40%', label: 'INDIA HR CONCLAVE 2025', title: 'Empower. Upskill. Grow.', watch: 'Watch India HR Conclave 2025', meta: '4 April 2025 · Courtyard by Marriott, Bengaluru · 200+ leaders',
    intro: 'Over 200 founders, CXOs and leaders came together for a packed day of conversations that mattered. From shaping personal presence and tackling burnout to building more inclusive, growth-focused workplaces.',
    peopleLabel: 'AWARD WINNERS', people: [['Rajesh Pal', 'Thought Leader of the Year · Head HR, American Air Filter'], ['Aparna Sharma', 'Woman Leader of the Year · Author & HR Thought Leader'], ['Gloria Davis', 'Talent Acquisition Leader Award · MBB Labs'], ['Prabhakar Jaiswal', 'Talent Acquisition Leader Award · Syngene International']] },
  { file: 'gatherings-mixer-2024.jpg', pos: '50% 62%', label: 'INDIA HR MIXER 2024', title: 'India HR Mixer', watch: 'Watch India HR Mixer 2024', meta: 'Mumbai',
    intro: 'A focused circle of HR and business leaders came together to reflect on what truly supports people at work. From financial wellness to evolving employee expectations, the day was rooted in honest dialogue and meaningful exchange.',
    peopleLabel: 'COMPANIES IN THE ROOM', people: [['Zepto', 'HR Mixer 2024'], ['Borosil', 'HR Mixer 2024'], ['Welspun', 'HR Mixer 2024'], ['Lalit Suri', 'HR Mixer 2024'], ['HCLTech', 'HR Mixer 2024']] }
];
export const gatheringSrc = (file, size) => `${IMG}/gatherings/${size}/${file}`;
