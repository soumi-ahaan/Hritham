import ballet from "../../../assets/ballet.png";
import modern from "../../../assets/modern.png";
import jazz from "../../../assets/jazz.png";
import hiphop from "../../../assets/hiphop.png";
import {ArrowUpRightIcon} from "@phosphor-icons/react";

const teachers = [
  {
    title: "Priya",
    image: "https://images.pexels.com/photos/5197457/pexels-photo-5197457.jpeg",
    alt: "Priya",
  },
  {
    title: "Jacky",
    image: "https://images.pexels.com/photos/3622808/pexels-photo-3622808.jpeg",
    alt: "Jacky",
  },
  {
    title: "Hiphop",
    image: "https://images.pexels.com/photos/6014871/pexels-photo-6014871.jpeg",
    alt: "hiphop dance performer",
  },
];

const Teachers = () => {
  return (
    <section className="w-full overflow-hidden bg-white pt-16 pb-32">

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-[60px]">

        {/* Heading */}
        <div className="mb-20 text-center ">
           <h2 className="heading text-[clamp(1.8rem,4vw,3.5rem)] font-normal uppercase leading-tight tracking-[0.16em] text-[#292724]">
            Our Teams
          </h2>
        </div>

        {/* Dance Cards */}
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-2">

          {teachers.map((style) => (
            <div
              key={style.title}
              className="group flex flex-col items-center"
            >

              {/* Image Composition */}
              <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[300px] lg:h-[380px]">

                {/* Diamond Background */}
                <div
                  className="absolute left-1/3 -top-[4%]  w-[145px] h-[280px] sm:h-[300px] lg:h-[380px] -translate-x-1 -translate-y-1  transition-transform duration-500  group-hover:scale-105 sm:w-[155px] lg:w-[145px] xl:w-[220px]"
                  style={{
  background: "linear-gradient(110deg, #49372D 0%, #80695B 35%, #C5B5A7 70%, #E7DDD2 100%)"
}}
                />

                {/*Teacher Image */}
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

      </div>
    </section>
  );
};

export default Teachers;
