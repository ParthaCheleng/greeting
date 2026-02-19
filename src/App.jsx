import { useState } from 'react';
import confetti from 'canvas-confetti';
import './index.css';

function App() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');

  const handleGreet = () => {
    if (!name.trim()) return;

    setGreeting(`Hello, ${name}!`);
    triggerRandomAnimation();
  };

  const triggerRandomAnimation = () => {
    const animationType = Math.floor(Math.random() * 3);

    switch (animationType) {
      case 0:
        triggerConfetti();
        break;
      case 1:
        triggerPartyPopper();
        break;
      case 2:
        triggerGlowingBurst();
        break;
      default:
        triggerConfetti();
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const triggerPartyPopper = () => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  const triggerGlowingBurst = () => {
    // This will be handled via CSS class toggling on a specific element
    const burstElement = document.getElementById('burst-overlay');
    if (burstElement) {
      burstElement.classList.remove('active');
      // Trigger reflow
      void burstElement.offsetWidth;
      burstElement.classList.add('active');

      // Remove the class after animation completes to allow re-triggering
      setTimeout(() => {
        burstElement.classList.remove('active');
      }, 1000); // Matches CSS animation duration
    }
  };

  return (
    <div className="container">
      <div id="burst-overlay" className="burst-overlay"></div>
      <div className="card">
        <h1 className="title">Enter Your Name</h1>
        <div className="input-group">
          <input
            type="text"
            className="name-input"
            placeholder="Type your name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGreet()}
          />
          <button className="greet-button" onClick={handleGreet}>
            Greet
          </button>
        </div>
        {greeting && <div className="greeting-message show">{greeting}</div>}
      </div>
    </div>
  );
}

export default App;
