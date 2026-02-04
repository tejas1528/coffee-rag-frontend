'use client';

import { useState } from 'react';
import { comparePreferences } from '@/lib/api';
import { CompareResponse, ApiError } from '@/lib/types';
import { GitCompare, Loader2, AlertCircle, ArrowRight } from 'lucide-react';
import { formatNumber } from '@/lib/utils';

export default function ComparePreferences() {
  const [preference1, setPreference1] = useState('');
  const [preference2, setPreference2] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CompareResponse | null>(null);
  const [error, setError] = useState<ApiError | null>(null);

  const handleCompare = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!preference1.trim() || !preference2.trim()) {
      setError({ error: 'Please enter both preferences' });
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    const { data, error: apiError } = await comparePreferences({
      preference_1: preference1,
      preference_2: preference2,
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
      {/* Compare Form */}
      <form onSubmit={handleCompare} className="bg-white p-6 rounded-lg shadow-lg border border-coffee-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <GitCompare className="w-6 h-6 text-coffee-600" />
          Compare Coffee Preferences
        </h2>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="pref1" className="block text-sm font-medium text-gray-700 mb-2">
              First Preference
            </label>
            <input
              id="pref1"
              type="text"
              value={preference1}
              onChange={(e) => setPreference1(e.target.value)}
              placeholder="e.g., sweet coffee"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-500"
            />
          </div>

          <div>
            <label htmlFor="pref2" className="block text-sm font-medium text-gray-700 mb-2">
              Second Preference
            </label>
            <input
              id="pref2"
              type="text"
              value={preference2}
              onChange={(e) => setPreference2(e.target.value)}
              placeholder="e.g., bold coffee"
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
              Comparing...
            </>
          ) : (
            <>
              <GitCompare className="w-5 h-5" />
              Compare Preferences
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
        <div className="space-y-6">
          {/* Differences Summary */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border-2 border-purple-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Key Differences</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Temperature</div>
                <div className="text-2xl font-bold text-purple-700">
                  {result.differences.temperature > 0 ? '+' : ''}
                  {formatNumber(result.differences.temperature)}°C
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">TDS</div>
                <div className="text-2xl font-bold text-purple-700">
                  {result.differences.tds > 0 ? '+' : ''}
                  {formatNumber(result.differences.tds, 2)}%
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Extraction</div>
                <div className="text-2xl font-bold text-purple-700">
                  {result.differences.extraction > 0 ? '+' : ''}
                  {formatNumber(result.differences.extraction)}%
                </div>
              </div>
            </div>
          </div>

          {/* Side by Side Comparison */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Preference 1 */}
            <div className="bg-white p-6 rounded-lg shadow border-2 border-blue-200">
              <h4 className="text-lg font-bold text-blue-700 mb-3">&quot;{result.preference_1.query}&quot;</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Temperature:</span>
                  <span className="font-semibold">
                    {formatNumber(result.preference_1.recipe.brewing_parameters.temperature.optimal)}°C
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">TDS:</span>
                  <span className="font-semibold">
                    {formatNumber(result.preference_1.recipe.brewing_parameters.tds.optimal, 2)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Extraction:</span>
                  <span className="font-semibold">
                    {formatNumber(result.preference_1.recipe.brewing_parameters.extraction.optimal)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Rating:</span>
                  <span className="font-semibold">
                    {formatNumber(result.preference_1.recipe.expected_results.average_rating, 2)}/9
                  </span>
                </div>
              </div>
            </div>

            {/* Preference 2 */}
            <div className="bg-white p-6 rounded-lg shadow border-2 border-green-200">
              <h4 className="text-lg font-bold text-green-700 mb-3">&quot;{result.preference_2.query}&quot;</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Temperature:</span>
                  <span className="font-semibold">
                    {formatNumber(result.preference_2.recipe.brewing_parameters.temperature.optimal)}°C
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">TDS:</span>
                  <span className="font-semibold">
                    {formatNumber(result.preference_2.recipe.brewing_parameters.tds.optimal, 2)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Extraction:</span>
                  <span className="font-semibold">
                    {formatNumber(result.preference_2.recipe.brewing_parameters.extraction.optimal)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Avg Rating:</span>
                  <span className="font-semibold">
                    {formatNumber(result.preference_2.recipe.expected_results.average_rating, 2)}/9
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}