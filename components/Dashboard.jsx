
import React from 'react';

import KnowledgeHeatmap from './KnowledgeHeatmap';
import { FireIcon, BookOpenIcon } from './icons';



const ProgressBar = ({ subject, score, count }) => {
    const averageScore = count > 0 ? Math.round(score / count) : 0;
    const color = averageScore > 80 ? 'bg-teal-500' : averageScore > 60 ? 'bg-yellow-500' : 'bg-red-500';

    return (
        <div>
            <div className="flex justify-between mb-1">
                <span className="text-base font-medium text-gray-300">{subject}</span>
                <span className="text-sm font-medium text-gray-300">{averageScore}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div className={`${color} h-2.5 rounded-full`} style={{ width: `${averageScore}%` }}></div>
            </div>
        </div>
    )
};


const Dashboard = ({ progress }) => {
    const subjectEntries = Object.entries(progress.subjects);
    const hasSubjects = subjectEntries.length > 0;

    return (
        <div className="w-full max-w-8xl mx-auto space-y-8">
            <h1 className="text-4xl font-bold text-black">Your Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-sm">Study Streak</p>
                        <p className="text-4xl font-bold text-white">{progress.studyStreak} Days</p>
                    </div>
                    <FireIcon className="w-12 h-12 text-orange-500" />
                </div>
                <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-sm">Subjects Mastered</p>
                        <p className="text-4xl font-bold text-white">{subjectEntries.length}</p>
                    </div>
                    <BookOpenIcon className="w-12 h-12 text-indigo-400" />
                </div>
                <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-sm">Average Score</p>
                        <p className="text-4xl font-bold text-white">
                            {hasSubjects ? `${Math.round(subjectEntries.reduce((acc, [, val]) => acc + (val.score / val.count), 0) / subjectEntries.length)}%` : 'N/A'}
                        </p>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-gray-800 p-6 rounded-2xl shadow-lg">
                    <h3 className="text-xl font-bold mb-4 text-white">Subject Progress</h3>
                    {hasSubjects ? (
                        <div className="space-y-4">
                            {subjectEntries.map(([subject, data]) => (
                                <ProgressBar key={subject} subject={subject} score={data.score} count={data.count} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-gray-400 py-8">
                            <p>No study sessions yet.</p>
                            <p>Upload some material to get started!</p>
                        </div>
                    )}
                </div>
                <div className="lg:col-span-2">
                    <KnowledgeHeatmap data={progress.knowledgeHeatmapData} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
