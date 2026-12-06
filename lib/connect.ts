import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';

export type ConnectLink = { label: string; href: string; icon: IconDefinition };

/* Where to find the studio: the footer's Connect cell and the contact page
   read this. A link with no address yet is left out. */
export const CONNECT: ConnectLink[] = [
  { label: 'Email', href: 'mailto:contact@adamrendo.com', icon: faEnvelope },
  { label: 'YouTube', href: 'https://www.youtube.com/@adamrendo', icon: faYoutube },
  { label: 'Instagram', href: 'https://www.instagram.com/adamrendo/', icon: faInstagram },
].filter((c) => c.href);

/** the social links only, without email */
export const SOCIALS = CONNECT.filter((c) => c.href.startsWith('http'));

/** props that open an outside link in a new tab */
export function externalProps(href: string) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
