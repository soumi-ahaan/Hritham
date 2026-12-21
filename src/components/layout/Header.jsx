import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { XIcon, ArrowUpRightIcon } from "@phosphor-icons/react";


const navItems = [
  { label: "HOME", href: "/" },
  { label: "ABOUT THE STUDIO", href: "/about" },
  { label: "PRICING", href: "/pricing" },
  { label: "PORTFOLIO", href: "/portfolio" },
  { label: "BLOGS", href: "/blog" },
  { label: "CONTACT", href: "/contact" },
];

export default function Header() {
  const phone = "919876542310"; // Replace with official WhatsApp number
  const message = encodeURIComponent(
    "Hello Hritham! I'd like to know more about your dance classes."
  );
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (href) => {
    if (href === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === href ||
      location.pathname.startsWith(`${href}/`)
    );
  };

  const navLinkClass = (href) =>
    `rounded-[10px] px-[15px] py-2.5 text-base font-medium tracking-wide transition-all duration-300 ${isActive(href)
      ? "bg-white/15 text-white"
      : "text-white hover:bg-white/10"
    }`;

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-[1440px] relative  px-4 md:px-8 xl:px-[60px] items-center justify-between  bg-transparent py-10">
          {/* Logo */}
          <Link to="/" className=" text-white text-3xl xl:text-5xl font-light tracking-normal">
            Hritham
          </Link>



          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex size-11 items-center justify-center  text-white transition-colors hover:bg-white/15 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="72px" height="72px" viewBox="0 0 24 24">
              <path d="M0 0h24v24H0z" fill="none" />
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21.27 8.34H2.73m18.54 7.32H9.03" />
            </svg>

          </button>
        </div>
      </header>

      {/* Mobile backdrop */}
      <button
        type="button"
        aria-label="Close navigation backdrop"
        onClick={() => setMenuOpen(false)}
        tabIndex={menuOpen ? 0 : -1}
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 ${menuOpen
          ? "visible opacity-100"
          : "invisible pointer-events-none opacity-0"
          }`}
      />

      {/* Mobile off-canvas drawer */}

      {/* Off-canvas drawer */}
      <aside
        id="mobile-navigation"
        aria-label="Main navigation"
        aria-hidden={!menuOpen}
        className={`fixed right-0 top-0 z-50 flex h-dvh
    w-[min(88vw,380px)]
    flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
    bg-[#302116]/95 p-7
    shadow-2xl backdrop-blur-xl
    transition-transform duration-500 ease-in-out
    lg:w-[min(55vw,560px)] lg:p-12
    2xl:w-[min(48vw,680px)] 2xl:p-16
    ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-white/15 pb-8">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="text-3xl font-light tracking-wide text-white lg:text-4xl"
          >
            Hritham
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:bg-white/10"
          >
            <XIcon size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="my-auto flex flex-col gap-2 py-10 lg:gap-4">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              to={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`group flex items-center justify-between border-b border-white/10 py-4 text-sm tracking-[0.15em] transition-all duration-300 lg:py-6 lg:text-lg ${isActive(item.href)
                ? "text-[#F2E7D5]"
                : "text-white/75 hover:pl-3 hover:text-white"
                }`}
            >
              <span>{item.label}</span>
              <ArrowUpRightIcon
                size={20}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="border-t border-white/15 pt-8">
          <a
            href={`https://wa.me/${phone}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Hritham on WhatsApp"
            className="group flex w-full items-center justify-between bg-[#F2E7D5] px-6 py-5 text-xs font-bold uppercase tracking-[0.13em] text-[#3B2A20] transition hover:bg-white lg:px-8 lg:py-6"
          >
            Explore Classes
            <ArrowUpRightIcon size={22} />
          </a>

          <p className="mt-6 text-xs tracking-wider text-white/50">
            Discover the art of movement.
          </p>
        </div>
      </aside>

    </>
  );
}
