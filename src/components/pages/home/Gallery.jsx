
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
            <div className="mx-auto max-w-[1440px] px-4 md:px-8 xl:px-[60px]">

                {/* Header */}
                <div className="mb-10 grid grid-cols-1 gap-6 md:mb-14 md:grid-cols-3">
                    

                    <div className="md:col-span-2">
                        <span className="mb-5 text-[11px] font-medium uppercase tracking-[0.35em] text-[#8B8179] sm:text-xs">
                            Fashion • Lifestyle • Inspiration
                        </span>

                        <h2 className="font-heading text-[clamp(1.8rem,4vw,3.5rem)] font-normal uppercase leading-tight tracking-[0.16em] text-[#292724]">
                            Our Gallery
                        </h2>
                    </div>
                </div>


                {/* Gallery */}
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4  md:gap-4 md:grid-rows-[100px_280px]">

                    {/* First image - Full height on left */}
                    <a
                        href="#"
                        className="group col-span-2 aspect-1 overflow-hidden md:col-span-1 md:row-span-2 md:aspect-auto"
                    >
                        <img
                            src={images[0].src}
                            alt={images[0].alt}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </a>

                    {/* Empty upper space */}
                    <div className="hidden md:block md:col-span-3" />

                    {/* Remaining images - Same bottom level */}
                    {images.slice(1).map((image) => (
                        <a
                            key={image.src}
                            href="#"
                            className="group aspect-square overflow-hidden md:aspect-auto"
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
