/* Page content that the scripts render. Edit copy and image paths here, not in the section scripts.
   Image paths follow assets/images/<section>/<desktop|mobile>/ (see docs/ASSETS.md). */

const IMG = 'assets/images';

export const LOGOS = [
  ['amazon', 'Amazon'], ['microsoft', 'Microsoft'], ['oracle', 'Oracle'], ['walmart', 'Walmart'], ['havells', 'Havells'],
  ['techmahindra', 'Tech Mahindra'], ['syngene', 'Syngene'], ['gehealthcare', 'GE HealthCare'], ['commbank', 'Commonwealth Bank']
].map(([file, alt]) => ({ src: `${IMG}/logos/logo-${file}.svg`, alt }));

export const REASONS = [
  { name: 'Connect', title: 'Peers who face what you face.', text: 'A verified room of HR leaders and professionals. Ask the questions you would only ask a trusted colleague, and hear how others are handling them.', points: ['Members-only discussions and opinions', 'Priority access to IHRC events', 'Verified members only, no selling'], quote: 'The conversations you cannot have on LinkedIn.', alt: 'You at the centre of the table, connecting to the seats around you and the wider network behind each one' },
  { name: 'Learn', title: 'Learn from people who have done the job.', text: 'Sessions, webinars and the India HR Conclave, led by practitioners on the questions HR leaders are actually facing this year.', points: ['Members-only webinars', 'Keynotes and panels at the India HR Conclave', 'Blogs written by fellow members'], quote: 'Real answers from people who have been there.', alt: 'One seat at the table speaking while signals travel across the room' },
  { name: 'Grow', title: 'Put your thinking in front of your peers.', text: 'Publish your perspective, share your opinion on the issues shaping HR, and build a profile your peers recognise.', points: ['Publish your own blogs on IHRC', 'Share opinions on topical HR questions', 'Get featured for your contributions'], quote: 'Be known for how you think, not just your title.', alt: 'One seat moving to the centre of the table as every other seat points to it' },
  { name: 'Thrive', title: 'Look after the people who look after everyone.', text: 'Wellbeing for HR leaders, including financial wellbeing. Expert-led, plain-language sessions on tax, salary structuring and planning, with no sales pressure. When you are ready, the same clarity for your team.', points: ['Wellbeing sessions for members', 'Nothing sold to you', 'Bring it to your team, when you choose'], stat: '2 in 3 professionals say personal finances add to their stress during work hours.', source: '1 Finance workplace survey, 2026 (637 professionals, six metros)', alt: 'A steady pulse running across the table with every seat lit' }
];

export const REASON_ICONS = [
  '<rect x="20" y="4" width="8" height="8"/><rect x="4" y="36" width="8" height="8"/><rect x="36" y="36" width="8" height="8"/><path d="M24 12v12M24 24L8 36M24 24l16 12"/>',
  '<path d="M10 4h20l8 8v32H10z"/><path d="M30 4v8h8M16 22h16M16 29h16M16 36h10"/>',
  '<rect x="18" y="6" width="12" height="22" rx="6"/><path d="M12 24a12 12 0 0 0 24 0M24 36v6M18 42h12"/>',
  '<path d="M6 26h9l4-9 6 18 5-12 3 3h9"/>'
];

export const FILES = [
  { no: '014', a: 'Is the ', x: '70-hour', b: ' work week a breakthrough, or a burnout plan?', where: 'India HR Conclave 2025', tag: 'The 70-hour week' },
  { no: '027', a: 'When ', x: 'AI', b: ' can do the rest, what do we still need people for?', where: 'India HR Conclave 2026', tag: 'AI and people' },
  { no: '031', a: 'Our people earn well. So why are they ', x: 'running short', b: ' every month?', where: 'India HR Mixer 2024', tag: 'Money stress' },
  { no: '038', a: 'How do you convince the board that ', x: 'burnout', b: ' is a business problem?', where: 'Closed-door session', tag: 'Burnout' },
  { no: '042', a: 'Which ', x: 'benefits', b: ' are worth keeping when everyone is cutting costs?', where: 'Closed-door session', tag: 'Benefits' },
  { no: '049', a: 'What does an inclusive workplace look like when ', x: 'nobody', b: ' is watching?', where: 'India HR Conclave 2025', tag: 'Inclusion' }
];

export const SPEAKER_PHOTOS = {
  'S. Ramann': 'speaker-ramann.jpg', 'Dilip Sinha': 'speaker-sinha.jpg', 'Prabir Jha': 'speaker-jha.jpg',
  'Mussarat Hussain': 'speaker-hussain.jpg', 'Padma Priya Saraswatula': 'speaker-saraswatula.jpg', 'Mukesh Jain': 'speaker-jain.jpg'
};
export const speakerSrc = (file) => `${IMG}/gatherings/speakers/${file}`;

export const EDITIONS = [
  { file: 'gatherings-conclave-2026.jpg', pos: '50% 14%', label: 'INDIA HR CONCLAVE 2026', title: 'The Human Edge', watch: 'Watch India HR Conclave 2026', meta: '500+ founders, HR heads & CXOs · 20+ speakers',
    intro: 'As AI reshapes what organisations can automate, this conclave focuses on what remains irreplaceably human. How we lead, how we care for our people, and how we renegotiate the terms of work itself.',
    peopleLabel: 'SPEAKERS', people: [['S. Ramann', 'Chairperson, PFRDA'], ['Dilip Sinha', 'President & CHRO, Jindal Steel Ltd'], ['Prabir Jha', 'Founder & CEO, Prabir Jha People Advisory'], ['Mussarat Hussain', 'Head of HR, Suzuki R&D Center, India'], ['Padma Priya Saraswatula', 'Partner & Executive Director, IBM Consulting'], ['Mukesh Jain', 'CTO & Executive Vice President, Capgemini']] },
  { file: 'gatherings-conclave-2025.jpg', pos: '50% 40%', label: 'INDIA HR CONCLAVE 2025', title: 'Empower. Upskill. Grow.', watch: 'Watch India HR Conclave 2025', meta: '4 April 2025 · Courtyard by Marriott, Bengaluru · 200+ leaders',
    intro: 'Over 200 founders, CXOs and leaders came together for a packed day of conversations that mattered. From shaping personal presence and tackling burnout to building more inclusive, growth-focused workplaces.',
    peopleLabel: 'AWARD WINNERS', people: [['Rajesh Pal', 'Thought Leader of the Year · Head HR, American Air Filter'], ['Aparna Sharma', 'Woman Leader of the Year · Author & HR Thought Leader'], ['Gloria Davis', 'Talent Acquisition Leader Award · MBB Labs'], ['Prabhakar Jaiswal', 'Talent Acquisition Leader Award · Syngene International']] },
  { file: 'gatherings-mixer-2024.jpg', pos: '50% 62%', label: 'INDIA HR MIXER 2024', title: 'India HR Mixer', watch: 'Watch India HR Mixer 2024', meta: 'Mumbai',
    intro: 'A focused circle of HR and business leaders came together to reflect on what truly supports people at work. From financial wellness to evolving employee expectations, the day was rooted in honest dialogue and meaningful exchange.',
    peopleLabel: 'COMPANIES IN THE ROOM', people: [['Zepto', 'HR Mixer 2024'], ['Borosil', 'HR Mixer 2024'], ['Welspun', 'HR Mixer 2024'], ['Lalit Suri', 'HR Mixer 2024'], ['HCLTech', 'HR Mixer 2024']] }
];
export const gatheringSrc = (file, size) => `${IMG}/gatherings/${size}/${file}`;
