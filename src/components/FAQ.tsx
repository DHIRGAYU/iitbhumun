import { useState } from 'react';
import { Mail, Plus } from 'lucide-react';
import { EVENT } from '../config/event';
import { Reveal, SectionHeader } from './ui';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: `What is the registration fee for IIT BHU MUN ${EVENT.year}?`,
      answer: 'Please Contact us'
    },
    {
      question: 'How do I register for the conference?',
      answer: 'Registration can be completed online through our official website. Fill out the registration form, select your preferred committee and portfolio. You will receive a call from the team regarding confirmation of portfolio allotment with further payment procedure.'
    },
    {
      question: 'What documents do I need to bring?',
      answer: 'Please bring a valid government-issued photo ID, your registration confirmation, and any required academic documents. International delegates should carry their passport and visa (if applicable).'
    },
    {
      question: 'Are there accommodation facilities available?',
      answer: 'Yes, we provide accommodation in IIT BHU hostels for outstation delegates. The accommodation fee is separate from the registration fee and includes meals during the conference period.'
    },
    {
      question: 'What is the dress code for the conference?',
      answer: 'The dress code is formal/business attire for two days and one day for traditional attire. '
    },
    {
      question: 'Can I participate if I\'m new to MUN?',
      answer: 'Absolutely! We welcome delegates of all experience levels. We have our experienced chairs will guide you through the procedures.'
    },
    {
      question: 'What should I prepare before the conference?',
      answer: 'Study your committee\'s agenda thoroughly, research your country\'s position on the topic, and prepare your opening statement.'
    },
    {
      question: 'Are there any awards or recognition?',
      answer: 'Yes, we have various awards including Best Delegate, Outstanding Delegate, Honorable Mention, and Best Delegation. Special recognition awards are also given for diplomatic excellence and constructive participation.'
    },
    {
      question: 'What is the cancellation policy?',
      answer: 'No cancellation policy.'
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section bg-forest-950">
      <div className="page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="FAQ"
              title={
                <>
                  Questions,
                  <br />
                  <span className="text-paper-300">answered</span>
                </>
              }
              lede={`Everything you need to know before IIT BHU MUN ${EVENT.year}.`}
              className="!mb-10"
            />

            <Reveal>
              <div className="border border-paper-100/15 p-6 md:p-8">
                <p className="font-display text-2xl uppercase text-paper-50">Still have questions?</p>
                <p className="mt-2 text-sm leading-relaxed text-paper-100/65">
                  Write to the secretariat and we'll get back to you.
                </p>
                <a href={`mailto:${EVENT.email}`} className="btn-primary mt-6 w-full normal-case tracking-normal sm:w-auto">
                  <Mail size={16} />
                  {EVENT.email}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-paper-100/15">
            {faqs.map((faq, index) => {
              const open = openIndex === index;
              const id = `faq-panel-${index}`;
              return (
                <li key={faq.question} className="border-b border-paper-100/15">
                  <button
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={open}
                    aria-controls={id}
                    className="group flex w-full items-start gap-5 py-6 text-left"
                  >
                    <span className="pt-1 text-[11px] text-paper-300 tabular">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 text-lg font-medium transition-colors md:text-xl ${
                        open ? "text-paper-50" : "text-paper-100/80 group-hover:text-paper-50"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <Plus
                      size={20}
                      strokeWidth={1.5}
                      className={`mt-1 shrink-0 text-paper-200 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                    />
                  </button>
                  <div
                    id={id}
                    aria-hidden={!open}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-9 pr-8 leading-relaxed text-paper-100/65">{faq.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
