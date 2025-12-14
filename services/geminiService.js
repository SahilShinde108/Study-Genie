
import { GoogleGenAI, Type } from "@google/genai";

// IMPORTANT: This file assumes that `process.env.API_KEY` is set in the environment.
const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.warn("API_KEY environment variable not set. Using mock data.");
}
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Mock data for development when API key is not available
const MOCK_SUMMARY = "This is a mock summary of the provided text. It highlights the key points and concepts in a concise manner, making it easier to review and understand the material.";
const MOCK_QUIZ = [
    { question: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], correctAnswer: "Paris" },
    { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], correctAnswer: "4" },
    { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Saturn"], correctAnswer: "Mars" }
];
const MOCK_FLASHCARDS = [
    { front: "Capital of Japan", back: "Tokyo" },
    { front: "Chemical symbol for water", back: "H2O" },
    { front: "Formula for gravitational force", back: "F = G * (m1*m2)/r^2" }
];

export const extractTextFromImage = async (base64Image, mimeType) => {
    if (!ai) {
        return "This is mock extracted text from an image. In a real scenario, this would be the text OCR'd from the uploaded image file, ready for processing.";
    }
    const imagePart = {
        inlineData: {
            data: base64Image,
            mimeType,
        },
    };
    const textPart = { text: "Extract all text from this image. If the image contains handwritten notes, transcribe them as accurately as possible." };
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] }
    });
    return response.text;
};

export const generateSummary = async (text) => {
    if (!ai) return MOCK_SUMMARY;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Summarize the following text for a student. Be clear, concise, and focus on the most important concepts:\n\n---\n\n${text}`
    });
    return response.text;
};

export const generateQuiz = async (text) => {
    if (!ai) return MOCK_QUIZ;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Based on the following text, create a multiple-choice quiz with 5 questions to test understanding. For each question, provide 4 options and clearly indicate the correct answer. Text:\n\n---\n\n${text}`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        question: { type: Type.STRING },
                        options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        },
                        correctAnswer: { type: Type.STRING }
                    },
                    required: ["question", "options", "correctAnswer"]
                },
            },
        },
    });
    try {
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (e) {
        console.error("Failed to parse quiz JSON:", e);
        return MOCK_QUIZ; // Fallback to mock data on parsing error
    }
};

export const generateFlashcards = async (text) => {
    if (!ai) return MOCK_FLASHCARDS;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Based on the following text, create 5 flashcards. Each flashcard should have a 'front' (a key term or question) and a 'back' (the definition or answer). Text:\n\n---\n\n${text}`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        front: { type: Type.STRING },
                        back: { type: Type.STRING }
                    },
                    required: ["front", "back"]
                },
            },
        },
    });
    try {
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (e) {
        console.error("Failed to parse flashcards JSON:", e);
        return MOCK_FLASHCARDS;
    }
};

export const createTutorChat = () => {
    if (!ai) return null;
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: "You are 'Study Genie', a helpful AI tutor. Your goal is to explain concepts to students clearly and patiently. When the user provides context from their study material, you MUST base your answers strictly on that material. Do not introduce outside information unless asked. If the user's question cannot be answered from the provided text, say so politely.",
        },
    });
}
