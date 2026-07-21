import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import gateImage from "/Image/DhanushGate.png";

export default function GateIntro() {
const navigate = useNavigate();

const [progress, setProgress] = useState(0);
const [navigated, setNavigated] = useState(false);

useEffect(() => {
document.body.style.overflow = "hidden";


return () => {
  document.body.style.overflow = "";
};


}, []);

useEffect(() => {
const handleWheel = (e) => {
if (navigated) return;


  setProgress((prev) => {
    const next = Math.min(1, Math.max(0, prev + e.deltaY / 1000));

    if (next >= 1 && !navigated) {
      setNavigated(true);

      setTimeout(() => {
        document.body.style.overflow = "";
        navigate("/ProjectInfo");
      }, 800);
    }

    return next;
  });
};

let touchStartY = 0;

const handleTouchStart = (e) => {
  touchStartY = e.touches[0].clientY;
};

const handleTouchMove = (e) => {
  if (navigated) return;

  const delta = touchStartY - e.touches[0].clientY;
  touchStartY = e.touches[0].clientY;

  setProgress((prev) => {
    const next = Math.min(1, Math.max(0, prev + delta / 500));

    if (next >= 1 && !navigated) {
      setNavigated(true);

      setTimeout(() => {
        document.body.style.overflow = "";
        navigate("/ProjectInfo");
      }, 800);
    }

    return next;
  });
};

window.addEventListener("wheel", handleWheel, { passive: true });
window.addEventListener("touchstart", handleTouchStart, {
  passive: true,
});
window.addEventListener("touchmove", handleTouchMove, {
  passive: true,
});

return () => {
  window.removeEventListener("wheel", handleWheel);
  window.removeEventListener("touchstart", handleTouchStart);
  window.removeEventListener("touchmove", handleTouchMove);
};


}, [navigate, navigated]);

const scale = 1 + progress * 2.5;
const translateY = progress * -120;
const blur = progress * 2;

const contentOpacity = Math.max(0, 1 - progress * 1.8);

const whiteFlashOpacity =
progress > 0.82 ? (progress - 0.82) / 0.18 : 0;

return (
<div
style={{
position: "fixed",
inset: 0,
overflow: "hidden",
background: "#000",
zIndex: 9999,
}}
>
<img
src={gateImage}
alt="Dhanush Bungalows"
style={{
position: "absolute",
inset: 0,
width: "100%",
height: "100%",
objectFit: "cover",
objectPosition: "center",
transform: `scale(${scale}) translateY(${translateY}px)`,
filter: `blur(${blur}px)`,
transition: "transform 0.1s linear",
}}
/>

```
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(to bottom, rgba(0,0,0,.25), rgba(0,0,0,.75))",
    }}
  />

  <div
    style={{
      position: "absolute",
      top: "50%",
      left: "50%",
      width: "700px",
      height: "700px",
      transform: "translate(-50%, -50%)",
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(255,210,120,.35), transparent 70%)",
      opacity: 0.5 + progress * 0.5,
      filter: "blur(80px)",
      pointerEvents: "none",
    }}
  />

  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "radial-gradient(circle at center, transparent 25%, rgba(0,0,0,.75) 100%)",
    }}
  />

  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      color: "#fff",
      opacity: contentOpacity,
      transition: "opacity .2s ease",
      padding: "0 20px",
    }}
  >
    <div
      style={{
        width: "80px",
        height: "2px",
        background: "#d6b36c",
        marginBottom: "24px",
      }}
    />

    <h1
      style={{
        margin: 0,
        fontSize: "clamp(3rem, 8vw, 7rem)",
        fontWeight: 200,
        letterSpacing: ".25em",
      }}
    >
      DHANUSH
    </h1>

    <p
      style={{
        marginTop: "18px",
        color: "#d6b36c",
        letterSpacing: ".6em",
        fontSize: "0.95rem",
      }}
    >
      BUNGALOWS
    </p>

    <p
      style={{
        marginTop: "40px",
        maxWidth: "700px",
        color: "rgba(255,255,255,.75)",
        fontSize: "1rem",
        letterSpacing: ".15em",
      }}
    >
      A New Address Of Luxury Living
    </p>
  </div>

  <div
    style={{
      position: "absolute",
      bottom: "50px",
      left: "50%",
      transform: "translateX(-50%)",
      textAlign: "center",
      opacity: Math.max(0, 1 - progress * 3),
    }}
  >
    <div
      style={{
        color: "#d6b36c",
        fontSize: "11px",
        letterSpacing: ".45em",
        marginBottom: "16px",
      }}
    >
      BEGIN YOUR JOURNEY
    </div>

    <div className="scroll-line" />
  </div>

  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "#fff",
      opacity: whiteFlashOpacity,
      pointerEvents: "none",
    }}
  />

  <style>{`
    .scroll-line{
      width:1px;
      height:50px;
      background:rgba(255,255,255,.6);
      margin:auto;
      animation:scrollAnim 1.8s infinite;
    }

    @keyframes scrollAnim{
      0%{
        transform:translateY(0);
        opacity:0;
      }
      50%{
        opacity:1;
      }
      100%{
        transform:translateY(18px);
        opacity:0;
      }
    }
  `}</style>
</div>


);
}
