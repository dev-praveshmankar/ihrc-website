/* Entry point. One module per section, in page order. */
import { ScrollTrigger } from './lib/motion.js';
import { initHeader } from './sections/header.js';
import { initDoor } from './sections/door.js';
import { initNumbers } from './sections/numbers.js';
import { initLogos } from './sections/logos.js';
import { initMembers } from './sections/members.js';
import { initRecord } from './sections/record.js';
import { initGatherings } from './sections/gatherings.js';
import { initInvite } from './sections/invite.js';
import { initReveal } from './sections/reveal.js';

initInvite();      // listens for picks, so it starts before Off the record
initHeader();
initDoor();
initNumbers();
initLogos();
initMembers();
initRecord();
initGatherings();
initReveal();

// Images and fonts change section heights; recalculate pin and trigger positions once they are in.
window.addEventListener('load', () => ScrollTrigger.refresh());
if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
