'use client'

import { QuestionLayout } from '@/components/QuestionLayout'
import { QuestionMultipleChoice } from '@/components/QuestionMultipleChoice'

export default function Quiz5() {
  return (
    <QuestionLayout questionNumber={5} totalQuestions={5}>
      <QuestionMultipleChoice
        question="Quelle est la chose que j'aime le plus faire avec toi ?"
        options={[
          { id: '1', text: 'Voyager ensemble ✈️' },
          { id: '2', text: 'Passer des soirées cocooning 🛋️' },
          { id: '3', text: 'Rire et partager des moments simples 😄', isCorrect: true },
          { id: '4', text: 'Essayer de nouveaux restaurants 🍽️' },
        ]}
        nextUrl="/finale"
        explanation="Tout simplement être avec toi, rire et partager des moments ensemble. C'est ce qui me rend le plus heureux ! 💖"
      />
    </QuestionLayout>
  )
}

