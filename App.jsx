import React, { useState, useEffect, useCallback } from "react";
import Dashboard from "./components/Dashboard";
import FileUpload from "./components/FileUpload";
import StudySession from "./components/StudySession";
import {
    generateSummary,
    generateQuiz,
    generateFlashcards,
} from "./services/geminiService";
import { SparklesIcon, DashboardIcon, UploadIcon } from "./components/icons";

const App = () => {
    const [view, setView] = useState("dashboard");
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState(
        "Generating your study guide..."
    );
    const [currentMaterial, setCurrentMaterial] = useState(null);
    const [userProgress, setUserProgress] = useState({
        subjects: {},
        studyStreak: 0,
        knowledgeHeatmapData: [],
    });

    useEffect(() => {
        // Load progress from local storage on startup
        const savedProgress = localStorage.getItem("studyGenieProgress");
        if (savedProgress) {
            setUserProgress(JSON.parse(savedProgress));
        }
    }, []);

    const saveProgress = (progress) => {
        localStorage.setItem("studyGenieProgress", JSON.stringify(progress));
        setUserProgress(progress);
    };

    const handleProcess = useCallback(async (text, title) => {
        setIsLoading(true);
        try {
            setLoadingMessage("Generating summary...");
            const summary = await generateSummary(text);

            setLoadingMessage("Creating quiz questions...");
            const quiz = await generateQuiz(text);

            setLoadingMessage("Building flashcards...");
            const flashcards = await generateFlashcards(text);

            const newMaterial = {
                id: new Date().toISOString(),
                title,
                originalText: text,
                summary,
                quiz,
                flashcards,
            };
            setCurrentMaterial(newMaterial);
            setView("study");
        } catch (error) {
            console.error("Failed to generate study material:", error);
            alert(
                "There was an error generating your study guide. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleQuizComplete = (subject, score) => {
        const today = new Date().toISOString().split("T")[0];
        setUserProgress((prev) => {
            const newSubjects = { ...prev.subjects };
            const currentSubject = newSubjects[subject] || { score: 0, count: 0 };
            newSubjects[subject] = {
                score: currentSubject.score + score,
                count: currentSubject.count + 1,
            };

            const newHeatmapData = [...prev.knowledgeHeatmapData];
            const todayData = newHeatmapData.find((d) => d.date === today);
            if (todayData) {
                todayData.count += 1;
            } else {
                newHeatmapData.push({ date: today, count: 1 });
            }

            const newProgress = {
                ...prev,
                subjects: newSubjects,
                knowledgeHeatmapData: newHeatmapData,
                studyStreak: prev.studyStreak + 1, // Simplified streak logic
            };
            saveProgress(newProgress);
            return newProgress;
        });
        alert(`Quiz for ${subject} complete! Your score: ${score.toFixed(0)}%`);
    };

    const renderView = () => {
        if (isLoading) {
            return (
                <div className="text-center">
                    <SparklesIcon className="w-16 h-16 text-indigo-400 mx-auto animate-pulse" />
                    <h2 className="text-2xl font-semibold mt-4 text-white">
                        {loadingMessage}
                    </h2>
                    <p className="text-gray-400 mt-2">
                        Please wait, the AI is working its magic...
                    </p>
                </div>
            );
        }

        switch (view) {
            case "dashboard":
                return <Dashboard progress={userProgress} />;
            case "upload":
                return (
                    <FileUpload onProcess={handleProcess} setIsLoading={setIsLoading} />
                );
            case "study":
                if (currentMaterial) {
                    return (
                        <StudySession
                            material={currentMaterial}
                            onQuizComplete={handleQuizComplete}
                        />
                    );
                }
                // Fallback if no material
                setView("upload");
                return null;
            default:
                return <Dashboard progress={userProgress} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex">
            {/* Sidebar Navigation */}
            <aside className="w-64 bg-white shadow-md flex flex-col sticky top-0 h-screen">
                <div className="flex items-center gap-3 p-6 border-b border-gray-200">
                    <SparklesIcon className="w-8 h-8 text-indigo-600" />
                    <h1 className="text-2xl font-extrabold tracking-wide text-gray-900">
                        Study Genie
                    </h1>
                </div>
                <nav className="flex-grow p-6 space-y-2">
                    <button
                        onClick={() => setView("dashboard")}
                        className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all duration-200 text-left ${view === "dashboard"
                                ? "bg-indigo-600 text-white shadow-lg"
                                : "bg-transparent text-gray-600 hover:bg-indigo-50 hover:text-indigo-700"
                            }`}
                    >
                        <DashboardIcon className="w-5 h-5" />
                        <span className="font-medium">Dashboard</span>
                    </button>
                    <button
                        onClick={() => setView("upload")}
                        className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all duration-200 text-left ${view === "upload"
                                ? "bg-indigo-600 text-white shadow-lg"
                                : "bg-transparent text-gray-600 hover:bg-indigo-50 hover:text-indigo-700"
                            }`}
                    >
                        <UploadIcon className="w-5 h-5" />
                        <span className="font-medium">New Session</span>
                    </button>
                </nav>
                {/* <div className="p-6 border-t border-gray-200">
                    <div className="flex items-center gap-3">
                        <img
                            src="https://i.pravatar.cc/40"
                            alt="User Avatar"
                            className="w-10 h-10 rounded-full"
                        />
                        <div>
                            <p className="font-semibold text-gray-800">User Name</p>
                            <a href="#" className="text-sm text-indigo-600 hover:underline">
                                View Profile
                            </a>
                        </div>
                    </div>
                </div> */}
            </aside>

            {/* Main Content Area */}
            <div className="flex-grow flex flex-col">
                <header className="bg-white shadow-sm sticky top-0 z-40">
                    <div className="container mx-auto px-10 py-4">
                        <h2 className="text-2xl font-bold text-gray-800">
                            {view === "dashboard" ? "Dashboard" : "Create New Session"}
                        </h2>
                    </div>
                </header>
                <main className="flex-grow container mx-auto p-10">
                    <div className="bg-white shadow-xl rounded-2xl p-10 w-full transition-shadow duration-300 hover:shadow-2xl border border-gray-100">
                        {renderView()}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
