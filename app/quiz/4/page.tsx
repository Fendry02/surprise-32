"use client";

import { QuestionLayout } from "@/components/QuestionLayout";
import { QuestionPhoto } from "@/components/QuestionPhoto";

export default function Quiz4() {
  return (
    <QuestionLayout questionNumber={4} totalQuestions={5}>
      <QuestionPhoto
        question="Devine où nous étions lors de cette soirée mémorable ?"
        imageUrl="/placeholder-photo2.svg"
        imageAlt="Soirée mémorable"
        options={[
          { id: "1", text: "Un concert 🎵" },
          {
            id: "2",
            text: "Notre premier anniversaire ensemble 🎂",
            isCorrect: true,
          },
          { id: "3", text: "Un mariage 💒" },
          { id: "4", text: "Un restaurant étoilé ⭐" },
        ]}
        nextUrl="/quiz/5"
        explanation="C'était notre premier anniversaire ensemble ! Une soirée magique remplie d'amour et de rires 💕"
      />
    </QuestionLayout>
  );
}
