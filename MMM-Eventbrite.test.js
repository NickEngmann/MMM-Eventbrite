const path = require('path');
const fs = require('fs');

console.log('=== MMM-Eventbrite Module Tests ===\n');

let passedTests = 0;
let failedTests = 0;

function test(name, fn) {
    try {
        fn();
        console.log(`✓ ${name}`);
        passedTests++;
    } catch (e) {
        console.log(`✗ ${name}: ${e.message}`);
        failedTests++;
    }
}

function assert(condition, message) {
    if (!condition) {
        throw new Error(message || 'Assertion failed');
    }
}

// Read the module files
const moduleCode = fs.readFileSync(path.join(__dirname, 'MMM-Eventbrite.js'), 'utf8');
const helperCode = fs.readFileSync(path.join(__dirname, 'node_helper.js'), 'utf8');

// Test 1: Module registration
test('Module registers with correct name', () => {
    assert(moduleCode.includes('Module.register("MMM-Eventbrite")'), 'Module should register with name MMM-Eventbrite');
});

// Test 2: Default configuration
test('Module has default configuration', () => {
    assert(moduleCode.includes('defaults:'), 'Module should have defaults configuration');
    assert(moduleCode.includes('updateInterval:'), 'Defaults should include updateInterval');
    assert(moduleCode.includes('rotateInterval:'), 'Defaults should include rotateInterval');
    assert(moduleCode.includes('apiKey:'), 'Defaults should include apiKey');
    assert(moduleCode.includes('organizerId:'), 'Defaults should include organizerId');
});

// Test 3: Required methods
test('Module has getDom method', () => {
    assert(moduleCode.includes('getDom:'), 'Module should have getDom method');
});

test('Module has start method', () => {
    assert(moduleCode.includes('start:'), 'Module should have start method');
});

test('Module has socketNotificationReceived method', () => {
    assert(moduleCode.includes('socketNotificationReceived:'), 'Module should have socketNotificationReceived method');
});

test('Module has filterEvents method', () => {
    assert(moduleCode.includes('filterEvents:'), 'Module should have filterEvents method');
});

// Test 4: Event rotation
test('Module has event rotation functionality', () => {
    assert(moduleCode.includes('currentEventIndex:'), 'Module should track current event index');
    assert(moduleCode.includes('rotateInterval'), 'Module should have rotateInterval configuration');
});

// Test 5: CSS styling
test('Module specifies CSS file', () => {
    assert(moduleCode.includes('getStyles:'), 'Module should have getStyles method');
    assert(moduleCode.includes('MMM-Eventbrite.css'), 'Module should reference CSS file');
});

// Test 6: Node helper structure
test('Node helper uses NodeHelper.create', () => {
    assert(helperCode.includes('NodeHelper.create'), 'Helper should use NodeHelper.create');
});

test('Node helper has start method', () => {
    assert(helperCode.includes('start:'), 'Helper should have start method');
});

test('Node helper has socketNotificationReceived method', () => {
    assert(helperCode.includes('socketNotificationReceived:'), 'Helper should have socketNotificationReceived method');
});

// Test 7: API integration
test('Node helper uses axios for API requests', () => {
    assert(helperCode.includes('axios'), 'Helper should use axios for HTTP requests');
});

test('Node helper fetches from Eventbrite API', () => {
    assert(helperCode.includes('eventbriteapi.com'), 'Helper should fetch from Eventbrite API');
    assert(helperCode.includes('organizers'), 'Helper should fetch organizer events');
});

test('Node helper handles pagination', () => {
    assert(helperCode.includes('continuation'), 'Helper should handle pagination with continuation');
    assert(helperCode.includes('has_more_items'), 'Helper should check for more items');
});

// Test 8: Error handling
test('Node helper has error handling', () => {
    assert(helperCode.includes('try'), 'Helper should have try-catch blocks');
    assert(helperCode.includes('catch'), 'Helper should have try-catch blocks');
});

test('Module has error handling in filterEvents', () => {
    const filterEventsMatch = moduleCode.match(/filterEvents:[\s\S]*?}/);
    if (filterEventsMatch) {
        assert(filterEventsMatch[0].includes('try'), 'filterEvents should have try-catch for regex');
        assert(filterEventsMatch[0].includes('catch'), 'filterEvents should have try-catch for regex');
    }
});

// Test 9: Event data structure
test('Module handles event data properties', () => {
    assert(moduleCode.includes('event.name'), 'Module should access event.name');
    assert(moduleCode.includes('event.summary'), 'Module should access event.summary');
    assert(moduleCode.includes('event.start'), 'Module should access event.start');
    assert(moduleCode.includes('event.end'), 'Module should access event.end');
});

// Test 10: DOM generation
test('Module generates DOM elements for events', () => {
    assert(moduleCode.includes('document.createElement'), 'Module should create DOM elements');
    assert(moduleCode.includes('event-name'), 'Module should create event name element');
    assert(moduleCode.includes('event-summary'), 'Module should create event summary element');
});

test('Module displays loading state', () => {
    assert(moduleCode.includes('Loading events...'), 'Module should show loading state');
});

// Test 11: QR code generation
test('Module generates QR codes for events', () => {
    assert(moduleCode.includes('qrserver.com'), 'Module should use QR code API');
    assert(moduleCode.includes('event-qr-code'), 'Module should create QR code element');
});

// Test 12: Date formatting
test('Module formats dates with timezone support', () => {
    assert(moduleCode.includes('toLocaleString'), 'Module should use toLocaleString for date formatting');
    assert(moduleCode.includes('timeZone'), 'Module should handle timezone configuration');
});

// Test 13: Event filtering
test('Module has doNotShow configuration', () => {
    assert(moduleCode.includes('doNotShow:'), 'Module should have doNotShow configuration');
});

test('Module filters events by name pattern', () => {
    const filterEventsMatch = moduleCode.match(/filterEvents:[\s\S]*?return true/);
    if (filterEventsMatch) {
        assert(filterEventsMatch[0].includes('filter'), 'filterEvents should use array filter');
        assert(filterEventsMatch[0].includes('RegExp'), 'filterEvents should use regular expressions');
    }
});

// Test 14: Socket notifications
test('Module sends GET_EVENT_DATA notification', () => {
    assert(moduleCode.includes('GET_EVENT_DATA'), 'Module should send GET_EVENT_DATA notification');
});

test('Module receives EVENT_DATA_RESULT notification', () => {
    assert(moduleCode.includes('EVENT_DATA_RESULT'), 'Module should receive EVENT_DATA_RESULT notification');
});

test('Helper sends EVENT_DATA_RESULT notification', () => {
    assert(helperCode.includes('EVENT_DATA_RESULT'), 'Helper should send EVENT_DATA_RESULT notification');
});

// Test 15: Logo display
test('Module displays event logos', () => {
    assert(moduleCode.includes('event-logo'), 'Module should create logo element');
    assert(moduleCode.includes('logoOriginalUrl'), 'Module should access logo URL');
});

// Summary
console.log('\n=== Test Summary ===');
console.log(`Passed: ${passedTests}`);
console.log(`Failed: ${failedTests}`);
console.log(`Total: ${passedTests + failedTests}`);

if (failedTests > 0) {
    console.log('\nSome tests failed. Please review the implementation.');
    process.exit(1);
} else {
    console.log('\nAll tests passed!');
    process.exit(0);
}
