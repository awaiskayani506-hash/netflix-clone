import React, { useState } from 'react';
import './FAQ.css';

const faqData = [
  {
    id: 1,
    question: "What is Netflix?",
    answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more on thousands of internet-connected devices."
  },
  {
    id: 2,
    question: "How much does Netflix cost?",
    answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee."
  },
  {
    id: 3,
    question: "Where can I watch?",
    answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com."
  },
  {
    id: 4,
    question: "How do I cancel?",
    answer: "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks."
  },
  {
    id: 5,
    question: "What can I watch on Netflix?",
    answer: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more."
  },
  {
    id: 6,
    question: "Is Netflix good for kids?",
    answer: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space."
  }
];

function FAQ() {
  const [activeId, setActiveId] = useState(null);

  const toggleFAQ = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="faq">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqData.map((item) => (
          <div 
            key={item.id} 
            className="faq-item"
          >
            <button 
              className="faq-question"
              onClick={() => toggleFAQ(item.id)}
            >
              {item.question}
              <span className="icon">
                {activeId === item.id ? '−' : '+'}
              </span>
            </button>
            {activeId === item.id && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <form className="email-form faq-form">
        <h3>Ready to watch? Enter your email to create or restart your membership.</h3>
        <div className="form-input">
          <input 
            type="email" 
            placeholder="Email address" 
            required 
          />
          <button type="submit">
            Get Started <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </form>
    </section>
  );
}

export default FAQ;