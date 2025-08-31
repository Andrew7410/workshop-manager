// src/SplashScreen.jsx
import React, { useEffect, useState } from "react";

export default function SplashScreen({ onFinish }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    setFade(true);
    const timer = setTimeout(() => onFinish(), 2500); // 2.5s splash
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      style={{
        backgroundColor: "black",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transition: "opacity 1.5s",
        opacity: fade ? 1 : 0,
      }}
    >
      <img
        src={`${process.env.PUBLIC_URL}/splash-logo.png`}
        alt="Splash Logo"
        style={{ width: "200px", animation: "zoom 2.5s ease-in-out" }}
      />
      <style>
        {`
          @keyframes zoom {
            0% { transform: scale(0.8); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
}
