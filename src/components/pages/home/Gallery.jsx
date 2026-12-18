import { ArrowUpRightIcon } from "@phosphor-icons/react";
const Gallery = () => {
    const images = [
        {
            src: "https://images.pexels.com/photos/34779223/pexels-photo-34779223.jpeg",
            alt: "Elegant ballerina posing gracefully",
        },
        {
            src: "https://images.pexels.com/photos/8591452/pexels-photo-8591452.jpeg",
            alt: "Ballerina dancing on black background",
        },
        {
            src: "https://images.pexels.com/photos/5888339/pexels-photo-5888339.jpeg",
            alt: "Elegant ballerina dancing",
        },
        {
            src: "https://images.pexels.com/photos/20288548/pexels-photo-20288548.jpeg",
            alt: "Blurred motion of dancing woman",
        },
    ];

    return (
        <section className="w-full bg-[#F3F3F3] py-20 sm:py-24">
            <div className="relative mx-auto max-w-[1440px] px-4 md:px-8 xl:px-[60px]">

                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end md:mb-14">

                    <div>
                        <span className="sm:mb-5 block text-[9px] sm:text-xs font-medium uppercase tracking-[0.35em] text-[#8B8179]">
                            Fashion • Lifestyle • Inspiration
                        </span>

                        <h2 className="heading text-[clamp(1.5rem,4vw,2.5rem)] font-normal leading-tight tracking-[0.16em] text-[#292724]">
                            @dance_Hritham
                        </h2>
                    </div>

                    <div className="self-start sm:self-auto">
                        <a
                            href="/portfolio"
                            className="group inline-flex items-center gap-3 whitespace-nowrap bg-[#F2E7D5] px-4 py-3 text-[11px] font-bold uppercase tracking-[0.13em] text-[#3B2A20] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:px-6 sm:py-4"
                        >
                            Visit Portfolio
                            <ArrowUpRightIcon size={20} />
                        </a>
                    </div>

                </div>


                {/* Gallery */}
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4  lg:gap-4 xl:grid-rows-[100px_280px]">

                    {/* First image - Full height on left */}
                    <a
                        href="#"
                        className="group  aspect-1 overflow-hidden col-span-1 lg:row-span-2 lg:aspect-auto"
                    >
                        <img
                            src={images[0].src}
                            alt={images[0].alt}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </a>

                    {/* Empty upper space */}
                    <div className="hidden lg:block lg:col-span-3" />

                    {/* Remaining images - Same bottom level */}
                    {images.slice(1).map((image) => (
                        <a
                            key={image.src}
                            href="#"
                            className="group lg:aspect-square overflow-hidden lg:aspect-auto"
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </a>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Gallery;
