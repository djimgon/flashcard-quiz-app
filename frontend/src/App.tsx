import {useState} from "react";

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

    function handleDelete() {
        setCurrentCards(currentCards.slice(0, -1));
        setIsFlipped(false);
    }

    return (
        <main>
            <h1>Flashcard Quiz App</h1>

            <div
                id="flashcard"
                className={isFlipped ? "flipped" : ""}
                onClick={() => {
                    if (currentCard) {
                        setIsFlipped(!isFlipped);
                    }
                }}
            >
                {currentCard
                    ? (isFlipped ? currentCard.questionAnswer : currentCard.questionText)
                    : "No flashcards available"
                }
            </div>
            <button
                id="delete-btn"
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={currentCards.length === 0}
            >
                Delete Card
            </button>
        </main>
    );
}

export default App;