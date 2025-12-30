"use client";

import { QuestionLayout } from "@/components/QuestionLayout";
import { QuestionPhoto } from "@/components/QuestionPhoto";

export default function Quiz1() {
  return (
    <QuestionLayout questionNumber={1} totalQuestions={5}>
      <QuestionPhoto
        question="Où avons-nous pris cette photo ensemble ?"
        imageUrl="/photo-1.jpeg"
        imageAlt="Photo au château d'Ambroise"
        options={[
          { id: "1", text: "Chambord 🏰" },
          { id: "2", text: "Saint-Malo 🌊" },
          { id: "3", text: "Le Touquet 🏖️" },
          { id: "4", text: "Ambroise ⚔️", isCorrect: true },
        ]}
        nextUrl="/quiz/2"
        explanation="C'était au château d'Ambroise !"
      />
    </QuestionLayout>
  );
}
