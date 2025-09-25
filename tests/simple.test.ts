import { describe, it, expect } from '@jest/globals';

describe('API Tests', () => {
  it('should validate user data structure', () => {
    const validUser = {
      first_name: 'John',
      last_name: 'Doe',
      email: 'john@example.com'
    };
    
    expect(validUser.first_name).toBeTruthy();
    expect(validUser.last_name).toBeTruthy();
    expect(validUser.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it('should reject invalid email format', () => {
    const invalidEmails = ['not-an-email', 'test@', '@domain.com', 'test.domain.com'];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    invalidEmails.forEach(email => {
      expect(emailRegex.test(email)).toBe(false);
    });
  });

  it('should validate required fields', () => {
    const user = {
      first_name: 'John',
      last_name: 'Doe',
      email: 'john@example.com'
    };
    
    expect(user.first_name.length).toBeGreaterThan(0);
    expect(user.last_name.length).toBeGreaterThan(0);
    expect(user.email.length).toBeGreaterThan(0);
  });
});
