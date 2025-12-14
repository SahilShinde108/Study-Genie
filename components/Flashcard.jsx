
import React, { useState } from 'react';
import { ArrowPathIcon } from './icons';

const Flashcard = ({ card }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="w-full h-80 perspective-1000"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <div
                className="relative w-full h-full transform-style-preserve-3d transition-transform duration-500"
                style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
            >
                {/* Front of the card */}
                <div className="absolute w-full h-full backface-hidden bg-gray-700 rounded-xl shadow-lg flex items-center justify-center p-6 text-center cursor-pointer border border-gray-600">
                    <p className="text-2xl font-semibold text-white">{card.front}</p>
                    <ArrowPathIcon className="absolute bottom-4 right-4 w-5 h-5 text-gray-400" />
                </div>

                {/* Back of the card */}
                <div
                    className="absolute w-full h-full backface-hidden bg-indigo-700 rounded-xl shadow-lg flex items-center justify-center p-6 text-center cursor-pointer border border-indigo-500"
                    style={{ transform: 'rotateY(180deg)' }}
                >
                    <p className="text-xl text-white">{card.back}</p>
                    <ArrowPathIcon className="absolute bottom-4 right-4 w-5 h-5 text-gray-300" />
                </div>
            </div>
        </div>
    );
};

export default Flashcard;
