import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';

const RECIPIENT_EMAIL = 'adolemichael001@gmail.com';

interface ContactSectionProps {
  preselectedService?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

interface ContactFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  'Custom Software Engineering',
  'Cloud Infrastructure & DevOps',
  'Web & Mobile Applications',
  'AI Services & Intelligent Systems',
  'IT Strategy & Enterprise Consulting',
  'General Inquiry',
];

export function ContactSection({
  preselectedService,
  inputRef,
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    if (SERVICE_OPTIONS.includes(preselectedService)) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const buildMailtoUrl = (refCode: string) => {
    const subject = encodeURIComponent(
      `[JOU Technologies Inquiry ${refCode}] ${values.service} — ${values.company}`
    );
    const body = encodeURIComponent(
      [
        `Reference: ${refCode}`,
        `Full Name: ${values.fullName}`,
        `Work Email: ${values.email}`,
        `Phone: ${values.phone.trim() || 'Not provided'}`,
        `Company: ${values.company}`,
        `Service Needed: ${values.service}`,
        '',
        'Project Details:',
        values.message,
      ].join('\n')
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const validate = (): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (
      values.phone.trim().length > 0 &&
      !/^[+\d\s()-]{7,20}$/.test(values.phone.trim())
    ) {
      nextErrors.phone = 'Enter a valid phone number or leave blank.';
    }
    if (values.company.trim().length < 2) {
      nextErrors.company = 'Please enter your company or organization.';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message =
        'Please share at least 15 characters about your project or inquiry.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const code = Math.floor(1000 + Math.random() * 9000);
    const refCode = `JOU-2026-${code}`;
    setSubmittedRef(refCode);
    setCopied(false);

    const mailtoLink = document.createElement('a');
    mailtoLink.href = buildMailtoUrl(refCode);
    mailtoLink.click();
  };

  const handleCopySummary = async () => {
    if (!submittedRef) return;
    const summaryText = [
      `To: ${RECIPIENT_EMAIL}`,
      `Reference: ${submittedRef}`,
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone.trim() || 'Not provided'}`,
      `Company: ${values.company}`,
      `Service: ${values.service}`,
      `Details: ${values.message}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setCopied(false);
    setValues({
      fullName: '',
      email: '',
      phone: '',
      company: '',
      service: SERVICE_OPTIONS[0],
      message: '',
    });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="py-14 lg:py-24 min-h-[calc(100vh-160px)] bg-gradient-to-b from-black via-[#022C22]/20 to-black"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10 space-y-12">
        {/* Header & Intro */}
        <div className="space-y-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-emerald-400">Contact Us</p>
            <h1
              className="font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Start a conversation with JOU Technologies Ltd
            </h1>
          </div>
        </div>

        {/* Main Contact Form */}
        <div className="bg-[#022C22]/30 backdrop-blur-xl border border-emerald-500/25 shadow-[0_0_36px_rgba(2,44,34,0.45)] rounded-xl p-6 sm:p-10">
          {submittedRef ? (
            <div className="space-y-6 py-2" role="status" aria-live="polite">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Inquiry Prepared for {RECIPIENT_EMAIL}
                  </h2>
                  <p className="mt-1 text-sm text-emerald-100/80">
                    Reference{' '}
                    <span className="font-mono font-medium text-emerald-300 tabular-nums">
                      {submittedRef}
                    </span>{' '}
                    for{' '}
                    <span className="font-medium text-white">
                      {values.company}
                    </span>
                    . Confirm sending in your email app or copy the inquiry
                    summary below.
                  </p>
                </div>
              </div>

              <div className="bg-black/60 border border-emerald-500/20 rounded-lg p-5 space-y-2 text-sm text-emerald-100/80">
                <p>
                  <span className="font-medium text-white">Recipient:</span>{' '}
                  {RECIPIENT_EMAIL}
                </p>
                <p>
                  <span className="font-medium text-white">Name:</span>{' '}
                  {values.fullName}
                </p>
                <p>
                  <span className="font-medium text-white">Email:</span>{' '}
                  {values.email}
                </p>
                {values.phone.trim() && (
                  <p>
                    <span className="font-medium text-white">Phone:</span>{' '}
                    {values.phone}
                  </p>
                )}
                <p>
                  <span className="font-medium text-white">Service:</span>{' '}
                  {values.service}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildMailtoUrl(submittedRef)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 border border-emerald-500/45 rounded-lg transition-all duration-150 whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>Open in Email App</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-emerald-100 bg-black/70 hover:bg-black border border-emerald-500/30 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Inquiry</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 text-sm font-medium text-emerald-300 hover:text-white transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-emerald-100 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    ref={inputRef}
                    id="contact-name"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }));
                      if (errors.fullName) {
                        setErrors((prev) => ({
                          ...prev,
                          fullName: undefined,
                        }));
                      }
                    }}
                    placeholder="Adaeze Okafor"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full h-11 px-3.5 text-sm text-white placeholder:text-emerald-200/40 bg-black/70 border border-emerald-500/25 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-emerald-100 mb-1.5"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }));
                      if (errors.email) {
                        setErrors((prev) => ({
                          ...prev,
                          email: undefined,
                        }));
                      }
                    }}
                    placeholder="adaeze@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full h-11 px-3.5 text-sm text-white placeholder:text-emerald-200/40 bg-black/70 border border-emerald-500/25 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-sm font-medium text-emerald-100 mb-1.5"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={values.company}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        company: e.target.value,
                      }));
                      if (errors.company) {
                        setErrors((prev) => ({
                          ...prev,
                          company: undefined,
                        }));
                      }
                    }}
                    placeholder="Meridian Systems Ltd"
                    aria-invalid={Boolean(errors.company)}
                    className="w-full h-11 px-3.5 text-sm text-white placeholder:text-emerald-200/40 bg-black/70 border border-emerald-500/25 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {errors.company && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.company}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-emerald-100 mb-1.5"
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }));
                      if (errors.phone) {
                        setErrors((prev) => ({
                          ...prev,
                          phone: undefined,
                        }));
                      }
                    }}
                    placeholder="+44 20 7946 0000"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full h-11 px-3.5 text-sm text-white placeholder:text-emerald-200/40 bg-black/70 border border-emerald-500/25 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-sm font-medium text-emerald-100 mb-1.5"
                >
                  Service Needed
                </label>
                <select
                  id="contact-service"
                  value={values.service}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      service: e.target.value,
                    }))
                  }
                  className="w-full h-11 px-3.5 text-sm text-white bg-black/85 border border-emerald-500/25 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-black text-white"
                    >
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-emerald-100 mb-1.5"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }));
                    if (errors.message) {
                      setErrors((prev) => ({
                        ...prev,
                        message: undefined,
                      }));
                    }
                  }}
                  placeholder="Tell us about your software goals, cloud architecture needs, or target timeline..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full p-3.5 text-sm text-white placeholder:text-emerald-200/40 bg-black/70 border border-emerald-500/25 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20 resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-emerald-100/60">
                  Protected under client confidentiality.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-[#022C22] to-emerald-800 hover:from-emerald-900 hover:to-emerald-700 border border-emerald-500/45 shadow-[0_0_24px_rgba(16,185,129,0.25)] hover:shadow-[0_0_32px_rgba(16,185,129,0.4)] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Bottom Contact Information Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#022C22]/25 backdrop-blur-md border border-emerald-500/20 rounded-xl p-5 space-y-2">
            <Mail
              className="w-4 h-4 text-emerald-400"
              strokeWidth={1.75}
            />
            <p className="text-sm font-semibold text-white">Direct Email</p>
            <a
              href={`mailto:${RECIPIENT_EMAIL}`}
              className="block text-xs text-emerald-200 hover:text-white underline-offset-4 hover:underline break-all"
            >
              {RECIPIENT_EMAIL}
            </a>
          </div>

          <div className="bg-[#022C22]/25 backdrop-blur-md border border-emerald-500/20 rounded-xl p-5 space-y-2">
            <Phone
              className="w-4 h-4 text-emerald-400"
              strokeWidth={1.75}
            />
            <p className="text-sm font-semibold text-white">Client Desk</p>
            <p className="text-xs leading-relaxed text-emerald-100/80">
              +44 20 7946 0821 · +234 1 453 9204
            </p>
          </div>

          <div className="bg-[#022C22]/25 backdrop-blur-md border border-emerald-500/20 rounded-xl p-5 space-y-2">
            <MapPin
              className="w-4 h-4 text-emerald-400"
              strokeWidth={1.75}
            />
            <p className="text-sm font-semibold text-white">Offices</p>
            <p className="text-xs leading-relaxed text-emerald-100/80">
              London, United Kingdom · Lagos, Nigeria
            </p>
          </div>

          <div className="bg-[#022C22]/25 backdrop-blur-md border border-emerald-500/20 rounded-xl p-5 space-y-2">
            <Clock
              className="w-4 h-4 text-emerald-400"
              strokeWidth={1.75}
            />
            <p className="text-sm font-semibold text-white">Response Window</p>
            <p className="text-xs leading-relaxed text-emerald-100/80">
              Within 24 business hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
