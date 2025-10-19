import React, {useEffect, useState} from "react";
import Card from "./Card.jsx";
import "./Deck.css";

const API_BASE_URL = "https://deckofcardsapi.com/api/deck";

function Deck() {
    const [deck, setDeck] = useState(null); // State to hold deck info
    const [cards, setCards] = useState([]); // State to hold drawn cards
    const [isShuffling, setIsShuffling] = useState(false); // State to indicate shuffling

    useEffect(() => {
        async function fetchDeck() {
            const response = await fetch(`${API_BASE_URL}/new/shuffle/`);
            const data = await response.json();
            setDeck(data);
        }
        fetchDeck();
    }, []); // useEffect to fetch new deck on mount

    async function drawCard() {
        try {
            const response = await fetch(`${API_BASE_URL}/${deck.deck_id}/draw/?count=1`);
            const data = await response.json(); // Draw one card

            if (data.remaining === 0) throw new Error("No cards remaining!"); // Handle no cards left

            const card = data.cards[0]; // Get the drawn card

            setCards(cards => [ // function form to access latest state
                ...cards, // spread operator to keep existing cards
                {
                    id: card.code,
                    name: `${card.value} of ${card.suit}`,
                    image: card.image,
                },
            ]); // Add drawn card to state
        } catch (error) {
            alert(error); // Alert on error ('No cards remaining!')
        }
    }

    async function shuffleDeck() { // async function to shuffle deck
        setIsShuffling(true); // Indicate shuffling in progress
        try {
            const response = await fetch(`${API_BASE_URL}/${deck.deck_id}/shuffle/`); // Shuffle API call
            const data = await response.json(); // Parse JSON response
            setCards([]); // Reset cards array
        } catch (error) {
            alert("Error shuffling the deck!"); // Alert on error
        } finally {
            setIsShuffling(false);
        }
    }

    function renderDrawButton() { // Render draw button
        if (!deck) return null; // If deck not loaded yet, return null

        return (
            <button
                className="deck-draw-button"
                onClick={drawCard}
                disabled={isShuffling || deck.remaining === 0} // Disable if shuffling or no cards left
            >
                {deck.remaining === 0 ? "No Cards Remaining" : "Draw Card"}
            </button>
        );
    }

    function renderShuffleButton() { // Render shuffle button
        if (!deck) return null; // If deck not loaded yet, return null
        return (
            <button
                className="deck-shuffle-button"
                onClick={shuffleDeck}
                disabled={isShuffling} // Disable if shuffling
            >
                {isShuffling ? "Shuffling..." : "Shuffle Deck"}
            </button>
        );
    }

    return (
        <main className="deck-container">
            <div className="deck-button-area">
                {renderDrawButton()}
                {renderShuffleButton()}
            </div>
            <div className="deck-card-area">
                {cards.map(card => (
                    <Card key={card.id} name={card.name} image={card.image} />
                ))}
            </div>
        </main>
    );
}

export default Deck;
