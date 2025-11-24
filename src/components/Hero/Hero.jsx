import './Hero.css';
import profileImg from "../../assets/A_flat-style_vector_illustration_features_a_headsh.png";
import { useEffect, useState } from 'react';

export const Hero = () => {
  const [text, setText] = useState('Frontend Developer');
  const phrases = ['Frontend Developer', 'MERN Stack', 'UI/UX Enthusiast'];

  useEffect(() => {
    let idx = 0, char = 0, forward = true;
    const tick = () => {
      const p = phrases[idx];
      if (forward) {
        char++;
        setText(p.slice(0, char));
        if (char === p.length) { forward = false; setTimeout(tick, 800); return; }
      } else {
        char--;
        setText(p.slice(0, char));
        if (char === 0) { forward = true; idx = (idx + 1) % phrases.length; }
      }
      setTimeout(tick, forward ? 90 : 40);
    };
    const t = setTimeout(tick, 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="hero" className="hero container">

      {/* LEFT SIDE TEXT */}
      <div className="hero-text fade-up">
        <h1>Hi, I'm <span className="name">Amit Tiwari</span></h1>
        <p className="role">{text}<span className="cursor">|</span></p>
        <a href="#projects" className="btn">View My Work</a>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="hero-image fade-up">
        <img src={profileImg} alt="Profile Avatar" />
      </div>
    </section>
  );
};
