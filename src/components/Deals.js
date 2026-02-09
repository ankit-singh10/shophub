import React, { useState, useEffect } from 'react';

const Deals = () => {
  const [time, setTime] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const pad = (num) => num.toString().padStart(2, '0');

  return (
    <section id="deals" className="deals">
      <div className="container">
        <div className="deals-banner">
          <div className="deals-content">
            <span className="deals-tag">LIMITED TIME OFFER</span>
            <h2>Flash Sale - Up to 50% Off!</h2>
            <p>Hurry! Deal ends in:</p>
            <div className="countdown">
              <div className="countdown-item">
                <span className="countdown-value">{pad(time.hours)}</span>
                <span className="countdown-label">Hours</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-value">{pad(time.minutes)}</span>
                <span className="countdown-label">Minutes</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-value">{pad(time.seconds)}</span>
                <span className="countdown-label">Seconds</span>
              </div>
            </div>
            <button className="btn btn-primary">Shop Flash Sale</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Deals;
