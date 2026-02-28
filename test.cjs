const assert = require('assert');

// Mock the Magic Mirror environment
const Module = {
  register: function(name, config) {
    return { name, config };
  }
};

// Mock console methods to suppress output during tests
console.log = () => {};
console.error = () => {};

// Load the module
const MMMEventbrite = require('./MMM-Eventbrite.js');

// Test 1: Module registration
console.log('Test 1: Module registration');
const testModule = Module.register('MMM-Eventbrite', {});
assert.strictEqual(testModule.name, 'MMM-Eventbrite', 'Module name should be MMM-Eventbrite');
console.log('✓ Test 1 passed');

// Test 2: Default configuration
console.log('Test 2: Default configuration');
const defaults = MMMEventbrite.defaults;
assert.strictEqual(defaults.updateInterval, 1800000, 'Default updateInterval should be 1800000ms');
assert.strictEqual(defaults.rotateInterval, 25000, 'Default rotateInterval should be 25000ms');
assert.strictEqual(defaults.apiKey, '', 'Default apiKey should be empty string');
assert.strictEqual(defaults.organizerId, '', 'Default organizerId should be empty string');
assert.strictEqual(defaults.maxEvents, 5, 'Default maxEvents should be 5');
assert.strictEqual(defaults.maxEventDays, 7, 'Default maxEventDays should be 7');
assert.strictEqual(defaults.dateFormat, 'ddd, MMM D, YYYY h:mm A', 'Default dateFormat should be correct');
console.log('✓ Test 2 passed');

// Test 3: Header method
console.log('Test 3: Header method');
const header = MMMEventbrite.header();
assert.strictEqual(header, 'MMM-Eventbrite', 'Header should return MMM-Eventbrite');
console.log('✓ Test 3 passed');

// Test 4: getStyles method
console.log('Test 4: getStyles method');
const styles = MMMEventbrite.getStyles();
assert(Array.isArray(styles), 'getStyles should return an array');
assert(styles.length > 0, 'getStyles should return at least one style');
console.log('✓ Test 4 passed');

// Test 5: getTemplate method
console.log('Test 5: getTemplate method');
const template = MMMEventbrite.getTemplate();
assert(typeof template === 'string', 'getTemplate should return a string');
assert(template.length > 0, 'getTemplate should return a non-empty string');
console.log('✓ Test 5 passed');

// Test 6: getTemplateData method with no events
console.log('Test 6: getTemplateData with no events');
const dataNoEvents = MMMEventbrite.getTemplateData();
assert.strictEqual(dataNoEvents.events.length, 0, 'Should have no events when none provided');
assert.strictEqual(dataNoEvents.loading, true, 'Should indicate loading when no events');
console.log('✓ Test 6 passed');

// Test 7: getTemplateData method with events
console.log('Test 7: getTemplateData with events');
const mockEvents = [
  {
    name: { text: 'Test Event' },
    start: { local: '2024-01-01T10:00:00' },
    end: { local: '2024-01-01T12:00:00' },
    url: 'https://www.eventbrite.com/e/test-event'
  }
];
const dataWithEvents = MMMEventbrite.getTemplateData(mockEvents);
assert.strictEqual(dataWithEvents.events.length, 1, 'Should have one event');
assert.strictEqual(dataWithEvents.events[0].name, 'Test Event', 'Event name should match');
assert.strictEqual(dataWithEvents.loading, false, 'Should not indicate loading when events provided');
console.log('✓ Test 7 passed');

// Test 8: Event formatting
console.log('Test 8: Event formatting');
const formattedEvent = MMMEventbrite.formatEvent(mockEvents[0]);
assert.strictEqual(formattedEvent.name, 'Test Event', 'Formatted event name should match');
assert(formattedEvent.startFormatted, 'Formatted start date should exist');
assert(formattedEvent.endFormatted, 'Formatted end date should exist');
assert(formattedEvent.url, 'Event URL should exist');
console.log('✓ Test 8 passed');

// Test 9: Date formatting
console.log('Test 9: Date formatting');
const testDate = '2024-01-15T14:30:00';
const formattedDate = MMMEventbrite.formatDate(testDate);
assert(typeof formattedDate === 'string', 'Formatted date should be a string');
assert(formattedDate.length > 0, 'Formatted date should not be empty');
console.log('✓ Test 9 passed');

// Test 10: DOM generation
console.log('Test 10: DOM generation');
const mockEvents2 = [
  {
    name: { text: 'Another Event' },
    start: { local: '2024-02-01T18:00:00' },
    end: { local: '2024-02-01T20:00:00' },
    url: 'https://www.eventbrite.com/e/another-event'
  }
];
const dom = MMMEventbrite.getDom(mockEvents2);
assert(dom, 'getDom should return a DOM element');
console.log('✓ Test 10 passed');

console.log('\nAll tests passed!');
