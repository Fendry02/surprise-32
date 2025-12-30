"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const router = useRouter();

  const handleStart = () => {
    setIsReady(true);
    setTimeout(() => {
      router.push("/quiz/1");
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-50 to-pink-50 p-4">
      <div
        className={`text-center transition-all duration-500 ${
          isReady ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent font-playfair leading-normal pt-4 pb-2 overflow-visible">
            Joyeux anniversaire mon Amour
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 mb-8 font-playfair animate-slide-in">
            Voici un site pour ton trente-deuxième anniversaire
          </p>
          <p className="text-xl md:text-2xl text-gray-600 mb-6 animate-fade-in">
            Pour obtenir ta petite surprise, tu vas devoir répondre à quelques
            questions
          </p>
          <p className="text-lg md:text-xl text-gray-500 mb-12 animate-fade-in">
            Prêt à jouer ?
          </p>
          <button
            onClick={handleStart}
            className="text-2xl md:text-3xl font-bold px-12 py-6 md:px-16 md:py-8 rounded-full shadow-2xl hover:shadow-[0_0_50px_rgba(255,107,157,0.8)] transform hover:scale-110 transition-all duration-300 animate-bounce-gentle bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 border-none text-white hover:from-pink-600 hover:via-purple-600 hover:to-pink-600 min-w-[280px] md:min-w-[350px] ring-4 ring-pink-300 ring-opacity-50 hover:ring-opacity-100"
          >
            Commencer l'aventure ✨
          </button>
        </div>
      </div>
    </div>
  );
}
