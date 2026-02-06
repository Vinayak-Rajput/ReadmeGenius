import React, { useState } from 'react';
import Header from './components/Header';
import ConfigPanel from './components/ConfigPanel';
import MarkdownViewer from './components/MarkdownViewer';
import { ReadmeConfig } from './types';
import { generateReadme } from './services/geminiService';
import { Wand2, Eraser, AlertCircle } from 'lucide-react';

const DEFAULT_TEXT = `AdvancedMusic Manager
AdvancedMusic is a C# Windows Forms application designed to manage a personal music library. It allows users to browse albums, manage tracklists, and view metadata—including embedded YouTube videos and album art—using a MySQL backend.

🚀 Features
Album Management: Add, search, and view albums with detailed metadata (Artist, Year, Description).
Track Integration: Associate multiple tracks with specific albums.
Media Integration: Dynamic album art loading via HttpClient. Embedded video playback using WebView2 for track URLs.
Database Driven: Full CRUD operations powered by a MySQL database.
Data Binding: Responsive UI updates using BindingSource.

🛠️ Tech Stack
Language: C# (.NET Framework/Core)
UI Framework: Windows Forms (WinForms)
Database: MySQL
Libraries: MySql.Data, Microsoft.Web.WebView2, System.Net.Http

📋 Prerequisites
Visual Studio 2022 or newer.
MySQL Server running locally.
WebView2 Runtime installed on the host machine.

🔧 Setup & Installation
Database Setup:
Create a database named music.
Create two tables: albums and tracks. Ensure tracks has a foreign key album_ID.
Configuration:
Update the connectionString in AlbumsDAO.cs with your MySQL credentials.
Build: Open the solution in Visual Studio and restore NuGet packages.
Run: Press F5 to launch the application.`;

const App: React.FC = () => {
  const [inputContent, setInputContent] = useState(DEFAULT_TEXT);
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [config, setConfig] = useState<ReadmeConfig>({
    tone: 'professional',
    includeBadges: true,
    includeTableOfContents: true,
    includeEmoji: true
  });

  const handleGenerate = async () => {
    if (!inputContent.trim()) {
      setError("Please enter some project details first.");
      return;
    }
    
    setIsGenerating(true);
    setError(null);
    
    try {
      const markdown = await generateReadme(inputContent, config);
      setGeneratedMarkdown(markdown);
    } catch (err) {
      setError("Something went wrong while generating the README. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClear = () => {
    setInputContent('');
    setGeneratedMarkdown('');
    setError(null);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      <Header />
      
      <main className="flex-1 overflow-hidden p-4 md:p-6 max-w-7xl mx-auto w-full flex flex-col">
        <ConfigPanel config={config} setConfig={setConfig} />

        <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
          
          {/* Left Panel: Input */}
          <div className="lg:w-1/2 flex flex-col min-h-0 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 p-3 flex items-center justify-between">
              <h2 className="font-semibold text-slate-700 text-sm uppercase tracking-wider">Project Details</h2>
              <button 
                onClick={handleClear}
                className="text-xs font-medium text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors px-2 py-1 rounded hover:bg-red-50"
              >
                <Eraser className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
            
            <textarea
              className="flex-1 w-full p-4 resize-none focus:outline-none text-slate-700 text-sm leading-relaxed font-mono bg-white"
              placeholder="Paste your code snippets, messy notes, or project descriptions here..."
              value={inputContent}
              onChange={(e) => setInputContent(e.target.value)}
            />

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
               <div className="text-xs text-slate-400">
                 {inputContent.length} characters
               </div>
               <button
                onClick={handleGenerate}
                disabled={isGenerating || !inputContent.trim()}
                className={`
                  flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm
                  ${isGenerating || !inputContent.trim()
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md active:transform active:scale-95'
                  }
                `}
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    Generate README
                  </>
                )}
              </button>
            </div>
            {error && (
              <div className="bg-red-50 px-4 py-2 border-t border-red-100 flex items-center gap-2 text-xs text-red-600">
                <AlertCircle className="w-3.5 h-3.5" />
                {error}
              </div>
            )}
          </div>

          {/* Right Panel: Preview */}
          <div className="lg:w-1/2 min-h-0">
             <MarkdownViewer markdown={generatedMarkdown} />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
