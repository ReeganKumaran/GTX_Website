import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ContactFooter from './ContactFooter';
import usePageTitle from '../hooks/usePageTitle';

const TermsOfService = () => {
  usePageTitle('Terms & Conditions');

  return (
    <>
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-5 sm:p-8 md:p-12 leading-relaxed break-words"
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Terms & Conditions</h1>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Introduction</h2>
          <p className="text-gray-600 mb-4">
            Welcome to Gravitorix. These Terms and Conditions ("Terms") govern your use of our website and services.
            By accessing or using our website, you agree to be bound by these Terms.
          </p>
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-700">
              <strong>Company Name:</strong> Gravitorix<br />
              <strong>Services:</strong> Software Development, Mobile App Development, Web Design & Development, Cloud Solutions, AI Integration, and Digital Transformation Services<br />
              <strong>Website:</strong> <a href="https://gravitorix.com" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">https://gravitorix.com</a><br />
              <strong>Contact:</strong> <a href="mailto:support@gravitorix.com" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">support@gravitorix.com</a>
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Services Offered</h2>
          <p className="text-gray-600 mb-4">Gravitorix provides comprehensive technology solutions including:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Development Services</h3>
              <ul className="list-disc list-outside ml-4 text-gray-600 text-sm space-y-1">
                <li>Mobile App Development</li>
                <li>Web Design & Development</li>
                <li>Software Testing Services</li>
                <li>Product Development</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Advanced Solutions</h3>
              <ul className="list-disc list-outside ml-4 text-gray-600 text-sm space-y-1">
                <li>Cloud Services</li>
                <li>DevOps Solutions</li>
                <li>AI & Machine Learning</li>
                <li>Blockchain Development</li>
                <li>IoT Solutions</li>
                <li>E-commerce Development</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. Use of Website</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">3.1 Acceptable Use</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>You may use our website for lawful purposes only</li>
            <li>You agree not to use our website to transmit harmful, offensive, or illegal content</li>
            <li>You may not attempt to gain unauthorized access to our systems or networks</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">3.2 Intellectual Property</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>All content on this website is the property of Gravitorix</li>
            <li>You may not reproduce, distribute, or create derivative works without our written consent</li>
            <li>All trademarks and service marks displayed are property of their respective owners</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Project Engagement Terms</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">4.1 Service Agreements</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Specific project terms will be outlined in individual service agreements</li>
            <li>Project timelines, deliverables, and costs will be mutually agreed upon before commencement</li>
            <li>Changes to project scope may result in timeline and cost adjustments</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">4.2 Client Responsibilities</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Provide timely feedback and approvals</li>
            <li>Supply necessary materials, content, and access as required</li>
            <li>Ensure all provided content does not infringe on third-party rights</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">4.3 Payment Terms</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Payment terms will be specified in individual service agreements</li>
            <li>Late payments may incur additional charges</li>
            <li>Work may be suspended for overdue accounts</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Confidentiality</h2>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Both parties agree to maintain confidentiality of proprietary information</li>
            <li>Non-disclosure agreements may be required for specific projects</li>
            <li>Confidentiality obligations survive termination of services</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Data Protection</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">6.1 Data Processing</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>We process data in accordance with applicable data protection laws</li>
            <li>Personal data is handled as outlined in our <Link to="/privacy-policy" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">Privacy Policy</Link></li>
            <li>We implement appropriate technical and organizational security measures</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">6.2 Data Security</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Industry-standard encryption for data in transit and at rest</li>
            <li>Regular security audits and vulnerability assessments</li>
            <li>Incident response procedures for potential data breaches</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Warranties and Disclaimers</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">7.1 Service Warranty</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>We warrant that services will be performed professionally and competently</li>
            <li>Software developed will substantially conform to agreed specifications</li>
            <li>Warranty periods and remedies will be defined in service agreements</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">7.2 Disclaimers</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Services are provided "as is" where not covered by specific warranties</li>
            <li>We do not guarantee uninterrupted or error-free service</li>
            <li>We are not liable for third-party services or content</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Limitation of Liability</h2>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
            <ul className="list-disc list-outside text-gray-700 ml-5 space-y-1">
              <li>Our liability is limited to the amount paid for the specific service</li>
              <li>We are not liable for indirect, consequential, or punitive damages</li>
              <li>Force majeure events excuse performance obligations</li>
            </ul>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">9. Indemnification</h2>
          <p className="text-gray-600 mb-2">You agree to indemnify and hold Gravitorix harmless from any claims arising from:</p>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Your use of our services</li>
            <li>Violation of these Terms</li>
            <li>Infringement of third-party rights</li>
            <li>Content you provide</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">10. Termination</h2>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">10.1 Termination Rights</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Either party may terminate services as specified in service agreements</li>
            <li>We reserve the right to terminate access for Terms violations</li>
            <li>Termination does not relieve payment obligations for completed work</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-4">10.2 Post-Termination</h3>
          <ul className="list-disc list-outside text-gray-600 ml-5 space-y-1">
            <li>Client data will be returned or deleted as requested</li>
            <li>Confidentiality obligations survive termination</li>
            <li>Licenses to delivered software remain valid per agreement terms</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">11. Contact Information</h2>
          <p className="text-gray-600 mb-4">For questions about these Terms or our services:</p>
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-gray-700">
              <strong>Email:</strong> <a href="mailto:legal@gravitorix.com" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">legal@gravitorix.com</a><br />
              <strong>Support:</strong> <a href="mailto:support@gravitorix.com" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">support@gravitorix.com</a><br />
              <strong>Website:</strong> <a href="https://gravitorix.com" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">https://gravitorix.com</a>
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">12. Acceptance</h2>
          <p className="text-gray-600">
            By using our website or services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
          </p>
        </section>

        <div className="border-t pt-6 mt-8">
          <p className="text-gray-600 text-sm">
            <strong>Last Updated:</strong> January 2024<br />
            <strong>Version:</strong> 1.0
          </p>
          <p className="text-gray-600 text-sm text-center mt-4">
            © {new Date().getFullYear()} Gravitorix. All rights reserved.
          </p>
        </div>
      </motion.div>
    </div>
    <ContactFooter />
    </>
  );
};

export default TermsOfService;
