const { filterEvents, createEventDom, defaults, getStyles, moduleDefinition } = require('../MMM-Eventbrite');

// Mock DOM elements for testing
class MockElement {
    constructor(tagName) {
        this.tagName = tagName.toUpperCase();
        this.className = '';
        this.innerHTML = '';
        this.children = [];
        this.attributes = {};
        this.style = {};
    }

    appendChild(child) {
        this.children.push(child);
    }

    setAttribute(name, value) {
        this.attributes[name] = value;
    }
}

class MockImage extends MockElement {
    constructor() {
        super('img');
        this.src = '';
        this.alt = '';
    }
}

// Mock document object
global.document = {
    createElement: (tagName) => {
        if (tagName === 'img') {
            return new MockImage();
        }
        return new MockElement(tagName);
    }
};

describe('MMM-Eventbrite Module', () => {
    describe('defaults', () => {
        test('should have correct default values', () => {
            expect(defaults.updateInterval).toBe(1800000);
            expect(defaults.rotateInterval).toBe(25000);
            expect(defaults.apiKey).toBe('');
            expect(defaults.organizerId).toBe('');
            expect(defaults.timeZone).toBe('America/New_York');
            expect(defaults.doNotShow).toEqual([]);
        });
    });

    describe('getStyles', () => {
        test('should return CSS file array', () => {
            const styles = getStyles();
            expect(Array.isArray(styles)).toBe(true);
            expect(styles).toContain('MMM-Eventbrite.css');
        });
    });

    describe('filterEvents', () => {
        const testEvents = [
            { name: 'Tech Conference 2024', summary: 'Annual tech event', start: '2024-06-01T10:00:00', end: '2024-06-01T18:00:00' },
            { name: 'Music Festival', summary: 'Outdoor music event', start: '2024-07-15T12:00:00', end: '2024-07-17T23:00:00' },
            { name: 'Art Exhibition', summary: 'Modern art showcase', start: '2024-08-20T09:00:00', end: '2024-08-20T17:00:00' }
        ];

        test('should return all events when doNotShow is empty', () => {
            const result = filterEvents(testEvents, []);
            expect(result).toEqual(testEvents);
        });

        test('should return all events when doNotShow is undefined', () => {
            const result = filterEvents(testEvents, undefined);
            expect(result).toEqual(testEvents);
        });

        test('should filter events matching regex pattern', () => {
            const result = filterEvents(testEvents, ['Tech.*2024']);
            expect(result.length).toBe(2);
            expect(result[0].name).toBe('Music Festival');
        });

        test('should filter events with multiple patterns', () => {
            const result = filterEvents(testEvents, ['Tech.*2024', 'Music.*']);
            expect(result.length).toBe(1);
            expect(result[0].name).toBe('Art Exhibition');
        });

        test('should handle invalid regex gracefully', () => {
            const result = filterEvents(testEvents, ['[invalid(regex']);
            expect(result.length).toBe(3); // All events should be kept
        });

        test('should filter events with case-insensitive pattern', () => {
            const result = filterEvents(testEvents, ['[tT]ech']);
            expect(result.length).toBe(2);
        });
    });

    describe('createEventDom', () => {
        const testEvent = {
            name: 'Test Event',
            summary: 'Test Summary',
            logoOriginalUrl: 'https://example.com/logo.png',
            url: 'https://example.com/event',
            start: '2024-06-01T10:00:00',
            end: '2024-06-01T18:00:00'
        };

        test('should create DOM element with event data', () => {
            const wrapper = createEventDom(testEvent, 'America/New_York');
            expect(wrapper).toBeDefined();
            expect(wrapper.tagName).toBe('DIV');
            expect(wrapper.className).toBe('event-module-wrapper');
        });

        test('should contain event name', () => {
            const wrapper = createEventDom(testEvent, 'America/New_York');
            const nameElement = wrapper.children.find(c => c.className === 'event-name');
            expect(nameElement).toBeDefined();
            expect(nameElement.innerHTML).toContain('Test Event');
        });

        test('should contain event summary', () => {
            const wrapper = createEventDom(testEvent, 'America/New_York');
            const summaryElement = wrapper.children.find(c => c.className === 'event-summary');
            expect(summaryElement).toBeDefined();
            expect(summaryElement.innerHTML).toContain('Test Summary');
        });

        test('should contain logo when logoOriginalUrl is provided', () => {
            const wrapper = createEventDom(testEvent, 'America/New_York');
            const logoElement = wrapper.children.find(c => c.className === 'event-logo');
            expect(logoElement).toBeDefined();
            expect(logoElement.src).toBe('https://example.com/logo.png');
        });

        test('should contain URL and QR code when URL is provided', () => {
            const wrapper = createEventDom(testEvent, 'America/New_York');
            const urlElement = wrapper.children.find(c => c.className === 'event-url');
            expect(urlElement).toBeDefined();
            expect(urlElement.innerHTML).toContain('https://example.com/event');

            const qrElement = wrapper.children.find(c => c.className === 'event-qr-code');
            expect(qrElement).toBeDefined();
            expect(qrElement.src).toContain('api.qrserver.com');
        });

        test('should contain start and end dates', () => {
            const wrapper = createEventDom(testEvent, 'America/New_York');
            const startElement = wrapper.children.find(c => c.className === 'event-start');
            const endElement = wrapper.children.find(c => c.className === 'event-end');
            expect(startElement).toBeDefined();
            expect(endElement).toBeDefined();
            expect(startElement.innerHTML).toContain('Start:');
            expect(endElement.innerHTML).toContain('End:');
        });

        test('should show loading message when no event is provided', () => {
            const wrapper = createEventDom(null, 'America/New_York');
            expect(wrapper.innerHTML).toBe('Loading events...');
        });

        test('should handle event without logo', () => {
            const eventWithoutLogo = { ...testEvent, logoOriginalUrl: 'undefined' };
            const wrapper = createEventDom(eventWithoutLogo, 'America/New_York');
            const logoElement = wrapper.children.find(c => c.className === 'event-logo');
            expect(logoElement).toBeUndefined();
        });

        test('should handle event without URL', () => {
            const eventWithoutUrl = { ...testEvent, url: 'undefined' };
            const wrapper = createEventDom(eventWithoutUrl, 'America/New_York');
            const urlElement = wrapper.children.find(c => c.className === 'event-url');
            const qrElement = wrapper.children.find(c => c.className === 'event-qr-code');
            expect(urlElement).toBeUndefined();
            expect(qrElement).toBeUndefined();
        });
    });

    describe('moduleDefinition', () => {
        test('should have all required methods', () => {
            expect(moduleDefinition.start).toBeDefined();
            expect(moduleDefinition.socketNotificationReceived).toBeDefined();
            expect(moduleDefinition.getDom).toBeDefined();
        });

        test('should have correct initial state', () => {
            expect(moduleDefinition.events).toEqual([]);
            expect(moduleDefinition.currentEventIndex).toBe(0);
        });

        test('should process EVENT_DATA_RESULT notification', () => {
            const mockModule = { ...moduleDefinition };
            mockModule.config = {
                doNotShow: [],
                timeZone: 'America/New_York'
            };
            mockModule.updateDom = jest.fn();

            const payload = {
                events: [
                    {
                        name: { text: 'Test Event' },
                        summary: 'Test Summary',
                        logo: { original: { url: 'https://example.com/logo.png' } },
                        url: 'https://example.com/event',
                        start: { local: '2024-06-01T10:00:00' },
                        end: { local: '2024-06-01T18:00:00' }
                    }
                ]
            };

            mockModule.socketNotificationReceived('EVENT_DATA_RESULT', payload);

            expect(mockModule.events.length).toBe(1);
            expect(mockModule.events[0].name).toBe('Test Event');
            expect(mockModule.currentEventIndex).toBe(0);
        });

        test('should filter events during socketNotificationReceived', () => {
            const mockModule = { ...moduleDefinition };
            mockModule.config = {
                doNotShow: ['Test.*'],
                timeZone: 'America/New_York'
            };
            mockModule.updateDom = jest.fn();

            const payload = {
                events: [
                    {
                        name: { text: 'Test Event' },
                        summary: 'Test Summary',
                        logo: null,
                        url: 'https://example.com/event',
                        start: { local: '2024-06-01T10:00:00' },
                        end: { local: '2024-06-01T18:00:00' }
                    },
                    {
                        name: { text: 'Other Event' },
                        summary: 'Other Summary',
                        logo: null,
                        url: 'https://example.com/other',
                        start: { local: '2024-06-02T10:00:00' },
                        end: { local: '2024-06-02T18:00:00' }
                    }
                ]
            };

            mockModule.socketNotificationReceived('EVENT_DATA_RESULT', payload);

            expect(mockModule.events.length).toBe(1);
            expect(mockModule.events[0].name).toBe('Other Event');
        });
    });
});
