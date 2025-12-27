import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy: React.FC = () => {
  const lastUpdated = new Date().toLocaleDateString([], { dateStyle: "long" });

  return (
    <section className="max-w-3xl mx-auto p-8 bg-white dark:bg-neutral-900 rounded-lg shadow-sm text-gray-800 dark:text-gray-200">
        <Link to="/" className="text-sm text-primary hover:underline">
          Back
        </Link>
      <header className="my-6">
        <h1 className="text-3xl font-extrabold mb-2">
          Automatik — Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Last updated: <time>{lastUpdated}</time>
        </p>
      </header>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">Information We Collect</h2>

        <h3 className="text-lg font-semibold mt-4 mb-2">Account Information</h3>
        <p className="mb-3 leading-relaxed">
          We collect account credentials (name, email address, phone number),
          authentication data (encrypted passwords, security questions), and
          profile information (company name, business address, billing
          information).
        </p>

        <h3 className="text-lg font-semibold mt-4 mb-2">
          Platform Data from Meta Products
        </h3>
        <p className="mb-3 leading-relaxed">
          When you connect Meta accounts (Facebook, Instagram), we may collect
          profile information (name, profile picture, username), ad campaign
          data (campaign performance metrics, audience insights), business
          information (page details, ad account information), analytics data
          (reach, engagement, conversion metrics), and OAuth tokens for API
          authentication (stored securely).
        </p>

        <h3 className="text-lg font-semibold mt-4 mb-2">
          Usage and Technical Data
        </h3>
        <p className="leading-relaxed">
          We collect service usage (features accessed, actions performed, time
          spent), device information (IP address, browser type, operating
          system), and log data (error logs, performance metrics, security
          events).
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">How We Use Your Information</h2>
        <p className="leading-relaxed">
          Primary purposes include providing and operating our advertising
          management platform, analyzing campaign effectiveness and user
          behavior, and authenticating and maintaining connections with Meta and
          other platforms.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">Prohibited Practices</h2>
        <p className="mb-3 leading-relaxed">
          We will not engage in the following:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Discrimination:</strong> We will not process Platform Data
            to discriminate based on protected characteristics.
          </li>
          <li>
            <strong>Data Monetization:</strong> We will not sell or license
            Platform Data without consent.
          </li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">Data Sharing and Disclosure</h2>
        <p className="mb-3 leading-relaxed">
          We only share your data in the following limited circumstances:
        </p>

        <h3 className="text-lg font-semibold mt-4 mb-2">Service Providers</h3>
        <p className="mb-3 leading-relaxed">
          Authorized vendors assist in delivering our services. All service
          providers must agree to use data solely for our purposes. Platform
          data from different sources is maintained separately.
        </p>

        <h3 className="text-lg font-semibold mt-4 mb-2">Legal Requirements</h3>
        <p className="mb-3 leading-relaxed">
          We may disclose data when required by valid legal process (court
          orders) or to meet applicable laws and regulations, and we retain
          proof of such legal requirements.
        </p>

        <h3 className="text-lg font-semibold mt-4 mb-2">What We Don't Share</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>We never sell or rent your personal information.</li>
          <li>
            We don't share data for third-party marketing without explicit
            consent.
          </li>
          <li>
            We don't transfer data to countries without adequate data
            protection.
          </li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">Data Security</h2>

        <h3 className="text-lg font-semibold mt-4 mb-2">
          Technical Safeguards
        </h3>
        <ul className="list-disc pl-6 space-y-2 mb-3">
          <li>Encryption in transit (TLS 1.3) and at rest (AES-256).</li>
          <li>Role-based access controls and multi-factor authentication.</li>
          <li>Firewalls, intrusion detection, and monitoring systems.</li>
          <li>
            Secure cloud storage with enterprise-grade security certifications.
          </li>
        </ul>

        <h3 className="text-lg font-semibold mt-4 mb-2">
          Administrative Safeguards
        </h3>
        <ul className="list-disc pl-6 space-y-2 mb-3">
          <li>
            Personnel screening and background checks for employees with data
            access.
          </li>
          <li>Regular security and privacy training for staff.</li>
          <li>Access limited on a need-to-know basis.</li>
          <li>Documented incident response procedures.</li>
        </ul>

        <h3 className="text-lg font-semibold mt-4 mb-2">Token Protection</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            OAuth tokens securely stored and only shared with authorized
            providers.
          </li>
          <li>Access tokens regularly rotated and monitored.</li>
          <li>App secrets protected with key management systems.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">Data Retention and Deletion</h2>
        <p className="leading-relaxed">
          Platform Data is retained only as long as necessary for legitimate
          business purposes. Account data is retained while your account is
          active and for 30 days after closure.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">User Rights and Contact</h2>
        <p className="mb-3 leading-relaxed">
          For privacy-related questions or to exercise your rights, contact:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>General Privacy Inquiries: privacy@automatik.com</li>
          <li>Data Protection Officer: dpo@automatik.com</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">Incident Response</h2>
        <p className="mb-3 leading-relaxed">
          We investigate and contain security incidents immediately. Platforms
          (e.g., Meta) are notified within 24 hours when required, and affected
          users are notified in accordance with legal requirements. We implement
          corrective measures promptly.
        </p>
        <p className="leading-relaxed">
          Vulnerability reports: security@automatik.com — reports acknowledged
          within 24 hours with documented procedures for addressing issues.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">Compliance and Monitoring</h2>
        <p className="leading-relaxed">
          We perform internal audits, engage third-party assessments, monitor
          platform requirement adherence, and take corrective actions as needed.
          We cooperate with platform audits and respond promptly to information
          requests.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">Changes to This Policy</h2>
        <p className="leading-relaxed">
          We provide reasonable advance notice of material changes. Material
          changes take effect 30 days after notification. Continued use of our
          services constitutes acceptance of changes. Previous versions are
          available upon request.
        </p>
      </section>

      <footer className="mt-8 pt-4 border-t border-gray-200 dark:border-neutral-800">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Questions? Contact{" "}
          <a href="mailto:privacy@automatik.com" className="text-primary">
            privacy@automatik.com
          </a>
        </p>
      </footer>
    </section>
  );
};

export default PrivacyPolicy;
