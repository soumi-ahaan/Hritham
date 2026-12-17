
import { Link } from "react-router-dom";
import { ArrowUpRightIcon, SparkleIcon } from "@phosphor-icons/react";
import rev from "../../../assets/rev.jpg";

export default function FreeTrial() {
    return (
        <section className="bg-[#F7F2EC] py-16 ">

            <div className="relative isolate overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20 lg:px-20">

                {/* Background image */}
                <div
                    className="absolute inset-0 -z-20 bg-cover bg-top bg-no-repeat"
                    style={{ backgroundImage: `url(${rev})` }}
                />

                
                {/* Your existing decorative circles and content go here */}





                {/* Decorative circles */}
                <div className="absolute -right-20 -top-28 -z-10 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />

                <div className="absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />

                <div className="absolute right-10 top-10 -z-10 h-32 w-32 rounded-full bg-[#A67C52]/10 blur-3xl sm:right-24 sm:top-16 sm:h-48 sm:w-48" />

                {/* Content */}
                <div className="mx-auto max-w-3xl">

                       <span className="text-xs font-medium uppercase tracking-[0.35em] text-white">
                            A Little Something From Hritham
                        </span>
                  
                    <h2 className="pt-8 heading text-[clamp(1.8rem,4vw,3.5rem)] font-normal uppercase leading-tight tracking-[0.16em] text-white">
                        Your First Dance
                        <br />
                        Class Is <span className="italic text-[#D1B89A]">On Us.</span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#E8D4BE]/80 sm:text-base">
                        Every beautiful journey begins with a first step.
                        Come experience the joy of dance with a complimentary
                        first class at Hritham.
                    </p>

                    {/* CTA buttons */}
                    <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

                        <Link
                            to="/contact"
                            className="group inline-flex items-center justify-center gap-3 bg-[#E8D4BE] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#3B2A20] transition-all duration-300 hover:bg-white"
                        >
                            Book Your Free Class
                            <ArrowUpRightIcon
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>

                        <Link
                            to="/pricing"
                            className="group inline-flex items-center gap-2 border-b border-[#E8D4BE]/50 pb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2EC] transition-colors hover:border-[#E8D4BE] hover:text-[#D1B89A]"
                        >
                            View Plans
                            <ArrowUpRightIcon size={16} />
                        </Link>

                    </div>

                    <p className="mt-8 text-[10px] uppercase tracking-[0.18em] text-white">
                        Find your rhythm. Discover your movement.
                    </p>

                </div>
            </div>
        </section>
    );
}
