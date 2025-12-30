"use client";

import { QuestionLayout } from "@/components/QuestionLayout";
import { QuestionPhoto } from "@/components/QuestionPhoto";

export default function Quiz2() {
  return (
    <QuestionLayout questionNumber={2} totalQuestions={5}>
      <QuestionPhoto
        question="Où avons-nous pris cette photo ensemble ?"
        imageUrl="/placeholder-photo.svg"
        imageAlt="Photo de nous deux"
        options={[
          { id: "1", text: "Paris 🗼" },
          { id: "2", text: "Lyon 🏛️" },
          {
            id: "3",
            text: "Notre premier voyage ensemble ✈️",
            isCorrect: true,
          },
          { id: "4", text: "Un restaurant romantique 🍷" },
        ]}
        nextUrl="/quiz/3"
        explanation="C'était notre premier voyage ensemble ! Un moment inoubliable 💫"
      />
    </QuestionLayout>
  );
}
