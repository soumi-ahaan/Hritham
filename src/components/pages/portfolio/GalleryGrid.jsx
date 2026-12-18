
const galleryImages = [
    {
        id: 1,
        src: "https://images.pexels.com/photos/34779225/pexels-photo-34779225.jpeg",
        alt: "Elegant contemporary dance performance",
        position: "md:col-span-2 md:row-span-2",
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=700&q=85",
        alt: "Ballet dancer performing",
        position: "md:col-start-3 md:row-span-2",
    },
    {
        id: 3,
        src: "https://images.pexels.com/photos/28196137/pexels-photo-28196137.jpeg",
        alt: "Expressive dance movement",
        position: "md:col-start-4 md:row-start-1",
    },
    {
        id: 4,
        src: "https://images.pexels.com/photos/19515434/pexels-photo-19515434.jpeg",
        alt: "Dancer in a graceful pose",
        position: "md:col-start-4 md:row-start-2",
    },
    {
        id: 5,
        src: "https://images.pexels.com/photos/29865118/pexels-photo-29865118.jpeg",
        alt: "Expressive dance movement",
         position: "md:col-start-1 md:row-start-3 md:col-span-2 md:row-span-2",
    },
    {
        id: 6,
        src: "https://images.pexels.com/photos/33128262/pexels-photo-33128262.jpeg",
        alt: "Dancer in a graceful pose",
        position: "md:col-start-3 md:row-start-3 md:col-span-2 md:row-span-2",
    },

];

export default function GalleryGrid() {
    return (
        <section className="w-full bg-[#F7F2EC] py-16 sm:py-20 lg:py-28">
            <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[60px]">

                {/* Gallery heading */}
                <div className="mb-10 text-center sm:mb-14">
                    <span className="mb-4 block text-[10px] uppercase tracking-[0.3em] text-[#A18470]">
                        Moments • Movement • Expression
                    </span>

                    <h2 className="heading text-[clamp(1.8rem,4vw,3rem)] font-normal uppercase leading-tight tracking-[0.16em] text-[#292724]">
                        A Glimpse Into Our World
                    </h2>
                </div>

                {/* Gallery grid */}
                <div className="grid grid-cols-2 gap-2.5 md:aspect-square md:grid-cols-4 md:grid-rows-4 md:gap-3 lg:gap-4">

                    {galleryImages.map((image) => (
                        <div
                            key={image.id}
                            className={`group relative aspect-square overflow-hidden bg-[#E4D9CF] md:aspect-auto ${image.position}`}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}
