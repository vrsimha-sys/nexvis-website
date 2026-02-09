"use client";

import { useState } from "react";
import Image from "next/image";

export default function Hero() {
    
  type CardTitle = "Product Engineering" | "Technology Innovation" | "Digital Transformation";
  type ModalKey = CardTitle | "Contact";

  const [selectedModal, setSelectedModal] = useState<ModalKey | null>(null);

  const cardDetails: Record<CardTitle, { icon: string; details: string[] }> = {
    "Product Engineering": {
      icon: "⚙️",
      details: [
        "End-to-end design, development, and deployment of scalable products",
        "Agile methodologies for faster delivery and adaptability",
        "Focus on performance, reliability, and user experience",
        "Seamless integration with existing systems and platforms",
        "Continuous testing and quality assurance to ensure robustness"
      ]
    },
    "Technology Innovation": {
      icon: "💡",
      details: [
        "Leveraging emerging tech like AI, IoT, and cloud solutions",
        "Building prototypes and proof-of-concepts to validate ideas quickly",
        "Driving efficiency through automation and smart tools",
        "Research-driven approach to stay ahead of industry trends",
        "Encouraging experimentation and creative problem-solving"
      ]
    },
    "Digital Transformation": {
      icon: "🌐",
      details: [
        "Modernizing legacy systems with cloud-native solutions",
        "Enhancing customer engagement through digital channels",
        "Data-driven decision-making with advanced analytics",
        "Streamlined workflows and improved operational efficiency",
        "Empowering businesses to adapt to evolving digital ecosystems"
      ]
    }
  };

  const cards: Array<{ icon: string; title: CardTitle; description: string }> = [
    {
      icon: "⚙️",
      title: "Product Engineering",
      description:
        "End-to-end product development from concept to scale.",
    },
    {
      icon: "💡",
      title: "Technology Innovation",
      description:
        "AI, automation, modern architectures.",
    },
    {
      icon: "🌐",
      title: "Digital Transformation",
      description:
        "Modernize legacy systems intelligently.",
    },
  ];

  const contactInfo = {
    name: "Vishesh R Simha",
    title: "Founder & Chief Creator",
    phone: "+91 9538719214",
    email: "vrsimha@gmail.com",
    linkedin: "https://www.linkedin.com/in/vishesh-r-b272563a/",
    image: "/images/Vishesh.jpg",
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#050A1F] to-[#0b1440] text-white px-6 py-16">

      {/* Contact trigger (top-right) */}
      <div className="absolute top-6 right-6 z-50">
        <button
          onClick={() => setSelectedModal("Contact")}
          className="bg-white/6 border border-white/10 text-white hover:bg-white/10 px-4 py-2 rounded-full text-sm backdrop-blur-md transition-colors"
        >
          Get In Touch
        </button>
      </div>

      <div className="max-w-7xl mx-auto text-center">

        {/* Company Name Word Art with Logo and Tagline (aligned) */}
        <div className="flex flex-col items-center mb-12 animate-fade-in">
          <div className="flex items-center">
            <div className="text-5xl md:text-7xl font-black tracking-wider animate-glow-pulse">
              <span className="text-white drop-shadow-lg">Nex</span>
              <span className="bg-gradient-to-r from-violet-400 via-purple-500 to-violet-600 bg-clip-text text-transparent drop-shadow-lg">V</span>
              <span className="text-white drop-shadow-lg">is</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-4">
            <div className="w-18 h-1 bg-gradient-to-r from-violet-400 via-purple-500 to-violet-600 rounded"></div>
            <p className="text-xl md:text-2xl font-semibold text-white tracking-wide animate-glow-pulse">
              Build What's Next
            </p>
            <div className="w-18 h-1 bg-gradient-to-r from-violet-600 via-purple-500 to-violet-400 rounded"></div>
          </div>
        </div>

        {/* Heading */}
        <p className="text-2xl text-gray-300 max-w-2xl mx-auto mb-16">
          Nexvis is a product engineering and technology innovation company
          focused on building scalable, intelligent digital products for the future.
        </p>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">

          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => setSelectedModal(card.title)}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md hover:border-purple-500 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className={`text-3xl mb-4 ${card.title === "Product Engineering" ? "animate-spin-icon" : card.title === "Technology Innovation" ? "animate-pulse-icon" : card.title === "Digital Transformation" ? "animate-wobble-icon" : ""}`}>{card.icon}</div>

              <h3 className="text-xl font-semibold mb-3">
                {card.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {card.description}
              </p>
            </div>
          ))}

        </div>

      </div>

      {/* Modal */}
      {selectedModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 px-4 animate-modal-backdrop">
          <div className="bg-gradient-to-br from-[#0b0f2e] to-[#1a1f4b] border border-white/20 rounded-3xl p-8 max-w-2xl w-full shadow-2xl animate-modal-pop animate-modal-bounce">
            {/* Close Button */}
            <button
              onClick={() => setSelectedModal(null)}
              className="float-right text-gray-400 hover:text-white text-2xl transition-colors duration-200 mb-4"
            >
              ✕
            </button>

            {/* Modal Content */}
            <div className="clear-both">
              {selectedModal === "Contact" ? (
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div className="flex justify-center">
                    <div className="w-36 h-36 rounded-2xl overflow-hidden border-2 border-violet-400">
                      <Image
                        src={contactInfo.image}
                        alt={contactInfo.name}
                        width={144}
                        height={144}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </div>

                  <div className="text-left">
                    <h2 className="text-3xl font-bold mb-2 text-white">{contactInfo.name}</h2>
                    <p className="text-xl text-violet-400 mb-4">{contactInfo.title}</p>

                    <div className="space-y-4">
                      <div>
                        <p className="text-gray-400 text-sm">Phone</p>
                        <a href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`} className="text-white text-lg hover:text-violet-400 transition-colors">
                          {contactInfo.phone}
                        </a>
                      </div>

                      <div>
                        <p className="text-gray-400 text-sm">Email</p>
                        <a href={`mailto:${contactInfo.email}`} className="text-white text-lg hover:text-violet-400 transition-colors">
                          {contactInfo.email}
                        </a>
                      </div>

                      <div>
                        <p className="text-gray-400 text-sm">LinkedIn</p>
                        <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-white text-lg hover:text-violet-400 transition-colors">
                          Meet Me on LinkedIn
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="text-5xl mb-4">{cardDetails[selectedModal]?.icon}</div>
                  <h2 className="text-3xl font-bold mb-6 text-white">{selectedModal}</h2>

                  <ul className="space-y-4">
                    {cardDetails[selectedModal]?.details?.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-violet-400 font-bold mt-1">•</span>
                        <span className="text-gray-200 text-lg">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* Close Button (Bottom) */}
              <button
                onClick={() => setSelectedModal(null)}
                className="mt-8 w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      
    </section>
  );
}
