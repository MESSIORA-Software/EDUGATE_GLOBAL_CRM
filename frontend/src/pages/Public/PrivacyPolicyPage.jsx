import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { COLORS } from '../../constants/colors';
import edugateLogo from '../../assets/edugate_logo.jpeg';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    items: [
      'Contact & Profile Details: Name, email address, phone number, profile photo, and platform identifiers (such as Facebook Page-Scoped ID or WhatsApp ID) provided when you message Edugate Srilanka or register as a student/client.',
      'Communication Content: Messages, inquiries, and media attachments (images, documents, audio) exchanged with our team via Facebook Messenger, WhatsApp, Email, or SMS.',
      'Counseling & Application Records: Academic preferences, consultation notes, and documents you voluntarily submit for overseas education counseling and admissions.',
      'Technical & Security Logs: Timestamps, message delivery statuses, and system logs used to maintain service reliability and prevent unauthorized access.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    items: [
      'To receive, manage, and respond to your inquiries across Facebook Messenger, WhatsApp, Email, and our Edugate workspace.',
      'To provide education counseling, university application assistance, and event or appointment coordination.',
      'To assign your inquiry to an authorized Edugate counselor and track application progress.',
      'To verify webhook authenticity, protect against spam or abuse, and comply with applicable legal obligations.',
    ],
  },
  {
    title: '3. Data Sharing & Third-Party Services',
    items: [
      'We do not sell, rent, or trade your personal information to third parties.',
      'Access inside Edugate is restricted by role-based access control (RBAC) to authorized Edugate administrators and assigned counselors.',
      'We use trusted infrastructure and messaging providers—including Meta Platforms (Facebook Messenger and WhatsApp APIs) and secure cloud database/storage providers—strictly to deliver messaging and student support functionality.',
    ],
  },
  {
    title: '4. Data Security & Retention',
    items: [
      'All communications between Meta webhooks, our backend API, and our web application are transmitted over HTTPS with cryptographic signature verification.',
      'We retain your conversation history and student records only for as long as needed to support your counseling/application journey or as required by law.',
    ],
  },
  {
    title: '5. Your Privacy Rights',
    items: [
      'You may request access to, correction of, or deletion of your personal data stored with Edugate at any time.',
      'You may stop receiving Messenger replies from our Page at any time by blocking or muting the conversation in Messenger, or by requesting full deletion using the instructions below.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div
      style={{ backgroundColor: COLORS.background }}
      className="min-h-screen py-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Edugate
          </Link>
          <span className="text-xs text-slate-500">Last updated: December 13, 2026</span>
        </div>

        <div
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
          className="rounded-2xl border shadow-sm p-6 sm:p-10 space-y-8"
        >
          {/* Header */}
          <div className="border-b border-slate-200 pb-6">
            <div className="mb-4">
              <img
                src={edugateLogo}
                alt="Edugate"
                className="h-12 w-auto object-contain"
              />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Edugate — Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              This Privacy Policy explains how <strong>Edugate Srilanka</strong> (&ldquo;Edugate&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;)
              collects, uses, and protects personal information processed through{' '}
              <strong>Edugate</strong>, including our integration with Meta
              Facebook Messenger, WhatsApp, and Email communication channels.
            </p>
          </div>

          {/* Policy Sections */}
          <div className="space-y-6">
            {SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2.5">
                <h2 className="text-lg font-semibold text-slate-900">
                  {section.title}
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}

            {/* User Data Deletion Section (Required by Meta) */}
            <section
              id="data-deletion"
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                6. User Data Deletion Instructions
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                If you have interacted with <strong>Edugate Srilanka</strong> via Facebook
                Messenger or our platform and wish to delete your personal data (including your
                profile details, conversation history, and uploaded files), please follow
                these steps:
              </p>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
                <li>
                  Send an email to{' '}
                  <a
                    href="mailto:egsrilankainfo@gmail.com?subject=Data%20Deletion%20Request%20-%20Edugate"
                    className="font-medium text-blue-700 underline"
                  >
                    egsrilankainfo@gmail.com
                  </a>{' '}
                  with the subject line{' '}
                  <strong>&ldquo;Data Deletion Request - Edugate&rdquo;</strong>.
                </li>
                <li>
                  Include your full name and the Facebook Messenger profile name (or email/phone
                  number) used to contact Edugate Srilanka so we can locate your record.
                </li>
                <li>
                  Our team will verify your request and permanently delete your personal
                  conversation and client records from Edugate within{' '}
                  <strong>7 business days</strong>, then send you a confirmation email.
                </li>
              </ol>
            </section>

            {/* Contact */}
            <section className="border-t border-slate-200 pt-6 space-y-2">
              <h2 className="text-lg font-semibold text-slate-900">
                7. Contact Us
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                For any questions about this Privacy Policy or how your data is handled,
                please contact Edugate Srilanka:
              </p>
              <div className="flex items-center gap-2 text-sm text-slate-800 font-medium">
                <Mail className="h-4 w-4 text-blue-700" />
                <a
                  href="mailto:egsrilankainfo@gmail.com"
                  className="text-blue-700 hover:underline"
                >
                  egsrilankainfo@gmail.com
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
