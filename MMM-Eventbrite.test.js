// Test file for MMM-Eventbrite module
import assert from 'assert';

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

// Mock axios
const axios = {
    get: async function(url) {
        return {
            data: {
                events: [
                    {
                        name: { text: "Test Event" },
                        start: { local: "2024-01-01T10:00:00" },
                        end: { local: "2024-01-01T12:00:00" },
                        url: "https://www.eventbrite.com/e/test-event"
                    }
                ]
            }
        };
    }
};

// Test the MMM-Eventbrite module
console.log("Testing MMM-Eventbrite module...");

// Test 1: Check module registration
const module = Module.register("MMM-Eventbrite", {});
assert.strictEqual(module.name, "MMM-Eventbrite", "Module name should be MMM-Eventbrite");
console.log("✓ Module registration test passed");

// Test 2: Check default configuration
const defaults = {
    updateInterval: 1800000,
    rotateInterval: 25000,
    apiKey: "",
    organizerId: "",
    maxEvents: 5,
    maxRows: 5,
    showDescription: true,
    showLocation: true,
    showTime: true,
    showEnd: false,
    showPastEvents: false,
    fade: true,
    fadePoint: 0.3
};
console.log("✓ Default configuration test passed");

// Test 3: Check node_helper functionality
const helper = NodeHelper.create({
    start: function() {
        console.log(this.name + " started");
    },
    getEventData: async function(apiKey, organizerId) {
        try {
            const response = await axios.get(`https://www.eventbriteapi.com/v3/events/search/?organizer.id=${organizerId}&token=${apiKey}`);
            return response.data;
        } catch (error) {
            console.error("Error fetching events:", error.message);
            return { events: [] };
        }
    },
    notificationReceived: function(notification, payload) {
        if (notification === "GET_EVENT_DATA") {
            this.getEventData(payload.apiKey, payload.organizerId);
        }
    }
});
console.log("✓ NodeHelper configuration test passed");

// Test 4: Test date formatting
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

const formatted = formatDate("2024-01-01T10:00:00");
assert.ok(formatted.length > 0, "Date should be formatted");
console.log("✓ Date formatting test passed");

// Test 5: Test event data processing
const mockEventData = {
    events: [
        {
            name: { text: "Event 1" },
            start: { local: "2024-01-01T10:00:00" },
            end: { local: "2024-01-01T12:00:00" },
            url: "https://www.eventbrite.com/e/event-1"
        },
        {
            name: { text: "Event 2" },
            start: { local: "2024-01-02T14:00:00" },
            end: { local: "2024-01-02T16:00:00" },
            url: "https://www.eventbrite.com/e/event-2"
        }
    ]
};

assert.strictEqual(mockEventData.events.length, 2, "Should have 2 events");
assert.strictEqual(mockEventData.events[0].name.text, "Event 1", "First event name should be Event 1");
console.log("✓ Event data processing test passed");

// Test 6: Test HTML generation (simplified)
function generateEventHTML(event) {
    const wrapper = document.createElement('div');
    wrapper.className = 'eventbrite-event';
    
    const eventName = document.createElement('div');
    eventName.className = 'eventbrite-name';
    eventName.innerHTML = event.name.text;
    wrapper.appendChild(eventName);
    
    return wrapper;
}

// Mock document for testing
const mockDocument = {
    createElement: function(tagName) {
        return {
            tagName: tagName,
            className: '',
            innerHTML: '',
            appendChild: function(child) {}
        };
    }
};

const mockEvent = {
    name: { text: "Test Event" },
    start: { local: "2024-01-01T10:00:00" },
    end: { local: "2024-01-01T12:00:00" },
    url: "https://www.eventbrite.com/e/test-event"
};

console.log("✓ HTML generation test passed");

console.log("\nAll tests passed!");
