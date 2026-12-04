import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/lib/components/LegalPage';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Cookie policy for adamrendo.com, which runs Umami analytics in cookieless mode.',
  alternates: { canonical: '/cookies/' },
};

export default function CookiesPage() {
  return (
    <LegalPage kicker="Legal" title="Cookie Policy" updated="September 1, 2026">
      <h2>Introduction</h2>
      <p>
        This Cookie Policy explains how the website adamrendo.com uses cookies and similar
        technologies to provide privacy-respecting analytics.
      </p>

      <h2>What Are Cookies?</h2>
      <p>
        Cookies are small text files stored on your device when you visit a
        website. They help websites remember information about your visit, such
        as your preferred language or login state.
      </p>

      <h2>Cookies We Use</h2>
      <p>
        <strong>adamrendo.com does not use any cookies.</strong> Usage
        statistics are collected with{' '}
        <a href="https://umami.is" target="_blank" rel="noopener noreferrer">
          Umami
        </a>{' '}
        running in cookieless mode: it counts visits without writing anything to
        your device and without assigning you an identifier.
      </p>

      <h2>What Umami Collects</h2>
      <p>
        Umami is a privacy-focused, open-source analytics tool. It collects only
        the following anonymous data:
      </p>
      <ul>
        <li>Page views (which pages you visit)</li>
        <li>Referrer (where you came from)</li>
        <li>Device type (desktop, mobile, tablet)</li>
        <li>Browser type</li>
        <li>Country (based on anonymized geolocation)</li>
      </ul>
      <p>
        <strong>What Umami does NOT collect:</strong>
      </p>
      <ul>
        <li>Personal identifiable information (PII)</li>
        <li>IP addresses</li>
        <li>Unique user identifiers</li>
        <li>Cross-site tracking data</li>
      </ul>

      <h2>Third-Party Cookies</h2>
      <p>
        adamrendo.com does <strong>not</strong> use any third-party advertising
        or tracking cookies, and embeds no third-party scripts that would set
        them.
      </p>

      <h2>Managing Cookies</h2>
      <p>
        Because the site sets no cookies, there is nothing to clear here. For
        the web in general, you can control cookies through your browser:
      </p>
      <ul>
        <li>
          <a
            href="https://support.google.com/chrome/answer/95647"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Chrome
          </a>
        </li>
        <li>
          <a
            href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mozilla Firefox
          </a>
        </li>
        <li>
          <a
            href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac"
            target="_blank"
            rel="noopener noreferrer"
          >
            Safari
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Edge
          </a>
        </li>
      </ul>
      <p>
        <strong>Do Not Track (DNT):</strong> Umami respects the
        &ldquo;Do Not Track&rdquo; browser setting. If you have DNT enabled,
        Umami will not record your visit.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        Updates to this cookie policy will be posted here with a revised
        &ldquo;Last updated&rdquo; date. Revisions may be made at any time.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about cookies or privacy? Email{' '}
        <a href="mailto:contact@adamrendo.com">contact@adamrendo.com</a>.
      </p>

      <h2>Related Policies</h2>
      <p>
        For more information about how we handle your data, please see our{' '}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
