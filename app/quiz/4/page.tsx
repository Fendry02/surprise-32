"use client";

import { QuestionLayout } from "@/components/QuestionLayout";
import { QuestionPhoto } from "@/components/QuestionPhoto";

export default function Quiz4() {
  return (
    <QuestionLayout questionNumber={4} totalQuestions={5}>
      <QuestionPhoto
        question="Déjà à l'époque nous étions sponsorisés par Ikea, mais pour quel appartement revenions-nous d'Ikea ?"
        imageUrl="/photo-4.jpg"
        imageAlt="Photo après Ikea"
        options={[
          { id: "1", text: "Levallois 🗝️", isCorrect: true },
          { id: "2", text: "Paris 🗼" },
          { id: "3", text: "Lyon-1 🏛️" },
          { id: "4", text: "Lyon-2 🏗️" },
        ]}
        nextUrl="/quiz/5"
        explanation="C'était pour l'appartement de Levallois ! Nos débuts sponsorisés par Ikea 😄"
      />
    </QuestionLayout>
  );
}
