import { useState, type SubmitEvent } from "react";

interface FlashCard {
    questionText: string;
    questionAnswer: string;
}

class InvalidUserInputError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "InvalidUserInputError";
    }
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

    const [questionText, setQuestionText] = useState<string>("");
    const [questionAnswer, setQuestionAnswer] = useState<string>("");

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            if (!questionText.trim() || !questionAnswer.trim()) {
                throw new InvalidUserInputError(
                    "Please enter both a word and its translation."
                );
            }

            const newCard: FlashCard = {
                questionText: questionText.trim(),
                questionAnswer: questionAnswer.trim()
            };

            setCurrentCards([...currentCards, newCard]);

            setQuestionText("");
            setQuestionAnswer("");
            setIsFlipped(false);
            setError("");

        } catch (err) {
            if (err instanceof InvalidUserInputError) {
                setError(err.message);
            } else {
                throw err;
            }
        }
    }

    const [error, setError] = useState<string>("");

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

            <form id="entry-form" onSubmit={handleSubmit}>
                <h2>Add New Flashcard</h2>

                <div className="form-group">
                    <label htmlFor="front-text">English Word</label>

                    <textarea
                        id="front-text"
                        placeholder="Enter an English word"
                        rows={2}
                        value={questionText}
                        onChange={(e) => setQuestionText(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="back-text">Translation</label>

                    <textarea
                        id="back-text"
                        placeholder="Enter a translation"
                        rows={2}
                        value={questionAnswer}
                        onChange={(e) => setQuestionAnswer(e.target.value)}
                    />
                </div>

                {error && (
                    <p className="form-error" role="alert">
                        {error}
                    </p>
                )}

                <button type="submit" className="btn btn-primary">
                    Add Flashcard
                </button>
            </form>
        </main>
    );
}

export default App;