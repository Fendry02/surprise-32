"use client";

import { useState, useEffect } from "react";

export default function Finale() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowContent(true), 500);
    return () => {
      clearTimeout(timer1);
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-100 to-pink-100 p-4">
      <div className="text-center max-w-4xl w-full">
        {showContent && (
          <div className="animate-fade-in space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent font-playfair">
              🎉 Félicitations ! 🎉
            </h1>

            <p className="text-2xl md:text-3xl text-gray-700 mb-8 animate-slide-in">
              Tu as réussi toutes les questions !
            </p>

            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8 animate-fade-in">
              <p className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
                Chaque question était un petit rappel de nos moments ensemble,
                de notre histoire qui continue de s&apos;écrire chaque jour.
              </p>

              <p className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
                Aujourd&apos;hui, pour ton trente-deuxième anniversaire, je
                voulais te faire une petite surprise...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
