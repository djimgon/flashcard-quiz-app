import type { FlashCard } from "../types/flashcard";

interface FlashcardViewProps {
    card: FlashCard | undefined;
    isFlipped: boolean;
    onFlip: () => void;
    onDelete: () => void;
}

function FlashcardView({
                           card,
                           isFlipped,
                           onFlip,
                           onDelete
                       }: FlashcardViewProps) {
    return (
        <>
            <div
                id="flashcard"
                className={isFlipped ? "flipped" : ""}
                onClick={onFlip}
            >
                {card
                    ? (isFlipped ? card.questionAnswer : card.questionText)
                    : "No flashcards available"
                }
            </div>

            <button
                id="delete-btn"
                className="btn btn-danger"
                onClick={onDelete}
                disabled={!card}
            >
                Delete Card
            </button>
        </>
    );
}

export default FlashcardView;