
import { useEffect, useState } from "react";
import browndancer from "../../../assets/browndancer.png";
import beigeDancer from "../../../assets/beigeDancer.png";
import { ArrowUpRightIcon, CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

const slides = [
  {
    id: 1,
    image: browndancer,
    eyebrow: "THE ART OF MOVEMENT",
    title: "Dance with your",
    highlight: "whole heart.",
    description:
      "Discover the beauty of movement, the freedom of expression, and the joy of finding your own rhythm.",
    number: "01",
  },
  {
    id: 2,
    image: beigeDancer,
    eyebrow: "EXPRESS YOURSELF",
    title: "Let movement",
    highlight: "tell your story.",
    description:
      "Every movement holds an emotion. Every rhythm creates a story. Find your expression through dance.",
    number: "02",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[activeSlide];
  const phone = "919876542310"; // Replace with official WhatsApp number
  const message = encodeURIComponent(
    "Hello Hritham! I'd like to know more about your dance classes."
  );

  return (
    <section className="relative isolate h-[680px] min-h-[680px] overflow-hidden bg-[#8D7768] text-[#F7F2EC] sm:h-[780px] sm:min-h-[680px] lg:h-[min(900px,calc(100svh-90px))] lg:min-h-[900px]">


      {/* BACKGROUND - WARM DANCE STUDIO */}

      <div className="absolute inset-0 -z-30 bg-[linear-gradient(110deg,#49372D_0%,#80695B_35%,#C5B5A7_70%,#E7DDD2_100%)]" />

      {/* Soft studio spotlight */}

      <div className="pointer-events-none absolute -top-[35%] right-[5%] -z-20 h-[850px] w-[850px] rounded-full bg-[radial-gradient(circle,rgba(255,248,235,0.65)_0%,rgba(246,229,207,0.25)_38%,transparent_72%)] blur-3xl sm:h-[1000px] sm:w-[1000px]" />

      {/* Secondary warm light */}

      <div className="pointer-events-none absolute left-[25%] top-[15%] -z-20 h-[500px] w-[500px] rounded-full bg-[#D9BDA4]/15 blur-[120px]" />

      {/* Dance floor */}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[28%] bg-gradient-to-t from-[#35251D]/45 via-[#A28B79]/15 to-transparent" />

      <div className="pointer-events-none absolute bottom-0 right-[10%] -z-10 h-20 w-[60%] rounded-[50%] bg-[#F7EBDD]/30 blur-[70px]" />

      {/* MOBILE IMAGE OVERLAY */}

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#49372D]/85 via-[#49372D]/35 to-[#49372D]/10 lg:hidden" />

      {/* MAIN CONTAINER */}

      <div className="relative mx-auto grid h-full max-w-[1440px] grid-cols-1 items-center px-6 sm:px-10 sm:grid-cols-12 lg:px-16 xl:px-24">

        {/* LEFT COLUMN - CONTENT */}

        <div className="relative z-20 flex h-full w-full flex-col justify-start pt-48 lg:pt-4  lg:justify-center lg:pt-0 sm:col-span-7">

          <div
            key={`content-${slide.id}`}
            className="hero-content-enter w-full max-w-[700px]"
          >

            {/* Eyebrow */}

            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#E8D4BE]" />

              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#E8D4BE] sm:text-xs">
                {slide.eyebrow}
              </span>
            </div>

            {/* Heading */}

            <h1 className="mt-6 heading italic text-[clamp(1.8rem,4vw,5.5rem)] font-normal uppercase leading-tight tracking-[0.16em] text-[#F7F2EC]">
              {slide.title}

              <span className="mt-2 block  font-normal text-[#E8D4BE]">
                {slide.highlight}
              </span>
            </h1>

            {/* Description */}

            <p className="mt-6 max-w-[440px] font-redhat text-sm leading-7 text-[#F7F2EC]/85 sm:text-base sm:leading-8">
              {slide.description}
            </p>

            {/* CTA */}

            <div className="mt-8 flex flex-wrap items-center gap-2">

              <a
                href={`https://wa.me/${phone}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Hritham on WhatsApp"
                className="group inline-flex items-center gap-4  bg-[#F2E7D5] px-4 py-2.5 lg:px-6 lg:py-3.5 text-[11px] font-bold uppercase tracking-[0.13em] text-[#3B2A20] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:px-7 sm:py-4"
              >
                Explore Classes
                <ArrowUpRightIcon size={20} />
              </a>

            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - DANCER IMAGE */}

        <div className="pointer-events-none absolute inset-0 z-0 lg:relative lg:inset-auto lg:z-10 lg:ml-[-70px] lg:h-full lg:w-[calc(100%+70px)] pt-10 sm:col-span-5">

          {/* Spotlight behind dancer */}

          <div className="absolute bottom-[12%] left-1/2  -translate-x-1/2 rounded-full bg-[#F7EBDD]/30 blur-[90px] lg:bottom-[8%] h-[75%] w-[100%]" />

          {/* Dancer slides */}

          {slides.map((item, index) => (
            <img
              key={item.id}
              src={item.image}
              alt="Contemporary dancer performing an expressive movement"
              fetchPriority={index === 0 ? "high" : "auto"}
              className={`absolute bottom-0 right-0 h-[68%] w-full object-contain object-bottom drop-shadow-[0_25px_35px_rgba(35,20,12,0.25)] transition-[opacity,transform] duration-[1400ms] ease-in-out sm:h-[75%] lg:inset-0 lg:m-auto lg:h-[94%] lg:max-h-[740px] lg:w-[115%] lg:max-w-none lg:translate-x-0 lg:object-contain ${activeSlide === index
                  ? "translate-x-0 translate-y-0 scale-100 opacity-100"
                  : "translate-x-10 translate-y-3 scale-[0.96] opacity-0"
                }`}
            />
          ))}

        </div>

        {/* SLIDE NUMBER */}

        <div className="absolute bottom-8 left-6 z-30 hidden items-center gap-3 text-xs tracking-widest text-[#F7F2EC]/80 sm:left-10 lg:flex lg:left-16 xl:left-24">
          <span>{slide.number}</span>
          <span className="h-px w-12 bg-[#F7F2EC]/50" />
          <span>02</span>
        </div>

        {/* SLIDER CONTROLS */}

        <div className="absolute -bottom-10 md:bottom-8 right-6 z-30 flex items-center gap-3 sm:right-10 lg:right-16 xl:right-24">

          {/* Previous */}

          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F2E7D5]/60 text-[#F7F2EC] cursor-pointer transition-all duration-300 hover:bg-[#F2E7D5] hover:text-[#3B2A20]"
          >
            <CaretLeftIcon size={20} />
          </button>

          {/* Dots */}

          <div className="flex items-center gap-2">
            {slides.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-[3px] rounded-full transition-all duration-500 ${activeSlide === index
                    ? "w-9 bg-[#F2E7D5]"
                    : "w-4 bg-[#F2E7D5]/40 hover:bg-[#F2E7D5]/80"
                  }`}
              />
            ))}
          </div>

          {/* Next */}

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F2E7D5]/60 text-[#F7F2EC] cursor-pointer transition-all duration-300 hover:bg-[#F2E7D5] hover:text-[#3B2A20]"
          >
            <CaretRightIcon size={20} />
          </button>

        </div>
      </div>
    </section>
  );
}
