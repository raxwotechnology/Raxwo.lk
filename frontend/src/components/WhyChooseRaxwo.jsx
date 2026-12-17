import React from 'react';
import { ArrowRight, Headphones, MessagesSquare, Puzzle, Rocket } from 'lucide-react';
import { isPlainClick, routePath } from '../routes';
import whyChooseIllustration from '../assets/why-choose-raxwo-team.png';
import './WhyChooseRaxwo.css';
import './OurProducts.css';

const steps = [
  {
    number: '01',
    title: 'How do you understand our business?',
    titleSi: 'අපි ඔබේ ව්‍යාපාරය හඳුනා ගන්නේ කෙසේද?',
    description: 'We listen to your goals and understand how your business works.',
    descriptionSi: 'ඔබේ අරමුණුවලට සවන් දී ව්‍යාපාරය ක්‍රියාත්මක වන ආකාරය හඳුනා ගනිමු.',
    icon: MessagesSquare,
  },
  {
    number: '02',
    title: 'How do you choose the right solution?',
    titleSi: 'නිවැරදි විසඳුම තෝරා ගන්නේ කෙසේද?',
    description: 'Choose the right product and plan the changes your business needs.',
    descriptionSi: 'ඔබේ ව්‍යාපාරයට ගැළපෙන නිෂ්පාදනය තෝරාගෙන අවශ්‍ය වෙනස්කම් සැලසුම් කරමු.',
    icon: Puzzle,
  },
  {
    number: '03',
    title: 'How do you test and launch?',
    titleSi: 'පද්ධතිය පරීක්ෂා කර ක්‍රියාත්මක කරන්නේ කෙසේද?',
    description: 'Check the solution, prepare your setup, and get ready to go live.',
    descriptionSi: 'විසඳුම පරීක්ෂා කර අවශ්‍ය සැකසුම් සම්පූර්ණ කර පද්ධතිය භාවිතයට සූදානම් කරමු.',
    icon: Rocket,
  },
  {
    number: '04',
    title: 'How do you support our growth?',
    titleSi: 'ඔබේ ව්‍යාපාරයේ වර්ධනයට අපි සහාය වන්නේ කෙසේද?',
    description: 'Discuss support and future improvements as your needs evolve.',
    descriptionSi: 'ඔබේ ව්‍යාපාරික අවශ්‍යතා වෙනස් වන විට අවශ්‍ය තාක්ෂණික සහාය සහ ඉදිරි වැඩිදියුණු කිරීම් පිළිබඳ සාකච්ඡා කරමු.',
    icon: Headphones,
  },
];

export default function WhyChooseRaxwo({ onContactClick, lang = 'en' }) {
  const copy = (en, si) => lang === 'si' ? si : en;
  const handleContact = (event) => {
    if (!isPlainClick(event) || !onContactClick) return;
    event.preventDefault();
    onContactClick();
  };

  return (
    <section className="why-choose" aria-labelledby="why-choose-title">
      <div className="why-choose-container">
        <div className="why-choose-intro">
          <div className="why-choose-copy our-products-intro">
            <span className="reference-label">{copy('The Raxwo Approach', 'Raxwo ක්‍රමවේදය')}</span>
            <h2 id="why-choose-title">
              {copy('Why Choose', 'ඇයි තෝරාගන්නේ')}{' '}
              <span className={lang === 'si' ? 'sinhala-heading-latin' : undefined}>{copy('Raxwo?', 'Raxwo?')}</span>
            </h2>
            <span className="our-products-underline" aria-hidden="true" />
            <p>{copy('A clear path from your business needs to a working solution.', 'ඔබේ ව්‍යාපාරික අවශ්‍යතාවල සිට ක්‍රියාත්මක විසඳුමක් දක්වා පැහැදිලි මාර්ගයක්.')}</p>
          </div>
          <img
            className="why-choose-illustration"
            src={whyChooseIllustration}
            alt=""
            width="1536"
            height="1024"
          />
        </div>

        <div className="why-choose-steps" aria-label="The Raxwo approach">
          {steps.map(({ number, title, titleSi, description, descriptionSi, icon: Icon }) => (
            <article className="why-choose-step" key={number}>
              <div className="why-choose-marker" aria-hidden="true">{number}</div>
              <div className="why-choose-card">
                <div className="why-choose-question">
                  <Icon className="why-choose-icon" size={38} strokeWidth={1.8} aria-hidden="true" />
                  <span className="why-choose-question-title">{copy(title, titleSi)}</span>
                </div>
                <p className={lang === 'si' ? 'home-copy' : undefined}>{copy(description, descriptionSi)}</p>
              </div>
            </article>
          ))}
        </div>

        <a
          className="reference-button why-choose-cta"
          href={routePath('contact')}
          onClick={handleContact}
        >
          {copy('Let’s Discuss Your Project', 'ඔබගේ ව්‍යාපෘතිය ගැන සාකච්ඡා කරමු')}
          <ArrowRight size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
