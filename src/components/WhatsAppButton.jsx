
import React from "react";

function WhatsAppButton() {
  const phoneNumber = "919834906642";

  const message =
    "Hi Cranks! I'm interested in discussing a website or SaaS product. Let's connect.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Cranks on WhatsApp (opens in a new tab)"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-platinum motion-reduce:transition-none motion-reduce:hover:scale-100 sm:bottom-7 sm:right-7"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="30"
        height="30"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12.05 0C5.425 0 .03 5.373.027 11.975c0 2.11.552 4.17 1.605 5.99L0 24l6.19-1.624a12.05 12.05 0 0 0 5.86 1.492h.005C18.68 23.868 24 18.495 24 11.893 24 5.29 18.68 0 12.05 0zm.005 21.75a9.97 9.97 0 0 1-5.08-1.39l-.365-.217-3.673.964.98-3.58-.238-.377a9.94 9.94 0 0 1-1.522-5.195c.003-5.46 4.445-9.9 9.903-9.9 5.46 0 9.9 4.44 9.897 9.9-.003 5.46-4.444 9.795-9.902 9.795z" />
      </svg>
    </a>
  );
}

export default WhatsAppButton;
