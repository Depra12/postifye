import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Postifye - Privacy Policy',
  description: 'Privacy Policy for Postifye, the AI-powered social media scheduling platform.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="text-gray-900">Posti</span>
            <span className="text-[#7C3AED]">fye</span>
          </Link>
          <Link
            href="/auth"
            className="rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#6D28D9]"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl px-6">
        <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-gray-900">Privacy Policy</h1>
        <p className="mb-10 text-sm text-gray-400">Last updated: March 5, 2026</p>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900">1. Introduction</h2>
            <p>
              Welcome to Postifye (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). Postifye is an AI-powered social media scheduling and management platform that helps users manage their presence across multiple social media platforms. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, application, and services (collectively, the &quot;Service&quot;).
            </p>
            <p>
              By using Postifye, you agree to the collection and use of information in accordance with this Privacy Policy. If you do not agree, please do not use our Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">2. Information We Collect</h2>

            <h3 className="text-lg font-semibold text-gray-800">2.1 Account Information</h3>
            <p>When you create a Postifye account, we collect:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Name and email address</li>
              <li>Password (stored in encrypted form)</li>
              <li>Profile information you choose to provide</li>
              <li>Organization or company name</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-800">2.2 Social Media Account Data</h3>
            <p>When you connect your social media accounts to Postifye, we may collect and store:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Social media profile information (name, username, profile picture, bio)</li>
              <li>Access tokens and refresh tokens required to interact with social media APIs on your behalf</li>
              <li>Posts, comments, messages, and other content you create, schedule, or manage through our Service</li>
              <li>Analytics and performance data from your social media accounts (engagement metrics, follower counts, impressions, reach)</li>
              <li>Audience demographic data provided by social media platforms</li>
            </ul>
            <p>We support integration with the following types of platforms (including but not limited to): Instagram, Facebook, X (Twitter), LinkedIn, TikTok, YouTube, Pinterest, Threads, Bluesky, Mastodon, Reddit, Dribbble, and other social media and content platforms.</p>

            <h3 className="text-lg font-semibold text-gray-800">2.3 Usage Data</h3>
            <p>We automatically collect information about how you interact with our Service:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>IP address, browser type, and device information</li>
              <li>Pages visited, features used, and actions taken within the Service</li>
              <li>Date and time of access, session duration</li>
              <li>Referring URLs and search terms</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-800">2.4 Content Data</h3>
            <p>We store the content you create and schedule through Postifye, including:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Text, images, videos, and other media files you upload</li>
              <li>Scheduled posts and their associated metadata (scheduled time, target platform, publishing status)</li>
              <li>AI-generated content suggestions and modifications</li>
              <li>Draft posts and content calendar entries</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-800">2.5 Payment Information</h3>
            <p>
              If you subscribe to a paid plan, payment processing is handled by our third-party payment processor (Stripe). We do not directly store your credit card numbers. We may receive and store transaction IDs, subscription status, and billing history.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Provide, operate, and maintain our Service</li>
              <li>Schedule, publish, and manage your social media content across connected platforms</li>
              <li>Provide AI-powered features such as optimal posting time suggestions, content recommendations, and analytics insights</li>
              <li>Display analytics and performance metrics for your social media accounts</li>
              <li>Enable team collaboration features (roles, permissions, approval workflows)</li>
              <li>Process your transactions and manage your subscription</li>
              <li>Communicate with you about your account, updates, and support requests</li>
              <li>Improve, personalize, and optimize the Service</li>
              <li>Detect, prevent, and address security issues, fraud, and technical problems</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">4. Social Media Platform Data Usage</h2>
            <p>
              When you connect a social media account, we access your data only through the official APIs provided by each platform. We adhere to the terms of service and developer policies of each platform. Specifically:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>We only request the permissions necessary to provide our Service (e.g., reading analytics, publishing posts)</li>
              <li>We do not sell your social media data to third parties</li>
              <li>We do not use your social media content for advertising purposes</li>
              <li>Access tokens are stored securely and encrypted at rest</li>
              <li>You can disconnect any social media account at any time, which will revoke our access</li>
              <li>We do not scrape or collect data from social media platforms beyond what is provided through authorized API access</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">5. AI and Automated Processing</h2>
            <p>Postifye uses artificial intelligence to provide features such as:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Optimal posting time recommendations based on your audience engagement patterns</li>
              <li>Content suggestions and writing assistance</li>
              <li>Performance analytics and trend detection</li>
              <li>Automated scheduling recommendations</li>
            </ul>
            <p>
              Your content and analytics data may be processed by our AI systems to provide these features. We do not use your content to train general-purpose AI models. AI processing is performed solely to improve the Service for your account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">6. Data Sharing and Disclosure</h2>
            <p>We may share your information in the following circumstances:</p>

            <h3 className="text-lg font-semibold text-gray-800">6.1 Social Media Platforms</h3>
            <p>When you publish content through Postifye, your content is shared with the social media platforms you have connected. This content becomes subject to the respective platform&apos;s privacy policies.</p>

            <h3 className="text-lg font-semibold text-gray-800">6.2 Service Providers</h3>
            <p>We may share information with third-party service providers who assist us in operating our Service, including:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Cloud hosting and infrastructure providers</li>
              <li>Payment processors</li>
              <li>Analytics services</li>
              <li>Email communication services</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-800">6.3 Team Members</h3>
            <p>If you use Postifye as part of a team or organization, other members of your team may have access to shared content, analytics, and account settings as permitted by your organization&apos;s role configuration.</p>

            <h3 className="text-lg font-semibold text-gray-800">6.4 Legal Requirements</h3>
            <p>We may disclose your information if required by law, regulation, legal process, or governmental request, or to protect our rights, privacy, safety, or property.</p>

            <h3 className="text-lg font-semibold text-gray-800">6.5 Business Transfers</h3>
            <p>In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you of any such change.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">7. Data Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal information, including:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Encryption of data in transit (TLS/SSL) and at rest</li>
              <li>Secure storage of access tokens and credentials</li>
              <li>Regular security assessments and updates</li>
              <li>Access controls and authentication mechanisms</li>
              <li>Monitoring for suspicious activity</li>
            </ul>
            <p>
              While we strive to protect your information, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">8. Data Retention</h2>
            <p>We retain your personal information for as long as your account is active or as needed to provide you with our Service. Specifically:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Account data is retained until you delete your account</li>
              <li>Scheduled and published content data is retained as long as your account is active</li>
              <li>Analytics data may be retained in aggregated form after account deletion</li>
              <li>Usage logs are retained for up to 12 months</li>
              <li>Payment records are retained as required by applicable tax and financial regulations</li>
            </ul>
            <p>Upon account deletion, we will delete or anonymize your personal data within 30 days, except where retention is required by law.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">9. Your Rights and Choices</h2>
            <p>Depending on your location, you may have the following rights:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
              <li><strong>Deletion:</strong> Request deletion of your personal data</li>
              <li><strong>Portability:</strong> Request a copy of your data in a portable format</li>
              <li><strong>Objection:</strong> Object to certain types of processing</li>
              <li><strong>Withdraw Consent:</strong> Withdraw previously given consent</li>
              <li><strong>Disconnect Accounts:</strong> Disconnect any social media account at any time through your Postifye settings</li>
            </ul>
            <p>To exercise any of these rights, please contact us at <strong>privacy@postifye.com</strong>.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">10. Cookies and Tracking Technologies</h2>
            <p>We use cookies and similar tracking technologies to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Keep you signed in to your account</li>
              <li>Remember your preferences and settings</li>
              <li>Understand how you use our Service</li>
              <li>Improve the Service based on usage patterns</li>
            </ul>
            <p>You can control cookie settings through your browser preferences. Disabling cookies may limit some features of our Service.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">11. International Data Transfers</h2>
            <p>
              Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place for such transfers in accordance with applicable data protection laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">12. Children&apos;s Privacy</h2>
            <p>
              Postifye is not intended for use by individuals under the age of 16. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child under 16, we will take steps to delete such information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">13. Third-Party Links</h2>
            <p>
              Our Service may contain links to third-party websites and social media platforms. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies before providing any personal information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">14. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. Your continued use of the Service after such changes constitutes acceptance of the updated Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">15. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy or our data practices, please contact us at:</p>
            <ul className="list-none space-y-1">
              <li><strong>Email:</strong> privacy@postifye.com</li>
              <li><strong>Website:</strong> https://postifye.com</li>
            </ul>
          </section>
        </div>
      </div>

      <footer className="mt-16 border-t border-gray-200 py-8">
        <div className="mx-auto max-w-3xl px-6 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Postifye. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
