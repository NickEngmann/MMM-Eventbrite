import assert from 'assert';

// Mock Magic Mirror dependencies
const Module = function() {};
Module.prototype = {
    start: function() {},
    sendSocketNotification: function() {},
    updateDom: function() {},
    getDom: function() { return document.createElement('div'); }
};

const NodeHelper = {
    create: function(obj) {
        return obj;
    }
};

// Mock axios for testing
const mockAxios = {
    get: function() { return Promise.resolve({ data: {} }); }
};

// Mock document for DOM testing
const mockDocument = {
    createElement: function(tag) {
        return {
            tagName: tag,
            className: '',
            innerHTML: '',
            src: '',
            alt: '',
            style: {},
            appendChild: function(child) {},
            setAttribute: function(name, value) {}
        };
    }
};

console.log('Starting MMM-Eventbrite tests...\n');

// Test 1: Test filterEvents function
console.log('Test 1: filterEvents function');
try {
    // Simulate the filterEvents logic from MMM-Eventbrite.js
    const filterEvents = function(events, doNotShow) {
        if (!doNotShow || !Array.isArray(doNotShow)) {
            return events;
        }

        return events.filter(event => {
            for (let pattern of doNotShow) {
                try {
                    let regex = new RegExp(pattern);
                    if (regex.test(event.name)) {
                        return false; // Exclude this event
                    }
                } catch (e) {
                    console.log("Warning: Invalid regex in doNotShow config:", pattern);
                    return true; // Keep the event
                }
            }
            return true; // Include this event if none of the patterns matched
        });
    };

    // Test case 1: No filtering
    let events = [
        { name: 'Event 1', summary: 'Summary 1' },
        { name: 'Event 2', summary: 'Summary 2' }
    ];
    let result = filterEvents(events, []);
    assert.strictEqual(result.length, 2, 'Should return all events when doNotShow is empty');

    // Test case 2: Filter with regex pattern
    events = [
        { name: 'Tech Conference 2024', summary: 'Tech event' },
        { name: 'Music Festival', summary: 'Music event' },
        { name: 'Tech Meetup', summary: 'Tech event' }
    ];
    result = filterEvents(events, ['Tech']);
    assert.strictEqual(result.length, 1, 'Should filter out events matching Tech pattern');
    assert.strictEqual(result[0].name, 'Music Festival', 'Should keep only non-matching event');

    // Test case 3: Filter with multiple patterns
    result = filterEvents(events, ['Tech', 'Music']);
    assert.strictEqual(result.length, 0, 'Should filter out all events matching Tech or Music patterns');

    // Test case 4: Invalid regex pattern
    result = filterEvents(events, ['[invalid']);
    assert.strictEqual(result.length, 3, 'Should keep all events when regex is invalid');

    console.log('✓ filterEvents tests passed\n');
} catch (e) {
    console.log('✗ filterEvents tests failed:', e.message);
    console.log(e.stack);
}

// Test 2: Test rotation logic
console.log('Test 2: Event rotation logic');
try {
    const events = ['Event 1', 'Event 2', 'Event 3'];
    let currentIndex = 0;
    const rotateIndex = () => {
        currentIndex = (currentIndex + 1) % events.length;
    };

    // Test rotation
    assert.strictEqual(currentIndex, 0, 'Initial index should be 0');
    rotateIndex();
    assert.strictEqual(currentIndex, 1, 'After first rotation, index should be 1');
    rotateIndex();
    assert.strictEqual(currentIndex, 2, 'After second rotation, index should be 2');
    rotateIndex();
    assert.strictEqual(currentIndex, 0, 'After third rotation, index should cycle back to 0');

    console.log('✓ Event rotation tests passed\n');
} catch (e) {
    console.log('✗ Event rotation tests failed:', e.message);
    console.log(e.stack);
}

// Test 3: Test event data transformation
console.log('Test 3: Event data transformation');
try {
    const transformEvent = function(event) {
        return {
            name: event.name.text || "undefined",
            summary: event.summary || "undefined",
            logoOriginalUrl: event.logo ? event.logo.original.url : "undefined",
            url: event.url || "undefined",
            start: event.start.local || "undefined",
            end: event.end.local || "undefined"
        };
    };

    // Test case 1: Complete event data
    let eventData = {
        name: { text: 'Test Event' },
        summary: 'Test Summary',
        logo: { original: { url: 'http://example.com/logo.png' } },
        url: 'http://example.com/event',
        start: { local: '2024-01-01T10:00:00' },
        end: { local: '2024-01-01T12:00:00' }
    };
    let transformed = transformEvent(eventData);
    assert.strictEqual(transformed.name, 'Test Event', 'Name should be extracted correctly');
    assert.strictEqual(transformed.summary, 'Test Summary', 'Summary should be extracted correctly');
    assert.strictEqual(transformed.logoOriginalUrl, 'http://example.com/logo.png', 'Logo URL should be extracted correctly');

    // Test case 2: Event with missing optional fields
    eventData = {
        name: { text: 'Another Event' },
        summary: 'Another Summary'
    };
    transformed = transformEvent(eventData);
    assert.strictEqual(transformed.logoOriginalUrl, 'undefined', 'Missing logo should be "undefined"');
    assert.strictEqual(transformed.url, 'undefined', 'Missing URL should be "undefined"');

    console.log('✓ Event data transformation tests passed\n');
} catch (e) {
    console.log('✗ Event data transformation tests failed:', e.message);
    console.log(e.stack);
}

// Test 4: Test DOM generation logic (simplified)
console.log('Test 4: DOM generation logic');
try {
    const createEventDom = function(event) {
        const wrapper = {
            className: 'event-module-wrapper',
            children: []
        };

        const eventName = { className: 'event-name', innerHTML: event.name };
        wrapper.children.push(eventName);

        const eventSummary = { className: 'event-summary', innerHTML: event.summary };
        wrapper.children.push(eventSummary);

        if (event.logoOriginalUrl !== 'undefined') {
            const eventLogo = { className: 'event-logo', src: event.logoOriginalUrl };
            wrapper.children.push(eventLogo);
        }

        if (event.url !== 'undefined') {
            const eventUrl = { className: 'event-url', innerHTML: event.url };
            wrapper.children.push(eventUrl);
        }

        return wrapper;
    };

    const testEvent = {
        name: 'Test Event',
        summary: 'Test Summary',
        logoOriginalUrl: 'http://example.com/logo.png',
        url: 'http://example.com/event'
    };

    const dom = createEventDom(testEvent);
    assert.strictEqual(dom.children.length, 4, 'DOM should have 4 children (name, summary, logo, url)');
    assert.strictEqual(dom.children[0].innerHTML, 'Test Event', 'Event name should be correct');

    // Test with missing logo
    const testEventNoLogo = {
        name: 'Test Event',
        summary: 'Test Summary',
        url: 'http://example.com/event'
    };

    const domNoLogo = createEventDom(testEventNoLogo);
    assert.strictEqual(domNoLogo.children.length, 3, 'DOM should have 3 children when logo is missing');

    console.log('✓ DOM generation tests passed\n');
} catch (e) {
    console.log('✗ DOM generation tests failed:', e.message);
    console.log(e.stack);
}

// Test 5: Test axios API call simulation
console.log('Test 5: API call simulation');
try {
    const mockApiCall = async function(apiKey, organizerId) {
        // Simulate the API call logic from node_helper.js
        if (!apiKey || !organizerId) {
            throw new Error('API key and organizer ID are required');
        }

        // Simulate pagination
        const mockEvents = [
            { id: 1, name: { text: 'Event 1' } },
            { id: 2, name: { text: 'Event 2' } }
        ];

        return {
            events: mockEvents,
            pagination: {
                has_more_items: false,
                continuation: null
            }
        };
    };

    // Test valid API call
    let result = await mockApiCall('test-key', '12345');
    assert(result.events.length > 0, 'Should return events');
    assert.strictEqual(result.events[0].name.text, 'Event 1', 'First event should be correct');

    // Test invalid API call
    try {
        await mockApiCall('', '12345');
        assert.fail('Should have thrown an error for missing API key');
    } catch (e) {
        assert.strictEqual(e.message, 'API key and organizer ID are required', 'Should require API key');
    }

    console.log('✓ API call simulation tests passed\n');
} catch (e) {
    console.log('✗ API call simulation tests failed:', e.message);
    console.log(e.stack);
}

console.log('All MMM-Eventbrite tests completed!');
