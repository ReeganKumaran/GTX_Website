import React from "react";
import { motion } from "framer-motion";
import ContactFooter from './ContactFooter';
import usePageTitle from '../hooks/usePageTitle';

const PrivacyPolicy = () => {
  usePageTitle('Privacy Policy');

  return (
    <>
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-5 sm:p-8 md:p-12 leading-relaxed break-words"
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Introduction</h2>
          <p className="text-gray-600 mb-4">
            At Gravitorix, we are committed to protecting your privacy and ensuring the security of your personal information.
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
          </p>
          <p className="text-gray-600">
            <strong>Effective Date:</strong> January 2024<br />
            <strong>Last Updated:</strong> January 2024
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Information We Collect</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">2.1 Personal Information</h3>
          <p className="text-gray-600 mb-2">We may collect personal information that you provide directly to us, including:</p>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li><strong>Contact Information:</strong> Name, email address, phone number, company name, job title</li>
            <li><strong>Project Information:</strong> Requirements, specifications, and business needs</li>
            <li><strong>Account Information:</strong> Username, password, and account preferences</li>
            <li><strong>Communication Data:</strong> Messages, feedback, and support requests</li>
            <li><strong>Payment Information:</strong> Billing address and payment method details (processed securely through third-party payment processors)</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">2.2 Automatically Collected Information</h3>
          <p className="text-gray-600 mb-2">When you visit our website, we automatically collect:</p>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
            <li><strong>Usage Data:</strong> Pages visited, time spent, click patterns, referring URLs</li>
            <li><strong>Location Data:</strong> General geographic location based on IP address</li>
            <li><strong>Cookies and Tracking:</strong> Session cookies, analytics cookies, and preference cookies</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. How We Use Your Information</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">3.1 Service Delivery</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Providing software development and technology services</li>
            <li>Managing projects and client relationships</li>
            <li>Processing transactions and payments</li>
            <li>Responding to inquiries and support requests</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">3.2 Business Operations</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Improving our services and website functionality</li>
            <li>Analyzing usage patterns and trends</li>
            <li>Conducting market research</li>
            <li>Ensuring quality assurance</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Information Sharing and Disclosure</h2>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">We DO NOT Sell Your Information</h3>
            <p className="text-blue-800">
              Gravitorix does not sell, rent, or trade your personal information to third parties for marketing purposes.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">Authorized Sharing</h3>
          <p className="text-gray-600 mb-2">We may share information with:</p>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li><strong>Service Providers:</strong> Trusted third parties who assist in our operations</li>
            <li><strong>Project Teams:</strong> Developers and specialists working on your project (under confidentiality agreements)</li>
            <li><strong>Legal Requirements:</strong> When required by law, court order, or government request</li>
            <li><strong>Business Transfers:</strong> In case of merger, acquisition, or asset sale</li>
            <li><strong>With Your Consent:</strong> When you explicitly approve sharing for specific purposes</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Data Security</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">Security Measures</h3>
          <p className="text-gray-600 mb-2">We implement comprehensive security measures including:</p>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li><strong>Encryption:</strong> SSL/TLS encryption for data in transit</li>
            <li><strong>Access Controls:</strong> Role-based access and authentication systems</li>
            <li><strong>Regular Audits:</strong> Security assessments and vulnerability testing</li>
            <li><strong>Secure Development:</strong> Following secure coding practices</li>
            <li><strong>Incident Response:</strong> Established procedures for security incidents</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Your Rights and Choices</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">Access and Control</h3>
          <p className="text-gray-600 mb-2">You have the right to:</p>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li><strong>Access:</strong> Request a copy of your personal information</li>
            <li><strong>Correction:</strong> Update or correct inaccurate information</li>
            <li><strong>Deletion:</strong> Request removal of your personal information</li>
            <li><strong>Portability:</strong> Receive your data in a portable format</li>
            <li><strong>Restriction:</strong> Limit how we process your information</li>
            <li><strong>Objection:</strong> Object to certain processing activities</li>
          </ul>

          <p className="text-gray-600 mt-4">
            Contact us at <a href="mailto:privacy@gravitorix.com" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">privacy@gravitorix.com</a> to exercise any of these rights.
            We will respond within 30 days.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Cookie Policy</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">Types of Cookies We Use</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li><strong>Essential Cookies:</strong> Required for website functionality</li>
            <li><strong>Analytics Cookies:</strong> Help us understand website usage</li>
            <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
            <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements (if applicable)</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Contact Information</h2>
          <p className="text-gray-600 mb-4">For privacy-related questions or concerns:</p>
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-700">
              <strong>Data Protection Officer:</strong><br />
              Email: <a href="mailto:privacy@gravitorix.com" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">privacy@gravitorix.com</a><br />
              Support: <a href="mailto:support@gravitorix.com" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">support@gravitorix.com</a><br />
              Website: <a href="https://gravitorix.com/privacy-policy" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">https://gravitorix.com/privacy-policy</a>
            </p>
          </div>
        </section>

        <div className="border-t pt-6 mt-8">
          <p className="text-gray-600 text-sm text-center">
            © {new Date().getFullYear()} Gravitorix. All rights reserved. Your privacy is our priority.
          </p>
        </div>
      </motion.div>
    </div>
    <ContactFooter />
    </>
  );
};

export default PrivacyPolicy;
