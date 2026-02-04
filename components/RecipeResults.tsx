'use client';

import { RecipeResponse } from '@/lib/types';
import { formatNumber } from '@/lib/utils';
import { Coffee, Thermometer, Droplets, FlaskConical, Weight, Star, Lightbulb } from 'lucide-react';

interface Props {
  data: RecipeResponse;
}

export default function RecipeResults({ data }: Props) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-coffee-600 to-coffee-700 text-white p-6 rounded-lg shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Brewing Recipe</h2>
            <p className="text-coffee-100 italic">&quot;{data.query}&quot;</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{data.sample_size}</div>
            <div className="text-sm text-coffee-200">Similar coffees analyzed</div>
          </div>
        </div>
      </div>

      {/* Brewing Parameters */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Temperature */}
        <div className="bg-white p-5 rounded-lg shadow border border-coffee-200">
          <div className="flex items-center gap-2 mb-3">
            <Thermometer className="w-5 h-5 text-red-500" />
            <h3 className="font-semibold text-gray-800">Temperature</h3>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-coffee-700">
              {formatNumber(data.brewing_parameters.temperature.optimal)}°C
            </div>
            {data.brewing_parameters.temperature.range && (
              <div className="text-sm text-gray-600">
                Range: {formatNumber(data.brewing_parameters.temperature.range[0])}°C - {formatNumber(data.brewing_parameters.temperature.range[1])}°C
              </div>
            )}
            {data.brewing_parameters.temperature.sweet_spot && (
              <div className="text-xs text-green-600 font-medium">
                Sweet spot: {formatNumber(data.brewing_parameters.temperature.sweet_spot[0])}°C - {formatNumber(data.brewing_parameters.temperature.sweet_spot[1])}°C
              </div>
            )}
          </div>
        </div>

        {/* TDS */}
        <div className="bg-white p-5 rounded-lg shadow border border-coffee-200">
          <div className="flex items-center gap-2 mb-3">
            <Droplets className="w-5 h-5 text-blue-500" />
            <h3 className="font-semibold text-gray-800">TDS (Strength)</h3>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-coffee-700">
              {formatNumber(data.brewing_parameters.tds.optimal, 2)}%
            </div>
            {data.brewing_parameters.tds.range && (
              <div className="text-sm text-gray-600">
                Range: {formatNumber(data.brewing_parameters.tds.range[0], 2)}% - {formatNumber(data.brewing_parameters.tds.range[1], 2)}%
              </div>
            )}
          </div>
        </div>

        {/* Extraction */}
        <div className="bg-white p-5 rounded-lg shadow border border-coffee-200">
          <div className="flex items-center gap-2 mb-3">
            <FlaskConical className="w-5 h-5 text-purple-500" />
            <h3 className="font-semibold text-gray-800">Extraction</h3>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-coffee-700">
              {formatNumber(data.brewing_parameters.extraction.optimal)}%
            </div>
            {data.brewing_parameters.extraction.range && (
              <div className="text-sm text-gray-600">
                Range: {formatNumber(data.brewing_parameters.extraction.range[0])}% - {formatNumber(data.brewing_parameters.extraction.range[1])}%
              </div>
            )}
          </div>
        </div>

        {/* Dose */}
        <div className="bg-white p-5 rounded-lg shadow border border-coffee-200">
          <div className="flex items-center gap-2 mb-3">
            <Weight className="w-5 h-5 text-orange-500" />
            <h3 className="font-semibold text-gray-800">Coffee Dose</h3>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-coffee-700">
              {formatNumber(data.brewing_parameters.dose.optimal)}g
            </div>
            {data.brewing_parameters.dose.range && (
              <div className="text-sm text-gray-600">
                Range: {formatNumber(data.brewing_parameters.dose.range[0])}g - {formatNumber(data.brewing_parameters.dose.range[1])}g
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expected Results */}
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-lg border-2 border-yellow-200">
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-6 h-6 text-yellow-600" />
          <h3 className="text-xl font-bold text-gray-800">Expected Results</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <div className="text-sm text-gray-600 mb-1">Average Rating</div>
            <div className="text-3xl font-bold text-coffee-700">
              {formatNumber(data.expected_results.average_rating, 2)}/9
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Rating Range</div>
            <div className="text-xl font-semibold text-gray-700">
              {formatNumber(data.expected_results.rating_range[0])} - {formatNumber(data.expected_results.rating_range[1])}/9
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Most Common</div>
            <div className="text-xl font-semibold text-gray-700">
              {formatNumber(data.expected_results.most_common_rating)}/9
            </div>
          </div>
        </div>
      </div>

      {/* Sensory Profile */}
      <div className="bg-white p-6 rounded-lg shadow border border-coffee-200">
        <div className="flex items-center gap-2 mb-4">
          <Coffee className="w-6 h-6 text-coffee-600" />
          <h3 className="text-xl font-bold text-gray-800">Sensory Profile</h3>
        </div>
        <div className="space-y-3">
          {Object.entries(data.sensory_profile).map(([flavor, percentage]) => (
            <div key={flavor}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700 capitalize">
                  {flavor.replace('_', ' ')}
                </span>
                <span className="text-sm font-semibold text-coffee-600">
                  {formatNumber(percentage)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-coffee-400 to-coffee-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brewing Tips */}
      {data.brewing_tips.length > 0 && (
        <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-bold text-gray-800">Brewing Tips</h3>
          </div>
          <ul className="space-y-2">
            {data.brewing_tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-0.5">•</span>
                <span className="text-gray-700">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Top Examples */}
      <div className="bg-white p-6 rounded-lg shadow border border-coffee-200">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Top Rated Examples</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-coffee-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Judge</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Rating</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Temp</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">TDS</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Extraction</th>
              </tr>
            </thead>
            <tbody>
              {data.top_examples.map((example, index) => (
                <tr key={index} className="border-b border-gray-200 hover:bg-coffee-50">
                  <td className="px-4 py-3 text-sm text-gray-700">#{example.judge}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-coffee-700">
                    {formatNumber(example.rating)}/9
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{formatNumber(example.temp)}°C</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{formatNumber(example.tds, 2)}%</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{formatNumber(example.extraction)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}