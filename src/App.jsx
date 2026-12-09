

import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const audioRef = useRef(null);

const openInvitation = async () => {
  setOpened(true);

  try {
    await audioRef.current.play();
  } catch (error) {
    console.log("Unable to play music:", error);
  }
};
  
  
  const [opened, setOpened] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);
  const [noPosition, setNoPosition] = useState({ left: "65%", top: "55%" });
  const [rsvp, setRsvp] = useState({ name: "", guests: "1", message: "" });
  const [submitted, setSubmitted] = useState(false);

  // Add the actual engagement date later.
  const eventDate = "2027-02-11T00:00:00";

  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    if (!eventDate) return;

    const updateCountdown = () => {
      const difference = new Date(eventDate).getTime() - Date.now();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [eventDate]);

  const moveNoButton = () => {
    setNoPosition({
      left: `${Math.floor(Math.random() * 65) + 5}%`,
      top: `${Math.floor(Math.random() * 65) + 5}%`
    });
  };

  

  const handleRSVP = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="website">

      <audio ref={audioRef} loop>
        <source src="/music/Dil Diyan Gallan - Instrumental _ Flute.mp3" type="audio/mpeg" />
      </audio>

      
      {!opened && (
        <section className="envelope-screen">
          <div className="envelope-content">
            <div className="gold-flower">✿</div>
            <p className="small-heading">A SPECIAL INVITATION</p>
            <h1>You're Invited!</h1>
            <p className="envelope-text">
              A beautiful beginning, a promise of forever...
            </p>

            <div className="envelope">
              <div className="envelope-flap"></div>
              <div className="envelope-letter">With Love ♡</div>
            </div>

            <button className="gold-button" onClick={openInvitation}>
                Open Invitation ♡
          </button>
          </div>
        </section>
      )}

      {opened && (
        <main>
          <section className="hero">
            <p className="small-heading">TOGETHER WITH THEIR FAMILIES</p>
            <div className="decorative-line">✧ ❀ ✧</div>

            <h1 className="hero-title">A Royal Celebration</h1>
            <p className="hero-subtitle">
              Two hearts, one beautiful journey
            </p>

            <div className="couple-names">
              <span>Lavish</span>
              <span className="ampersand">&</span>
              <span>Garima</span>
            </div>

            <div className="main-couple-photo">
              <img
                src="/images/couple_main.jpg"
                alt="Lavish and Garima"
              />
            </div>

            <p className="hero-description">
              Request the pleasure of your company as we celebrate
              a beautiful new beginning.
            </p>

            <div className="hero-date">THE ENGAGEMENT CEREMONY</div>
            <div className="decorative-line">♡</div>

            <a href="#details" className="gold-button link-button">
              Explore Invitation
            </a>
          </section>

          <section className="countdown section" id="countdown">
            <p className="small-heading">COUNTING DOWN TO FOREVER</p>
            <h2>A Day to Remember</h2>

            {timeLeft ? (
              <div className="countdown-grid">
                {Object.entries(timeLeft).map(([label, value]) => (
                  <div className="countdown-box" key={label}>
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="placeholder-text">
                Our special date will be announced soon ♡
              </p>
            )}
          </section>

          <section className="gallery section">
            <p className="small-heading">A LITTLE LOVE STORY</p>
            <h2>Moments of Happiness</h2>
            <p className="section-description">
              A glimpse of the beautiful memories we celebrate.
            </p>

            <div className="gallery-grid">
            <div className="gallery-photo">
              <img src="/images/memory_1.jpg" alt="Lavish and Garima memory 1" />
            </div>
            <div className="gallery-photo">
              <img src="/images/memory-3.jpg" alt="Lavish and Garima memory 3" />
            </div>



            <div className="gallery-photo">
              <img src="/images/memory-2.jpg" alt="Lavish and Garima memory 2" />
            </div>
          

            </div>
          </section>

          <section className="details section" id="details">
            <p className="small-heading">SAVE THE DATE</p>
            <h2>Join Our Celebration</h2>

            <div className="details-card">
              <div className="detail-item">
                <span>✿</span>
                <h3>THE DATE</h3>
                <p> 11 FEBRUARY 2027</p>
              </div>

              <div className="detail-item">
                <span>◷</span>
                <h3>THE TIME</h3>
                <p>3 PM</p>
              </div>

              <div className="detail-item">
                <span>⌖</span>
                <h3>THE VENUE</h3>
                <p>Dehradun</p>
              </div>
            </div>
          </section>

          <section className="question-section section">
            <p className="small-heading">ONE LITTLE QUESTION</p>
            <h2>Will You Join Our Celebration?</h2>
            <p className="section-description">
              Your presence would make our day even more special.
            </p>

            {!yesClicked ? (
              <div className="question-area">
                <button
                  className="gold-button yes-button"
                  onClick={() => setYesClicked(true)}
                >
                  YES! ♡
                </button>

                <button
                  className="no-button"
                  style={{
                    left: noPosition.left,
                    top: noPosition.top
                  }}
                  onMouseEnter={moveNoButton}
                  onTouchStart={moveNoButton}
                  onClick={moveNoButton}
                >
                  NO
                </button>
              </div>
            ) : (
              <div className="yes-message">
                <div className="big-heart">♥</div>
                <h3>Yay! We're so excited!</h3>
                <p>Can't wait to celebrate with you. ♡</p>
              </div>
            )}
          </section>

          <section className="rsvp-section section" id="rsvp">
            <p className="small-heading">KINDLY RESPOND</p>
            <h2>RSVP</h2>
            <p className="section-description">
              Please let us know if you can join us.
            </p>

            {submitted ? (
              <div className="success-message">
                <h3>Thank You, {rsvp.name}! ♡</h3>
                <p>Your response has been received on this page.</p>
                <p className="placeholder-text">
                  Note: This first version does not yet save responses
                  to an online database.
                </p>
              </div>
            ) : (
              <form className="rsvp-form" onSubmit={handleRSVP}>
                <label>Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={rsvp.name}
                  onChange={(e) =>
                    setRsvp({ ...rsvp, name: e.target.value })
                  }
                  required
                />

                <label>Number of Guests</label>
                <select
                  value={rsvp.guests}
                  onChange={(e) =>
                    setRsvp({ ...rsvp, guests: e.target.value })
                  }
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                </select>

                <label>Leave a lovely message</label>
                <textarea
                  placeholder="Write your wishes here..."
                  value={rsvp.message}
                  onChange={(e) =>
                    setRsvp({ ...rsvp, message: e.target.value })
                  }
                />

                <button type="submit" className="gold-button">
                  Send RSVP ♡
                </button>
              </form>
            )}
          </section>

          <footer className="footer">
            <div className="decorative-line">✧ ♡ ✧</div>
            <h2>Made With Love</h2>
            <p>We look forward to celebrating with you!</p>
            <p className="footer-small">A new chapter begins...</p>
          </footer>
        </main>
      )}
    </div>
  );
}

export default App;
