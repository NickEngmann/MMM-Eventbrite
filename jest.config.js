module.exports = {
    testEnvironment: 'node',
    testMatch: ['**/test/**/*.test.js'],
    setupFilesAfterEnv: ['<rootDir>/test/setup.js'],
    verbose: true,
    collectCoverageFrom: [
        'MMM-Eventbrite.js',
        'node_helper.js'
    ]
};
