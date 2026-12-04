import type { Metadata } from 'next';
import LegalPage from '@/lib/components/LegalPage';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Imprint',
  description:
    'Legal notice and imprint for Adam Rendo and Studio Adam Rendo (Eenmanszaak).',
  alternates: { canonical: '/imprint/' },
};

export default function ImprintPage() {
  return (
    <LegalPage kicker="Legal" title="Imprint">
      <p>
        <strong>Studio Adam Rendo (Eenmanszaak)</strong>
        <br />
        KVK number: 88236196
        <br />
        Location: Netherlands
      </p>

      <p>
        <strong>Contact: </strong>
        <a href="mailto:contact@adamrendo.com">contact@adamrendo.com</a>
      </p>

      <p>
        This imprint is provided in accordance with Dutch and EU legal
        requirements.
      </p>
      <p>© 2025-2026 Adam Rendo. All rights reserved.</p>
    </LegalPage>
  );
}
