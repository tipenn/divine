import React, { useState } from "react";

function ProposalCard() {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * 200) - 120; // left/right
    const randomY = Math.floor(Math.random() * 200) - 120; // up/down

    setNoPosition({ x: randomX, y: randomY });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-pink-200 to-rose-200 p-6 overflow-hidden">
      <div className="relative bg-white/90 backdrop-blur rounded-3xl shadow-2xl max-w-lg w-full p-8 border border-pink-200 text-center">
        
        {/* Flowers */}
        <div className="text-4xl mb-4">🌷🌷💗🌷🌷</div>

        <h1 className="text-3xl font-extrabold text-rose-500 mb-6">
          Divine
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-5">
          These past few weeks with you have been the happiest I’ve felt in a long
          time. You make me laugh, you make me feel safe, and being with you truly
          feels right.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-5">
          I don’t want to pressure you in any way. Getting to know you and spending
          time with you has been a
          <span className="font-semibold text-rose-500"> privilege</span>, and I
          don’t take that lightly.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          If you’re comfortable, I would love to take this next step with you.
        </p>

        <div className="text-2xl font-bold text-pink-600 mb-6">
          Will you be my girlfriend? 💖
        </div>

        {/* Buttons */}
        <div className="relative flex justify-center gap-6 h-16">
          
          {/* YES */}
          <button className="bg-pink-400 hover:bg-pink-500 text-white font-semibold px-6 py-3 rounded-xl transition duration-200 z-10">
            Yes 🌷
          </button>

          {/* NO (runs away) */}
          <button
            onTouchStart={moveNoButton}
            onClick={moveNoButton}
            style={{
              transform: `translate(${noPosition.x}px, ${noPosition.y}px)`
            }}
            className="border-2 border-pink-300 text-pink-500 font-semibold px-6 py-3 rounded-xl transition-transform duration-200"
          >
            No 🙈
          </button>

        </div>

        {/* Hearts */}
        <div className="mt-8 text-3xl">💗 💞 💗</div>

      </div>
    </div>
  );
}

export default ProposalCard;
