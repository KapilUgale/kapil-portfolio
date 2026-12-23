
import { useState } from "react";
import { portfolioData } from "../data/portfolioData";

// ==================================================
// CUSTOM SVG ICONS
// No lucide-react dependency
// ==================================================

function Icon({ name, size = 18, ...props }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    ...props,
  };

  const paths = {
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="13" height="13" rx="2" />
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    download: (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <path d="m7 10 5 5 5-5" />
        <path d="M12 15V3" />
      </>
    ),
    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

// ==================================================
// GITHUB ICON
// ==================================================

function GitHubMark({ size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.06c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.94.72.78 1.15 1.77 1.15 2.98 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

// ==================================================
// LINKEDIN ICON
// ==================================================

function LinkedInMark({ size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.94 18.55H4.96V9h2.98v9.55ZM6.45 7.7a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.1 10.85h-2.98V13.9c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.25V9h2.86v1.3h.04c.4-.75 1.37-1.55 2.82-1.55 3.02 0 3.58 1.99 3.58 4.57v5.23Z" />
    </svg>
  );
}

// ==================================================
// X ICON
// ==================================================

function XMark({ size = 18, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M18.9 1.15h-3.68L9.52 7.67 4.62 1.15H.2l7.47 9.89L.2 22.85h3.68l6.09-6.97 5.24 6.97h4.42l-7.78-10.3L18.9 1.15Zm-1.29 19.9h-2.04L4.75 2.8h2.19l10.67 18.25Z" />
    </svg>
  );
}

// ==================================================
// FORM CONFIGURATION
// ==================================================

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const formFields = [
  {
    name: "name",
    label: "Name",
    type: "text",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    autoComplete: "off",
  },
];

const socialLinks = [
  {
    name: "GitHub",
    description: "Explore my projects",
    url: portfolioData.github,
    Icon: GitHubMark,
  },
  {
    name: "LinkedIn",
    description: "Connect professionally",
    url: portfolioData.linkedin,
    Icon: LinkedInMark,
  },
  {
    name: "X",
    description: "Follow my updates",
    url: portfolioData.twitter,
    Icon: XMark,
  },
];

// ==================================================
// CONTACT COMPONENT
// ==================================================

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  // ----------------------------------------------
  // Copy Email
  // ----------------------------------------------

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.location.href = `mailto:${portfolioData.email}`;
    }
  };

  // ----------------------------------------------
  // Handle Input Changes
  // ----------------------------------------------

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });

    setStatus("");
  };

  // ----------------------------------------------
  // Validate Form
  // ----------------------------------------------

  const validateForm = () => {
    const nextErrors = {};

    Object.entries(form).forEach(([field, value]) => {
      if (!value.trim()) {
        nextErrors[field] = "This field is required.";
      }
    });

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Enter a valid email address.";
    }

    return nextErrors;
  };

  // ----------------------------------------------
  // Submit Form
  // ----------------------------------------------

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateForm();

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("Please correct the highlighted fields.");
      return;
    }

    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      "",
      form.message.trim(),
    ].join("\n");

    const mailto = `mailto:${portfolioData.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    setStatus(
      "Your email app should open with this message. Review and send it there."
    );

    window.location.href = mailto;
  };

  // ----------------------------------------------
  // Render
  // ----------------------------------------------

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="section-wrap section-space">

        {/* Section Heading */}

        <div className="section-heading">
          <p className="eyebrow">06 / GET IN TOUCH</p>

          <h2 id="contact-heading" className="section-title">
            Let’s talk<span className="text-accent">.</span>
          </h2>

          <p className="section-intro">
            Interested in a software engineering opportunity or a thoughtful
            collaboration? I'd love to hear from you.
          </p>
        </div>

        {/* Contact Grid */}

        <div className="contact-grid">

          {/* LEFT COLUMN */}

          <div className="contact-details">

            {/* Availability */}

            <p className="contact-availability">
              <span aria-hidden="true" />
              Open to Software Engineering Opportunities
            </p>

            {/* Email */}

            <a
              className="contact-email"
              href={`mailto:${portfolioData.email}`}
            >
              <Icon name="mail" size={18} />

              <span>{portfolioData.email}</span>

              <Icon name="arrow" size={16} />
            </a>

            {/* Copy Email */}

            <button
              type="button"
              className="contact-social-link"
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              {copied ? (
                <Icon name="check" size={17} />
              ) : (
                <Icon name="copy" size={17} />
              )}

              {copied ? "Email copied!" : "Copy email address"}
            </button>

            {/* Social Links */}

            <div className="contact-socials">
              {socialLinks.map(({ name, description, url, Icon: SocialIcon }) => (
                <a
                  key={name}
                  href={url}
                  className="contact-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon size={18} />

                  <span>
                    {name}

                    <small className="contact-social-description">
                      {description}
                    </small>
                  </span>

                  <Icon name="arrow" size={14} />
                </a>
              ))}
            </div>

            {/* Resume */}

            <a
              href="/resume.pdf"
              download="Resume.pdf"
              className="contact-social-link contact-resume"
            >
              <Icon name="download" size={18} />

              <span>Download Resume</span>

              <Icon name="arrow" size={16} />
            </a>

            {/* Additional Information */}

            <div className="contact-extra">
              <div>
                <p>
                  <strong>INTERESTS</strong>
                  Full-Stack Development
                  <br />
                  AI & Software Engineering
                </p>
              </div>

              <div>
                <p>
                  <strong>CONNECT</strong>
                  Professional Networking
                  <br />
                  Project Collaborations
                </p>
              </div>
            </div>

            {/* Contact Note */}

            <p className="contact-note">
              This contact form opens your email application. A backend or
              email service is required to receive messages directly through
              the website.
            </p>

          </div>

          {/* RIGHT COLUMN - CONTACT FORM */}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            aria-describedby="contact-form-status"
          >

            {/* Name, Email and Subject */}

            {formFields.map((field) => (
              <div className="form-field" key={field.name}>
                <label htmlFor={`contact-${field.name}`}>
                  {field.label}
                </label>

                <input
                  id={`contact-${field.name}`}
                  name={field.name}
                  type={field.type}
                  value={form[field.name]}
                  onChange={handleChange}
                  autoComplete={field.autoComplete}
                  required
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={
                    errors[field.name]
                      ? `contact-${field.name}-error`
                      : undefined
                  }
                />

                {errors[field.name] && (
                  <span
                    className="form-error"
                    id={`contact-${field.name}-error`}
                  >
                    {errors[field.name]}
                  </span>
                )}
              </div>
            ))}

            {/* Message */}

            <div className="form-field">
              <label htmlFor="contact-message">
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message
                    ? "contact-message-error"
                    : undefined
                }
              />

              {errors.message && (
                <span
                  className="form-error"
                  id="contact-message-error"
                >
                  {errors.message}
                </span>
              )}
            </div>

            {/* Form Status */}

            <p
              className={`form-status ${
                Object.keys(errors).length ? "has-error" : ""
              }`}
              id="contact-form-status"
              role="status"
              aria-live="polite"
            >
              {status}
            </p>

            {/* Submit Button */}

            <button
              type="submit"
              className="button-primary form-submit"
            >
              <Icon name="send" size={16} />

              Open email app

              <Icon name="arrow" size={16} />
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}
