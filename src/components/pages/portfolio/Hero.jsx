
import innerbn from "../../../assets/innerbn.jpg";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[300px] w-full items-center justify-center overflow-hidden bg-[#3B2A20] sm:min-h-[450px]">

      {/* Background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${innerbn})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#211811]/45" />

      {/* Title */}
      <h1 className="heading px-4 text-center text-[clamp(2rem,4vw,5rem)] font-normal tracking-wide text-[#F7F2EC] ">
        Our Portfolio
      </h1>

    </section>
  );
}
