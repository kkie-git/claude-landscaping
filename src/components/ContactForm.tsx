import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaCircleCheck, FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import FormField from "./FormField";
import Button from "./Button";
import type { ContactFormValues } from "../types";

const serviceOptions: ContactFormValues["service"][] = [
  "Lawn Care",
  "Garden Design",
  "Hardscaping",
  "Irrigation",
  "Seasonal Cleanup",
  "Outdoor Lighting",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-forest-200 bg-white px-4 py-3 text-base text-forest-900 placeholder:text-forest-400 transition-colors focus:border-forest-500 aria-[invalid=true]:border-red-500";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    mode: "onBlur",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    // TODO: replace with a real API call once a backend endpoint is available.
    console.log("Contact form submission:", data);
    await new Promise((resolve) => setTimeout(resolve, 400));
    setSubmitted(true);
    reset();
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-forest-50 py-24 sm:py-28">
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <SectionHeading
            headingId="contact-heading"
            align="left"
            eyebrow="Get In Touch"
            title="Request your free estimate."
            description="Tell us a bit about your property and what you have in mind. We typically respond within one business day."
          />

          <ul className="flex flex-col gap-5">
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                <FaPhone className="h-5 w-5" aria-hidden="true" />
              </span>
              <a href="tel:+15555550123" className="text-base font-medium text-forest-900 hover:text-earth-600">
                (555) 555-0123
              </a>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                <FaEnvelope className="h-5 w-5" aria-hidden="true" />
              </span>
              <a
                href="mailto:hello@evergreenlandscaping.example"
                className="text-base font-medium text-forest-900 hover:text-earth-600"
              >
                hello@evergreenlandscaping.example
              </a>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
                <FaLocationDot className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-base font-medium text-forest-900">
                Serving the Greater Metro Area
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-forest-100 sm:p-9">
          {submitted ? (
            <div
              role="status"
              className="animate-fade-in flex flex-col items-center gap-4 py-10 text-center"
            >
              <FaCircleCheck className="h-12 w-12 text-forest-600" aria-hidden="true" />
              <h3 className="text-xl font-semibold text-forest-900">Thank you — message sent!</h3>
              <p className="max-w-sm text-base text-forest-700">
                We've received your request and will be in touch within one business day.
              </p>
              <Button variant="outline" onClick={() => setSubmitted(false)}>
                Send another message
              </Button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <FormField id="firstName" label="First Name" required error={errors.firstName?.message}>
                  <input
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    aria-invalid={!!errors.firstName}
                    aria-describedby={errors.firstName ? "firstName-error" : undefined}
                    className={inputClass}
                    {...register("firstName", {
                      required: "Please enter your first name.",
                      maxLength: { value: 60, message: "First name is too long." },
                    })}
                  />
                </FormField>

                <FormField id="lastName" label="Last Name" required error={errors.lastName?.message}>
                  <input
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    aria-invalid={!!errors.lastName}
                    aria-describedby={errors.lastName ? "lastName-error" : undefined}
                    className={inputClass}
                    {...register("lastName", {
                      required: "Please enter your last name.",
                      maxLength: { value: 60, message: "Last name is too long." },
                    })}
                  />
                </FormField>
              </div>

              <FormField id="email" label="Email" required error={errors.email?.message}>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClass}
                  {...register("email", {
                    required: "Please enter your email address.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address.",
                    },
                  })}
                />
              </FormField>

              <FormField id="phone" label="Phone" required error={errors.phone?.message}>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={inputClass}
                  {...register("phone", {
                    required: "Please enter your phone number.",
                    pattern: {
                      value: /^[\d\s()+-]{7,20}$/,
                      message: "Please enter a valid phone number.",
                    },
                  })}
                />
              </FormField>

              <FormField id="service" label="Service Needed" required error={errors.service?.message}>
                <select
                  id="service"
                  aria-invalid={!!errors.service}
                  aria-describedby={errors.service ? "service-error" : undefined}
                  className={inputClass}
                  defaultValue=""
                  {...register("service", { required: "Please select a service." })}
                >
                  <option value="" disabled>
                    Select a service&hellip;
                  </option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField id="message" label="Message" required error={errors.message?.message}>
                <textarea
                  id="message"
                  rows={4}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={inputClass}
                  {...register("message", {
                    required: "Please tell us a bit about your project.",
                    minLength: { value: 10, message: "Please provide a few more details (10+ characters)." },
                    maxLength: { value: 1000, message: "Message is too long." },
                  })}
                />
              </FormField>

              <Button type="submit" variant="primary" disabled={isSubmitting} className="mt-2 w-full">
                {isSubmitting ? "Sending…" : "Send Message"}
              </Button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
