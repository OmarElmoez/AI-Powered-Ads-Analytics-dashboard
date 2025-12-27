import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  FileText,
  Globe,
  Lock,
  MoveLeft,
  MoveRight,
  Phone,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Subsection: React.FC<{ title: string; children?: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div className="mb-4">
    <h4 className="font-semibold mb-2 text-muted-foreground">{title}</h4>
    <div className="pl-4 border-l dark:border-neutral-800/60 border-neutral-200">
      {children}
    </div>
  </div>
);

const ContactCard: React.FC<{
  title: string;
  email: string;
  description?: string;
}> = ({ title, email, description }) => (
  <Card className="p-4">
    <CardHeader className="p-0">
      <CardTitle className="text-sm">{title}</CardTitle>
    </CardHeader>
    <CardContent className="p-0">
      {description && (
        <p className="text-sm text-muted-foreground mb-2">{description}</p>
      )}
      <a
        href={`mailto:${email}`}
        className="text-primary hover:underline font-medium"
      >
        {email}
      </a>
    </CardContent>
  </Card>
);

const ProhibitedPracticeItem: React.FC<{
  title: string;
  description?: string;
}> = ({ title, description }) => (
  <div className="bg-destructive/10 dark:bg-destructive/20 p-3 rounded-lg border border-destructive/20 mb-3">
    <h5 className="font-semibold text-destructive-foreground mb-1">{title}</h5>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

interface SectionProps {
  id: string;
  title: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
  expanded: Record<string, boolean>;
  toggle: (id: string) => void;
}

const Section: React.FC<SectionProps> = ({
  id,
  title,
  icon: Icon,
  children,
  expanded,
  toggle,
}) => {
  const isOpen = expanded[id];
  return (
    <Collapsible open={isOpen} onOpenChange={() => toggle(id)}>
      <Card>
        <CardHeader
          className="flex items-center justify-between gap-3 py-3 px-4 cursor-pointer"
          onClick={() => toggle(id)}
        >
          <div className="flex items-center gap-3">
            {Icon && <Icon className="h-5 w-5 text-muted-foreground" />}
            <CardTitle className="text-sm">{title}</CardTitle>
          </div>
          <CardAction className="p-0" onClick={() => toggle(id)}>
            <CollapsibleTrigger
              className={cn(
                "inline-flex items-center rounded-md p-1 hover:bg-accent/5 dark:hover:bg-accent/10 cursor-pointer"
              )}
            >
              {isOpen ? (
                <ArrowUp className="h-4 w-4" />
              ) : (
                <ArrowDown className="h-4 w-4" />
              )}
            </CollapsibleTrigger>
          </CardAction>
        </CardHeader>
        <CollapsibleContent>
          <CardContent className="pt-0 px-4 pb-4">{children}</CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};

const PrivacyPolicy: React.FC = () => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [pageIdx, setPageIdx] = useState(0);

  const toggle = (id: string) => setExpanded((s) => ({ ...s, [id]: !s[id] }));

  return (
    <div className="container mx-auto flex items-center min-h-full">
      <div className="grid lg:grid-cols-3 gap-8">
        <aside className="lg:col-span-1">
          <Button asChild variant="ghost" className="px-0">
            <Link to="/" className="flex items-center gap-2">
              <MoveLeft /> Back
            </Link>
          </Button>

          <h1 className="mt-6 text-3xl font-extrabold text-foreground">
            <span className="text-primary">Automatik</span>
            <span className="ml-2">Privacy Policy</span>
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated:{" "}
            {new Date().toLocaleDateString([], { dateStyle: "long" })}
          </p>

          <Card className="mt-6">
            <CardHeader className="p-4">
              <CardTitle className="text-sm">
                Questions about this policy?
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">
                Contact our Privacy Team for assistance with privacy-related
                questions or to exercise your rights.
              </p>
              <div className="mt-4">
                <Button asChild className="w-full" variant="default">
                  <a href="mailto:privacy@automatik.com">Email Privacy Team</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </aside>

        <main className="lg:col-span-2 space-y-4">
          {pageIdx === 0 && (
            <article className="space-y-4">
              <Section
                id="info-collect"
                title="Information We Collect"
                icon={FileText}
                expanded={expanded}
                toggle={toggle}
              >
                <Subsection title="Account Information">
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>
                      <strong>Account credentials:</strong> Name, email address,
                      phone number
                    </li>
                    <li>
                      <strong>Authentication data:</strong> Encrypted passwords,
                      security questions
                    </li>
                    <li>
                      <strong>Profile information:</strong> Company name,
                      business address, billing information
                    </li>
                  </ul>
                </Subsection>

                <Subsection title="Platform Data from Meta Products">
                  <p className="mb-2 text-sm text-muted-foreground">
                    When you connect Meta accounts (Facebook, Instagram), we may
                    collect:
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>
                      <strong>Profile information:</strong> Name, profile
                      picture, username
                    </li>
                    <li>
                      <strong>Ad campaign data:</strong> Campaign performance
                      metrics, audience insights
                    </li>
                    <li>
                      <strong>Business information:</strong> Page details, ad
                      account information
                    </li>
                    <li>
                      <strong>Analytics data:</strong> Reach, engagement,
                      conversion metrics
                    </li>
                    <li>
                      <strong>OAuth tokens:</strong> Access tokens for API
                      authentication (stored securely)
                    </li>
                  </ul>
                </Subsection>

                <Subsection title="Usage and Technical Data">
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>
                      <strong>Service usage:</strong> Features accessed, actions
                      performed, time spent
                    </li>
                    <li>
                      <strong>Device information:</strong> IP address, browser
                      type, operating system
                    </li>
                    <li>
                      <strong>Log data:</strong> Error logs, performance
                      metrics, security events
                    </li>
                  </ul>
                </Subsection>
              </Section>

              <Section
                id="data-use"
                title="How We Use Your Information"
                icon={Users}
                expanded={expanded}
                toggle={toggle}
              >
                <Subsection title="Primary Purposes">
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>
                      <strong>Service delivery:</strong> Providing and operating
                      our advertising management platform
                    </li>
                    <li>
                      <strong>Performance analytics:</strong> Analyzing campaign
                      effectiveness and user behavior
                    </li>
                    <li>
                      <strong>Platform integration:</strong> Authenticating and
                      maintaining connections with Meta and other platforms
                    </li>
                  </ul>
                </Subsection>
              </Section>

              <Section
                id="prohibited"
                title="Prohibited Practices"
                icon={AlertTriangle}
                expanded={expanded}
                toggle={toggle}
              >
                <p className="text-sm text-muted-foreground mb-2">
                  We will not engage in the following:
                </p>
                <ProhibitedPracticeItem
                  title="Discrimination"
                  description="We will not process Platform Data to discriminate based on protected characteristics."
                />
                <ProhibitedPracticeItem
                  title="Data Monetization"
                  description="We will not sell or license Platform Data without consent."
                />
              </Section>

              <Section
                id="data-sharing"
                title="Data Sharing and Disclosure"
                icon={Globe}
                expanded={expanded}
                toggle={toggle}
              >
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 mb-4">
                  <h4 className="font-semibold text-yellow-900 mb-2">
                    Restricted Sharing
                  </h4>
                  <p className="text-yellow-800">
                    We only share your data in the following limited
                    circumstances:
                  </p>
                </div>
                <Subsection title="Service Providers">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Authorized vendors:</strong> Only with service
                      providers who assist in delivering our services
                    </li>
                    <li>
                      <strong>Contractual requirements:</strong> All service
                      providers must agree to use data solely for our purposes
                    </li>
                    <li>
                      <strong>Data separation:</strong> Platform data from
                      different sources is maintained separately
                    </li>
                  </ul>
                </Subsection>
                <Subsection title="Legal Requirements">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Court orders:</strong> When required by valid
                      legal process
                    </li>
                    <li>
                      <strong>Regulatory compliance:</strong> To meet applicable
                      laws and regulations
                    </li>
                    <li>
                      <strong>Documentation:</strong> We retain proof of legal
                      requirements
                    </li>
                  </ul>
                </Subsection>
                <Subsection title="What We Don't Share">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>We never sell or rent your personal information</li>
                    <li>
                      We don't share data for third-party marketing without
                      explicit consent
                    </li>
                    <li>
                      We don't transfer data to countries without adequate data
                      protection
                    </li>
                  </ul>
                </Subsection>
              </Section>

              <Section
                id="data-security"
                title="Data Security"
                icon={Lock}
                expanded={expanded}
                toggle={toggle}
              >
                <Subsection title="Technical Safeguards">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Encryption:</strong> All data encrypted in transit
                      (TLS 1.3) and at rest (AES-256)
                    </li>
                    <li>
                      <strong>Access controls:</strong> Role-based access with
                      multi-factor authentication
                    </li>
                    <li>
                      <strong>Network security:</strong> Firewalls, intrusion
                      detection, and monitoring systems
                    </li>
                    <li>
                      <strong>Secure storage:</strong> Cloud infrastructure with
                      enterprise-grade security certifications
                    </li>
                  </ul>
                </Subsection>
                <Subsection title="Administrative Safeguards">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Personnel screening:</strong> Background checks
                      for employees with data access
                    </li>
                    <li>
                      <strong>Training programs:</strong> Regular security and
                      privacy training for all staff
                    </li>
                    <li>
                      <strong>Access limitations:</strong> Strict need-to-know
                      basis for data access
                    </li>
                    <li>
                      <strong>Incident response:</strong> Documented procedures
                      for security breach response
                    </li>
                  </ul>
                </Subsection>
                <Subsection title="Token Protection">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>OAuth tokens:</strong> Securely stored and never
                      shared except with authorized service providers
                    </li>
                    <li>
                      <strong>Access tokens:</strong> Regularly rotated and
                      monitored for suspicious activity
                    </li>
                    <li>
                      <strong>App secrets:</strong> Protected with enterprise
                      key management systems
                    </li>
                  </ul>
                </Subsection>
              </Section>
            </article>
          )}

          {pageIdx === 1 && (
            <article className="space-y-4">
              <Section
                id="retention"
                title="Data Retention and Deletion"
                icon={FileText}
                expanded={expanded}
                toggle={toggle}
              >
                <Subsection title="Retention Periods">
                  <ul className="list-disc pl-6 space-y-1 text-sm text-muted-foreground">
                    <li>
                      <strong>Platform Data:</strong> Retained only as long as
                      necessary for legitimate business purposes
                    </li>
                    <li>
                      <strong>Account data:</strong> Retained while your account
                      is active and for 30 days after closure
                    </li>
                  </ul>
                </Subsection>
              </Section>

              <Section
                id="user-rights"
                title="User Rights and Contact"
                icon={Phone}
                expanded={expanded}
                toggle={toggle}
              >
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <ContactCard
                    title="General Privacy Inquiries"
                    email="privacy@automatik.com"
                    description="For privacy-related questions or to exercise your rights"
                  />
                  <ContactCard
                    title="Data Protection Officer"
                    email="dpo@automatik.com"
                    description="For complex privacy matters"
                  />
                </div>
              </Section>

              <Section
                id="incident-response"
                title="Incident Response"
                icon={AlertTriangle}
                expanded={expanded}
                toggle={toggle}
              >
                <Subsection title="Security Incident Reporting">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Immediate response:</strong> We investigate and
                      contain security incidents immediately
                    </li>
                    <li>
                      <strong>Platform notification:</strong> Meta and other
                      platforms notified within 24 hours
                    </li>
                    <li>
                      <strong>User notification:</strong> Affected users
                      notified in accordance with legal requirements
                    </li>
                    <li>
                      <strong>Remediation:</strong> Prompt implementation of
                      corrective measures
                    </li>
                  </ul>
                </Subsection>
                <Subsection title="Vulnerability Reporting">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-blue-800 mb-2">
                      <strong>Security contact:</strong>{" "}
                      <a
                        href="mailto:security@automatik.com"
                        className="text-blue-600 hover:text-blue-800"
                      >
                        security@automatik.com
                      </a>
                    </p>
                    <p className="text-blue-800 text-sm">
                      We acknowledge vulnerability reports within 24 hours and
                      have documented procedures for addressing security issues.
                    </p>
                  </div>
                </Subsection>
              </Section>

              <Section
                id="compliance"
                title="Compliance and Monitoring"
                icon={Shield}
                expanded={expanded}
                toggle={toggle}
              >
                <Subsection title="Regular Audits">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Internal audits:</strong> Regular reviews of data
                      processing activities
                    </li>
                    <li>
                      <strong>Third-party assessments:</strong> External
                      security and privacy audits
                    </li>
                    <li>
                      <strong>Platform compliance:</strong> Ongoing monitoring
                      of platform requirement adherence
                    </li>
                    <li>
                      <strong>Corrective actions:</strong> Prompt remediation of
                      identified issues
                    </li>
                  </ul>
                </Subsection>
                <Subsection title="Platform Cooperation">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Audit rights:</strong> We cooperate fully with
                      platform audits and reviews
                    </li>
                    <li>
                      <strong>Information requests:</strong> Prompt response to
                      platform information requests
                    </li>
                    <li>
                      <strong>Certification:</strong> Regular certifications of
                      compliance with platform requirements
                    </li>
                    <li>
                      <strong>Monitoring:</strong> Continuous monitoring of data
                      processing activities
                    </li>
                  </ul>
                </Subsection>
              </Section>

              <Section
                id="policy-changes"
                title="Changes to This Policy"
                icon={FileText}
                expanded={expanded}
                toggle={toggle}
              >
                <Subsection title="Policy Updates">
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Notification:</strong> We provide reasonable
                      advance notice of material changes
                    </li>
                    <li>
                      <strong>Effective date:</strong> Changes take effect 30
                      days after notification
                    </li>
                    <li>
                      <strong>Continued use:</strong> Continued use of our
                      services constitutes acceptance of changes
                    </li>
                    <li>
                      <strong>Archive:</strong> Previous versions available upon
                      request
                    </li>
                  </ul>
                </Subsection>
              </Section>
            </article>
          )}

          <div className="flex items-center gap-4 justify-center mt-4">
            <Button
              variant="ghost"
              onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
              disabled={pageIdx === 0}
            >
              <MoveLeft />
            </Button>
            <Button
              variant="ghost"
              onClick={() => setPageIdx((p) => Math.min(1, p + 1))}
              disabled={pageIdx === 1}
            >
              <MoveRight />
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
