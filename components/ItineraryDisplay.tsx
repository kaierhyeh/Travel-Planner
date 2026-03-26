
import React, { useState } from 'react';
import { Itinerary, ItineraryDay, Activity } from '../types';

interface Props {
  itinerary: Itinerary;
  heroImage: string | null;
}

const CategoryBadge: React.FC<{ category: Activity['category'] }> = ({ category }) => {
  const styles = {
    sightseeing: 'bg-blue-100 text-blue-700',
    dining: 'bg-orange-100 text-orange-700',
    relaxation: 'bg-green-100 text-green-700',
    culture: 'bg-purple-100 text-purple-700',
    shopping: 'bg-pink-100 text-pink-700',
  };

  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${styles[category]}`}>
      {category}
    </span>
  );
};

export const ItineraryDisplay: React.FC<Props> = ({ itinerary, heroImage }) => {
  const [activeDay, setActiveDay] = useState(1);

  const currentDay = itinerary.days.find(d => d.dayNumber === activeDay) || itinerary.days[0];

  return (
    <div className="max-w-5xl mx-auto mb-20 animate-fade-in">
      {/* Hero Section */}
      <div className="relative h-[400px] rounded-3xl overflow-hidden mb-12 shadow-2xl">
        {heroImage ? (
          <img src={heroImage} alt={itinerary.cityName} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-indigo-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">{itinerary.cityName}</h1>
          <p className="text-lg text-white/90 max-w-2xl leading-relaxed italic border-l-4 border-indigo-500 pl-6">
            "{itinerary.description}"
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center mb-12 gap-4">
        {itinerary.days.map((day) => (
          <button
            key={day.dayNumber}
            onClick={() => setActiveDay(day.dayNumber)}
            className={`px-8 py-3 rounded-2xl font-semibold transition-all duration-300 transform ${
              activeDay === day.dayNumber
                ? 'bg-indigo-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'
            }`}
          >
            Day {day.dayNumber}
          </button>
        ))}
      </div>

      {/* Day Content */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-50">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 pb-6 border-b border-gray-100">
          <div>
            <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm">Experience</span>
            <h2 className="text-3xl font-serif text-gray-900 mt-1">{currentDay.theme}</h2>
          </div>
          <div className="mt-4 md:mt-0 text-gray-400 font-medium">
            3 Day Adventure
          </div>
        </div>

        <div className="space-y-12 relative">
          {/* Vertical Line */}
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-indigo-100 hidden md:block"></div>

          {currentDay.activities.map((activity, idx) => (
            <div key={idx} className="relative md:pl-16 flex flex-col md:flex-row gap-6 group">
              {/* Dot on line */}
              <div className="absolute left-3.5 top-0 w-2 h-2 rounded-full bg-indigo-600 border-4 border-white shadow-sm ring-4 ring-indigo-50 hidden md:block"></div>
              
              <div className="w-32 flex-shrink-0">
                <span className="text-lg font-bold text-indigo-600 block">{activity.time}</span>
                <CategoryBadge category={activity.category} />
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {activity.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {activity.description}
                </p>
                <div className="flex items-center text-sm text-gray-400 bg-gray-50 rounded-lg p-2 px-3 inline-flex">
                  <svg className="w-4 h-4 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {activity.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
