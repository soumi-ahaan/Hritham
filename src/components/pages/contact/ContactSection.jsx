
import {
  UserIcon,
  EnvelopeSimpleIcon,
  PhoneCallIcon,
  InfoIcon,
  PencilSimpleIcon,
  MapPinIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react";

export default function ContactSection() {
  return (
    <section className="w-full bg-[#FAF6F5] py-20 sm:py-24 lg:py-28">
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-[60px]">

        {/* Left: Contact information */}
        <div className="lg:col-span-5">

          <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B79C8A]">
            Contact Us
          </span>

          <h2 className="heading max-w-[480px] text-[clamp(2.8rem,5vw,4rem)] font-normal leading-[1.05] tracking-[-0.04em] text-[#302923]">
            Have questions?
            <br />
            Get in touch!
          </h2>

          <p className="mt-6 max-w-[440px] text-sm leading-7 text-[#82766D] sm:text-base">
            We'd love to hear from you! Whether you're curious about
            our dance classes, need help choosing a style, or simply
            want to know more, feel free to reach out.
          </p>

          {/* Contact details */}
          <div className="mt-9 space-y-6">

            <div className="flex items-center gap-4">
              <MapPinIcon size={22} weight="light" className="shrink-0 text-[#B79C8A]" />
              <span className="text-sm text-[#6F665F]">
                Your Studio Address
              </span>
            </div>

            <div className="flex items-center gap-4">
              <PhoneCallIcon size={22} weight="light" className="shrink-0 text-[#B79C8A]" />
              <a
                href="tel:+919876542310"
                className="text-sm text-[#6F665F] transition-colors hover:text-[#3B2A20]"
              >
                +91 987 654 2310
              </a>
            </div>

            <div className="flex items-center gap-4">
              <EnvelopeSimpleIcon size={22} weight="light" className="shrink-0 text-[#B79C8A]" />
              <a
                href="mailto:hello@hritham.com"
                className="text-sm text-[#6F665F] transition-colors hover:text-[#3B2A20]"
              >
                hello@hritham.com
              </a>
            </div>

          </div>
        </div>

        {/* Right: Contact form */}
        <div className="lg:col-span-7 lg:pt-10">

          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Connect your form submission handler here.
            }}
            className="w-full"
          >

            {/* Name and email */}
            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">

              <div className="flex items-center gap-4 border-b border-[#D8CEC7] py-5">
                <UserIcon size={22} weight="light" className="shrink-0 text-[#3B2A20]" />
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  aria-label="Name"
                  required
                  className="w-full bg-transparent text-sm text-[#3B2A20] outline-none placeholder:text-[#6F665F]"
                />
              </div>

              <div className="flex items-center gap-4 border-b border-[#D8CEC7] py-5">
                <EnvelopeSimpleIcon size={22} weight="light" className="shrink-0 text-[#3B2A20]" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  aria-label="Email Address"
                  required
                  className="w-full bg-transparent text-sm text-[#3B2A20] outline-none placeholder:text-[#6F665F]"
                />
              </div>

              {/* Phone and subject */}
              <div className="flex items-center gap-4 border-b border-[#D8CEC7] py-5">
                <PhoneCallIcon size={22} weight="light" className="shrink-0 text-[#3B2A20]" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  aria-label="Phone"
                  className="w-full bg-transparent text-sm text-[#3B2A20] outline-none placeholder:text-[#6F665F]"
                />
              </div>

              <div className="flex items-center gap-4 border-b border-[#D8CEC7] py-5">
                <InfoIcon size={22} weight="light" className="shrink-0 text-[#3B2A20]" />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  aria-label="Subject"
                  required
                  className="w-full bg-transparent text-sm text-[#3B2A20] outline-none placeholder:text-[#6F665F]"
                />
              </div>

            </div>

            {/* Message */}
            <div className="mt-5 flex items-start gap-4 border-b border-[#D8CEC7] py-5">
              <PencilSimpleIcon size={22} weight="light" className="mt-1 shrink-0 text-[#3B2A20]" />
              <textarea
                name="message"
                rows="3"
                placeholder="How can we help you? Feel free to get in touch!"
                aria-label="Your message"
                required
                className="w-full resize-none bg-transparent text-sm leading-7 text-[#3B2A20] outline-none placeholder:text-[#6F665F]"
              />
            </div>

            {/* Submit and privacy */}
            <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">

              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-[#BFA18D] cursor-pointer px-7 py-4 font-heading text-base text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#967762]"
              >
                <PaperPlaneTiltIcon size={19} weight="light" />
                Get in Touch
              </button>

              <label className="flex cursor-pointer items-start gap-3 text-xs leading-6 text-[#82766D]">
                <input
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-[#967762]"
                />
                <span>
                  I agree with the site's{" "}
                  <a
                    href="/privacy-policy"
                    className="underline underline-offset-2 hover:text-[#3B2A20]"
                  >
                    privacy policy
                  </a>.
                </span>
              </label>

            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
