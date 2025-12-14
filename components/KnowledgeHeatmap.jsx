
import React from 'react';

const KnowledgeHeatmap = ({ data }) => {
    const today = new Date();
    const days = [];
    const dateDataMap = new Map(data.map(d => [d.date, d.count]));

    for (let i = 83; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        days.push(date);
    }

    const getColor = (count) => {
        if (count === 0) return 'bg-gray-700';
        if (count <= 1) return 'bg-teal-800';
        if (count <= 2) return 'bg-teal-600';
        if (count <= 5) return 'bg-teal-400';
        return 'bg-teal-200';
    };

    return (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-white">Knowledge Heatmap</h3>
            <div className="grid grid-cols-12 grid-rows-7 gap-1.5">
                {days.map((day, index) => {
                    const dateString = day.toISOString().split('T')[0];
                    const count = dateDataMap.get(dateString) || 0;
                    return (
                        <div key={index} className="relative group">
                            <div
                                className={`w-full h-4 rounded-sm ${getColor(count)}`}
                            />
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                                {count} sessions on {day.toLocaleDateString()}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default KnowledgeHeatmap;
