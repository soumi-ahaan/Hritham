
const plans = [
  {
    id: 1,
    name: "Starter Pack",
    price: "₹1,200",
    period: "Per month",
    description:
      "A lovely way to begin your dance journey and discover your rhythm.",
    featured: false,
  },
  {
    id: 2,
    name: "Signature Pack",
    price: "₹1,800",
    period: "Per month",
    description:
      "For those ready to practise regularly, grow their skills and express themselves.",
    featured: true,
  },
  {
    id: 3,
    name: "Premium Pack",
    price: "₹2,500",
    period: "Per month",
    description:
      "A more flexible learning experience for dedicated dance enthusiasts.",
    featured: false,
  },
];

export default function PricingSection() {
  return (
    <section className="w-full bg-[#FAF6F5] py-20 sm:py-24 lg:py-28">
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[60px]">

        {/* Section heading */}
        <div className="mb-12 text-center sm:mb-16">
          <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.3em] text-[#A18470]">
            Find Your Rhythm
          </span>

          <h2 className="heading text-[clamp(2.2rem,4vw,3.5rem)] font-normal text-[#3B2A20]">
            Our Dance Packages
          </h2>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">

          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`flex min-h-[390px] flex-col items-start justify-center px-8 py-12 sm:px-10 lg:min-h-[455px] lg:px-12 ${
                plan.featured
                  ? "bg-[#BFA18D] text-white"
                  : "bg-white text-[#292724]"
              }`}
            >

              {/* Package name */}
              <h3 className="heading text-2xl font-normal">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mt-5">
                <h4 className="heading text-[clamp(2.8rem,4vw,4rem)] leading-none tracking-[-0.04em]">
                  {plan.price}
                </h4>

                <p
                  className={`mt-3 text-sm ${
                    plan.featured ? "text-white/80" : "text-[#99918B]"
                  }`}
                >
                  {plan.period}
                </p>
              </div>

              {/* Description */}
              <p
                className={`mt-7 max-w-[320px] text-sm leading-7 ${
                  plan.featured ? "text-white/85" : "text-[#77716C]"
                }`}
              >
                {plan.description}
              </p>

              {/* CTA */}
              <a
                href="/contact"
                className={`mt-8 inline-flex min-w-[145px] items-center justify-center px-7 py-4 heading text-base transition-all duration-300 hover:-translate-y-1 ${
                  plan.featured
                    ? "bg-white text-[#3B2A20] hover:bg-[#F7F2EC]"
                    : "border-2 border-[#292724] text-[#292724] hover:bg-[#292724] hover:text-white"
                }`}
              >
                Get Started
              </a>

            </div>
          ))}

        </div>

        {/* Bottom note */}
        <p className="mt-8 text-center text-xs leading-6 text-[#82766D]">
          Not sure which package is right for you?{" "}
          <a
            href="/contact"
            className="font-medium text-[#3B2A20] underline underline-offset-4"
          >
            Get in touch with us
          </a>
        </p>

      </div>
    </section>
  );
}
