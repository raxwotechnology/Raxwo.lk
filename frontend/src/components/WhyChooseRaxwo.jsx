import React from 'react';
import { ArrowRight, ChevronDown, Headphones, MessagesSquare, Puzzle, Rocket } from 'lucide-react';
import { isPlainClick, routePath } from '../routes';
import whyChooseIllustration from '../assets/why-choose-raxwo-team.png';
import './WhyChooseRaxwo.css';

const steps = [
  {
    number: '01',
    title: 'How do you understand our business?',
    description: 'We listen to your goals and understand how your business works.',
    icon: MessagesSquare,
  },
  {
    number: '02',
    title: 'How do you choose the right solution?',
    description: 'Choose the right product and plan the changes your business needs.',
    icon: Puzzle,
  },
  {
    number: '03',
    title: 'How do you test and launch?',
    description: 'Check the solution, prepare your setup, and get ready to go live.',
    icon: Rocket,
  },
  {
    number: '04',
    title: 'How do you support our growth?',
    description: 'Discuss support and future improvements as your needs evolve.',
    icon: Headphones,
  },
];

export default function WhyChooseRaxwo({ onContactClick }) {
  const handleContact = (event) => {
    if (!isPlainClick(event) || !onContactClick) return;
    event.preventDefault();
    onContactClick();
  };

  return (
    <section className="why-choose" aria-labelledby="why-choose-title">
      <div className="why-choose-container">
        <div className="why-choose-intro">
          <div className="why-choose-copy">
            <span className="why-choose-badge">THE RAXWO APPROACH</span>
            <h2 id="why-choose-title">
              <span>Why Choose</span>
              {' '}
              <strong>Raxwo?</strong>
            </h2>
            <p>A clear path from your business needs to a working solution.</p>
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
          {steps.map(({ number, title, description, icon: Icon }, index) => (
            <article className="why-choose-step" key={number}>
              <div className="why-choose-marker" aria-hidden="true">{number}</div>
              <details className="why-choose-card" open={index === 0}>
                <summary className="why-choose-question">
                  <Icon className="why-choose-icon" size={38} strokeWidth={1.8} aria-hidden="true" />
                  <span className="why-choose-question-title">{title}</span>
                  <ChevronDown className="why-choose-toggle" size={20} aria-hidden="true" />
                </summary>
                <p>{description}</p>
              </details>
            </article>
          ))}
        </div>

        <a
          className="why-choose-cta"
          href={routePath('contact')}
          onClick={handleContact}
        >
          Let’s Discuss Your Project
          <ArrowRight size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
