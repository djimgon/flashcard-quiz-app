interface FlashCard {
  questionText: string;
  questionAnswer: string;
}

const currentCards: FlashCard[] = [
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
];

function App() {
  const currentCard = currentCards[currentCards.length - 1];

  return (
      <main>
        <h1>Flashcard Quiz App</h1>

        <div id="flashcard">
          {currentCard.questionText}
        </div>
      </main>
  );
}

export default App;