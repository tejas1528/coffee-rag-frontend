import axios, { AxiosError } from 'axios';
import {
    RecipeRequest,
    RecipeResponse,
    SimilarCoffeesRequest,
    SimilarCoffeesResponse,
    CompareRequest,
    CompareResponse,
    ApiError,
} from './types';

// Make sure we're reading from environment variable
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001/api/v1';

console.log('API Base URL:', API_BASE_URL); // Debug log

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000,
});

// Add request interceptor for debugging
api.interceptors.request.use(
    (config) => {
        console.log('Making request to:', `${config.baseURL ?? ''}${config.url ?? ''}`);
        return config;
    },
    (error) => {
        console.error('Request error:', error);
        return Promise.reject(error);
    }
);

// Add response interceptor for debugging
api.interceptors.response.use(
    (response) => {
        console.log('Response received:', response.status);
        return response;
    },
    (error) => {
        console.error('Response error:', error.response?.status, error.message);
        return Promise.reject(error);
    }
);

// Error handler
const handleApiError = (error: unknown): ApiError => {
    console.error('API Error:', error);

    if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<ApiError>;

        // Network error (backend not running or CORS issue)
        if (error.code === 'ERR_NETWORK') {
            return {
                error: 'Cannot connect to backend',
                detail: 'Make sure the FastAPI server is running on port 8001',
            };
        }

        // CORS error
        if (error.message.includes('CORS')) {
            return {
                error: 'CORS error',
                detail: 'Backend needs to allow requests from localhost:3000',
            };
        }

        return {
            error: axiosError.response?.data?.error || 'Request failed',
            detail: axiosError.response?.data?.detail || axiosError.message,
        };
    }

    return {
        error: 'Unknown error occurred',
        detail: String(error),
    };
};

// Get Recipe
export const getRecipe = async (
    request: RecipeRequest
): Promise<{ data: RecipeResponse | null; error: ApiError | null }> => {
    try {
        console.log('Calling getRecipe with:', request);
        const response = await api.post<RecipeResponse>('/recipe/', request);
        return { data: response.data, error: null };
    } catch (error) {
        return { data: null, error: handleApiError(error) };
    }
};

// Find Similar Coffees
export const findSimilarCoffees = async (
    request: SimilarCoffeesRequest
): Promise<{ data: SimilarCoffeesResponse | null; error: ApiError | null }> => {
    try {
        console.log('Calling findSimilarCoffees with:', request);
        const response = await api.post<SimilarCoffeesResponse>('/recipe/similar', request);
        return { data: response.data, error: null };
    } catch (error) {
        return { data: null, error: handleApiError(error) };
    }
};

// Compare Preferences
export const comparePreferences = async (
    request: CompareRequest
): Promise<{ data: CompareResponse | null; error: ApiError | null }> => {
    try {
        console.log('Calling comparePreferences with:', request);
        const response = await api.post<CompareResponse>('/recipe/compare', request);
        return { data: response.data, error: null };
    } catch (error) {
        return { data: null, error: handleApiError(error) };
    }
};

// Health Check
export const checkHealth = async (): Promise<{ status: boolean; message: string }> => {
    try {
        // Extract base URL and construct health endpoint
        const baseUrl = API_BASE_URL.replace(/\/api\/v1\/?$/, '');
        const healthUrl = `${baseUrl}/health`;
        console.log('Checking health at:', healthUrl);
        await axios.get(healthUrl, { timeout: 5000 });
        return { status: true, message: 'API is healthy' };
    } catch (error) {
        console.error('Health check failed:', error);
        return { status: false, message: 'API is not responding' };
    }
};