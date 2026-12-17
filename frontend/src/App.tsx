import { useState } from "react";

import type { FlashCard } from "./types/flashcard";
import { initialCards } from "./data/initialCards";
import FlashcardView from "./components/FlashcardView";
import FlashcardForm from "./components/FlashcardForm";

function App() {
    const [currentCards, setCurrentCards] = useState<FlashCard[]>(initialCards);
    const [isFlipped, setIsFlipped] = useState(false);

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

    function handleAdd(card: FlashCard) {
        setCurrentCards(previous => [...previous, card]);
        setIsFlipped(false);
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

            <FlashcardForm onAdd={handleAdd} />
        </main>
    );
}

export default App;