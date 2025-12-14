
import React, { useState } from 'react';

const Quiz = ({ questions, onQuizComplete }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);

    const currentQuestion = questions[currentQuestionIndex];

    const handleAnswerSelect = (answer) => {
        if (isAnswered) return;
        setSelectedAnswer(answer);
    };

    const handleSubmit = () => {
        if (!selectedAnswer) return;
        setIsAnswered(true);
        if (selectedAnswer === currentQuestion.correctAnswer) {
            setScore(prev => prev + 1);
        }
    };

    const handleNextQuestion = () => {
        setIsAnswered(false);
        setSelectedAnswer(null);
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            setShowResults(true);
            onQuizComplete(score / questions.length * 100);
        }
    };

    const getButtonClass = (option) => {
        if (!isAnswered) {
            return selectedAnswer === option
                ? 'bg-indigo-600 border-indigo-500'
                : 'bg-gray-700 border-gray-600 hover:bg-gray-600';
        }
        // After answer is submitted
        if (option === currentQuestion.correctAnswer) {
            return 'bg-green-700 border-green-500';
        }
        if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
            return 'bg-red-700 border-red-500';
        }
        return 'bg-gray-700 border-gray-600';
    }

    if (showResults) {
        return (
            <div className="bg-gray-800 p-8 rounded-xl shadow-lg text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Quiz Complete!</h2>
                <p className="text-xl text-gray-300 mb-6">Your Score: <span className="font-bold text-indigo-400">{score} / {questions.length}</span></p>
                <button
                    onClick={() => {
                        setCurrentQuestionIndex(0);
                        setScore(0);
                        setShowResults(false);
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-3xl mx-auto">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-white">Quiz Time!</h2>
                <span className="text-sm font-medium text-gray-400">Question {currentQuestionIndex + 1} of {questions.length}</span>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 mb-6">
                <p className="text-lg text-gray-200">{currentQuestion.question}</p>
            </div>
            <div className="space-y-4">
                {currentQuestion.options.map(option => (
                    <button
                        key={option}
                        onClick={() => handleAnswerSelect(option)}
                        disabled={isAnswered}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${getButtonClass(option)} ${!isAnswered ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                        {option}
                    </button>
                ))}
            </div>
            <div className="mt-6 text-right">
                {!isAnswered ? (
                    <button
                        onClick={handleSubmit}
                        disabled={!selectedAnswer}
                        className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed hover:bg-indigo-700"
                    >
                        Submit
                    </button>
                ) : (
                    <button
                        onClick={handleNextQuestion}
                        className="bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition-colors hover:bg-green-700"
                    >
                        {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Show Results'}
                    </button>
                )}
            </div>
        </div>
    );
};

export default Quiz;
