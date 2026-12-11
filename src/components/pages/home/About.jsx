
import { ArrowUpRightIcon } from "@phosphor-icons/react";

export default function Practices() {
  return (
    <section className="overflow-hidden bg-[#F7F6F3] py-[clamp(4rem,8vw,7rem)]">

      <div className="relative mx-auto max-w-[1440px] px-[clamp(1.25rem,4.2vw,3.75rem)]">
        

        <div className="grid grid-cols-1 items-center gap-[clamp(3rem,6vw,5rem)] lg:grid-cols-12 lg:gap-6">

          {/* LEFT - IMAGE COMPOSITION */}
          <div className="relative order-2 w-full lg:order-1 lg:col-span-7">
            {/* Vertical credit */}
        <span className="pointer-events-none left-1 origin-bottom-left  text-[9px] uppercase tracking-[0.25em] text-[#B0AAA3] ">
          The beauty of movement
        </span>
            {/* Responsive image wrapper */}
            <div className="relative aspect-[1.12/1] w-full">

              {/* First image */}
              <div className="absolute left-0 top-0 h-[75%] w-[58%] overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/31164788/pexels-photo-31164788.jpeg"
                  alt="Contemporary dancer in motion"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Second overlapping image */}
              <div className="absolute left-[38%] top-[38%] z-10 h-[45%] w-[62%] overflow-hidden bg-white p-1 shadow-[0_15px_35px_rgba(0,0,0,0.08)]">
                <img
                  src="https://images.pexels.com/photos/5888336/pexels-photo-5888336.jpeg"
                  alt="Dancer performing an expressive movement"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>

            </div>
          </div>

          {/* RIGHT - CONTENT */}
          <div className="relative order-1 flex w-full flex-col justify-center lg:order-2 lg:col-span-5 lg:pl-[clamp(1.5rem,3vw,3.5rem)]">

            <span className="mb-5 text-[11px] font-medium uppercase tracking-[0.35em] text-[#8B8179] sm:text-xs">
              Who We Are
            </span>

            <h2 className="font-heading text-[clamp(1.8rem,4vw,3.5rem)] font-normal uppercase leading-tight tracking-[0.16em] text-[#292724]">
              Our Story
            </h2>

            <p className="mt-6 max-w-[28rem] font-redhat text-sm leading-[1.9] text-[#77716B] sm:text-base sm:leading-[2.1]">
              We bring movement to life through inspiring masterclasses,
              creative workshops and immersive dance experiences.
              Whether you are a professional or just beginning your journey,
              discover new ways to express yourself.
            </p>

            {/* Link */}
            <a
              href="#classes"
              className="group mt-8 inline-flex w-fit items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#8A9F91] transition-colors duration-300 hover:text-[#3B2A20]"
            >
              Learn More
              <ArrowUpRightIcon
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

          </div>

        </div>

        

      </div>
    </section>
  );
}
