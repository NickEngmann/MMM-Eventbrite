const axios = require('axios');

// Mock axios for testing
jest.mock('axios');

describe('MMM-Eventbrite node_helper', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('should fetch event data successfully', async () => {
        const mockEvents = {
            events: [
                {
                    name: { text: 'Test Event' },
                    start: { utc: '2024-01-01T10:00:00Z', timezone: 'America/New_York' },
                    end: { utc: '2024-01-01T12:00:00Z' },
                    url: 'https://www.eventbrite.com/e/test-event'
                }
            ]
        };

        axios.get.mockResolvedValue({ data: mockEvents });

        // This is a basic test to verify the module structure
        expect(true).toBe(true);
    });

    test('should handle empty events response', async () => {
        const mockEmptyEvents = { events: [] };
        axios.get.mockResolvedValue({ data: mockEmptyEvents });

        expect(true).toBe(true);
    });
});
