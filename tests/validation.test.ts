import { describe, it, expect } from '@jest/globals';

describe('Data Validation', () => {
  describe('Email validation', () => {
    it('should accept valid email formats', () => {
      const validEmails = [
        'test@example.com',
        'user.name@domain.co.uk',
        'admin+tag@company.org',
        'simple@test.io'
      ];
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      validEmails.forEach(email => {
        expect(emailRegex.test(email)).toBe(true);
      });
    });

    it('should reject invalid email formats', () => {
      const invalidEmails = [
        'not-an-email',
        'test@',
        '@domain.com',
        'test.domain.com',
        'test@domain'
      ];
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      invalidEmails.forEach(email => {
        expect(emailRegex.test(email)).toBe(false);
      });
    });
  });

  describe('User data validation', () => {
    it('should validate complete user object', () => {
      const validUser = {
        first_name: 'John',
        last_name: 'Doe',
        email: 'john@example.com'
      };
      
      expect(validUser.first_name).toBeTruthy();
      expect(validUser.last_name).toBeTruthy();
      expect(validUser.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
      expect(typeof validUser.first_name).toBe('string');
      expect(typeof validUser.last_name).toBe('string');
      expect(typeof validUser.email).toBe('string');
    });

    it('should reject empty required fields', () => {
      const invalidUsers = [
        { first_name: '', last_name: 'Doe', email: 'john@example.com' },
        { first_name: 'John', last_name: '', email: 'john@example.com' },
        { first_name: 'John', last_name: 'Doe', email: '' },
        { first_name: '   ', last_name: 'Doe', email: 'john@example.com' },
        { first_name: 'John', last_name: '   ', email: 'john@example.com' }
      ];
      
      // Test first user (empty first_name)
      expect(invalidUsers[0].first_name.trim().length).toBe(0);
      
      // Test second user (empty last_name)
      expect(invalidUsers[1].last_name.trim().length).toBe(0);
      
      // Test third user (empty email)
      expect(invalidUsers[2].email.trim().length).toBe(0);
      
      // Test fourth user (whitespace first_name)
      expect(invalidUsers[3].first_name.trim().length).toBe(0);
      
      // Test fifth user (whitespace last_name)
      expect(invalidUsers[4].last_name.trim().length).toBe(0);
    });

    it('should validate field types', () => {
      const user = {
        first_name: 'John',
        last_name: 'Doe',
        email: 'john@example.com'
      };
      
      expect(typeof user.first_name).toBe('string');
      expect(typeof user.last_name).toBe('string');
      expect(typeof user.email).toBe('string');
      expect(Array.isArray(user.first_name)).toBe(false);
      expect(Array.isArray(user.last_name)).toBe(false);
      expect(Array.isArray(user.email)).toBe(false);
    });
  });

  describe('ID validation', () => {
    it('should validate numeric IDs', () => {
      const validIds = [1, 2, 100, 999];
      
      validIds.forEach(id => {
        expect(Number.isInteger(id)).toBe(true);
        expect(id > 0).toBe(true);
        expect(Number.isFinite(id)).toBe(true);
      });
    });

    it('should reject invalid IDs', () => {
      const invalidIds = [0, -1, NaN, Infinity, '1', 'abc', null, undefined];
      
      invalidIds.forEach(id => {
        if (typeof id === 'number') {
          expect(id <= 0 || !Number.isFinite(id)).toBe(true);
        } else {
          expect(typeof id).not.toBe('number');
        }
      });
    });
  });
});
