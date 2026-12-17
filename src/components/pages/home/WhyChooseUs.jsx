const features = [
    {
        title: "Professional Instructors",
        description:
            "Train with experienced dancers and choreographers who know how to teach, inspire, and support your progress.",
    },
    {
        title: "Classes for All Levels",
        description:
            "Whether you are just starting or already dancing confidently, we have a class for your level.",
    },
    {
        title: "Performance Opportunities",
        description:
            "Take part in showcases, workshops, and studio events to express your passion for dance.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="bg-[#F7F2EC] py-16 lg:py-24">
            <div className="relative mx-auto max-w-[1440px] px-4 md:px-8 xl:px-[60px] lg:pb-20">

                {/* Section heading */}
                <h2 className="heading text-[clamp(1.8rem,4vw,3rem)] font-normal uppercase leading-tight tracking-[0.16em] text-[#292724]">
                    Why Choose Us
                </h2>

                {/* Three column layout */}
                <div className="mt-10 grid grid-cols-1 gap-6  md:grid-cols-3  md:gap-x-4 md:gap-y-0">


                    {/* Column 1: Image top, content bottom */}
                    <div className="flex flex-col md:row-span-2 md:grid md:grid-rows-[200px_180px] lg:grid-rows-[300px_200px]">
                        <div className="h-full overflow-hidden">
                            <img
                                src="https://images.pexels.com/photos/6926541/pexels-photo-6926541.jpeg"
                                alt="Professional dance instructor"
                                className="h-full w-full object-cover"
                            />
                        </div>

                        <div className="pt-3">
                            <h3 className="heading text-lg font-semibold text-[#3B2A20]">
                                {features[0].title}
                            </h3>
                            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6F6258]">
                                {features[0].description}
                            </p>
                        </div>
                    </div>

                    {/* Column 2: Full-height image */}
                    <div className="relative h-[400px] lg:min-h-[480px] overflow-hidden md:row-span-2 ">
                        <img
                            src="https://images.pexels.com/photos/7319705/pexels-photo-7319705.jpeg"
                            alt="Dancer performing on stage"
                            className="absolute inset-0 h-full w-full object-cover object-bottom "
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                        <div className="absolute inset-x-0 bottom-0 p-4">
                            <h3 className="font-heading text-xl font-semibold text-white">
                                {features[1].title}
                            </h3>
                            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/90">
                                {features[1].description}
                            </p>
                        </div>
                    </div>

                    {/* Column 3: Content top, image bottom */}
                    <div className="flex flex-col md:row-span-2 md:grid md:grid-rows-[160px_240px] lg:grid-rows-[180px_300px]">
                        <div className="pb-3 md:pt-5 lg:pt-20">
                             {/* Empty upper space */}
                   
                            <h3 className="font-heading items-end text-lg font-semibold text-[#3B2A20]">
                                {features[2].title}
                            </h3>
                            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6F6258]">
                                {features[2].description}
                            </p>
                        </div>

                        <div className="h-full overflow-hidden">
                            <img
                                src="https://images.pexels.com/photos/6926507/pexels-photo-6926507.jpeg"
                                alt="Dance group performing together"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>


                </div>
            </div>
        </section>
    );
}
