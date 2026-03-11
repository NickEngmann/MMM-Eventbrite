# MMM-Eventbrite

The MMM-Eventbrite module displays upcoming events from Eventbrite on your Magic Mirror. This module allows you to specify an organizer and display their public events, keeping you updated with the latest happenings.

## Features

- Displays upcoming Eventbrite events
- Configurable update interval
- Event rotation with customizable intervals
- Filtering by event status and date
- Clean, responsive design

## Installation

1. Navigate to your Magic Mirror's `modules` folder:
```sh
cd ~/MagicMirror/modules
```

2. Clone this repository:
```sh
git clone https://github.com/NickEngmann/MMM-Eventbrite.git
```

3. Install dependencies:
```sh
npm install
```

4. Add the module to your `config/config.js` file:
```javascript
modules: [
    {
        module: 'MMM-Eventbrite',
        position: 'bottom_right',
        config: {
            organizerId: 'YOUR_ORGANIZER_ID',
            apiKey: 'YOUR_EVENTBRITE_API_KEY',
            updateInterval: 1800000,
            rotateInterval: 25000,
            maxEvents: 5,
            filterBy: 'upcoming',
            dateFormat: 'MM/DD/YYYY'
        }
    }
]
```

## Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| organizerId | String | Required | Your Eventbrite organizer ID |
| apiKey | String | Required | Your Eventbrite API key |
| updateInterval | Number | 1800000 | How often to fetch new data (ms) |
| rotateInterval | Number | 25000 | How often to switch between events (ms) |
| maxEvents | Number | 5 | Maximum number of events to display |
| filterBy | String | 'upcoming' | Filter events by status |
| dateFormat | String | 'MM/DD/YYYY' | Date format for display |

## Usage

Once installed and configured, the module will:
- Fetch events from your Eventbrite organizer account
- Display event titles, dates, and times
- Rotate through events at the specified interval
- Update new events at the configured interval

## Running Tests

1. Install development dependencies:
```sh
npm install --save-dev jest
```

2. Run the test suite:
```sh
npm test
```

3. View test coverage:
```sh
npm test -- --coverage
```

## Development

### Project Structure

- `MMM-Eventbrite.js` - Main module implementation
- `node_helper.js` - Node.js backend for API calls
- `MMM-Eventbrite.css` - Module styling
- `test/` - Test files and setup
- `jest.config.js` - Jest configuration

### Testing

The test suite includes:
- Unit tests for event filtering logic
- DOM creation tests
- Integration tests for the module lifecycle
- Mock DOM elements for Node.js environment

### Dependencies

- `axios` - HTTP client for API calls
- `jest` - Testing framework

## License

ISC

## Author

NickEngmann
