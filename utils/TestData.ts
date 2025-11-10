export class TestData {
  static readonly validUser = {
    username: 'testuser@example.com',
    password: 'TestPassword123!'
  };

  static readonly invalidUser = {
    username: 'invalid@example.com',
    password: 'wrongpassword'
  };

  static readonly searchQueries = [
    'playwright',
    'typescript',
    'testing',
    'automation'
  ];

  static readonly urls = {
    production: 'https://example.com',
    staging: 'https://staging.example.com',
    development: 'http://localhost:3000'
  };

  static readonly timeouts = {
    short: 5000,
    medium: 10000,
    long: 30000
  };
}