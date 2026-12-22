import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import FormField from '../Components/FormField';
import FormStatus from '../Components/FormStatus';
import SubmitButton from '../Components/SubmitButton';
import { company, sectionLinks, socialLinks } from '../config/site';
import useEmailForm from '../hooks/useEmailForm';
import { sendEmail } from '../services/email';
import { validateContact } from '../utils/validation';

const INITIAL_VALUES = { name: '', email: '', message: '' };

const activeSocialLinks = socialLinks.filter(({ href }) => href);

const sendContactMessage = ({ name, email, message }) => {
  const sender = name || 'Website Visitor';

  return sendEmail(process.env.REACT_APP_EMAILJS_TEMPLATE_ID, {
    from_name: sender,
    from_email: email,
    message,
    reply_to: email,
    // Additional parameters to ensure data is captured
    user_name: sender,
    user_email: email,
    contact_name: sender,
    contact_email: email,
    sender_name: sender,
    sender_email: email,
  });
};

const ContactFooter = () => {
  const { values, errors, status, sending, handleChange, handleSubmit } = useEmailForm({
    initialValues: INITIAL_VALUES,
    validate: validateContact,
    send: sendContactMessage,
    successMessage: "Thank you for reaching out! We'll get back to you soon.",
  });

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
    disabled: sending,
  });

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="px-4 sm:px-6 pt-12">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 rounded-2xl bg-gradient-to-r from-blue-100 to-blue-200 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Let's Connect</h2>
          <p className="text-gray-700 mb-8 text-lg max-w-3xl mx-auto">
            Have a project in mind or want to discuss how we can help? Drop us a message and we'll get back to you.
          </p>
          <form onSubmit={handleSubmit} noValidate className="max-w-md mx-auto space-y-4">
            <FormField
              {...field('name')}
              label="Your name"
              autoComplete="name"
              maxLength={100}
            />
            <FormField
              {...field('email')}
              label="Email address"
              type="email"
              placeholder="name@company.com"
              autoComplete="email"
              maxLength={254}
              required
            />
            <FormField
              {...field('message')}
              label="Message"
              placeholder="Tell us about your project or how we can help..."
              rows={4}
              required
            />
            <FormStatus status={status} />
            <SubmitButton sending={sending}>Send Message</SubmitButton>
            <p className="text-sm text-gray-700">
              See our{' '}
              <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-blue-800">
                Privacy Policy
              </Link>{' '}
              for how we handle your details.
            </p>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_2fr] gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{company.name}</h3>
            <p className="text-gray-600 max-w-sm">
              Transforming businesses through innovative technology solutions and strategic partnerships.
            </p>
            {activeSocialLinks.length > 0 && (
              <ul className="flex gap-3 mt-6">
                {activeSocialLinks.map(({ label, icon: Icon, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${company.name} on ${label}`}
                      className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-100 hover:text-blue-600 transition-colors"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer">
            <h3 className="font-semibold text-gray-900 mb-4">Explore</h3>
            <ul className="space-y-2">
              {[...sectionLinks, { id: 'contact', label: 'Contact us' }].map(({ id, label }) => (
                <li key={id}>
                  <Link to={`/#${id}`} className="text-gray-600 hover:text-blue-600 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact Info</h3>
            <address className="space-y-4 not-italic">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-gray-600">{company.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" aria-hidden="true" />
                <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="text-gray-600 hover:text-blue-600 transition-colors">{company.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" aria-hidden="true" />
                <a href={`mailto:${company.email}`} className="text-gray-600 hover:text-blue-600 transition-colors break-all">{company.email}</a>
              </div>
            </address>
          </div>
        </div>

        {/* Right padding on small screens keeps the links clear of the back to top button */}
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pr-12 md:pr-16">
          <p className="text-gray-600 text-sm">
            Made with{' '}
            <Heart className="inline w-4 h-4 text-red-500 align-text-bottom" role="img" aria-label="love" />{' '}
            by {company.name} © {new Date().getFullYear()}
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-gray-600 hover:text-blue-600 text-sm">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-gray-600 hover:text-blue-600 text-sm">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
