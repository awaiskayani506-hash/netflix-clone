import React from 'react';
import './Features.css';

const featuresData = [
  {
    id: 1,
    title: "Enjoy on your TV",
    description: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    image: "/images/tv.png",
    reverse: false
  },
  {
    id: 2,
    title: "Download your shows to watch offline",
    description: "Save your favorites easily and always have something to watch.",
    image: "/images/mobile.jpg",
    reverse: true
  },
  {
    id: 3,
    title: "Watch everywhere",
    description: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
    image: "/images/device-pile.png",
    reverse: false
  },
  {
    id: 4,
    title: "Create profiles for kids",
    description: "Send kids on adventures with their favorite characters in a space made just for them—free with your membership.",
    image: "/images/kids.png",
    reverse: true
  }
];

function Features() {
  return (
    <section className="features">
      {featuresData.map((feature) => (
        <div 
          key={feature.id} 
          className={`feature ${feature.reverse ? 'reverse' : ''}`}
        >
          <div className="text-content">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </div>
          <div className="image-content">
            <img 
              src={feature.image} 
              alt={feature.title}
              className="feature-image"
            />
          </div>
        </div>
      ))}
    </section>
  );
}

export default Features;