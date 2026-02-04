// API Request Types
export interface RecipeRequest {
  preference: string;
  filter_type?: 'min_rating' | 'cluster' | null;
  filter_value?: number | null;
  n_results?: number;
}

export interface SimilarCoffeesRequest {
  query: string;
  n_results?: number;
}

export interface CompareRequest {
  preference_1: string;
  preference_2: string;
}

// API Response Types
export interface ParameterDetails {
  optimal: number | null;
  range: number[] | null;
  sweet_spot?: number[] | null;
}

export interface BrewingParameters {
  temperature: ParameterDetails;
  tds: ParameterDetails;
  extraction: ParameterDetails;
  dose: ParameterDetails;
}

export interface ExpectedResults {
  average_rating: number;
  rating_range: number[];
  most_common_rating: number;
}

export interface TopExample {
  judge: number;
  rating: number;
  temp: number;
  tds: number;
  extraction: number;
}

export interface RecipeResponse {
  query: string;
  sample_size: number;
  brewing_parameters: BrewingParameters;
  expected_results: ExpectedResults;
  sensory_profile: { [key: string]: number };
  top_examples: TopExample[];
  brewing_tips: string[];
}

export interface CoffeeDetail {
  description: string;
  rating: number;
  judge: number;
  cluster: number;
  brewing: {
    temperature: number;
    tds: number;
    extraction: number;
    dose: number;
  };
  flavors: {
    sweet: boolean;
    bitter: boolean;
    chocolate: boolean;
    caramel: boolean;
    nutty: boolean;
  };
}

export interface SimilarCoffeesResponse {
  query: string;
  count: number;
  coffees: CoffeeDetail[];
}

export interface CompareResponse {
  preference_1: {
    query: string;
    recipe: RecipeResponse;
  };
  preference_2: {
    query: string;
    recipe: RecipeResponse;
  };
  differences: {
    temperature: number;
    tds: number;
    extraction: number;
  };
}

export interface ApiError {
  error?: string;
  detail?: string;
}