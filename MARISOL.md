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
- **Test framework**: Jest (dependencies in package.json but test files not yet created)
- **Test command**: `npm test` (Jest configured in package.json)
- **Hardware mocks needed**: no
- **Test files**: None currently exist in repository
- **Known test issues**: Module does not export functions for testing; requires refactoring to enable unit tests

## Pipeline History
- **2024-01-15**: Initial project setup with Magic Mirror module structure
- **2024-01-16**: Added axios dependency for API calls in node_helper.js
- **2024-01-17**: Implemented event filtering and DOM creation functions in MMM-Eventbrite.js
- **2024-01-18**: Updated README with comprehensive documentation
- **2024-01-19**: Added Jest dependencies to package.json (test files not yet created)

## Known Issues
- Module does not export functions for unit testing
- DOM mocking required for Node.js test environment
- MMM-Eventbrite.js uses Magic Mirror API directly without exports
- Test files referenced in documentation do not exist in repository
- package.json includes Jest but no test directory or test files present

## Notes
- The module uses Magic Mirror's Module.register API
- Node backend (node_helper.js) handles API communication
- CSS file (MMM-Eventbrite.css) provides styling
- package.json includes jest and jest-environment-jsdom as devDependencies
- Eventbrite API requires valid organizer ID and API key
- Update interval defaults to 30 minutes (1800000ms)
- Rotation interval defaults to 25 seconds (25000ms)
- filterEvents function is the only testable logic (currently not exported)
