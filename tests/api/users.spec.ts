import { test, expect } from '@playwright/test';

/**
 * TDD API AUTOMATION - FIRST TEST
 * 
 * We're using JSONPlaceholder API: https://jsonplaceholder.typicode.com/
 * This is a fake API perfect for learning!
 * 
 * TDD CYCLE:
 * 1. RED 🔴 - Write test that FAILS (you'll see this first)
 * 2. GREEN 🟢 - Write minimal code to make it PASS
 * 3. REFACTOR 🟡 - Clean up the code
 */

test.describe('JSONPlaceholder Users API Tests', () => {
  
  // 🔴 RED PHASE: This test WILL FAIL initially (no implementation yet!)
  test('should fetch user list and return status 200', async ({ request }) => {
    // We're testing: GET /users should return HTTP 200 (success)
    const response = await request.get('https://jsonplaceholder.typicode.com/users');
    
    // ASSERTION: Check status code is 200 (OK)
    expect(response.status()).toBe(200);
  });

  // 🔴 RED PHASE: This test checks response structure
  test('should return array of users with required fields', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users');
    
    // Convert response to JSON
    const users = await response.json();
    
    // ASSERTIONS: Check data structure
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
    
    // Check first user has required fields
    const firstUser = users[0];
    expect(firstUser).toHaveProperty('id');
    expect(firstUser).toHaveProperty('name');
    expect(firstUser).toHaveProperty('email');
  });

  // 🔴 RED PHASE: This test gets a specific user
  test('should fetch single user by ID and verify data', async ({ request }) => {
    const userId = 1;
    const response = await request.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
    
    // ASSERTIONS
    expect(response.status()).toBe(200);
    
    const user = await response.json();
    expect(user.id).toBe(userId);
    expect(user.name).toBeDefined();
    expect(typeof user.email).toBe('string');
  });

  // 🔴 RED PHASE: Error handling - test 404 Not Found
  test('should return 404 for non-existent user', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/9999');
    
    // ASSERTION: JSONPlaceholder returns 404 for non-existent resources
    expect(response.status()).toBe(404);
  });
});
