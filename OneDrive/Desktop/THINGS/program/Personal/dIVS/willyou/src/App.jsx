import React, { useState } from "react";

function ProposalCard() {
  const [answered, setAnswered] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noScale, setNoScale] = useState(1);

  const moveNoButton = () => {
    const maxX = 150;
    const maxY = 150;
    
    const randomX = Math.floor(Math.random() * (maxX * 2)) - maxX;
    const randomY = Math.floor(Math.random() * (maxY * 2)) - maxY;
    
    setNoPosition({ x: randomX, y: randomY });
    
    // Keep shrinking - no minimum limit
    setNoScale(prevScale => prevScale * 0.7); // Shrinks to 70% each time
  };

  const handleYes = () => {
    setAnswered(true);
  };

  if (answered) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-pink-200 to-rose-200 p-6">
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-2xl max-w-lg w-full p-8 border border-pink-200 text-center">
          <div className="text-6xl mb-6">💗</div>
          
          <h1 className="text-3xl font-extrabold text-rose-500 mb-6">
            You just made me the happiest person in the world
          </h1>
          
          <p className="text-gray-700 text-lg leading-relaxed mb-5">
            I promise to make you feel as special as you make me feel every single day.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Thank you for choosing me, Divine. 💖
          </p>

          <div className="text-4xl">🌷💞🌷</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-pink-200 to-rose-200 p-6 overflow-hidden">
      <div className="relative bg-white/90 backdrop-blur rounded-3xl shadow-2xl max-w-lg w-full p-8 border border-pink-200 text-center">
        
        {/* Flowers */}
        <div className="text-4xl mb-4">🌷🌷💗🌷🌷</div>

        <h1 className="text-3xl font-extrabold text-rose-500 mb-6">
          Hi, Divine
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-5">
          These past few weeks with you have been the happiest I've felt in a long time. You make me laugh, you make me feel safe, and being with you feels right.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-5">
          Getting to know you and spending time with you has been a 
          <span className="font-semibold text-rose-500"> privilege</span>, and I don't take that lightly. You've become someone truly special to me.
        </p>

        <div className="text-2xl font-bold text-pink-600 mb-6">
          Will you be my girlfriend? 💖
        </div>

        {/* Buttons Container */}
        <div className="flex justify-center gap-4 mb-4">
          
          {/* YES */}
          <button 
            onClick={handleYes}
            className="bg-pink-400 hover:bg-pink-500 active:bg-pink-600 text-white font-semibold px-8 py-3 rounded-xl transition duration-200 shadow-lg z-20"
          >
            Yes! 🌷
          </button>

          {/* NO (keeps shrinking forever - never removed) */}
          <div className="relative">
            <button
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              onClick={(e) => {
                e.preventDefault();
                moveNoButton();
              }}
              style={{
                transform: `translate(${noPosition.x}px, ${noPosition.y}px) scale(${noScale})`,
                transition: 'transform 0.3s ease-out'
              }}
              className="border-2 border-pink-300 bg-white text-pink-500 font-semibold px-8 py-3 rounded-xl shadow-lg"
            >
              No 🙈
            </button>
          </div>

        </div>

        {/* Hearts */}
        <div className="mt-8 text-3xl">💗 💞 💗</div>

      </div>
    </div>
  );
}

export default ProposalCard;