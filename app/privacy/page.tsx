import type { Metadata } from 'next';
import LegalPage from '@/lib/components/LegalPage';

export const dynamic = 'error';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Global Privacy Policy covering all web apps, mobile apps, and games published by Adam Rendo.',
  alternates: { canonical: '/privacy/' },
};

export default function PrivacyPage() {
  return (
    <LegalPage kicker="Legal" title="Privacy Policy" updated="September 1, 2026">
      <h2>Introduction</h2>
      <p>
        Studio Adam Rendo respects your privacy. This umbrella policy applies to all apps and services that Studio Adam Rendo publishes which don't have their own privacy policy (e.g. Celestial Sounds and the adamrendo.com website).
        Authorlytica does <strong>not</strong> fall under this privacy policy, but under it's own:           <a
          href="https://authorlytica.com/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          authorlytica.com/privacy-policy
        </a>
      </p>

      <h2>1. Data Collection</h2>
      <ul>
        <li>
          <strong>No Accounts or Mailing List</strong>
          <br />
          The adamrendo.com website and Celestial Sounds have no sign-up, no
          login, and no newsletter. No email addresses, names, or phone numbers
          are collected.
        </li>
        <li>
          <strong>Anonymous Analytics</strong>
          <br />
          The adamrendo.com website uses{' '}
          <a href="https://umami.is" target="_blank" rel="noopener noreferrer">
            Umami
          </a>{' '}
          to collect anonymous usage statistics. This includes page views,
          referrers, device type, and country, but does <strong>not</strong>{' '}
          track individual users, store IP addresses, or use cookies for
          tracking. Data is not shared with third parties. See Umami&rsquo;s
          Privacy Policy:{' '}
          <a
            href="https://umami.is/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            umami.is/privacy
          </a>
        </li>
        <li>
          <strong>No Commercial Use of Data</strong>
          <br />
          Studio Adam Rendo does <strong>not</strong> sell, rent, or otherwise disclose
          your personal data to any third party, advertiser, or marketing
          partner.
        </li>
      </ul>

      <h2>2. Hosting Infrastructure</h2>
      <p>
        Adam Rendo&rsquo;s React-based web apps are served via Amazon Web
        Services (AWS). AWS may collect:
      </p>
      <ul>
        <li>
          <strong>Request logs:</strong> IP address, timestamp, user-agent,
          referrer
        </li>
        <li>
          <strong>Performance metrics:</strong> availability, latency
          (CloudWatch)
        </li>
      </ul>
      <p>
        Log data and metrics are governed by AWS&rsquo;s privacy practices:{' '}
        <a
          href="https://aws.amazon.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          aws.amazon.com/privacy
        </a>
      </p>

      <h2>3. Content Delivery Network</h2>
      <p>
        The adamrendo.com website uses Amazon CloudFront as the CDN. CloudFront
        edge servers may log your IP address, request timestamp, user-agent and
        geolocation. These logs are governed by Amazon&rsquo;s privacy practices:{' '}
        <a
          href="https://aws.amazon.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          aws.amazon.com/privacy
        </a>
      </p>

      <h2>4. Distribution Platforms</h2>
      <ul>
        <li>
          <strong>Google Play Store</strong>
          <br />
          For android apps, Google collects anonymized install/device metrics
          and crash reports. See Google&rsquo;s Privacy Policy:{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            policies.google.com/privacy
          </a>
        </li>
      </ul>

      <h2>5. Third-Party Libraries &amp; Services</h2>
      <p>
        No advertising or social-media SDKs are integrated.
      </p>

      <h2>6. Cookies</h2>
      <p>Cookies and local storage are not used for tracking purposes.</p>

      <h2>7. Changes to This Policy</h2>
      <p>
        Updates to this policy will be posted here with a revised
        &ldquo;Last updated&rdquo; date. The policy may be revised at any time.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions? Email{' '}
        <a href="mailto:contact@adamrendo.com">contact@adamrendo.com</a>.
      </p>
    </LegalPage>
  );
}
