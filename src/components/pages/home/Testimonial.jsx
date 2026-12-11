
import { useEffect, useState } from "react";
import quote from "../../../assets/quote.png";
import rev from "../../../assets/rev.jpg";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

const testimonials = [
  {
    id: 1,
    text: "Ballet has the power to express our humanity in all of its unpredictable beauty.",
    author: "The Art of Dance",
  },
  {
    id: 2,
    text: "Dance is the hidden language of the soul, where every movement tells a beautiful story.",
    author: "The Beauty of Movement",
  },
  {
    id: 3,
    text: "Through dance, we discover freedom, embrace expression, and find the courage to be ourselves.",
    author: "A Passion for Dance",
  },
];

export default function Testimonial() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const testimonial = testimonials[activeSlide];

  return (
    <section className="relative isolate flex min-h-[320px] items-center justify-center overflow-hidden bg-[#171717] px-6 pt-24 sm:min-h-[360px] lg:min-h-[480px]">

      {/* Background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-no-repeat bg-left md:bg-[center_top_0rem]  bg-blend-overlay"
        style={{ backgroundImage: `url(${rev})` }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 -z-10 bg-black/50" />

      {/* Testimonial content */}
      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-8 text-center">

        {/* Decorative heart */}
        <img
          src={quote}
          alt=""
          className="h-16 w-16 object-contain lg:h-32 lg:w-32"
        />

        {/* Animated testimonial */}
        <div
          key={testimonial.id}
          className="testimonial-enter w-full"
        >
          <p className="mx-auto max-w-2xl font-heading  font-normal leading-relaxed text-white text-2xl xl:text-3xl">
            "{testimonial.text}"
          </p>

          {/* Author */}
          <div className="mt-7 flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-[#E8D4BE]/70" />

            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#E8D4BE] sm:text-xs">
              {testimonial.author}
            </span>

            <span className="h-px w-7 bg-[#E8D4BE]/70" />
          </div>
        </div>

        {/* Slider controls */}
        <div className="mt-20 flex items-center gap-5">

          {/* <button
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 hover:bg-white hover:text-black"
          >
            <CaretLeftIcon size={16} />
          </button> */}

          {/* Pagination dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  activeSlide === index
                    ? "w-8 bg-[#E8D4BE]"
                    : "w-4 bg-white/40 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          {/* <button
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 hover:bg-white hover:text-black"
          >
            <CaretRightIcon size={16} />
          </button> */}

        </div>
      </div>
    </section>
  );
}
