'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RevengePage() {
  const [animationDone, setAnimationDone] = useState(false);
  const [muted, setMuted] = useState(false);
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationDone(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 space-y-8 relative">
      <h1 className="text-4xl font-bold mb-4"> Sweet Revenge </h1>

      {/* Phone container centered */}
      <div
        className={`relative rounded-3xl w-56 h-98 p-4 flex flex-col items-center shadow-xl transition-colors duration-700 bg-gray-900`}
      >
        {/* Speaker notch */}
        <div
          className={`rounded-full w-20 h-2 mb-4 transition-colors duration-700 ${
            animationDone ? 'bg-gray-300' : 'bg-gray-700'
          }`}
        ></div>

        {/* Screen */}
        <div
          className={`rounded-xl flex flex-col items-center justify-center flex-grow w-full relative overflow-hidden transition-colors duration-700 ${
            animationDone ? 'bg-white' : 'bg-black'
          }`}
        >
          <PixelPerson animate={!animationDone} muted={muted} />

          <p
            className={`mt-4 text-sm font-mono ${
              animationDone ? 'text-gray-800' : 'text-green-400'
            }`}
          >
            {animationDone ? 'In Call' : 'Calling...'}
          </p>

          {/* Buttons appear after animation */}
          {animationDone && (
            <div className="mt-6 flex space-x-4">
              <button
                onClick={() => setMuted(!muted)}
                className={`px-4 py-2 rounded-md shadow-md transition ${
                  muted
                    ? 'bg-gray-400 text-gray-800 hover:bg-gray-500'
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                {muted ? 'Unmute' : 'Mute'}
              </button>

              <button
                onClick={() => {alert('You Took your Revenge')
                    router.push('/')

                }}
                className="px-4 py-2 rounded-md shadow-md bg-red-800 text-white hover:bg-red-900 transition"
              >
                End Call
              </button>
            </div>
          )}
        </div>

        {/* Speech bubble popup inside phone container */}
        {animationDone && (
          <div
            className="absolute top-10 right-[-350px] max-w-xs bg-white text-black border-4 border-black rounded-lg p-4 font-comic shadow-lg animate-slideIn"
            style={{ fontFamily: "'Comic Sans MS', cursive, sans-serif" }}
          >
            Ohhhh how does it feel to be talking to a funny person
            <span className="absolute -left-6 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-black"></span>
            <span className="absolute -left-5 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-6 border-t-transparent border-b-6 border-b-transparent border-l-6 border-l-white"></span>
          </div>
        )}
      </div>

      <Link
        href="/"
        className="bg-red-600 text-white px-5 py-2 rounded-md shadow-md hover:bg-red-700 transition"
      >
        Go Back
      </Link>

      {/* Extra Tailwind animation styles */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.7s ease forwards;
        }
      `}</style>
    </div>
  );
}

function PixelPerson({
  animate,
  muted,
}: {
  animate: boolean;
  muted: boolean;
}) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!animate) return;

    const interval = setInterval(() => {
      setFrame((f) => (f + 1) % 20);
    }, 200);

    return () => clearInterval(interval);
  }, [animate]);

  const eyeColor = frame >= 8 && frame <= 10 ? '#f9844a' : '#000000';
  const mouthColor = frame >= 5 && frame <= 7 ? '#d62828' : '#f9844a';
  const finalMouthColor = muted ? '#555555' : mouthColor;

  const basePixels = [
    ['transparent', 'transparent', '#f9c74f', '#f9c74f', '#f9c74f', '#f9c74f', 'transparent', 'transparent'],
    ['transparent', '#f9c74f', '#f9c74f', '#f9c74f', '#f9c74f', '#f9c74f', '#f9c74f', 'transparent'],
    ['#f9c74f', '#f9c74f', '#f9844a', '#f9844a', '#f9844a', '#f9844a', '#f9c74f', '#f9c74f'],
    ['#f9c74f', '#f9844a', 'eye', 'f9844a', 'f9844a', 'eye', '#f9c74f', '#f9c74f'],
    ['#f9844a', '#f9844a', '#f9844a', '#f9844a', '#f9844a', '#f9844a', '#f9844a', '#f9844a'],
    ['transparent', '#90be6d', '#90be6d', 'transparent', 'transparent', '#90be6d', '#90be6d', 'transparent'],
    ['transparent', '#90be6d', '#90be6d', 'transparent', 'transparent', '#90be6d', '#90be6d', 'transparent'],
    ['transparent', 'transparent', 'mouth', 'mouth', 'mouth', 'mouth', 'transparent', 'transparent'],
  ];

  function getPixelColor(pixel: string) {
    if (pixel === 'eye') return eyeColor;
    if (pixel === 'mouth') return finalMouthColor;
    return pixel;
  }

  return (
    <div className="grid grid-cols-8 grid-rows-8 gap-[2px]">
      {basePixels.flatMap((row, rowIndex) =>
        row.map((color, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            style={{ backgroundColor: getPixelColor(color) }}
            className="w-4 h-4"
          />
        ))
      )}
    </div>
  );
}
