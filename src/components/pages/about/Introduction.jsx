
5
export default function Introduction() {
  return (
    <section className="w-full bg-[#F7F2EC] py-20 sm:py-24 lg:py-32">
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[60px]">

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">

          {/* Left column */}
          <div className="flex flex-col justify-between lg:col-span-5">

            <div>
              <span className="mb-6 block text-[10px] font-medium uppercase tracking-[0.3em] text-[#8B8179]">
                Our Story • Our Passion
              </span>

              <h2 className="heading max-w-[520px] text-[clamp(2.5rem,5vw,2.8rem)] font-normal leading-[1.05] tracking-[-0.045em] text-[#3B2A20]">
                Embrace the beauty of modern dance
              </h2>

              <p className="mt-6 max-w-[480px] text-base leading-[1.9] text-[#82766D]">
                Dance is more than movement. It is a beautiful way to express,
                discover and connect with yourself. At Hritham, we celebrate
                every step of that journey.
              </p>
            </div>

            {/* Founder / Director profile */}
            <div className="mt-12 flex items-center gap-4 lg:mt-16">
              <img
                src="https://images.pexels.com/photos/8217867/pexels-photo-8217867.jpeg"
                alt="Hritham dance instructor"
                className="h-14 w-14 rounded-full object-cover object-top lg:h-28 lg:w-28"
              />

              <div>
                <h3 className="heading text-2xl text-[#3B2A20]">
                  Founders @Hritham
                </h3>
               
              </div>
            </div>

          </div>

          {/* Right editorial text */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-7 text-base leading-[1.9] text-[#756B64] sm:grid-cols-2 lg:col-span-7 lg:pt-[100px]">

            <p>
              <span className="float-left mr-2 -mt-2 heading text-6xl leading-[0.9] text-[#3B2A20]">
                Q
              </span>
              uality dance education begins with a space where everyone feels
              welcome. We believe every individual has their own rhythm,
              expression and way of moving.
            </p>

            <p>
              From discovering your first steps to refining your technique,
              our classes encourage confidence, creativity and a deeper
              appreciation for the art of dance.
            </p>

            <p>
              We bring together passionate learning, thoughtful guidance
              and a supportive environment where students can grow at their
              own pace and enjoy every moment of the process.
            </p>

            <p>
              Whether you are beginning your dance journey or continuing
              a lifelong passion, Hritham is a place to move, express and
              find your rhythm.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}
