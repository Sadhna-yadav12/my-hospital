import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { MessageCircle, HelpCircle } from "lucide-react"; // icons added

const faqs = [
  {
    question: "What is SuperProfile?",
    answer: "SuperProfile is a platform that helps you showcase and sell your services online easily."
  },
  {
    question: "Who is SuperProfile for?",
    answer: "It’s for freelancers, creators, professionals — anyone who wants an online presence to earn."
  },
  {
    question: "How is SuperProfile different from other platforms?",
    answer: "It combines personal branding, service listing, and direct payments in one place."
  },
  {
    question: "Is SuperProfile free to use?",
    answer: "Yes! You can start for free and upgrade as your business grows."
  },
  {
    question: "What can I sell with SuperProfile?",
    answer: "Digital services, consultations, content packages, and more."
  },
  {
    question: "Is it easy to set up and use?",
    answer: "Yes, it takes less than 5 minutes to get started — no tech skills required."
  },
  {
    question: "How do I get paid? Can I connect my Bank account?",
    answer: "Yes, you can connect your bank account or payment wallet to receive payments."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#f7f9fb] py-16 px-4">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <div className="inline-flex items-center gap-2 text-sm text-blue-600 bg-white border border-blue-200 px-3 py-1 rounded-full shadow-sm mb-4">
          <HelpCircle className="w-4 h-4" />
          Frequently Asked Questions
        </div>
        <h2 className="text-4xl font-semibold text-gray-900">
          Questions? Answers!
        </h2>
      </div>

      <div className="max-w-2xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden transition-all"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 text-left flex justify-between items-center"
            >
              <span className="font-medium text-gray-800">{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4 text-sm text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 text-center text-sm text-gray-600 flex justify-center items-center gap-2">
        <MessageCircle className="w-6 h-6 text-blue-600" /> {/* made icon larger */}
        <p>
          Feel free to mail us for any enquiries:{" "}
          <a
            href="mailto:hello@superprofile.bio"
            className="text-blue-600 underline"
          >
            hello@superprofile.bio
          </a>
        </p>
      </div>
    </section>
  );
};

export default FAQSection;
