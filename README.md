<div align="center">

# 🧞 Study Genie

### Transform Your Study Materials with AI

An intelligent study companion powered by Google Gemini AI that converts your notes, textbooks, and materials into interactive summaries, quizzes, and flashcards.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)

</div>



## ✨ Features

### 📚 **Smart Content Processing**
- **Text Input**: Paste content from PDFs, Word documents, or websites
- **Image OCR**: Upload handwritten notes or book pages for automatic text extraction
- **AI Summarization**: Get concise, student-friendly summaries of complex materials

### 🎯 **Interactive Learning Tools**
- **Auto-Generated Quizzes**: 5 multiple-choice questions with instant feedback
- **Digital Flashcards**: Flip-card interface for active recall practice
- **AI Tutor**: Context-aware chatbot that answers questions about your material

### 📊 **Progress Tracking Dashboard**
- **Study Streak**: Track your daily study consistency
- **Subject Progress**: Monitor performance across different topics
- **Knowledge Heatmap**: Visualize study patterns over 12 weeks
- **Average Scores**: See your overall learning improvement

### 🎨 **Modern User Experience**
- Clean, responsive interface with Tailwind CSS
- Smooth animations and transitions
- Persistent progress saved in local storage
- Dark-themed study environment



## 🚀 Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **Google Gemini API Key** ([Get one here](https://ai.google.dev/))

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/study-genie.git
   cd study-genie
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the application**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📖 Usage

### Creating a Study Session

1. **Navigate to "New Session"** from the sidebar
2. **Choose input method**:
   - **Paste Text**: Copy content from PDFs, documents, or websites
   - **Upload Image**: Take a photo of handwritten notes or textbook pages
3. **Enter a title** for your study material (e.g., "Chapter 5: Photosynthesis")
4. **Generate Study Guide** - The AI will create:
   - A comprehensive summary
   - 5 quiz questions with multiple-choice answers
   - 5 flashcards for key concepts

### Studying Your Material

Navigate through four tabs:

- **📝 Summary**: Read the AI-generated summary
- **🃏 Flashcards**: Use flip cards to test your recall
- **❓ Quiz**: Take a multiple-choice quiz and get instant scores
- **🤖 AI Tutor**: Ask questions specific to your study material

### Tracking Progress

Visit the **Dashboard** to see:
- Current study streak (consecutive days)
- Number of subjects mastered
- Average quiz scores
- 12-week activity heatmap


## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling

### AI & APIs
- **Google Gemini AI** - Text generation, OCR, and chat
- **@google/genai** - Official Gemini SDK

### State Management
- React Hooks (useState, useEffect, useMemo)
- Local Storage for persistence

## 🎨 Features in Detail

### AI-Powered Summarization
Uses Google Gemini's advanced language model to:
- Extract key concepts from lengthy materials
- Present information in student-friendly language
- Focus on the most important points for exam preparation

### Intelligent Quiz Generation
Creates contextually relevant questions that:
- Test understanding at multiple levels
- Provide 4 plausible options per question
- Track scores for progress monitoring

### OCR for Handwritten Notes
Leverages Gemini's vision capabilities to:
- Extract text from images of handwritten notes
- Process textbook pages and diagrams
- Support various image formats (PNG, JPG, WEBP)

### Context-Aware AI Tutor
Chatbot that:
- Answers questions strictly based on your material
- Explains concepts clearly and patiently
- Maintains conversation context throughout the session
