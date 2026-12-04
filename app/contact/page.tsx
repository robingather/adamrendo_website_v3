import type { Metadata } from 'next';
import LegalPage from '@/lib/components/LegalPage';
import AmsterdamStatus from '@/lib/components/AmsterdamStatus';
import { ExternalIcon } from '@/lib/components/icons';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'How to reach Adam Rendo, what he is open to, and roughly how long a reply takes.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <LegalPage kicker="Say hello" title="Contact">
      <h2>Email me</h2>
      <p>
        The best way to reach me is email:{' '}
        <a href="mailto:hello@adamrendo.com">hello@adamrendo.com</a>
      </p>
      <p>
        I try to respond as soon as possible, but with a full-time job and other responsibilities it could take up to a week.
      </p>

      <h2>What I&rsquo;m open to</h2>
      <ul>
        <li>Feedback on anything I&rsquo;ve made</li>
        <li>Business inquiries and partnerships</li>
        <li>
          Connecting with developers, creators, and others working in the sector
        </li>
        <li>
          Offers to collaborate or work together
        </li>
        <li>Resumes or portfolio's of freelancers</li>
      </ul>
      <p>Please don&rsquo;t send advertisements for technical services or solutions.</p>


      <h2>Where I am</h2>
      <p>I live and work in the Netherlands. My timezone is Central European Summer Time (CEST, GMT+2) in summer and Central European Time (CET, GMT+1) in winter.</p>
      <AmsterdamStatus />
    </LegalPage>
  );
}
