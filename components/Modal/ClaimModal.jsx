import { useState, useEffect } from "react";

export default function ClaimSuccessModal({ isOpen, onClose, points = 5 }) {
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    if (isOpen) {
      const particles = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.3,
        duration: 1.8 + Math.random(),
        color: ["#A855F7", "#EC4899", "#F59E0B", "#10B981"][
          Math.floor(Math.random() * 4)
        ],
      }));
      setConfetti(particles);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-sm px-8 py-10 text-center overflow-hidden animate-scaleIn">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        {/* Confetti INSIDE modal */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {confetti.map((p) => (
            <span
              key={p.id}
              className="absolute w-2 h-2 rounded-full animate-confetti"
              style={{
                left: `${p.left}%`,
                backgroundColor: p.color,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
              }}
            />
          ))}
        </div>

        {/* Success icon */}
        <div className="flex justify-center mb-5">
          <div className="w-24 h-24 rounded-full border-4 border-green-500 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-2 text-purple-600">
          Level Up! 🎉
        </h2>

        {/* Points */}
        <div className="text-4xl font-bold text-purple-500 mb-3">
          +{points} Points
        </div>

        <div className="flex justify-center gap-2 text-xl mb-4">
          ✨ 💎 🎯
        </div>

        {/* Message */}
        <p className="text-gray-600 text-sm leading-relaxed">
          You've claimed your daily points!
          <br />
          Come back tomorrow for more!
        </p>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes confettiFall {
          0% {
            top: -10%;
            opacity: 1;
          }
          100% {
            top: 110%;
            opacity: 0;
          }
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }

        .animate-confetti {
          animation: confettiFall linear forwards;
        }
      `}</style>
    </div>
  );
}
