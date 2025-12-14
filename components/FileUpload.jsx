
import React, { useState, useCallback } from 'react';
import { UploadIcon } from './icons';
import { extractTextFromImage } from '../services/geminiService';

const FileUpload = ({ onProcess, setIsLoading }) => {
    const [text, setText] = useState('');
    const [title, setTitle] = useState('');
    const [inputType, setInputType] = useState('text');

    const handleFileChange = useCallback(async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert("Please upload an image file (png, jpg, etc.). For text documents like PDF or Word, please copy and paste the content into the text area.");
            return;
        }

        setIsLoading(true);
        setTitle(file.name.split('.')[0]);

        const reader = new FileReader();
        reader.onloadend = async () => {
            try {
                const base64String = reader.result.split(',')[1];
                const extractedText = await extractTextFromImage(base64String, file.type);
                onProcess(extractedText, file.name.split('.')[0]);
            } catch (error) {
                console.error("Error processing file:", error);
                alert("Failed to process image. Please try again.");
                setIsLoading(false);
            }
        };
        reader.onerror = () => {
            console.error("Error reading file");
            alert("Failed to read the file. Please try again.");
            setIsLoading(false);
        }
        reader.readAsDataURL(file);
    }, [onProcess, setIsLoading]);

    const handleSubmit = () => {
        if (!text.trim() || !title.trim()) {
            alert('Please provide a title and some content.');
            return;
        }
        setIsLoading(true);
        onProcess(text, title);
    };

    return (
        <div className="w-full max-w-4xl mx-auto bg-gray-800 rounded-2xl p-8 shadow-2xl space-y-6">
            <h2 className="text-3xl font-bold text-center text-white">Upload Your Study Material</h2>
            <div className="flex justify-center bg-gray-700 p-1 rounded-full">
                <button
                    onClick={() => setInputType('text')}
                    className={`w-1/2 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${inputType === 'text' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                >
                    Paste Text
                </button>
                <button
                    onClick={() => setInputType('file')}
                    className={`w-1/2 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${inputType === 'file' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                >
                    Upload Image (Notes/Book)
                </button>
            </div>

            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter subject or chapter title..."
                className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />

            {inputType === 'text' ? (
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste your content here from PDFs, Word documents, or websites..."
                    className="w-full h-64 bg-gray-700 border-2 border-gray-600 rounded-lg p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
                />
            ) : (
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600 transition">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadIcon className="w-10 h-10 mb-3 text-gray-400" />
                            <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                            <p className="text-xs text-gray-400">PNG, JPG, or WEBP (Handwritten notes, book pages)</p>
                        </div>
                        <input id="dropzone-file" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                    </label>
                </div>
            )}

            {inputType === 'text' && (
                <button
                    onClick={handleSubmit}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105"
                >
                    Generate Study Guide
                </button>
            )}
        </div>
    );
};

export default FileUpload;
