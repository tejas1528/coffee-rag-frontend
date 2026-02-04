'use client';

import { useState } from 'react';
import { findSimilarCoffees } from '@/lib/api';
import { SimilarCoffeesResponse, ApiError } from '@/lib/types';
import { Search, Loader2, AlertCircle, Coffee } from 'lucide-react';
import { formatNumber } from '@/lib/utils';

export default function SimilarCoffees() {
  const [query, setQuery] = useState('');
  const [nResults, setNResults] = useState(10);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimilarCoffeesResponse | null>(null);
  const [error, setError] = useState<ApiError | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) {
      setError({ error: 'Please enter a search query' });
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    const { data, error: apiError } = await findSimilarCoffees({
      query,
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
          <Coffee className="w-6 h-6 text-coffee-600" />
          Find Similar Coffees
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="md:col-span-1">
            <label htmlFor="query" className="block text-sm font-medium text-gray-700 mb-2">
              Search Query
            </label>
            <input
              id="query"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., sweet coffee with chocolate"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-500"
            />
          </div>

          <div>
            <label htmlFor="nResults2" className="block text-sm font-medium text-gray-700 mb-2">
              Number of Results
            </label>
            <input
              id="nResults2"
              type="number"
              min="1"
              max="50"
              value={nResults}
              onChange={(e) => setNResults(parseInt(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-500"
            />
          </div>
        </div>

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
              Find Similar Coffees
            </>
          )}
        </button>
      </form>

      {/* Error */}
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
      {result && (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-coffee-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Found {result.count} Similar Coffees
          </h3>

          <div className="space-y-4">
            {result.coffees.map((coffee, index) => (
              <div key={index} className="border border-coffee-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-coffee-700">
                      {formatNumber(coffee.rating)}/9
                    </span>
                    <div className="text-sm text-gray-600">
                      <div>Judge #{coffee.judge}</div>
                      <div>Cluster {coffee.cluster}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {coffee.flavors.sweet && (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Sweet</span>
                    )}
                    {coffee.flavors.bitter && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">Bitter</span>
                    )}
                    {coffee.flavors.chocolate && (
                      <span className="px-2 py-1 bg-brown-100 text-brown-800 text-xs rounded-full">Chocolate</span>
                    )}
                    {coffee.flavors.caramel && (
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">Caramel</span>
                    )}
                    {coffee.flavors.nutty && (
                      <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">Nutty</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Temp:</span>
                    <span className="ml-1 font-semibold">{formatNumber(coffee.brewing.temperature)}°C</span>
                  </div>
                  <div>
                    <span className="text-gray-600">TDS:</span>
                    <span className="ml-1 font-semibold">{formatNumber(coffee.brewing.tds, 2)}%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Extraction:</span>
                    <span className="ml-1 font-semibold">{formatNumber(coffee.brewing.extraction)}%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Dose:</span>
                    <span className="ml-1 font-semibold">{formatNumber(coffee.brewing.dose)}g</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}