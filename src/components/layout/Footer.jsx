
import { useState } from "react";
import {
EnvelopeSimpleIcon,
InstagramLogoIcon,
FacebookLogoIcon,
YoutubeLogoIcon,
ArrowUpRightIcon,
} from "@phosphor-icons/react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!agreed) {
      alert("Please agree to the Privacy Policy.");
      return;
    }

    if (!email.trim()) return;

    // Connect your newsletter API here
    console.log("Subscribed:", email);

    setEmail("");
    setAgreed(false);
  };

  const footerLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ];

  const socials = [
    {
      label: "Instagram",
      href: "https://instagram.com",
      icon: InstagramLogoIcon,
    },
    {
      label: "Facebook",
      href: "https://facebook.com",
      icon: FacebookLogoIcon,
    },
    {
      label: "YouTube",
      href: "https://youtube.com",
      icon: YoutubeLogoIcon,
    },
  ];

  return (
    <footer className="w-full bg-[#0D0D0D] text-white">

      {/* Newsletter */}
      <section className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:py-28">

        <div className="relative mx-auto flex min-h-[220px] max-w-[1440px] flex-col justify-center">

          {/* Background Heading */}
          <h2 className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap heading  text-[clamp(5rem,15vw,13rem)] font-normal leading-none tracking-tight text-white/[0.07]">
            Newsletter
          </h2>

          {/* Newsletter Form */}
          <form
            onSubmit={handleSubscribe}
            className="relative z-10 mx-auto w-full max-w-[900px]"
          >

            <div className="flex  gap-5 sm:flex-row sm:items-center sm:gap-8 border-b border-white/25">

              {/* Email Input */}
              <div className="flex-1 ">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email Address"
                  aria-label="Email address"
                  className="w-full bg-transparent px-0 py-4 text-sm text-white outline-none placeholder:text-white/75 focus:border-white sm:text-base"
                />
              </div>

              {/* Subscribe Button */}
              <button
                type="submit"
                className="group inline-flex shrink-0 items-center justify-center gap-2 py-3 font-newsreader text-base font-semibold text-white transition-colors hover:text-[#D7C7B8] sm:text-lg"
              >
                <EnvelopeSimpleIcon size={22} weight="regular" />
                Subscribe
                <ArrowUpRightIcon
                  size={15}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>

            </div>

            {/* Privacy Checkbox */}
            <label className="mt-5 flex cursor-pointer items-center gap-2 text-xs text-white/65 sm:text-sm">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="size-4 accent-[#D7C7B8]"
              />

              <span>
                I agree to the{" "}
                <a
                  href="/privacy-policy"
                  className="text-white underline underline-offset-2 hover:text-[#D7C7B8]"
                  onClick={(e) => e.stopPropagation()}
                >
                  Privacy Policy
                </a>.
              </span>
            </label>

          </form>
        </div>
      </section>

      {/* Minimal Footer */}
      <div className="mx-auto max-w-[1440px] border-t border-white/15 px-5 py-8 sm:px-8 xl:px-[60px]">

        {/* Footer Links & Socials */}
        <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">

          {/* Important Links */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-white sm:text-xs"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Media */}
          <div className="flex items-center gap-5">
            {socials.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="text-white/65 transition-all duration-300 hover:-translate-y-1 hover:text-white"
                >
                  <Icon size={21} weight="regular" />
                </a>
              );
            })}
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-7 border-t border-white/10 pt-5">
          <p className="text-[10px] tracking-wider text-white/40 sm:text-xs">
            © {new Date().getFullYear()} HRITHAM. ALL RIGHTS RESERVED.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
