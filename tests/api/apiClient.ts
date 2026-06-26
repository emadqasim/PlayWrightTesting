/**
 * API HELPER / CLIENT
 * 
 * This file contains reusable functions for making API requests.
 * Instead of repeating `await request.get(url)` in every test,
 * we centralize it here. This is called "DRY" - Don't Repeat Yourself!
 * 
 * Benefits:
 * - Change base URL in ONE place
 * - Add auth headers globally
 * - Consistent error handling
 * - Easier to maintain
 */

import { APIRequestContext } from '@playwright/test';

// Base URL for all requests
const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * API Client Class
 * Provides helper methods for common HTTP operations
 */
export class APIClient {
  constructor(private request: APIRequestContext) {}

  /**
   * Make GET request
   * @param endpoint - Path after base URL (e.g., '/users', '/posts/1')
   * @returns Response object
   */
  async get(endpoint: string) {
    const url = `${BASE_URL}${endpoint}`;
    console.log(`📤 GET ${url}`); // Log for debugging
    return await this.request.get(url);
  }

  /**
   * Make POST request (for creating data)
   * @param endpoint - API endpoint
   * @param data - Data to send in request body
   */
  async post(endpoint: string, data: any) {
    const url = `${BASE_URL}${endpoint}`;
    console.log(`📤 POST ${url} with data:`, data);
    return await this.request.post(url, { data });
  }

  /**
   * Make PUT request (for updating data)
   * @param endpoint - API endpoint
   * @param data - Updated data
   */
  async put(endpoint: string, data: any) {
    const url = `${BASE_URL}${endpoint}`;
    console.log(`📤 PUT ${url} with data:`, data);
    return await this.request.put(url, { data });
  }

  /**
   * Make DELETE request
   * @param endpoint - API endpoint to delete
   */
  async delete(endpoint: string) {
    const url = `${BASE_URL}${endpoint}`;
    console.log(`📤 DELETE ${url}`);
    return await this.request.delete(url);
  }

  /**
   * Parse JSON response safely
   * @param response - Response object from request
   * @returns Parsed JSON
   */
  async getJSON(response: any) {
    return await response.json();
  }

  /**
   * Assert response status (common check)
   * @param response - Response object
   * @param expectedStatus - Expected HTTP status code (e.g., 200, 404)
   */
  async assertStatus(response: any, expectedStatus: number) {
    const actual = response.status();
    if (actual !== expectedStatus) {
      throw new Error(`Expected status ${expectedStatus}, but got ${actual}`);
    }
  }
}

/**
 * Factory function - makes it easy to create API client in tests
 * Usage: const api = createAPIClient(request);
 */
export function createAPIClient(request: APIRequestContext) {
  return new APIClient(request);
}
