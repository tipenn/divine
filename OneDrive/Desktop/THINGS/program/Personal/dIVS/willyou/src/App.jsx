import { useState, useEffect } from "react";

const TULIPS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 10,
  duration: 7 + Math.random() * 7,
  size: 28 + Math.random() * 22,
  rotation: -15 + Math.random() * 30,
  variant: Math.floor(Math.random() * 3),
}));

const TULIP_COLORS = [
  { petals: "#e84a8a", center: "#f07ab0" },
  { petals: "#f5a0bf", center: "#fcc5d8" },
  { petals: "#f0c0d0", center: "#fce0e8" },
];

function Tulip({ left, delay, duration, size, rotation, variant }) {
  const c = TULIP_COLORS[variant];
  return (
    <div
      className="absolute top-0 pointer-events-none"
      style={{
        left: `${left}%`,
        width: size,
        height: size * 1.6,
        animation: `tulipFall ${duration}s linear ${delay}s infinite`,
        opacity: 0,
      }}
    >
      <svg
        viewBox="0 0 40 64"
        width={size}
        height={size * 1.6}
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <path d="M20 38 Q18 48 19 60" stroke="#7cb88a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M19 46 Q12 42 10 46 Q14 50 19 48" fill="#8fcc9e" />
        <ellipse cx="12" cy="22" rx="5.5" ry="11" fill={c.petals} opacity="0.7" transform="rotate(-18 12 22)" />
        <ellipse cx="28" cy="22" rx="5.5" ry="11" fill={c.petals} opacity="0.7" transform="rotate(18 28 22)" />
        <ellipse cx="15" cy="20" rx="5" ry="12" fill={c.petals} transform="rotate(-8 15 20)" />
        <ellipse cx="25" cy="20" rx="5" ry="12" fill={c.petals} transform="rotate(8 25 20)" />
        <ellipse cx="20" cy="19" rx="5.5" ry="12.5" fill={c.center} />
      </svg>
    </div>
  );
}

function TulipSVG({ size = 32, height = 52, opacity = 1, color = "soft" }) {
  const c = color === "deep"
    ? { petals: "#e84a8a", center: "#f07ab0" }
    : color === "blush"
    ? { petals: "#f0c0d0", center: "#fce0e8" }
    : { petals: "#f5a0bf", center: "#fcc5d8" };
  return (
    <svg viewBox="0 0 40 64" width={size} height={height} style={{ opacity }}>
      <path d="M20 38 Q18 48 19 60" stroke="#7cb88a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M19 46 Q12 42 10 46 Q14 50 19 48" fill="#8fcc9e" />
      <ellipse cx="12" cy="22" rx="5.5" ry="11" fill={c.petals} opacity="0.7" transform="rotate(-18 12 22)" />
      <ellipse cx="28" cy="22" rx="5.5" ry="11" fill={c.petals} opacity="0.7" transform="rotate(18 28 22)" />
      <ellipse cx="15" cy="20" rx="5" ry="12" fill={c.petals} transform="rotate(-8 15 20)" />
      <ellipse cx="25" cy="20" rx="5" ry="12" fill={c.petals} transform="rotate(8 25 20)" />
      <ellipse cx="20" cy="19" rx="5.5" ry="12.5" fill={c.center} />
    </svg>
  );
}

export default function ProposalCard() {
  const [answered, setAnswered] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noScale, setNoScale] = useState(1);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 300);
    return () => clearTimeout(t);
  }, []);

  const moveNo = () => {
    setNoPos({
      x: (Math.random() - 0.5) * 260,
      y: (Math.random() - 0.5) * 260,
    });
    setNoScale((s) => s * 0.72);
  };

  // ─── ACCEPTED ───────────────────────────────────────────
  if (answered) {
    return (
      <div
        className="min-h-screen relative flex items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(160deg, #fce4ec 0%, #f8bbd0 40%, #f48fb1 100%)" }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400&display=swap');
          @keyframes tulipFall {
            0%   { transform: translateY(-80px) rotate(0deg); opacity: 0; }
            8%   { opacity: 0.85; }
            85%  { opacity: 0.6; }
            100% { transform: translateY(110vh) rotate(180deg); opacity: 0; }
          }
          @keyframes heartPulse {
            0%, 100% { transform: scale(1); }
            50%      { transform: scale(1.18); }
          }
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(22px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        {TULIPS.map((t) => <Tulip key={t.id} {...t} />)}

        <div className="absolute rounded-full pointer-events-none" style={{ width: 320, height: 320, top: "-80px", left: "-60px", background: "radial-gradient(circle, rgba(248,187,208,0.5) 0%, transparent 70%)", filter: "blur(50px)" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ width: 260, height: 260, bottom: "-60px", right: "-40px", background: "radial-gradient(circle, rgba(244,143,177,0.35) 0%, transparent 70%)", filter: "blur(45px)" }} />

        <div className="relative z-10 text-center px-6 max-w-md w-full">
          <div className="text-6xl mb-8 inline-block" style={{ animation: "heartPulse 1.4s ease-in-out infinite" }}>
            💗
          </div>

          <h1
            className="text-4xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#c2185b",
              animation: "fadeUp 0.8s ease 0.2s both",
            }}
          >
            You just made me the happiest person in the world
          </h1>

          <p
            className="text-lg leading-relaxed mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#6d3548",
              fontWeight: 300,
              animation: "fadeUp 0.8s ease 0.5s both",
            }}
          >
            I promise to make you feel as special as you make me feel — every single day.
          </p>

          <p
            className="text-lg leading-relaxed"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#8a4e60",
              fontWeight: 300,
              animation: "fadeUp 0.8s ease 0.8s both",
            }}
          >
            Thank you for choosing me, Divine. 💖
          </p>

          <div className="flex items-center justify-center gap-4 mt-10" style={{ animation: "fadeUp 0.8s ease 1.1s both" }}>
            <TulipSVG size={24} height={38} opacity={0.6} color="blush" />
            <span className="text-2xl">💞</span>
            <TulipSVG size={24} height={38} opacity={0.6} color="blush" />
          </div>
        </div>
      </div>
    );
  }

  // ─── PROPOSAL ───────────────────────────────────────────
  return (
    <div
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(160deg, #fce4ec 0%, #f8bbd0 40%, #f48fb1 100%)" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400&display=swap');
        @keyframes tulipFall {
          0%   { transform: translateY(-80px) rotate(0deg); opacity: 0; }
          8%   { opacity: 0.85; }
          85%  { opacity: 0.6; }
          100% { transform: translateY(110vh) rotate(180deg); opacity: 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .yes-btn {
          background: linear-gradient(135deg, #ec407a, #f06292);
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 18px rgba(194, 24, 91, 0.3);
        }
        .yes-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.18) 100%);
          pointer-events: none;
        }
        .yes-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(194, 24, 91, 0.42);
        }
        .yes-btn:active { transform: translateY(0); }
        .no-btn {
          border: 1.5px solid rgba(194, 24, 91, 0.3);
          color: rgba(194, 24, 91, 0.6);
          background: rgba(255,255,255,0.45);
          backdrop-filter: blur(4px);
          transition: all 0.25s ease;
        }
        .no-btn:hover {
          border-color: rgba(194, 24, 91, 0.55);
          color: rgba(194, 24, 91, 0.85);
          background: rgba(255,255,255,0.6);
        }
      `}</style>

      {TULIPS.map((t) => <Tulip key={t.id} {...t} />)}

      <div className="absolute rounded-full pointer-events-none" style={{ width: 380, height: 380, top: "-100px", left: "-80px", background: "radial-gradient(circle, rgba(252,228,236,0.7) 0%, transparent 70%)", filter: "blur(55px)" }} />
      <div className="absolute rounded-full pointer-events-none" style={{ width: 300, height: 300, bottom: "-70px", right: "-50px", background: "radial-gradient(circle, rgba(244,143,177,0.4) 0%, transparent 70%)", filter: "blur(50px)" }} />

      <div
        className="relative z-10 w-full max-w-lg px-6"
        style={{
          opacity: revealed ? 1 : 0,
          transform: revealed ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.9s ease, transform 0.9s ease",
        }}
      >
        {/* Top ornament */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-14" style={{ background: "linear-gradient(90deg, transparent, rgba(194,24,91,0.25))" }} />
          <TulipSVG size={32} height={52} color="soft" />
          <div className="h-px w-14" style={{ background: "linear-gradient(270deg, transparent, rgba(194,24,91,0.25))" }} />
        </div>

        {/* Name */}
        <h1
          className="text-center text-5xl mb-8"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#c2185b",
            fontWeight: 400,
            letterSpacing: "0.02em",
            animation: "fadeUp 0.7s ease 0.3s both",
          }}
        >
          Divine
        </h1>

        {/* Body */}
        <div className="text-center space-y-5 " style={{ animation: "fadeUp 0.7s ease 0.5s both" }}>
          <p
            className="text-lg leading-relaxed"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#6d3548",
              fontWeight: 500,
            }}
          >
            These past few weeks have been a blast. You make me laugh, you make me feel
            safe —{" "}
            <span style={{ color: "#c2185b", fontStyle: "italic", fontWeight: 400 }}>seen</span>{" "}
            — and being with you feels so natural it almost scares me how right it feels.
          </p>

          <p
            className="text-lg leading-relaxed"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#6d3548",
              fontWeight: 300,
            }}
          >
            Getting to know you, spending time with you — it's been a genuine{" "}
            <span style={{ color: "#c2185b", fontStyle: "italic", fontWeight: 400 }}>privilege.</span>{" "}
            And I don't say that lightly.
          </p>
        </div>

        {/* Divider */}
        <div className="flex justify-center my-8">
          <div className="h-px w-16" style={{ background: "linear-gradient(90deg, transparent, rgba(194,24,91,0.2), transparent)" }} />
        </div>

        {/* Question */}
        <p
          className="text-center text-2xl font-bold mb-10"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#c2185b",
            animation: "fadeUp 0.7s ease 0.7s both",
            letterSpacing: "0.01em",
          }}
        >
          Will you be my girlfriend? 💖
        </p>

        {/* Buttons */}
        <div className="relative flex justify-center gap-4" style={{ animation: "fadeUp 0.7s ease 0.9s both" }}>
          <button
            onClick={() => setAnswered(true)}
            className="yes-btn text-white font-semibold px-8 py-3 rounded-full z-10"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, letterSpacing: "0.05em" }}
          >
            Yes! 🌷
          </button>

          <div className="relative">
            <button
              onMouseEnter={moveNo}
              onTouchStart={moveNo}
              onClick={(e) => { e.preventDefault(); moveNo(); }}
              className="no-btn font-semibold px-8 py-3 rounded-full"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 18,
                letterSpacing: "0.05em",
                transform: `translate(${noPos.x}px, ${noPos.y}px) scale(${noScale})`,
                transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              No 🙈
            </button>
          </div>
        </div>

        {/* Bottom tulip ornament */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <TulipSVG size={22} height={36} opacity={0.5} color="blush" />
          <span style={{ color: "rgba(194,24,91,0.35)", fontSize: 18 }}>💞</span>
          <TulipSVG size={22} height={36} opacity={0.5} color="blush" />
        </div>
      </div>
    </div>
  );
}