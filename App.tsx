import React, { useState, useEffect } from 'react';
import { generateItinerary, generateCityImage } from './services/geminiService';
import { TravelState } from './types';
import { LoadingOverlay } from './components/LoadingOverlay';
import { ItineraryDisplay } from './components/ItineraryDisplay';

const App: React.FC = () => {
  const [cityInput, setCityInput] = useState('');
  const [state, setState] = useState<TravelState>({
    itinerary: null,
    heroImage: null,
    loading: false,
    error: null,
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cityInput.trim()) return;

    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const [itinerary, image] = await Promise.all([
        generateItinerary(cityInput),
        generateCityImage(cityInput)
      ]);
      setState({
        itinerary,
        heroImage: image,
        loading: false,
        error: null,
      });
    } catch (err) {
      console.error(err);
      setState(prev => ({
        ...prev,
        loading: false,
        error: "We couldn't generate an itinerary for that city. Please try again with a different destination."
      }));
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {state.loading && <LoadingOverlay />}

      {/* Header / Search Area */}
      <header className={`transition-all duration-700 ${state.itinerary ? 'pt-8 pb-4' : 'pt-32 pb-20'}`}>
        <div className="max-w-3xl mx-auto px-6 text-center">
            {!state.itinerary && (
                <>
                    <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-6 tracking-tight">
                        Wanderlust <span className="text-indigo-600">Reimagined.</span>
                    </h1>
                    <p className="text-lg text-gray-500 mb-12 max-w-xl mx-auto leading-relaxed">
                        Enter any city in the world and we'll craft a personalized 3-day adventure just for you.
                    </p>
                </>
            )}

          <form onSubmit={handleSearch} className="relative max-w-lg mx-auto group">
            <input
              type="text"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              placeholder="Where to next? (e.g. Kyoto, Paris, Cairo)"
              className="w-full px-8 py-5 rounded-full bg-white border border-gray-200 shadow-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all text-lg"
              required
            />
            <button
              type="submit"
              disabled={state.loading}
              className="absolute right-2 top-2 bottom-2 px-8 rounded-full bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-lg disabled:opacity-50"
            >
              Discover
            </button>
          </form>

          {state.error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-medium animate-shake">
              {state.error}
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="px-6">
        {state.itinerary ? (
          <ItineraryDisplay itinerary={state.itinerary} heroImage={state.heroImage} />
        ) : (
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 opacity-40 grayscale pointer-events-none select-none">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div className="h-40 bg-gray-100 rounded-2xl mb-4"></div>
                <div className="h-6 w-3/4 bg-gray-100 rounded mb-2"></div>
                <div className="h-4 w-1/2 bg-gray-50 rounded"></div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      {!state.itinerary && (
          <footer className="mt-20 text-center text-gray-400 text-sm">
              <p>&copy; 2024 CityVibe Itinerary Generator. Powered by Gemini.</p>
          </footer>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out 0s 2;
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default App;
