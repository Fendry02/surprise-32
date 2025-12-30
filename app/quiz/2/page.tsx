"use client";

import { QuestionLayout } from "@/components/QuestionLayout";
import { QuestionPhoto } from "@/components/QuestionPhoto";

export default function Quiz2() {
  return (
    <QuestionLayout questionNumber={2} totalQuestions={5}>
      <QuestionPhoto
        question="Pour quelle occasion a été prise cette photo ?"
        imageUrl="/photo-2.jpg"
        imageAlt="Photo de nous deux"
        options={[
          { id: "1", text: "Lille braderie 🛍️" },
          { id: "2", text: "Lyon fête des lumières 💡", isCorrect: true },
          { id: "3", text: "Paris fête de la musique 🎵" },
          {
            id: "4",
            text: "Fête du bouffon St Quentin 🎭",
          },
        ]}
        nextUrl="/quiz/3"
        explanation="C'était la fête des lumières à Lyon !"
      />
    </QuestionLayout>
  );
}
