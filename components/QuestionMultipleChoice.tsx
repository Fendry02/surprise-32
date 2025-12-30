'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Option {
  id: string
  text: string
  isCorrect?: boolean
}

interface QuestionMultipleChoiceProps {
  question: string
  options: Option[]
  nextUrl: string
  explanation?: string
}

export const QuestionMultipleChoice = ({
  question,
  options,
  nextUrl,
  explanation,
}: QuestionMultipleChoiceProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const router = useRouter()

  const handleSelect = (optionId: string) => {
    if (showResult) return
    setSelectedOption(optionId)
    setShowResult(true)
  }

  const handleNext = () => {
    router.push(nextUrl)
  }

  return (
    <div className="space-y-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 font-playfair">
        {question}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option) => {
          const isSelected = selectedOption === option.id
          const isCorrect = option.isCorrect
          const showCorrect = showResult && isCorrect
          const showIncorrect = showResult && isSelected && !isCorrect

          return (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={showResult}
              className={`
                btn btn-lg text-left h-auto p-6 transition-all duration-300
                ${isSelected && !showResult ? 'btn-primary scale-105' : 'btn-outline'}
                ${showCorrect ? 'btn-success animate-pulse' : ''}
                ${showIncorrect ? 'btn-error' : ''}
                ${!showResult ? 'hover:scale-105 hover:shadow-lg' : ''}
              `}
            >
              <span className="text-lg">{option.text}</span>
              {showCorrect && <span className="ml-2">✓</span>}
              {showIncorrect && <span className="ml-2">✗</span>}
            </button>
          )
        })}
      </div>

      {showResult && (
        <div className="animate-fade-in mt-6">
          {explanation && (
            <div className="alert alert-info mb-4">
              <span>{explanation}</span>
            </div>
          )}
          <button
            onClick={handleNext}
            className="btn btn-primary btn-block btn-lg mt-4"
          >
            Question suivante →
          </button>
        </div>
      )}
    </div>
  )
}

