"use client";
import { useState } from "react";

const faqs = [
  {
    id: "one",
    question: "What type of clients do you usually work with?",
    answer: "We partner with a diverse range of clients, from ambitious startups to established corporations. Our focus is on helping any business looking to elevate its brand and achieve significant growth.",
  },
  {
    id: "two",
    question: "How long does a typical project take?",
    answer: "Timelines vary based on scope, but smaller projects can take 2-4 weeks, while larger ones may take 2-3 months. We provide a precise schedule in every project proposal.",
  },
  {
    id: "three",
    question: "Do you offer ongoing support after a project ends?",
    answer: "Yes, we offer flexible monthly retainers and support packages. We're here to ensure your project continues to run smoothly and deliver results long after the initial launch.",
  },
  {
    id: "four",
    question: "How do I get started or request a proposal?",
    answer: "Simply visit our contact page to fill out the inquiry form or book a complimentary discovery call. We'll discuss your goals and provide a detailed, no-obligation proposal.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<string>("one");

  return (
    <div className=" relative px-[.5rem] w-screen h-full">
      <section className="faq-7 section section-padding-top-bottom">
        <img src="/assets/images/page-7/faq/faq-bg-shape.png" alt="faq-bg-shape" className="bg-shape" />
        <div className="container">
          <div className="flex flex-wrap">
            <div className="w-auto mx-auto">
              <div className="section-header">
                <span className=" text-md  capitalize text-white opacity-75">Frequently Asked Questions</span>
                <h2 className="section-title split-text effect-blur-fade">YOU ASKED, WE ANSWERED</h2>
                <p>We offer you a comprehensive range of digital marketing services designed.</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap row-padding-top">
            <div className="w-full">
              <div className="faq-7__accordion accordion" id="accordionExample">
                {faqs.map((faq, i) => (
                  <div key={faq.id} className="accordion-item fade-anim" data-delay={0.45 + i * 0.15}>
                    <h5 className="accordion-header">
                      <button
                        className={`accordion-button${open === faq.id ? "" : " collapsed"}`}
                        type="button"
                        onClick={() => setOpen(open === faq.id ? "" : faq.id)}
                        aria-expanded={open === faq.id}
                      >
                        {faq.question}
                      </button>
                    </h5>
                    <div className={`accordion-collapse collapse${open === faq.id ? " show" : ""}`}>
                      <div className="accordion-body">{faq.answer}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
