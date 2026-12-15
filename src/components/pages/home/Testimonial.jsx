
import { useEffect, useState } from "react";
import { StarIcon, StarHalfIcon } from "@phosphor-icons/react";
import google from "../../../assets/google.png";

const testimonials = [
  {
    id: 1,
    text: "The classes are welcoming and enjoyable. I've become more confident and look forward to every session.",
    author: "A Happy Student",
  },
  {
    id: 2,
    text: "A wonderful place to learn dance. The guidance makes even beginners feel comfortable and motivated.",
    author: "A Dance Enthusiast",
  },
  {
    id: 3,
    text: "Every class is a new experience. I love the positive atmosphere and the opportunity to improve.",
    author: "A Hritham Student",
  },
];

export default function Testimonial() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const testimonial = testimonials[activeSlide];

  return (
    <section className="bg-[#F2EEE5] px-5 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
         <h2 className="heading text-[clamp(1.8rem,4vw,3.5rem)] text-center font-normal uppercase leading-tight tracking-[0.16em] text-[#292724]">
          Reviews
        </h2>

        {/* Review summary */}
        <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8">

          {/* Google rating */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-semibold text-[#171717]">
                4.8
              </span>

              <div className="flex gap-0.5 text-[#FFC107]">
                {[...Array(4)].map((_, index) => (
                  <StarIcon
                    key={index}
                    size={19}
                    weight="fill"
                  />
                ))}<StarHalfIcon size={19}
                    weight="fill"/>
              </div>
            </div>
           <div className="flex items-center gap-2">
            <img src={google} alt="Google Reviews" className="mt-1 text-xs font-medium tracking-wide text-[#55504A] w-5 h-5" />
             <span className="mt-1 text-xs font-medium tracking-wide text-[#55504A]">
              Based on google reviews
            </span> 
            </div>
          </div>

          {/* Divider */}
          <div className="hidden h-12 w-px bg-[#BDB5AA] sm:block" />

          {/* Community */}
          <div className="flex items-center gap-3">
            {/* Simple avatar placeholders */}
            <div className="flex -space-x-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#F2EEE5] text-sm font-medium text-white">
                <img src="https://images.pexels.com/photos/19225870/pexels-photo-19225870.jpeg" alt="" className="flex h-11 w-11 object-cover object-top rounded-full"/>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#F2EEE5] text-sm font-medium text-white">
                <img src="https://images.pexels.com/photos/3812723/pexels-photo-3812723.jpeg" alt="" className="flex h-11 w-11 object-cover object-top rounded-full"/>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#F2EEE5] text-sm font-medium text-white">
                <img src="https://images.pexels.com/photos/17014087/pexels-photo-17014087.jpeg" alt="" className="flex h-11 w-11 object-cover object-right rounded-full"/>
              </div>
            </div>

            <p className="text-sm text-[#55504A]">
              10,000+ community of dance lovers
            </p>
          </div>
        </div>

        {/* Student review */}
        <div className="mx-auto mt-12 max-w-3xl text-center">
          <div
            key={testimonial.id}
            className="testimonial-enter"
          >
            <p className="font-heading text-xl leading-relaxed text-[#3B2A20] sm:text-2xl lg:text-3xl">
              “{testimonial.text}”
            </p>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#7E675A]">
              {testimonial.author}
            </p>
          </div>

          {/* Pagination */}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to review ${index + 1}`}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  activeSlide === index
                    ? "w-8 bg-[#7E675A]"
                    : "w-4 bg-[#B79C8A]/50 hover:bg-[#7E675A]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
