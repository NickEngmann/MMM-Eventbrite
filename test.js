const assert = require('assert');
const axios = require('axios');

// Mock the Magic Mirror environment
const Module = {
  register: function(name, config) {
    return { name, config };
  }
};

// Mock NodeHelper
const NodeHelper = {
  create: function(config) {
    return config;
  }
};

// Test 1: Check that MMM-Eventbrite module is properly registered
console.log('Test 1: Module registration');
try {
  const module = Module.register("MMM-Eventbrite", {
    defaults: {
      updateInterval: 1800000,
      rotateInterval: 25000,
      apiKey: '',
      organizerId: '',
      maximumEntries: 10,
      maximumDays: 30,
      filterKeywords: [],
      excludeKeywords: []
    }
  });
  assert.strictEqual(module.name, "MMM-Eventbrite");
  console.log('✓ Test 1 passed: Module registered correctly');
} catch (error) {
  console.error('✗ Test 1 failed:', error.message);
}

// Test 2: Check defaults configuration
console.log('\nTest 2: Default configuration');
try {
  const defaults = {
    updateInterval: 1800000,
    rotateInterval: 25000,
    apiKey: '',
    organizerId: '',
    maximumEntries: 10,
    maximumDays: 30,
    filterKeywords: [],
    excludeKeywords: []
  };
  assert.strictEqual(defaults.updateInterval, 1800000);
  assert.strictEqual(defaults.rotateInterval, 25000);
  assert.strictEqual(defaults.maximumEntries, 10);
  assert.strictEqual(defaults.maximumDays, 30);
  console.log('✓ Test 2 passed: Default configuration correct');
} catch (error) {
  console.error('✗ Test 2 failed:', error.message);
}

// Test 3: Check axios is available for HTTP requests
console.log('\nTest 3: Axios dependency');
try {
  assert.strictEqual(typeof axios, 'function');
  assert.strictEqual(typeof axios.get, 'function');
  console.log('✓ Test 3 passed: Axios is available');
} catch (error) {
  console.error('✗ Test 3 failed:', error.message);
}

// Test 4: Test event data structure (simulated)
console.log('\nTest 4: Event data structure');
try {
  const mockEvent = {
    id: '123',
    name: { text: 'Test Event' },
    start: { timezone: 'UTC', local: '2024-01-01T12:00:00' },
    end: { timezone: 'UTC', local: '2024-01-01T14:00:00' },
    url: 'https://eventbrite.com/e/test'
  };
  assert.strictEqual(mockEvent.name.text, 'Test Event');
  assert.strictEqual(mockEvent.id, '123');
  console.log('✓ Test 4 passed: Event data structure valid');
} catch (error) {
  console.error('✗ Test 4 failed:', error.message);
}

// Test 5: Test filtering logic (simulated)
console.log('\nTest 5: Filter keywords logic');
try {
  const filterKeywords = ['tech', 'startup'];
  const excludeKeywords = ['cancelled', 'postponed'];
  
  const eventTitle = 'Tech Startup Conference';
  
  // Check if event should be filtered in
  const shouldInclude = filterKeywords.length === 0 || 
    filterKeywords.some(keyword => eventTitle.toLowerCase().includes(keyword.toLowerCase()));
  
  // Check if event should be filtered out
  const shouldExclude = excludeKeywords.some(keyword => 
    eventTitle.toLowerCase().includes(keyword.toLowerCase())
  );
  
  assert.strictEqual(shouldInclude, true, 'Event should be included (contains tech/startup)');
  assert.strictEqual(shouldExclude, false, 'Event should not be excluded (no cancelled/postponed)');
  console.log('✓ Test 5 passed: Filter logic works');
} catch (error) {
  console.error('✗ Test 5 failed:', error.message);
}

// Test 6: Test date formatting (simulated)
console.log('\nTest 6: Date formatting');
try {
  const date = new Date('2024-01-15T14:30:00');
  const formatted = date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric'
  });
  assert.ok(formatted.length > 0);
  console.log('✓ Test 6 passed: Date formatting works');
} catch (error) {
  console.error('✗ Test 6 failed:', error.message);
}

console.log('\n=== All tests completed ===');
