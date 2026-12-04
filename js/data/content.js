/* Page content that the scripts render. Edit copy and image paths here, not in the section scripts.
   Image paths follow assets/images/<section>/<desktop|mobile>/ (see docs/ASSETS.md). */

const IMG = 'assets/images';

/* Logo widths are set for equal visual weight, not equal height: each logo gets about the same inked area
   (width × height ≈ 3000px²), nudged up for light or thin marks and down for dense ones.
   Wide wordmarks come out shorter, compact marks taller. They render at 66.6% of these widths (56.6% on mobile), and never wider than their cell. */
export const LOGOS = [
  ['amazon', 'Amazon', 95], ['microsoft', 'Microsoft', 122], ['oracle', 'Oracle', 136], ['walmart', 'Walmart', 117], ['havells', 'Havells', 118],
  ['techmahindra', 'Tech Mahindra', 105], ['syngene', 'Syngene', 111], ['gehealthcare', 'GE HealthCare', 146], ['commbank', 'Commonwealth Bank', 190]
].map(([file, alt, w]) => ({ src: `${IMG}/logos/logo-${file}.svg`, alt, w }));

/* Member benefits: one stacked card each (eyebrow name, heading, points) with a photo on the right (img). */
export const REASONS = [
  { name: 'Connect', img: `${IMG}/gatherings/desktop/gatherings-mixer-2024.jpg`, title: 'Build connections that matter', points: ['A verified network of HR and business leaders', 'Members-only peer discussions', 'Priority access to IHRC events'], quote: 'The conversations you cannot have on LinkedIn.', alt: 'You at the centre of the table, connecting to the seats around you and the wider network behind each one' },
  { name: 'Learn', img: `${IMG}/gatherings/desktop/gatherings-conclave-2025.jpg`, title: 'Learn from those shaping the industry', points: ['Exclusive webinars and learning sessions', 'Insights and key takeaways from past events', 'Industry research and articles by fellow members'], quote: 'Real answers from people who have been there.', alt: 'One seat at the table speaking while signals travel across the room' },
  { name: 'Grow', img: `${IMG}/gatherings/desktop/gatherings-conclave-2026.jpg`, title: 'Share your ideas. Build your voice', points: ['Publish your articles on the IHRC portal', 'Contribute to discussions on current HR issues', 'Get recognised for your contributions'], quote: 'Be known for how you think, not just your title.', alt: 'One seat moving to the centre of the table as every other seat points to it' },
  { name: 'Thrive', img: `${IMG}/teams/desktop/teams-employee-financial-wellbeing.jpg`, title: 'Make financial wellbeing part of your workplace', points: ['Complimentary expert-led financial wellbeing sessions', 'Practical insights on personal finance, taxation and financial planning', 'Opportunities to organise sessions for your employees'], stat: '2 in 3 professionals say personal finances add to their stress during work hours.', source: '1 Finance workplace survey, 2026 (637 professionals, six metros)', alt: 'A steady pulse running across the table with every seat lit' }
];


/* Conversation cards: the platform at the top left (Conclave, Mixer or Blog), the topic, and the speaker at the bottom.
   x is the highlighted word in the topic. photo is a file in assets/images/gatherings/speakers/ (see SPEAKER_PHOTOS).
   PLACEHOLDER: topics and speaker pairings are samples until the content team shares the real cards.
   Only the first 6 show (SHOW in js/sections/record.js); the last row fades out. */
export const CONVERSATIONS = [
  { platform: 'Conclave', a: 'When ', x: 'AI', b: ' can do the rest, what do we still need people for?', who: 'Padma Priya Saraswatula', role: 'Partner & Executive Director, IBM Consulting' },
  { platform: 'Blog', a: 'Why ', x: 'financial wellbeing', b: ' belongs in every benefits conversation', who: 'S. Ramann', role: 'Chairperson, PFRDA' },
  { platform: 'Mixer', a: 'Our people earn well. So why are they ', x: 'running short', b: ' every month?', who: 'Dilip Sinha', role: 'President & CHRO, Jindal Steel Ltd' },
  { platform: 'Conclave', a: 'How do you convince the board that ', x: 'burnout', b: ' is a business problem?', who: 'Prabir Jha', role: 'Founder & CEO, Prabir Jha People Advisory' },
  { platform: 'Blog', a: 'Which ', x: 'benefits', b: ' are worth keeping when everyone is cutting costs?', who: 'Mussarat Hussain', role: 'Head of HR, Suzuki R&D Center, India' },
  { platform: 'Conclave', a: 'Leading teams through ', x: 'change', b: ' without losing the people', who: 'Mukesh Jain', role: 'CTO & Executive Vice President, Capgemini' }
];

export const SPEAKER_PHOTOS = {
  'S. Ramann': 'speaker-ramann.jpg', 'Dilip Sinha': 'speaker-sinha.jpg', 'Prabir Jha': 'speaker-jha.jpg',
  'Mussarat Hussain': 'speaker-hussain.jpg', 'Padma Priya Saraswatula': 'speaker-saraswatula.jpg', 'Mukesh Jain': 'speaker-jain.jpg'
};
export const speakerSrc = (file) => `${IMG}/gatherings/speakers/${file}`;

/* youtube: the video ID from the India HR Community channel that plays in the popup when the card is clicked.
   PLACEHOLDER picks until the final highlight videos are chosen: Conclave 2026 = "Event Highlights & Key Moments",
   Conclave 2025 = "Richa Singh Interview", Mixer 2024 = "Mumbai HR Mixer 2024 - Highlights". */
export const EDITIONS = [
  { file: 'gatherings-conclave-2026.jpg', pos: '50% 14%', youtube: 'bRnUVI8e1-g', label: 'INDIA HR CONCLAVE 2026', title: 'The Human Edge', watch: 'Watch India HR Conclave 2026', meta: '500+ founders, HR heads & CXOs | 20+ speakers',
    intro: 'As AI takes on more tasks, what remains uniquely human? The Human Edge explored the judgement, empathy and trust that shape leadership, employee wellbeing and the future of work.',
    peopleLabel: 'SPEAKERS', people: [['S. Ramann', 'Chairperson, PFRDA'], ['Dilip Sinha', 'President & CHRO, Jindal Steel Ltd'], ['Prabir Jha', 'Founder & CEO, Prabir Jha People Advisory'], ['Mussarat Hussain', 'Head of HR, Suzuki R&D Center, India'], ['Padma Priya Saraswatula', 'Partner & Executive Director, IBM Consulting'], ['Mukesh Jain', 'CTO & Executive Vice President, Capgemini']] },
  { file: 'gatherings-conclave-2025.jpg', pos: '50% 40%', youtube: 'IX37EZMgW-k', label: 'INDIA HR CONCLAVE 2025', title: 'Empower. Upskill. Grow.', watch: 'Watch India HR Conclave 2025', meta: '4 April 2025 · Courtyard by Marriott, Bengaluru · 200+ leaders',
    intro: 'Over 200 founders, CXOs and leaders came together for a packed day of conversations that mattered. From shaping personal presence and tackling burnout to building more inclusive, growth-focused workplaces.',
    peopleLabel: 'AWARD WINNERS', people: [['Rajesh Pal', 'Thought Leader of the Year · Head HR, American Air Filter'], ['Aparna Sharma', 'Woman Leader of the Year · Author & HR Thought Leader'], ['Gloria Davis', 'Talent Acquisition Leader Award · MBB Labs'], ['Prabhakar Jaiswal', 'Talent Acquisition Leader Award · Syngene International']] },
  { file: 'gatherings-mixer-2024.jpg', pos: '50% 62%', youtube: '5vAor18fHLY', label: 'INDIA HR MIXER 2024', title: 'India HR Mixer', watch: 'Watch India HR Mixer 2024', meta: 'Mumbai',
    intro: 'A focused circle of HR and business leaders came together to reflect on what truly supports people at work. From financial wellness to evolving employee expectations, the day was rooted in honest dialogue and meaningful exchange.',
    peopleLabel: 'COMPANIES IN THE ROOM', people: [['Zepto', 'HR Mixer 2024'], ['Borosil', 'HR Mixer 2024'], ['Welspun', 'HR Mixer 2024'], ['Lalit Suri', 'HR Mixer 2024'], ['HCLTech', 'HR Mixer 2024']] }
];
/* Upcoming events (js/sections/upcoming.js). The section and the "Upcoming Events" link in the header (with its
   blinking dot) only appear while this list has at least one event; empty it ([]) to hide both.
   where: 'online' shows a video icon, 'venue' a location pin. photo: a file in assets/images/events/speakers/.
   Content from the Figma file IHRC_InDev (Upcoming Events Section). register: the sign-up link (TODO: real link). */
export const UPCOMING_EVENTS = [
  { date: 'Friday, Oct 30', time: '4:00 – 5:00 PM', where: 'online', place: 'Google Meet',
    title: 'Building a Financially Confident Workforce',
    desc: 'Real conversations on hidden financial stress, rising salaries, employee benefits, and the big question how far should HR go in supporting financial wellbeing.',
    register: '#',
    speakers: [
      { name: 'Sidhant Garg', role: 'Finance Coach & Top LinkedIn Creator', photo: `${IMG}/events/speakers/sidhant-garg.png` },
      { name: 'Himanshu Gupta', role: 'Performance & Reward Consultant, HSBC', photo: `${IMG}/events/speakers/himanshu-gupta.png` },
      { name: 'Krishnan J.', role: 'Founder & CEO, EZIT Club', photo: `${IMG}/events/speakers/krishnan-j.png` },
      { name: 'Darshani Raorane', role: 'Regional Business Head, Aditya Birla Capital', photo: `${IMG}/events/speakers/darshani-raorane.png` }
    ] }
];

export const gatheringSrc = (file, size) => `${IMG}/gatherings/${size}/${file}`;
