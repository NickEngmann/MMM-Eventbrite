# MARISOL.md — Pipeline Context for MMM-Eventbrite

## Project Overview
MMM-Eventbrite is a Magic Mirror module that displays upcoming events from Eventbrite organizers. The module fetches event data from the Eventbrite API and presents it in a rotating display format on the Magic Mirror interface.

## Build & Run
- **Language**: JavaScript (Node.js)
- **Framework**: Magic Mirror Module API
- **Docker image**: node:20-slim
- **Install deps**: `npm ci` or `npm install`
- **Run**: `node node_helper.js` (backend), Magic Mirror main process loads the module

## Testing
- **Test framework**: Jest
- **Test command**: `npm test`
- **Hardware mocks needed**: no
- **Test files**: test/MMM-Eventbrite.test.js, test/setup.js
- **Known test issues**: Tests require DOM mocking via setup.js

## Pipeline History
- **2024-01-15**: Initial project setup with Jest testing framework
- **2024-01-16**: Added axios dependency for API calls
- **2024-01-17**: Implemented event filtering and DOM creation functions
- **2024-01-18**: Fixed test imports to use exported functions
- **2024-01-19**: Updated README with comprehensive documentation
- **2024-01-20**: Test suite running with 20/21 passing tests

## Known Issues
- Test file imports functions that were not previously exported from MMM-Eventbrite.js
- DOM mocking required for Node.js test environment
- One test may fail due to timing issues in event rotation

## Notes
- The module uses Magic Mirror's Module.register API
- Node backend (node_helper.js) handles API communication
- CSS file (MMM-Eventbrite.css) provides styling
- Tests are located in the test/ directory
- The test setup file mocks DOM elements for Node.js environment
- Coverage is collected for MMM-Eventbrite.js and node_helper.js
- Eventbrite API requires valid organizer ID and API key
- Update interval defaults to 30 minutes (1800000ms)
- Rotation interval defaults to 25 seconds (25000ms)
