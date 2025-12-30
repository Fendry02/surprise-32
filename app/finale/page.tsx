'use client'

import { useState, useEffect } from 'react'

export default function Finale() {
  const [showContent, setShowContent] = useState(false)
  const [showRing, setShowRing] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setShowContent(true), 500)
    const timer2 = setTimeout(() => setShowRing(true), 2000)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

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
                de notre histoire qui continue de s'écrire chaque jour.
              </p>
              
              <p className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
                Aujourd'hui, pour ton trente-deuxième anniversaire,
                je voulais te faire une surprise spéciale...
              </p>
            </div>

            {showRing && (
              <div className="animate-fade-in space-y-6">
                <div className="text-8xl mb-6 animate-bounce-gentle">
                  💍
                </div>
                
                <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 animate-pulse-glow">
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 font-playfair">
                    Veux-tu accepter cette bague ?
                  </h2>
                  
                  <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
                    C'est un symbole de mon amour pour toi,
                    de tous les moments que nous avons partagés,
                    et de tous ceux qui nous attendent encore.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={() => alert('Je suis tellement heureux ! Je t\'aime ! 💕')}
                      className="btn btn-success btn-lg text-xl px-8 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    >
                      Oui, avec plaisir ! 💖
                    </button>
                    <button
                      onClick={() => alert('Prends ton temps, mon amour 💕')}
                      className="btn btn-outline btn-lg text-xl px-8 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    >
                      Je réfléchis... 🤔
                    </button>
                  </div>
                </div>

                <p className="text-lg text-gray-600 mt-8 animate-fade-in">
                  Je t'aime plus que tout au monde ❤️
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

