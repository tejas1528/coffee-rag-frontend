'use client';

import { useState } from 'react';
import { getRecipe } from '@/lib/api';
import { RecipeResponse, ApiError } from '@/lib/types';
import RecipeResults from './RecipeResults';
import { Search, Loader2, AlertCircle } from 'lucide-react';

export default function RecipeSearch() {
  const [preference, setPreference] = useState('');
  const [filterType, setFilterType] = useState<'min_rating' | 'cluster' | null>(null);
  const [filterValue, setFilterValue] = useState<string>('');
  const [nResults, setNResults] = useState(50);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RecipeResponse | null>(null);
  const [error, setError] = useState<ApiError | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!preference.trim()) {
      setError({ error: 'Please enter a preference' });
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    const { data, error: apiError } = await getRecipe({
      preference,
      filter_type: filterType,
      filter_value: filterValue ? (filterType === 'cluster' ? parseInt(filterValue) : parseFloat(filterValue)) : null,
      n_results: nResults,
    });

    setLoading(false);

    if (apiError) {
      setError(apiError);
    } else if (data) {
      setResult(data);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="bg-white p-6 rounded-lg shadow-lg border border-coffee-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Search className="w-6 h-6 text-coffee-600" />
          Find Your Perfect Coffee Recipe
        </h2>

        {/* Preference Input */}
        <div className="mb-4">
          <label htmlFor="preference" className="block text-sm font-medium text-gray-700 mb-2">
            What kind of coffee do you want?
          </label>
          <input
            id="preference"
            type="text"
            value={preference}
            onChange={(e) => setPreference(e.target.value)}
            placeholder="e.g., I want sweet coffee without bitterness"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-500 focus:border-transparent"
          />
        </div>

        {/* Filters */}
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div>
            <label htmlFor="filterType" className="block text-sm font-medium text-gray-700 mb-2">
              Filter By
            </label>
            <select
              id="filterType"
              value={filterType || ''}
              onChange={(e) => {
                setFilterType(e.target.value as 'min_rating' | 'cluster' | null || null);
                setFilterValue('');
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-500"
            >
              <option value="">No filter</option>
              <option value="min_rating">Minimum Rating</option>
              <option value="cluster">Cluster</option>
            </select>
          </div>

          {filterType && (
            <div>
              <label htmlFor="filterValue" className="block text-sm font-medium text-gray-700 mb-2">
                Filter Value
              </label>
              <input
                id="filterValue"
                type="number"
                step={filterType === 'min_rating' ? '0.1' : '1'}
                min={filterType === 'min_rating' ? '1' : '1'}
                max={filterType === 'min_rating' ? '9' : '2'}
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                placeholder={filterType === 'min_rating' ? '7.0' : '1 or 2'}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-500"
              />
            </div>
          )}

          <div>
            <label htmlFor="nResults" className="block text-sm font-medium text-gray-700 mb-2">
              Number of Results
            </label>
            <input
              id="nResults"
              type="number"
              min="10"
              max="200"
              value={nResults}
              onChange={(e) => setNResults(parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-coffee-600 hover:bg-coffee-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Searching...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Get Brewing Recipe
            </>
          )}
        </button>
      </form>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-800">{error.error}</h3>
            {error.detail && <p className="text-sm text-red-700 mt-1">{error.detail}</p>}
          </div>
        </div>
      )}

      {/* Results */}
      {result && <RecipeResults data={result} />}
    </div>
  );
}