'use client'

import { QuestionLayout } from '@/components/QuestionLayout'
import { QuestionMultipleChoice } from '@/components/QuestionMultipleChoice'

export default function Quiz3() {
  return (
    <QuestionLayout questionNumber={3} totalQuestions={5}>
      <QuestionMultipleChoice
        question="Quel est mon plat préféré que tu prépares ?"
        options={[
          { id: '1', text: 'Les pâtes carbonara 🍝' },
          { id: '2', text: 'Le risotto aux champignons 🍄', isCorrect: true },
          { id: '3', text: 'La salade César 🥗' },
          { id: '4', text: 'Les sushis 🍣' },
        ]}
        nextUrl="/quiz/4"
        explanation="Ton risotto aux champignons est absolument délicieux ! C'est mon plat préféré que tu cuisines 🍄✨"
      />
    </QuestionLayout>
  )
}

