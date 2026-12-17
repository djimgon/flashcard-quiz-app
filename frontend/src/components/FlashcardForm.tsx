import { useState, type SubmitEvent } from "react";

import type { FlashCard } from "../types/flashcard";
import { InvalidUserInputError } from "../errors/InvalidUserInputError";

interface FlashcardFormProps {
    onAdd: (card: FlashCard) => void;
}

function FlashcardForm({ onAdd }: FlashcardFormProps) {
    const [questionText, setQuestionText] = useState("");
    const [questionAnswer, setQuestionAnswer] = useState("");
    const [error, setError] = useState("");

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

            onAdd(newCard);

            setQuestionText("");
            setQuestionAnswer("");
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
    );
}

export default FlashcardForm;