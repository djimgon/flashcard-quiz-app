import { useState } from "react";

interface FlashCard {
  questionText: string;
  questionAnswer: string;
}


function App() {
  const [currentCards, setCurrentCards] = useState<FlashCard[]>([
    {
      questionText: "Appointment",
      questionAnswer: "Встреча"
    },
    {
      questionText: "Opportunity",
      questionAnswer: "Возможность"
    },
    {
      questionText: "Experience",
      questionAnswer: "Опыт"
    }
  ]);

  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const currentCard = currentCards[currentCards.length - 1];

  return (
      <main>
        <h1>Flashcard Quiz App</h1>

        <div
            id="flashcard"
            className={isFlipped ? "flipped" : ""}
            onClick={() => setIsFlipped(!isFlipped)}
        >
          {isFlipped ? currentCard.questionAnswer : currentCard.questionText}
        </div>
      </main>
  );
}

export default App;