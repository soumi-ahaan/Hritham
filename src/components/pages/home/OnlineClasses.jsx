
import onlineClass from "../../../assets/video.png";

import {
  ClockIcon,
  RepeatIcon,
  PlayPauseIcon,
  GaugeIcon,
  ListBulletsIcon,
  HouseIcon,
} from "@phosphor-icons/react";

const onlineFeatures = [
  {
    icon: ClockIcon,
    title: "Learn Anytime",
    description: "Practice whenever your schedule allows.",
  },
  {
    icon: RepeatIcon,
    title: "Replay Lessons",
    description: "Repeat lessons and revisit difficult moves.",
  },
  {
    icon: PlayPauseIcon,
    title: "Pause & Practice",
    description: "Take your time to understand every movement.",
  },
  {
    icon: GaugeIcon,
    title: "Your Own Pace",
    description: "Learn comfortably without feeling rushed.",
  },
  {
    icon: ListBulletsIcon,
    title: "Guided Lessons",
    description: "Follow structured videos step by step.",
  },
  {
    icon: HouseIcon,
    title: "Practice Anywhere",
    description: "Enjoy dance learning from the comfort of home.",
  },
];

export default function OnlineClasses() {
  return (
    <section className="bg-[#F7F2EC] py-16 lg:py-24">
      <div className="relative mx-auto max-w-[1440px] px-4 md:px-8 xl:px-[60px] lg:pb-20">

        {/* Top content */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left: Heading and description */}
          <div className="">
             <span className="mb-8 text-xs font-medium uppercase tracking-[0.35em] text-[#8B8179] ">
              Dance Beyond Boundaries
            </span>

            <h2 className="heading text-[clamp(1.8rem,4vw,3.5rem)] font-normal uppercase leading-tight tracking-[0.16em] text-[#292724]">
              Dance On Your <br />Own Schedule
            </h2>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#6F6258] sm:text-lg">
              Can't always make it to the studio? Keep moving with
              our online dance lessons. Learn new moves, revisit
              your favourite sessions, and practice whenever
              it suits you.
            </p>
          </div>

          {/* Right: Online class image */}
          <div className="flex items-center justify-center">
            <img
              src={onlineClass}
              alt="Online dance class learning experience"
              className="h-auto w-full max-w-[620px] object-contain"
            />
          </div>

        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:mt-24 lg:grid-cols-6 lg:gap-7">

          {onlineFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div key={index} className="flex flex-col items-start">

                {/* Icon */}
                <div className="flex h-10 w-10 items-center justify-center rounded-md  text-[#F7F2EC]" style={{
  background: "linear-gradient(110deg, #49372D 0%, #80695B 35%, #C5B5A7 70%, #E7DDD2 100%)"
}}>
                  <Icon size={21} weight="regular" />
                </div>

                {/* Feature title */}
                <h3 className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3B2A20] sm:text-xs">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-xs leading-relaxed text-[#82766C] sm:text-sm">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
