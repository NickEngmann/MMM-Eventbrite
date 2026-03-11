const { filterEvents, createEventDom, defaults, moduleDefinition } = require('../MMM-Eventbrite');

// Test data for filtering
const mockEvents = [
    { id: '1', name: { text: 'Event 1' }, status: 'live', start: { local: '2024-01-20T10:00:00' }, end: { local: '2024-01-20T12:00:00' } },
    { id: '2', name: { text: 'Event 2' }, status: 'cancelled', start: { local: '2024-01-21T10:00:00' }, end: { local: '2024-01-21T12:00:00' } },
    { id: '3', name: { text: 'Event 3' }, status: 'scheduled', start: { local: '2024-01-22T10:00:00' }, end: { local: '2024-01-22T12:00:00' } }
];

describe('filterEvents', () => {
    test('filters upcoming events correctly', () => {
        const options = { filterBy: 'upcoming', maxEvents: 10 };
        const filtered = filterEvents(mockEvents, options);
        expect(filtered.length).toBe(2);
        expect(filtered[0].name.text).toBe('Event 1');
        expect(filtered[1].name.text).toBe('Event 3');
    });

    test('respects maxEvents limit', () => {
        const options = { filterBy: 'upcoming', maxEvents: 1 };
        const filtered = filterEvents(mockEvents, options);
        expect(filtered.length).toBe(1);
    });

    test('returns all events when filterBy is not upcoming', () => {
        const options = { filterBy: 'all', maxEvents: 10 };
        const filtered = filterEvents(mockEvents, options);
        expect(filtered.length).toBe(3);
    });
});

describe('createEventDom', () => {
    test('creates DOM element with event data', () => {
        const event = mockEvents[0];
        const element = createEventDom(event, 'MM/DD/YYYY');
        expect(element.className).toBe('eventbrite-event');
        expect(element.querySelector('.event-title').textContent).toBe('Event 1');
    });

    test('includes start and end dates', () => {
        const event = mockEvents[0];
        const element = createEventDom(event, 'MM/DD/YYYY');
        expect(element.querySelector('.event-start')).toBeTruthy();
        expect(element.querySelector('.event-end')).toBeTruthy();
    });

    test('handles events without dates', () => {
        const event = { id: '4', name: { text: 'Event 4' } };
        const element = createEventDom(event, 'MM/DD/YYYY');
        expect(element.querySelector('.event-title').textContent).toBe('Event 4');
    });
});

describe('defaults', () => {
    test('has correct default values', () => {
        expect(defaults.updateInterval).toBe(1800000);
        expect(defaults.rotateInterval).toBe(25000);
        expect(defaults.maxEvents).toBe(5);
        expect(defaults.filterBy).toBe('upcoming');
        expect(defaults.dateFormat).toBe('MM/DD/YYYY');
    });
});

describe('moduleDefinition', () => {
    test('has required methods', () => {
        expect(moduleDefinition.start).toBeDefined();
        expect(moduleDefinition.fetchEvents).toBeDefined();
        expect(moduleDefinition.updateDom).toBeDefined();
    });

    test('has getStyles method', () => {
        expect(moduleDefinition.getStyles).toBeDefined();
        expect(moduleDefinition.getStyles()).toEqual(['MMM-Eventbrite.css']);
    });
});

describe('MMM-Eventbrite module integration', () => {
    let mockModule;

    beforeEach(() => {
        mockModule = {
            config: {
                organizerId: 'test-organizer',
                apiKey: 'test-api-key',
                updateInterval: 1000,
                rotateInterval: 100,
                maxEvents: 5,
                filterBy: 'upcoming',
                dateFormat: 'MM/DD/YYYY'
            },
            events: [],
            currentEventIndex: 0,
            element: {
                innerHTML: '',
                appendChild: jest.fn(),
            },
            socketNotificationReceived: jest.fn(),
            getDom: jest.fn()
        };
    });

    test('initializes with empty events', () => {
        expect(mockModule.events.length).toBe(0);
    });

    test('handles EVENT_DATA_RESULT notification', () => {
        const payload = {
            events: [
                { id: '1', name: { text: 'Test Event' }, status: 'live', start: { local: '2024-01-20T10:00:00' }, end: { local: '2024-01-20T12:00:00' } }
            ]
        };
        mockModule.socketNotificationReceived('EVENT_DATA_RESULT', payload);
        expect(mockModule.events.length).toBe(1);
        expect(mockModule.events[0].name.text).toBe('Test Event');
    });

    test('filters events by status', () => {
        const payload = {
            events: [
                { id: '1', name: { text: 'Live Event' }, status: 'live', start: { local: '2024-01-20T10:00:00' }, end: { local: '2024-01-20T12:00:00' } },
                { id: '2', name: { text: 'Other Event' }, status: 'cancelled', start: { local: '2024-01-21T10:00:00' }, end: { local: '2024-01-21T12:00:00' } }
            ]
        };
        mockModule.socketNotificationReceived('EVENT_DATA_RESULT', payload);
        expect(mockModule.events.length).toBe(1);
        expect(mockModule.events[0].name.text).toBe('Live Event');
    });
});
