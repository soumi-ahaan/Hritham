
import { useState } from "react";
import { PlusIcon, MinusIcon } from "@phosphor-icons/react";

const faqs = [
  {
    question: "Do I need any previous dance experience to join?",
    answer:
      "Not at all! Our classes welcome beginners as well as students with prior dance experience. You can start at your own pace and gradually build your skills and confidence.",
  },
  {
    question: "What should I wear to my first dance class?",
    answer:
      "Wear comfortable, flexible clothing that allows you to move freely. Choose suitable footwear depending on the dance style. You don't need anything fancy to get started.",
  },
  {
    question: "How do I choose the right dance style for me?",
    answer:
      "Think about the kind of movement and music you enjoy. If you're unsure, reach out to us on WhatsApp and we'll help you explore the available dance styles.",
  },
  {
    question: "How can I know the batch timings and fees?",
    answer:
      "Simply contact us through WhatsApp. We'll share the available batches, class schedules and fee details so you can choose what works best for you.",
  },
  {
    question: "Can I attend a trial class before enrolling?",
    answer:
      "Yes! You can book your first complimentary class to get familiar with the teaching style, class environment and dance experience before deciding to join.",
  },
  {
    question: "Are online dance classes available?",
    answer:
      "Online learning options are available for students who prefer practising from home. Get in touch with us to know more about the available online classes.",
  },
  {
    question: "How will I receive class updates and announcements?",
    answer:
      "After joining a batch, you'll receive an invitation to its dedicated WhatsApp group. It helps students stay connected and receive important class updates and announcements.",
  },
  {
    question: "What if I miss a scheduled class?",
    answer:
      "If you cannot attend a class, please inform the instructor or admin in advance. Contact us to understand the attendance and missed-class arrangements for your batch.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#F7F2EC] py-20 sm:py-24 lg:py-28">
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-[60px]">

        {/* Left introduction */}
        <div className="lg:col-span-4">
          <span className="mb-5 block text-[10px] font-medium uppercase tracking-[0.3em] text-[#A18470]">
            Got Questions?
          </span>

          <h2 className="heading max-w-[420px] text-[clamp(2.3rem,4vw,3.5rem)] font-normal leading-[1.1] text-[#3B2A20]">
            Everything You Need to Know
          </h2>

          <p className="mt-5 max-w-[360px] text-sm leading-7 text-[#82766D]">
            Starting something new always comes with a few questions.
            We've answered some common ones to help you feel more
            comfortable before taking your first step.
          </p>

          <div className="mt-8">
            <p className="text-sm text-[#82766D]">
              Still have questions?
            </p>

            <a
              href="/contact"
              className="mt-2 inline-flex items-center border-b border-[#8B6F5C] pb-1 text-sm font-medium text-[#3B2A20] transition-colors hover:text-[#A18470]"
            >
              Get in touch with us →
            </a>
          </div>
        </div>

        {/* Right accordion */}
        <div className="lg:col-span-8">
          <div className="border-b border-[#D8CCC1]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="border-b border-[#D8CCC1]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 py-5 text-left sm:py-6"
                  >
                    <span className="font-heading text-lg leading-snug text-[#3B2A20] sm:text-xl">
                      {faq.question}
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C9B8A9] text-[#6E5748] transition-all duration-300">
                      {isOpen ? (
                        <MinusIcon size={16} />
                      ) : (
                        <PlusIcon size={16} />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[650px] pb-6 pr-10 text-[13px] leading-7 text-[#82766D] sm:text-sm">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
