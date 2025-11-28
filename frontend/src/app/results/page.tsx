"use client";
import { useEffect, useState } from "react";

export default function Results() {
  const [data, setData] = useState<any>(null);
  const [showDownload, setShowDownload] = useState(false);

  useEffect(() => {
    const results = {
      working_memory_performance: localStorage.getItem("workingMemory") || "0",
      response_inhibition_performance: localStorage.getItem("responseInhibition") || "0",
      omission_errors: localStorage.getItem("omissionErrors") || "0",
      reaction_time: localStorage.getItem("reactionTime") || "0",
      sd_reaction_time: localStorage.getItem("sdReactionTime") || "0",
    };
    setData(results);
    
    // Show download button after a delay (for parents)
    setTimeout(() => setShowDownload(true), 2000);
  }, []);

  const downloadCSV = () => {
    if (!data) return;
    const csvRows = [];
    const headers = Object.keys(data).join(",");
    const values = Object.values(data).join(",");
    csvRows.push(headers);
    csvRows.push(values);
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "brain_game_results.csv";
    a.click();
  };

  if (!data) return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-pink-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-xl text-purple-700">Getting your results ready...</p>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-6">
      <div className="text-center">
        <div className="text-8xl mb-6 animate-bounce">🏆</div>
        <h1 className="text-5xl font-bold mb-8 text-purple-800">Congratulations!</h1>
        
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 max-w-2xl">
          <h2 className="text-3xl font-bold text-center mb-6 text-purple-700">You're Amazing! 🌟</h2>
          
          <p className="text-xl text-gray-700 mb-6">
            You've completed all three brain games! You're a true champion!
          </p>
          
          <div className="grid grid-cols-1 gap-4 mb-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-l-4 border-purple-400">
              <p className="text-lg text-purple-700">
                🧠 <strong>Memory Game:</strong> You found all the different animals!
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 border-l-4 border-green-400">
              <p className="text-lg text-green-700">
                🚦 <strong>Traffic Light:</strong> You were super patient and focused!
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-l-4 border-indigo-400">
              <p className="text-lg text-indigo-700">
                ⭐ <strong>Space Clicker:</strong> You caught all the stars super fast!
              </p>
            </div>
          </div>
          
          <p className="text-lg text-gray-600">
            Your brain is getting stronger every day! Keep playing and learning!
          </p>
        </div>
        
        {showDownload && (
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6 mb-6 max-w-2xl">
            <h3 className="text-xl font-bold text-yellow-800 mb-3">📊 For Parents & Teachers</h3>
            <p className="text-yellow-700 mb-4">
              Download a detailed report of your child's performance in these brain games. 
              This information can be shared with educators or healthcare professionals.
            </p>
            <button
              onClick={downloadCSV}
              className="px-6 py-3 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
            >
              📥 Download Performance Report (CSV)
            </button>
          </div>
        )}
        
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-4">
            Great job completing all the games! 🎉
          </p>
          <p className="text-sm text-gray-500">
            You're a brain game superstar! ⭐
          </p>
        </div>
      </div>
    </div>
  );
}
