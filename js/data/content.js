/* Page content that the scripts render. Edit copy and image paths here, not in the section scripts.
   Image paths follow assets/images/<section>/<desktop|mobile>/ (see docs/ASSETS.md). */

const IMG = 'assets/images';

/* Logo widths are set for equal visual weight, not equal height: each logo gets about the same inked area
   (width × height ≈ 3000px²), nudged up for light or thin marks and down for dense ones.
   Wide wordmarks come out shorter, compact marks taller. They render at 66.6% of these widths (56.6% on mobile), and never wider than their cell. */
export const LOGOS = [
  ['amazon', 'Amazon', 95], ['microsoft', 'Microsoft', 122], ['oracle', 'Oracle', 136], ['walmart', 'Walmart', 117], ['havells', 'Havells', 118],
  ['techmahindra', 'Tech Mahindra', 105], ['syngene', 'Syngene', 111], ['gehealthcare', 'GE HealthCare', 146], ['commbank', 'Commonwealth Bank', 98]
].map(([file, alt, w]) => ({ src: `${IMG}/logos/logo-${file}.svg`, alt, w }));

/* Member benefits: one stacked card each (eyebrow name, heading, points) with a photo on the right (img). */
export const REASONS = [
  { name: 'Connect', img: `${IMG}/benefits/benefit-connect.jpg`, title: 'Build connections that matter', points: ['A verified network of HR and business leaders', 'Members-only peer discussions', 'Priority access to IHRC events'], quote: 'The conversations you cannot have on LinkedIn.', alt: 'You at the centre of the table, connecting to the seats around you and the wider network behind each one' },
  { name: 'Learn', img: `${IMG}/benefits/benefit-learn.jpg`, title: 'Learn from those shaping the industry', points: ['Exclusive webinars and learning sessions', 'Insights and key takeaways from past events', 'Industry research and articles by fellow members'], quote: 'Real answers from people who have been there.', alt: 'One seat at the table speaking while signals travel across the room' },
  { name: 'Grow', img: `${IMG}/benefits/benefit-grow.webp?v=4`, title: 'Share your ideas, build your voice', points: ['Publish your articles on the IHRC portal', 'Contribute to discussions on current HR issues', 'Get recognised for your contributions'], quote: 'Be known for how you think, not just your title.', alt: 'One seat moving to the centre of the table as every other seat points to it' },
  { name: 'Thrive', img: `${IMG}/benefits/benefit-thrive.webp?v=5`, title: 'Make financial wellbeing part of your workplace', points: ['Complimentary financial wellbeing sessions', 'Practical insights on taxation and financial planning', 'Opportunities to organise sessions for your employees'], stat: '2 in 3 professionals say personal finances add to their stress during work hours.', source: '1 Finance workplace survey, 2026 (637 professionals, six metros)', alt: 'A steady pulse running across the table with every seat lit' }
];


/* Conversation cards: the platform at the top left (Conclave, Mixer or Blog), the topic, and the speaker at the bottom.
   x is the highlighted word in the topic. photo is a file in assets/images/gatherings/speakers/ (see SPEAKER_PHOTOS).
   Singh and Pradhan have no photo yet (marked red).
   Only the first 6 show (SHOW in js/sections/record.js); the last row fades out. */
export const CONVERSATIONS = [
  { platform: 'Conclave 2026', a: 'What does a team look like when ', x: 'AI', b: ' becomes a team member?', who: 'Mukesh Jain', role: 'CTO & Executive Vice President, Capgemini' },
  { platform: 'Blog', a: 'HR is not just about ', x: 'policies', b: ', it is about people', who: 'Satyajit Nath', role: 'Chief HR Manager, Shivajyoti Conpro Private Limited' },
  { platform: 'Conclave 2025', a: 'The 70 or 90 hour work week. ', x: 'Burnout', b: ' or breakthrough?', who: 'Richa Singh', role: 'Co-founder, YourDost' },
  { platform: 'Member Discussions', a: 'What ', x: 'retention', b: ' strategies actually keep employees from leaving?', who: 'Kaustav Bhowmick', role: 'Corporate HR, Mallcom India Limited' },
  { platform: 'Conclave 2026', a: 'What does ', x: 'loyalty', b: ' mean in 2026, and can employers still expect it?', who: 'Mussarat Hussain', role: 'Head of HR, Suzuki R&D Center, India' },
  { platform: 'Member Discussions', a: 'Is ', x: 'Work From Home', b: ' a benefit, an expectation or a business decision?', who: 'Aditya Pradhan', role: 'Human Capital Associate' }
];

export const SPEAKER_PHOTOS = {
  'S. Ramann': 'speaker-ramann.jpg', 'Dilip Sinha': 'speaker-sinha.jpg', 'Prabir Jha': 'speaker-jha.jpg',
  'Mussarat Hussain': 'speaker-hussain.jpg', 'Padma Priya Saraswatula': 'speaker-saraswatula.jpg', 'Mukesh Jain': 'speaker-jain.jpg',
  'Satyajit Nath': 'speaker-nath.jpg', 'Kaustav Bhowmick': 'speaker-bhowmick.jpg'   /* their live blog author photos */
};
export const speakerSrc = (file) => `${IMG}/gatherings/speakers/${file}`;

/* youtube: the video ID from the India HR Community channel that plays in the popup when the card is clicked.
   PLACEHOLDER picks until the final highlight videos are chosen: Conclave 2026 = "Event Highlights & Key Moments",
   Conclave 2025 = "Richa Singh Interview", Mixer 2024 = "Mumbai HR Mixer 2024 - Highlights". */
export const EDITIONS = [
  { file: 'gatherings-conclave-2026-thumb.webp', pos: '42% 50%', youtube: 'bRnUVI8e1-g', label: 'INDIA HR CONCLAVE 2026', title: 'The Human Edge', watch: 'Watch India HR Conclave 2026', meta: '500+ founders, HR heads & CXOs | 20+ speakers',
    intro: 'As AI takes on more tasks, what remains uniquely human? The Human Edge explored the judgement, empathy and trust that shape leadership, employee wellbeing and the future of work.',
    peopleLabel: 'SPEAKERS', people: [['S. Ramann', 'Chairperson, PFRDA'], ['Dilip Sinha', 'President & CHRO, Jindal Steel Ltd'], ['Prabir Jha', 'Founder & CEO, Prabir Jha People Advisory'], ['Mussarat Hussain', 'Head of HR, Suzuki R&D Center, India'], ['Padma Priya Saraswatula', 'Partner & Executive Director, IBM Consulting'], ['Mukesh Jain', 'CTO & Executive Vice President, Capgemini']] },
  { file: 'gatherings-conclave-2025-thumb.jpg', pos: '53% 50%', youtube: 'IX37EZMgW-k', label: 'INDIA HR CONCLAVE 2025', title: 'Empower. Upskill. Grow.', watch: 'Watch India HR Conclave 2025', meta: '4 April 2025 · Courtyard by Marriott, Bengaluru · 200+ leaders',
    intro: 'Over 200 founders, CXOs and leaders came together for a packed day of conversations that mattered. From shaping personal presence and tackling burnout to building more inclusive, growth-focused workplaces.',
    peopleLabel: 'AWARD WINNERS', people: [['Rajesh Pal', 'Thought Leader of the Year · Head HR, American Air Filter'], ['Aparna Sharma', 'Woman Leader of the Year · Author & HR Thought Leader'], ['Gloria Davis', 'Talent Acquisition Leader Award · MBB Labs'], ['Prabhakar Jaiswal', 'Talent Acquisition Leader Award · Syngene International']] },
  { file: 'gatherings-mixer-2024-panel.jpg', pos: '100% 50%', youtube: '5vAor18fHLY', label: 'INDIA HR MIXER 2024', title: 'India HR Mixer', watch: 'Watch India HR Mixer 2024', meta: 'Mumbai',
    intro: 'A focused circle of HR and business leaders came together to reflect on what truly supports people at work. From financial wellness to evolving employee expectations, the day was rooted in honest dialogue and meaningful exchange.',
    peopleLabel: 'COMPANIES IN THE ROOM', people: [['Zepto', 'HR Mixer 2024'], ['Borosil', 'HR Mixer 2024'], ['Welspun', 'HR Mixer 2024'], ['Lalit Suri', 'HR Mixer 2024'], ['HCLTech', 'HR Mixer 2024']] }
];
/* Upcoming events (js/sections/upcoming.js). The section and the "Upcoming Events" link in the header (with its
   blinking dot) only appear while this list has at least one event; empty it ([]) to hide both.
   where: 'online' shows a video icon, 'venue' a location pin. photo: a file in assets/images/events/speakers/.
   Content from the Figma file IHRC_InDev (Upcoming Events Section). register: the sign-up link (TODO: real link). */
/* Review 14 Dec: one switch for the whole Upcoming events feature (section, header link and menu link, every page).
   false hides it even while UPCOMING_EVENTS has events; set true to bring it back. */
export const SHOW_UPCOMING = false;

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

/* Blogs page (blogs.html): the posts listed on the live https://indiahrcommunity.com/blogs (9 Dec 2026), newest first.
   Copy and spellings exactly as live. img: the author's photo the live card shows. thumb: the card picture (Review 9 Dec: every post; one without its own gets the next of THUMBS). date: YYYY-MM-DD (for the filters).
   badge, tags, bio, body (paragraphs): the details page (blog.html), copied from the live post. Review 9 Dec: one details page only,
   so every card opens blog.html, which shows the first post. live: the post's address on the live site. */
const BLOG = 'https://indiahrcommunity.com/blog/';
const CDN = 'https://d3eaaex9d02d1j.cloudfront.net/Website_ihrc/users/';   // the live photo; Review 10 Dec: a local copy of each (assets/images/blogs/authors/<user id>.jpg) is shown, since the shared preview cannot load outside images
const THUMBS = ['blog-thumb-1.webp', 'blog-thumb-2.png', 'blog-thumb-3.png'].map((f) => `${IMG}/blogs/${f}`);   // Review 9 Dec: every post has a picture; posts without their own reuse these in turn
// Review 11 Dec: author names shown in one style whatever the live spelling ("SATYAJIT NATH", "anurag kaushik"):
// each word with only its first letter capital ("Satyajit Nath", "Anurag Kaushik").
const nameCase = (n) => n.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (m, sep, ch) => sep + ch.toUpperCase());
export const BLOGS = [
  { title: 'HR Doesn\'t End at Recruitment: Understanding the Employee Lifecycle', name: 'Aditya Pradhan', role: 'Human Capital Associate', company: 'Mahindra Finance',   /* Review 9 Dec: company as given by the user (live site: NA) */ date: '2026-11-16', slug: 'hr-doesn-t-end-at-recruitment-understanding-the-employee-lifecycle', badge: 'Founding Member', tags: ['Talent Acquisition', 'HR Operations'],
    bio: 'Building people functions, shaping HR foundations and driving talent initiatives. Experienced in Talent Acquisition, HR Operations and HR setup.',
    body: [
      'When I began my career in Human Resources, my understanding of the profession was largely centred around recruitment. Sourcing candidates, screening profiles, coordinating interviews, maintaining trackers and facilitating offer closures formed a significant part of my early professional experience.',
      'Over time, however, my exposure to different dimensions of HR changed the way I looked at the profession.',
      'HR is about people, not just processes.',
      'One of my biggest learnings came from employee engagement activities. Even something as simple as planning food arrangements for an employee gathering required us to understand individual preferences and dietary requirements.',
      'I realized that a decision which might seem minor from an administrative perspective could significantly affect someone\'s experience. Making sure that different dietary preferences were considered taught me to look beyond headcounts and arrangements and think about the individuals behind them.',
      'Another important learning came from handling employee concerns.',
      'I understood that an HR professional must listen patiently, remain neutral and approach situations with empathy. An employee approaching HR with a concern is not merely raising an administrative request; they are placing their trust in someone to listen and help them navigate the situation.',
      'Sometimes, the responsibility involves going beyond the immediate task, understanding the concern and making a genuine effort to find a solution.',
      'The employee lifecycle does not end with recruitment, nor does the responsibility of HR begin and end with a checklist.',
      'It extends across onboarding, employee documentation, engagement, employee support, benefits coordination and separation. Each stage requires a different perspective, but the underlying responsibility remains the same: understanding people and ensuring that processes serve them effectively.',
      'I also believe that people management begins even before someone becomes an employee. A candidate in the recruitment pipeline is already interacting with the organisation through HR. The way we communicate, provide updates and manage expectations can influence that individual\'s perception of the workplace.',
      'Looking back, my professional journey has taught me that HR is not simply about conducting interviews, maintaining spreadsheets or organizing engagement activities. It is about bringing people and processes together, balancing organsational requirements with individual needs, and approaching every interaction with responsibility.',
      'Because ultimately, behind every HR process, there is a person. And remembering that makes all the difference.'
    ], thumb: `${IMG}/blogs/blog-thumb-1.webp`, img: '2311/profile-1794510884848368431.jpg' },
  { title: 'HRBP role vs Real-time', name: 'anurag kaushik', role: 'Regional Business -HR', company: 'Mahindra Finance', date: '2026-11-03', slug: 'hrbp-role-vs-real-time', thumb: `${IMG}/blogs/blog-thumb-2.png`, img: '2751/profile-1793432169121943967.jpg' },
  { title: 'HR is Not Just about Policies, Its About People', name: 'SATYAJIT NATH', role: 'Chief HR Manager',   /* Review 11 Dec: spelling corrected (live site: "Cheif") */ company: 'Shivajyoti Conpro Private Limited', date: '2026-10-28', slug: 'hr-is-not-just-about-policies-its-about-people', thumb: `${IMG}/blogs/blog-thumb-3.png`, img: '2478/profile-1793170504038059433.jpg' },
  { title: 'Technology and the Future of Work:', name: 'Kaustav Bhowmick', role: 'Corporate HR', company: 'Mallcom India Limited', date: '2026-10-26', slug: 'technology-and-the-future-of-work', img: '1453/profile-1790750904922674521.jpg' },
  { title: 'Can we be honest about exit interviews for a minute?', name: 'Gururaj G', role: 'AVP HRBP', company: 'Edelweiss Asset Management', date: '2026-09-24', slug: 'can-we-be-honest-about-exit-interviews-for-a-minute', img: '1222/profile-1789655546600243978.jpg' },
  { title: 'Productivity, Learning and Career Growth', name: 'Anjali Vengurlekar', role: 'Lead HR', company: 'JSW Infrastructure Ltd', date: '2026-09-22', slug: 'productivity-learning-and-career-growth', img: '1123/profile-1789643932349961977.jpg' }
].map((b, i) => ({ ...b, name: nameCase(b.name), href: 'blog.html', live: BLOG + b.slug, img: `${IMG}/blogs/authors/${b.img.split('/')[0]}.jpg`, photo: CDN + b.img, thumb: b.thumb || THUMBS[i % THUMBS.length] }));
