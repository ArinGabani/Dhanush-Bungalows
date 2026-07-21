import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function GoldenMonogram() {
const navigate = useNavigate();
const [showText, setShowText] = useState(false);
const [showTagline, setShowTagline] = useState(false);
const [fadeOut, setFadeOut] = useState(false);

useEffect(() => {

const textTimer = setTimeout(() => {
  setShowText(true);
}, 1800);

const taglineTimer = setTimeout(() => {
  setShowTagline(true);
}, 2600);

const fadeTimer = setTimeout(() => {
  setFadeOut(true);
}, 4500);

const navigateTimer = setTimeout(() => {
  sessionStorage.setItem("introSeen", "true");
  navigate("/ProjectInfo");
}, 5500);

return () => {
  clearTimeout(textTimer);
  clearTimeout(taglineTimer);
  clearTimeout(fadeTimer);
  clearTimeout(navigateTimer);
};

}, [navigate]);

return (
<div
style={{
position: "fixed",
inset: 0,
background: "#0A0A0A",
display: "flex",
alignItems: "center",
justifyContent: "center",
overflow: "hidden",
opacity: fadeOut ? 0 : 1,
transition: "opacity 1s ease",
}}
>
{/* Gold Glow */}
<div
style={{
position: "absolute",
width: "500px",
height: "500px",
borderRadius: "50%",
background:
"radial-gradient(circle, rgba(214,179,108,0.18), transparent 70%)",
filter: "blur(60px)",
animation: "pulseGlow 4s ease-in-out infinite",
}}
/>

  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      zIndex: 2,
    }}
  >
    {/* SVG D Monogram */}
    <svg
      width="180"
      height="220"
      viewBox="0 0 180 220"
      style={{
        overflow: "visible",
      }}
    >
      <path
        d="M60 20 L60 200 M60 20 C170 20 170 200 60 200"
        fill="none"
        stroke="#D6B36C"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="500"
        strokeDashoffset="500"
        style={{
          animation: "drawLogo 2s ease forwards",
        }}
      />
    </svg>

    {/* Brand Name */}
    <div
      style={{
        opacity: showText ? 1 : 0,
        transform: showText
          ? "translateY(0)"
          : "translateY(20px)",
        transition: "all 1s ease",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          color: "#F5F5F5",
          margin: 0,
          fontSize: "clamp(2rem,5vw,4rem)",
          letterSpacing: "0.25em",
          fontWeight: 300,
        }}
      >
        DHANUSH
      </h1>

      <p
        style={{
          color: "#D6B36C",
          letterSpacing: "0.6em",
          marginTop: "12px",
          fontSize: "0.85rem",
        }}
      >
        BUNGALOWS
      </p>
    </div>

    {/* Tagline */}
    <div
      style={{
        opacity: showTagline ? 1 : 0,
        transform: showTagline
          ? "translateY(0)"
          : "translateY(15px)",
        transition: "all 1s ease",
        marginTop: "24px",
      }}
    >
      <p
        style={{
          color: "rgba(255,255,255,0.75)",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontSize: "0.85rem",
        }}
      >
        Crafted For The Few
      </p>
    </div>
  </div>

  <style>{`
    @keyframes drawLogo {
      to {
        stroke-dashoffset: 0;
      }
    }

    @keyframes pulseGlow {
      0% {
        transform: scale(1);
        opacity: .4;
      }

      50% {
        transform: scale(1.1);
        opacity: .8;
      }

      100% {
        transform: scale(1);
        opacity: .4;
      }
    }
  `}</style>
</div>

);
}