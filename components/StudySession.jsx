import React, { useState, useMemo } from 'react';
import Flashcard from './Flashcard';
import Quiz from './Quiz';
import AiTutor from './AiTutor';
import { ArrowRightIcon } from './icons';
import { createTutorChat } from '../services/geminiService';

const StudySession = ({ material, onQuizComplete }) => {
    const [activeTab, setActiveTab] = useState('Summary');
    const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);

    const tutorChat = useMemo(() => createTutorChat(), []);

    const handleQuizCompletion = (score) => {
        onQuizComplete(material.title, score);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'Summary':
                return (
                    <div className="bg-gray-800 p-8 rounded-xl shadow-lg prose prose-invert max-w-none prose-p:text-gray-300 prose-headings:text-white">
                        <h3 className="text-3xl font-bold mb-4 text-gray-300">{material.title} - Summary</h3>
                        <p className="text-lg text-gray-300">{material.summary}</p>
                    </div>
                );
            case 'Flashcards':
                return (
                    <div className="w-full max-w-xl mx-auto">
                        <Flashcard card={material.flashcards[currentFlashcardIndex]} />
                        <div className="flex justify-between items-center mt-6">
                            <button
                                onClick={() => setCurrentFlashcardIndex(prev => Math.max(0, prev - 1))}
                                disabled={currentFlashcardIndex === 0}
                                className="px-4 py-2 bg-gray-600 text-white rounded-lg disabled:opacity-50"
                            >&larr; Prev</button>
                            <span className="text-gray-300">{currentFlashcardIndex + 1} / {material.flashcards.length}</span>
                            <button
                                onClick={() => setCurrentFlashcardIndex(prev => Math.min(material.flashcards.length - 1, prev + 1))}
                                disabled={currentFlashcardIndex === material.flashcards.length - 1}
                                className="px-4 py-2 bg-gray-600 text-white rounded-lg disabled:opacity-50"
                            >Next &rarr;</button>
                        </div>
                    </div>
                );
            case 'Quiz':
                return <Quiz questions={material.quiz} onQuizComplete={handleQuizCompletion} />;
            case 'AI Tutor':
                return <AiTutor tutorChat={tutorChat} context={material.originalText} />;
            default:
                return null;
        }
    };

    const tabs = ['Summary', 'Flashcards', 'Quiz', 'AI Tutor'];

    return (
        <div className="w-full max-w-7xl mx-auto">
            <div className="mb-8">
                <div className="flex space-x-2 sm:space-x-4 border-b border-gray-700">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-3 sm:px-6 py-3 font-medium text-sm sm:text-base transition-colors duration-200 ${activeTab === tab
                                    ? 'border-b-2 border-indigo-500 text-indigo-400'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>
            <div>{renderContent()}</div>
        </div>
    );
};

export default StudySession;
