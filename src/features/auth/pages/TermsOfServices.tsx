import React from "react";
import { Link } from "react-router-dom";

const TermsOfService: React.FC = () => {
  const lastUpdated = new Date().toLocaleDateString([], { dateStyle: "long" });

  return (
    <main className="max-w-3xl mx-auto p-8 bg-white dark:bg-neutral-900 rounded-lg shadow-sm text-gray-800 dark:text-gray-200">
      <header className="mb-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-sm text-primary hover:underline">
            Back
          </Link>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Last updated: <time>{lastUpdated}</time>
          </p>
        </div>
        <h1 className="text-3xl font-extrabold mt-6">
          Automatik — Terms of Service
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          These Terms of Service (“Terms”) govern your access to and use of the
          automatik platform (“Service”). By using our Service, you agree to be
          bound by these Terms.
        </p>
      </header>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">1. Eligibility</h2>
        <p className="leading-relaxed">
          You must be at least 18 years old and have the legal authority to
          enter into these Terms.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">2. Account Responsibility</h2>
        <p className="leading-relaxed">
          You are responsible for maintaining the confidentiality of your
          account and password and for all activities that occur under your
          account.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">3. Acceptable Use</h2>
        <p className="leading-relaxed">
          You agree not to misuse the Service, including but not limited to
          attempting to gain unauthorized access, disrupting the system, or
          violating any laws.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">4. Third-Party Integrations</h2>
        <p className="leading-relaxed">
          automatik connects with services such as Google Ads and Meta Ads. You
          are responsible for complying with the respective terms and policies
          of those services.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">5. Intellectual Property</h2>
        <p className="leading-relaxed">
          All content and software associated with automatik is the property of
          automatik or its licensors. You may not copy, distribute, or reverse
          engineer any part of the platform.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">6. Termination</h2>
        <p className="leading-relaxed">
          We may suspend or terminate your access to the Service at any time,
          with or without cause or notice.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">
          7. Disclaimer & Limitation of Liability
        </h2>
        <p className="leading-relaxed">
          The Service is provided "as is" without warranties of any kind.
          automatik is not liable for any damages arising from your use of the
          Service.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">8. Changes to Terms</h2>
        <p className="leading-relaxed">
          We reserve the right to modify these Terms at any time. Continued use
          of the Service after changes means you accept the updated Terms.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-bold mb-3">9. Contact</h2>
        <p className="leading-relaxed">
          For questions or concerns regarding these Terms, please contact us:
        </p>
        <ul className="list-disc pl-6 mt-3 space-y-1">
          <li>
            Support:{" "}
            <a
              href="mailto:support@automatik.com"
              className="text-primary hover:underline"
            >
              support@automatik.com
            </a>
          </li>
          <li>
            Privacy / Legal:{" "}
            <a
              href="mailto:privacy@automatik.com"
              className="text-primary hover:underline"
            >
              privacy@automatik.com
            </a>
          </li>
        </ul>
      </section>

      <footer className="mt-8 pt-4 border-t border-gray-200 dark:border-neutral-800">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          If you have questions about these Terms, contact{" "}
          <a href="mailto:support@automatik.com" className="text-primary">
            support@automatik.com
          </a>
          .
        </p>
      </footer>
    </main>
  );
};

export default TermsOfService;
