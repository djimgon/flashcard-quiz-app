import { useState, type SubmitEvent } from "react";

import type { FlashCard } from "./types/flashcard";
import { initialCards } from "./data/initialCards";
import { InvalidUserInputError } from "./errors/InvalidUserInputError";
import FlashcardView from "./components/FlashcardView";

function App() {
    const [currentCards, setCurrentCards] = useState<FlashCard[]>(initialCards);
    const [isFlipped, setIsFlipped] = useState(false);
    const [questionText, setQuestionText] = useState("");
    const [questionAnswer, setQuestionAnswer] = useState("");
    const [error, setError] = useState("");

    const currentCard = currentCards[currentCards.length - 1];

    function handleFlip() {
        if (currentCard) {
            setIsFlipped(previous => !previous);
        }
    }

    function handleDelete() {
        setCurrentCards(previous => previous.slice(0, -1));
        setIsFlipped(false);
    }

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

            setCurrentCards(previous => [...previous, newCard]);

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

    return (
        <main>
            <h1>Flashcard Quiz App</h1>

            <FlashcardView
                card={currentCard}
                isFlipped={isFlipped}
                onFlip={handleFlip}
                onDelete={handleDelete}
            />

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