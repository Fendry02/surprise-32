"use client";

import { QuestionLayout } from "@/components/QuestionLayout";
import { QuestionPhoto } from "@/components/QuestionPhoto";

export default function Quiz5() {
  return (
    <QuestionLayout questionNumber={5} totalQuestions={5}>
      <QuestionPhoto
        question="Où avons-nous pris cette photo ?"
        imageUrl="/photo-5.jpg"
        imageAlt="Photo mémorable"
        options={[
          { id: "1", text: "Saint-Quentin 🎯" },
          { id: "2", text: "Berson 🌾" },
          { id: "3", text: "Amiens ⛪" },
          {
            id: "4",
            text: "Gricourt 🎪",
            isCorrect: true,
          },
        ]}
        nextUrl="/finale"
        explanation="C'était à Gricourt !"
      />
    </QuestionLayout>
  );
}
