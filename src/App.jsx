import React, { useState, useMemo } from "react";
import './App.scss';
import './HeartAnimation.css';

export default function App() {

  const [currentCard, setCurrentCard] = useState(0);

  const cards = [
    {
      title: "Hu su kehto hato...",
      description: `Taro aa Saturday koi plan na hoy toh...`,
      primaryMessage: "Will you be my Valentine? 🥺",
      actions: [
        { text: "Yes! Yes Yes! 💘", type: "primary", nextCard: 1 },
        { text: "Naaa 🥲", type: "secondary", nextCard: 2 }
      ],
    },
    {
      title: "Pakku ne?",
      description: `No take backsies! 😄<br /><br />
      `,
      primaryMessage: "Pachhi mind change nai karso! 😜",
      actions: [
        { text: "Haa havee! 😄", type: "primary", nextCard: 3 },
      ]
    },
    {
      title: "Wooow! 😢",
      description: `Mane khabar j hati avu thase...<br><br>
      Etle mein option j nathi apyu!`,
      actions: [
        { text: "Yes, I'll be your Valentine! 💘", type: "primary", nextCard: 3 },
      ]
    },
    {
      title: "Yay! 🎉",
      primaryMessage: `Can't wait to spend an amazing Saturday with you! 💖`,
      information: {
        location: "My place",
        time: "6:00 PM",
        locationLink: "https://maps.app.goo.gl/2WBRL1aw6VxKfAjEA"
      },
    }
  ]

  return (
    <div className="app-root">
      <h2 style={styles.title}>Pooja 💖</h2>
      <h2 style={styles.title}>Can I ask you something?</h2>
      <div className="container">
        <section className="card">
          <div className="card-title">{cards[currentCard].title}</div>
          <div className="card-content">
            <div className="card-description" dangerouslySetInnerHTML={{ __html: cards[currentCard].description }}>
            </div>
            {
              cards[currentCard].primaryMessage &&
              <div className="primary-font" style={{ marginTop: "30px" }}>{cards[currentCard].primaryMessage}</div>
            }
          </div>
          <div className="card-actions">
            {cards[currentCard].actions && cards[currentCard].actions.map((action, index) => (
              <button key={index} className={action.type} onClick={() => setCurrentCard(action.nextCard)}>{action.text}</button>
            ))}
          </div>
          {
            cards[currentCard].information &&
            <div className="card-information" style={{ marginTop: "30px", color: "black", fontWeight: "bold", fontSize: "18px" }}>
              <a href={cards[currentCard].information.locationLink} target="_blank"><strong>Location:</strong> 📍{cards[currentCard].information.location}</a>
              <div><strong>Time:</strong> ⏱️{cards[currentCard].information.time}</div>
            </div>
          }
        </section>
      </div>
      <HeartAnimation />
    </div>
  );
}

function HeartAnimation() {
  // Number of hearts (between 15 and 30)
  const numHearts = Math.floor(Math.random() * 16) + 15;
  // Generate random heart styles
  const hearts = useMemo(() => {
    return Array.from({ length: numHearts }).map((_, i) => {
      const left = Math.random() * 100; // percent
      const size = 24 + Math.random() * 48; // px
      const duration = 4 + Math.random() * 6; // seconds
      const delay = Math.random() * 5; // seconds
      const animationName = Math.random() > 0.5 ? 'float' : 'float2';
      return (
        <div
          key={i}
          className="heart"
          style={{
            left: `${left}%`,
            width: `${size}px`,
            height: `${size}px`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
            animationName,
          }}
        />
      );
    });
  }, [numHearts]);

  return <div className="heart-animation">{hearts}</div>;
}


const styles = {
  app: {
    background: "#FFB6C1",
    minHeight: "100vh",
    width: "100vw",
    textAlign: "center",
    overflow: "hidden",
    position: "relative",
  },
  title: {
    paddingTop: "20px",
    color: "#C9184A",
  },
  mouthWrapper: {
    height: "75vh",
  },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    animation: "fadeIn 0.4s ease",
  },
  popup: {
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    width: "80%",
    animation: "scaleUp 0.4s ease",
    textAlign: "center",
  },
  closeBtn: {
    marginTop: "15px",
    padding: "8px 16px",
    borderRadius: "20px",
    border: "none",
    background: "#FF4D6D",
    color: "white",
  },
};
