'use client';

import { useState } from 'react';
import RecipeSearch from '@/components/RecipeSearch';
import SimilarCoffees from '@/components/SimilarCoffees';
import ComparePreferences from '@/components/ComparePreferences';
import { Coffee } from 'lucide-react';

type Tab = 'recipe' | 'similar' | 'compare';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('recipe');

  return (
    <div className="min-h-screen bg-gradient-to-br from-coffee-50 to-orange-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-coffee-700 to-coffee-800 text-white py-8 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <Coffee className="w-10 h-10" />
            <h1 className="text-4xl font-bold">Coffee RAG</h1>
          </div>
          <p className="text-coffee-200 text-lg">AI-Powered Coffee Brewing Recommendations</p>
        </div>
      </header>

      {/* Tabs */}
      <div className="container mx-auto px-4 mt-8">
        <div className="bg-white rounded-lg shadow-md p-2 flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab('recipe')}
            className={`flex-1 py-3 px-6 rounded-md font-semibold transition-colors ${
              activeTab === 'recipe'
                ? 'bg-coffee-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-coffee-100'
            }`}
          >
            Get Recipe
          </button>
          <button
            onClick={() => setActiveTab('similar')}
            className={`flex-1 py-3 px-6 rounded-md font-semibold transition-colors ${
              activeTab === 'similar'
                ? 'bg-coffee-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-coffee-100'
            }`}
          >
            Find Similar
          </button>
          <button
            onClick={() => setActiveTab('compare')}
            className={`flex-1 py-3 px-6 rounded-md font-semibold transition-colors ${
              activeTab === 'compare'
                ? 'bg-coffee-600 text-white'
                : 'bg-transparent text-gray-700 hover:bg-coffee-100'
            }`}
          >
            Compare
          </button>
        </div>

        {/* Tab Content */}
        <div className="mb-12">
          {activeTab === 'recipe' && <RecipeSearch />}
          {activeTab === 'similar' && <SimilarCoffees />}
          {activeTab === 'compare' && <ComparePreferences />}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-coffee-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-coffee-200">
            Powered by RAG, ChromaDB, and Random Forest ML
          </p>
        </div>
      </footer>
    </div>
  );
}