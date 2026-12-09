/* Blog details page (blog.html): header, the post, and the join card at the foot. */
import { initHeader } from './sections/header.js?v=20';
import { initInvite } from './sections/invite.js';
import { initPost } from './sections/post.js?v=25';

initPost();
initInvite();
initHeader();
