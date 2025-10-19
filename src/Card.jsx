import React, { useState } from "react";
import "./Card.css";

function Card({ name, image }) {
    const [{ angle, xPos, yPos }] = useState({ // useState to generate random position/angle once
        angle: Math.random() * 90 - 45,
        xPos: Math.random() * 40 - 20,
        yPos: Math.random() * 40 - 20,
    });

    const transform = `translate(${xPos}px, ${yPos}px) rotate(${angle}deg)`; // CSS transform string

    return <img
        className="card"
        style={{ transform }} // Apply random transform
        src={image} // Card image URL
        alt={name} // Card name for accessibility
    />; // Render card image with random transform
}

export default Card;
