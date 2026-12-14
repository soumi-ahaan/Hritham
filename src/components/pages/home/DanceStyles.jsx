import ballet from "../../../assets/ballet.png";
import modern from "../../../assets/modern.png";
import jazz from "../../../assets/jazz.png";
import hiphop from "../../../assets/hiphop.png";
import {ArrowUpRightIcon} from "@phosphor-icons/react";

const danceStyles = [
  {
    title: "Modern",
    image: modern,
    alt: "Modern dance performer",
  },
  {
    title: "Ballet",
    image: ballet,
    alt: "Classical dance performer",
  },
  {
    title: "Jazz",
    image: jazz,
    alt: "Jazz dance performer",
  },
  {
    title: "Hiphop",
    image: hiphop,
    alt: "hiphop dance performer",
  },
];

const DanceStyles = () => {
  return (
    <section className="w-full overflow-hidden bg-white py-16 sm:py-20">

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-[60px]">

        {/* Heading */}
        <div className="mb-12 text-center ">
           <h2 className="heading text-[clamp(1.8rem,4vw,3.5rem)] font-normal uppercase leading-tight tracking-[0.16em] text-[#292724]">
            Schools of Dance
          </h2>
        </div>

        {/* Dance Cards */}
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">

          {danceStyles.map((style) => (
            <div
              key={style.title}
              className="group flex flex-col items-center"
            >

              {/* Image Composition */}
              <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[300px] lg:h-[480px]">

                {/* Diamond Background */}
                <div
                  className="absolute left-1/2 top-[55%] aspect-square w-[145px] -translate-x-1/2 -translate-y-1/2 rotate-45 transition-transform duration-500 group-hover:rotate-[50deg] group-hover:scale-105 sm:w-[155px] lg:w-[145px] xl:w-[220px]"
                  style={{
  background: "linear-gradient(110deg, #49372D 0%, #80695B 35%, #C5B5A7 70%, #E7DDD2 100%)"
}}
                />

                {/* Dancer Image */}
                <img
                  src={style.image}
                  alt={style.alt}
                  className="absolute inset-0 z-10 mx-auto h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />

              </div>

              {/* Style Name */}
              <h3 className="mt-4 text-center heading text-xl font-medium text-[#3B2A20] sm:text-4xl">
                {style.title}
              </h3>

            </div>
          ))}

        </div>

        {/* Apply Button */}
        <div className="mt-16 flex justify-center lg:mt-20">
           <a
              href="#classes"
              className="group mt-8 inline-flex w-fit  items-center gap-3 px-4 py-2.5 lg:px-6 lg:py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#242424] shadow-lg shadow-[#3B2A20]/10 transition-colors duration-300 hover:text-[#3B2A20]"
            >
              Apply Today
              <ArrowUpRightIcon
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
        </div>

        {/* Description */}
        <div className="mx-auto mt-8 max-w-[760px] text-center">
          <p className="font-newsreader text-lg leading-relaxed text-[#333333] sm:text-xl">
            We invite you to discover the world of dance through our
            diverse styles and training programs. Explore your passion,
            develop your technique, and find the perfect place to
            express yourself through movement.
          </p>
        </div>

      </div>
    </section>
  );
};

export default DanceStyles;
