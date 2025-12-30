'use client'

import { ReactNode } from 'react'

interface QuestionLayoutProps {
  children: ReactNode
  questionNumber: number
  totalQuestions: number
}

export const QuestionLayout = ({ children, questionNumber, totalQuestions }: QuestionLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-purple-50 to-pink-50 p-4">
      <div className="w-full max-w-4xl">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {questionNumber} sur {totalQuestions}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round((questionNumber / totalQuestions) * 100)}%
            </span>
          </div>
          <progress
            className="progress progress-primary w-full h-3"
            value={questionNumber}
            max={totalQuestions}
          ></progress>
        </div>

        {/* Question content */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 animate-fade-in">
          {children}
        </div>
      </div>
    </div>
  )
}

