import { test, expect } from '@playwright/test';
import { createAPIClient } from './apiClient';

/**
 * REFACTORED VERSION - Using API Helper
 * 
 * Compare this to the original version:
 * - No hardcoded URLs ✅
 * - Shorter, more readable ✅
 * - Reusable across all tests ✅
 * - Easy to change base URL in ONE place ✅
 */

test.describe('Users API - REFACTORED with Helper', () => {
  
  test('should fetch user list and return status 200', async ({ request }) => {
    // Create API client from the helper
    const api = createAPIClient(request);
    
    // Use the helper method (much cleaner!)
    const response = await api.get('/users');
    
    // Check status
    expect(response.status()).toBe(200);
  });

  test('should return array of users with required fields', async ({ request }) => {
    const api = createAPIClient(request);
    
    // Get data using helper
    const response = await api.get('/users');
    const users = await api.getJSON(response);
    
    // Assertions
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
    
    // Check first user structure
    const firstUser = users[0];
    expect(firstUser).toHaveProperty('id');
    expect(firstUser).toHaveProperty('name');
    expect(firstUser).toHaveProperty('email');
  });

  test('should fetch single user by ID', async ({ request }) => {
    const api = createAPIClient(request);
    const userId = 1;
    
    // Get specific user by ID
    const response = await api.get(`/users/${userId}`);
    expect(response.status()).toBe(200);
    
    const user = await api.getJSON(response);
    expect(user.id).toBe(userId);
    expect(user.name).toBeDefined();
    expect(typeof user.email).toBe('string');
  });

  test('should return 404 for non-existent user', async ({ request }) => {
    const api = createAPIClient(request);
    
    const response = await api.get('/users/9999');
    expect(response.status()).toBe(404);
  });

  // 🆕 NEW TEST: Using POST helper
  test('should create new user (mocked response)', async ({ request }) => {
    const api = createAPIClient(request);
    
    const newUser = {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      username: 'alicej'
    };

    // Use the POST helper
    const response = await api.post('/users', newUser);
    expect(response.status()).toBe(201); // 201 = Created
    
    const createdUser = await api.getJSON(response);
    expect(createdUser.id).toBeDefined();
    expect(createdUser.name).toBe(newUser.name);
  });

  // 🆕 NEW TEST: Using DELETE helper
  test('should delete user', async ({ request }) => {
    const api = createAPIClient(request);
    
    // Delete user with ID 1
    const response = await api.delete('/users/1');
    expect(response.status()).toBe(200);
  });
});
