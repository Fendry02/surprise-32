"use client";

import { QuestionLayout } from "@/components/QuestionLayout";
import { QuestionPhoto } from "@/components/QuestionPhoto";

export default function Quiz3() {
  return (
    <QuestionLayout questionNumber={3} totalQuestions={5}>
      <QuestionPhoto
        question="Quand a été prise cette photo en rando au lac d'Annecy ?"
        imageUrl="/photo-3.jpg"
        imageAlt="Photo en randonnée au lac d'Annecy"
        options={[
          { id: "1", text: "Mai 2022 🌸" },
          { id: "2", text: "Juin 2020 ☀️" },
          { id: "3", text: "Septembre 2021 🍂" },
          {
            id: "4",
            text: "Aout 2019 🌻",
            isCorrect: true,
          },
        ]}
        nextUrl="/quiz/4"
        explanation="C'était en Aout 2019 !"
      />
    </QuestionLayout>
  );
}
