import React, { useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle, X } from "lucide-react";
import FormField from "../Components/FormField";
import FormStatus from "../Components/FormStatus";
import SubmitButton from "../Components/SubmitButton";
import useDialog from "../hooks/useDialog";
import useEmailForm from "../hooks/useEmailForm";
import { sendEmail } from "../services/email";
import { validateHireRequest } from "../utils/validation";

const INITIAL_VALUES = {
  name: "",
  email: "",
  company: "",
  phone: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
};

const PROJECT_TYPES = [
  "Web Development",
  "Mobile App Development",
  "Full Stack Development",
  "UI/UX Design",
  "DevOps & Cloud",
  "AI/ML Development",
  "Blockchain Development",
  "Other",
];

const BUDGETS = [
  "Less than $5,000",
  "$5,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000 - $100,000",
  "More than $100,000",
];

const TIMELINES = [
  "Immediately",
  "Within 1 week",
  "Within 1 month",
  "1-3 months",
  "3-6 months",
  "More than 6 months",
];

const sendHireRequest = (values) =>
  sendEmail(process.env.REACT_APP_EMAILJS_TEMPLATE_ID_2, {
    from_name: values.name,
    from_email: values.email,
    company: values.company || "Not specified",
    phone: values.phone || "Not provided",
    project_type: values.projectType,
    budget: values.budget,
    timeline: values.timeline,
    message: values.message,
    reply_to: values.email,
    form_type: "Hire Developers Form",
    // Additional parameters for compatibility
    user_name: values.name,
    user_email: values.email,
    contact_name: values.name,
    contact_email: values.email,
  });

const HireDevelopers = () => {
  const [showForm, setShowForm] = useState(false);
  const { values, errors, status, sending, handleChange, handleSubmit, resetStatus } =
    useEmailForm({
      initialValues: INITIAL_VALUES,
      validate: validateHireRequest,
      send: sendHireRequest,
      successMessage: "We'll contact you within 24 hours to discuss your project.",
    });

  // Unsent answers are kept, so closing the form by accident loses nothing.
  const closeForm = () => {
    setShowForm(false);
    if (!sending) resetStatus();
  };

  const dialogRef = useDialog(showForm, closeForm);

  const field = (name) => ({
    id: `hire-${name}`,
    name,
    value: values[name],
    error: errors[name],
    onChange: handleChange,
    disabled: sending,
  });

  return (
    <>
      <div className="px-4 sm:px-6 py-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6 px-6 sm:px-12 py-12 md:py-16 rounded-2xl bg-gradient-to-r from-[#E4ECF7] to-[#f1f1f5]">
          <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 max-w-xl">
            Hire the best developers and designers around!
          </h2>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            aria-haspopup="dialog"
            className="self-start sm:self-auto flex-shrink-0 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-sky-700 hover:from-blue-700 hover:to-sky-800 text-white font-medium hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Hire Top Developers
          </button>
        </div>
      </div>

      {/* Modal Form */}
      {showForm &&
        createPortal(
          <div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeForm();
            }}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="hire-title"
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto overscroll-contain"
            >
              <div className="p-6 md:p-8">
                <div className="flex justify-between items-center gap-4 mb-4">
                  <h2 id="hire-title" className="text-2xl md:text-3xl font-bold text-gray-900">
                    Hire Top Developers
                  </h2>
                  <button
                    type="button"
                    onClick={closeForm}
                    aria-label="Close"
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6" aria-hidden="true" />
                  </button>
                </div>

                {status.type === "success" ? (
                  <div className="text-center py-8" role="status">
                    <CheckCircle
                      className="w-14 h-14 text-green-600 mx-auto mb-4"
                      aria-hidden="true"
                    />
                    <p className="text-xl font-semibold text-gray-900 mb-2">
                      Thank you! Your request was sent.
                    </p>
                    <p className="text-gray-600 mb-8">{status.message}</p>
                    <button
                      type="button"
                      onClick={closeForm}
                      autoFocus
                      className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-gray-600 mb-8">
                      Tell us about your project and we'll match you with the perfect
                      developers for your needs.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          {...field("name")}
                          label="Your name"
                          placeholder="John Doe"
                          autoComplete="name"
                          maxLength={100}
                          data-autofocus
                          required
                        />
                        <FormField
                          {...field("email")}
                          label="Email address"
                          type="email"
                          placeholder="john@company.com"
                          autoComplete="email"
                          maxLength={254}
                          required
                        />
                        <FormField
                          {...field("company")}
                          label="Company name"
                          placeholder="Your company"
                          autoComplete="organization"
                          maxLength={100}
                        />
                        <FormField
                          {...field("phone")}
                          label="Phone number"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          autoComplete="tel"
                          maxLength={30}
                        />
                      </div>

                      <FormField
                        {...field("projectType")}
                        label="Project type"
                        placeholder="Select project type"
                        options={PROJECT_TYPES}
                        required
                      />

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          {...field("budget")}
                          label="Estimated budget"
                          placeholder="Select budget range"
                          options={BUDGETS}
                          required
                        />
                        <FormField
                          {...field("timeline")}
                          label="Timeline"
                          placeholder="Select timeline"
                          options={TIMELINES}
                          required
                        />
                      </div>

                      <FormField
                        {...field("message")}
                        label="Project description"
                        placeholder="Tell us about your project requirements, technical skills needed, and any specific expertise you're looking for..."
                        rows={4}
                        required
                      />

                      <FormStatus status={status} />

                      <div className="flex flex-col-reverse sm:flex-row gap-4">
                        <button
                          type="button"
                          onClick={closeForm}
                          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                        <SubmitButton sending={sending}>Submit Request</SubmitButton>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default HireDevelopers;
