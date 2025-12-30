'use client'

import { QuestionLayout } from '@/components/QuestionLayout'
import { QuestionMultipleChoice } from '@/components/QuestionMultipleChoice'

export default function Quiz1() {
  return (
    <QuestionLayout questionNumber={1} totalQuestions={5}>
      <QuestionMultipleChoice
        question="Quand nous nous sommes rencontrés pour la première fois, quelle était la première chose que tu as remarquée chez moi ?"
        options={[
          { id: '1', text: 'Mon sourire 😊', isCorrect: true },
          { id: '2', text: 'Mes yeux 👀' },
          { id: '3', text: 'Ma façon de parler 🗣️' },
          { id: '4', text: 'Mon style vestimentaire 👔' },
        ]}
        nextUrl="/quiz/2"
        explanation="Tu m'as dit que c'était mon sourire qui t'avait tout de suite attiré ! 💕"
      />
    </QuestionLayout>
  )
}

