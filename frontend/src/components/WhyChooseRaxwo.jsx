import React from 'react';
import { ArrowRight, Headphones, MessagesSquare, Puzzle, Rocket } from 'lucide-react';
import { isPlainClick, routePath } from '../routes';
import whyChooseIllustration from '../assets/why-choose-raxwo-team.png';
import './WhyChooseRaxwo.css';

const steps = [
  {
    number: '01',
    title: 'We Understand Your Business',
    description: 'We listen to your goals and understand how your business works.',
    icon: MessagesSquare,
  },
  {
    number: '02',
    title: 'A Solution That Fits',
    description: 'Choose the right product and plan the changes your business needs.',
    icon: Puzzle,
  },
  {
    number: '03',
    title: 'Test & Launch',
    description: 'Check the solution, prepare your setup, and get ready to go live.',
    icon: Rocket,
  },
  {
    number: '04',
    title: 'Support as You Grow',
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
          {steps.map(({ number, title, description, icon: Icon }) => (
            <article className="why-choose-step" key={number}>
              <div className="why-choose-marker" aria-hidden="true">{number}</div>
              <div className="why-choose-card">
                <Icon className="why-choose-icon" size={48} strokeWidth={1.8} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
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
