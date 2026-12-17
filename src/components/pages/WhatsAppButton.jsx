
import whatsapp from "../../assets/whatsapp.png";

export default function WhatsAppButton() {
  const phone = "919876542310"; // Replace with official WhatsApp number
  const message = encodeURIComponent(
    "Hello Hritham! I'd like to know more about your dance classes."
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hritham on WhatsApp"
      className="whatsapp-float fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center  transition-all duration-300 hover:scale-110 sm:bottom-7 sm:right-7 sm:h-20 sm:w-20"
    >
      <img src={whatsapp} className="h-full w-full" alt="WhatsApp Logo" />
      <span className="whatsapp-pulse"></span>
    </a>
  );
}
