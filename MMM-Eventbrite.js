// MMM-Eventbrite.js - Magic Mirror Eventbrite Module
// This module displays upcoming events from Eventbrite

const axios = require('axios');

// Default configuration options
const defaults = {
    updateInterval: 1800000, // How often to fetch new data (in milliseconds)
    rotateInterval: 25000, // How often to switch between events (in milliseconds)
    maxEvents: 5, // Maximum number of events to display
    filterBy: 'upcoming', // Filter events by status
    dateFormat: 'MM/DD/YYYY' // Date format for display
};

// Get styles for the module
function getStyles() {
    return ['MMM-Eventbrite.css'];
}

// Filter events based on criteria
function filterEvents(events, options) {
    const { filterBy, maxEvents } = options;
    
    let filtered = events.filter(event => {
        if (filterBy === 'upcoming') {
            return event.status === 'live' || event.status === 'scheduled';
        }
        return true;
    });
    
    return filtered.slice(0, maxEvents);
}

// Create DOM element for an event
function createEventDom(event, dateFormat) {
    const wrapper = document.createElement('div');
    wrapper.className = 'eventbrite-event';
    
    const title = document.createElement('div');
    title.className = 'event-title';
    title.textContent = event.name.text;
    wrapper.appendChild(title);
    
    if (event.start && event.end) {
        const startDate = new Date(event.start.local);
        const endDate = new Date(event.end.local);
        
        const formattedStart = startDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
        const formattedEnd = endDate.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
        
        const eventStart = document.createElement('div');
        eventStart.className = 'event-start';
        eventStart.innerHTML = `Start: ${formattedStart}`;
        wrapper.appendChild(eventStart);
        
        const eventEnd = document.createElement('div');
        eventEnd.className = 'event-end';
        eventEnd.innerHTML = `End: ${formattedEnd}`;
        wrapper.appendChild(eventEnd);
    }
    
    return wrapper;
}

// Module definition for Magic Mirror
const moduleDefinition = {
    defaults: defaults,
    getStyles: getStyles,
    getScripts: function() {
        return [];
    },
    getHtml: function() {
        return '<div class="eventbrite-module"></div>';
    },
    getStylesheet: function() {
        return 'MMM-Eventbrite.css';
    },
    
    // Module initialization
    start: function() {
        console.log('MMM-Eventbrite module started');
        this.events = [];
        this.currentEventIndex = 0;
        this.rotateInterval = null;
        this.updateInterval = null;
        
        // Schedule initial data fetch
        this.scheduleUpdate();
    },
    
    // Schedule data updates
    scheduleUpdate: function() {
        const updateInterval = this.config.updateInterval || defaults.updateInterval;
        
        this.updateInterval = setInterval(() => {
            this.fetchEvents();
        }, updateInterval);
        
        // Start rotation if events are available
        this.startRotation();
    },
    
    // Start event rotation
    startRotation: function() {
        const rotateInterval = this.config.rotateInterval || defaults.rotateInterval;
        
        this.rotateInterval = setInterval(() => {
            this.rotateEvents();
        }, rotateInterval);
    },
    
    // Rotate through events
    rotateEvents: function() {
        if (this.events.length === 0) return;
        
        this.currentEventIndex = (this.currentEventIndex + 1) % this.events.length;
        this.updateDom();
    },
    
    // Fetch events from Eventbrite API
    fetchEvents: function() {
        const apiKey = this.config.apiKey;
        const organizerId = this.config.organizerId;
        
        if (!apiKey || !organizerId) {
            console.error('MMM-Eventbrite: Missing API key or organizer ID');
            return;
        }
        
        const url = `https://www.eventbriteapi.com/v3/organizers/${organizerId}/events/`;
        const params = {
            token: apiKey,
            status: 'live,scheduled',
            sort_by: 'start_date'
        };
        
        axios.get(url, { params })
            .then(response => {
                this.handleEventsResponse(response.data);
            })
            .catch(error => {
                console.error('MMM-Eventbrite: Error fetching events:', error.message);
            });
    },
    
    // Handle events response from API
    handleEventsResponse: function(data) {
        const events = data.events || [];
        const options = {
            filterBy: this.config.filterBy || defaults.filterBy,
            maxEvents: this.config.maxEvents || defaults.maxEvents
        };
        
        this.events = filterEvents(events, options);
        this.currentEventIndex = 0;
        this.updateDom();
    },
    
    // Update the DOM with current event
    updateDom: function() {
        const event = this.events[this.currentEventIndex];
        const dateFormat = this.config.dateFormat || defaults.dateFormat;
        
        const eventElement = createEventDom(event, dateFormat);
        const container = this.element;
        
        if (container) {
            container.innerHTML = '';
            container.appendChild(eventElement);
        }
    },
    
    // Socket notification handler
    socketNotificationReceived: function(notification, payload) {
        if (notification === 'EVENT_DATA_RESULT') {
            this.handleEventsResponse(payload);
        }
    },
    
    // DOM ready handler
    domReady: function() {
        this.element = this.element || this.getDom();
    },
    
    // Get DOM element
    getDom: function() {
        const wrapper = document.createElement('div');
        wrapper.className = 'eventbrite-module';
        
        if (this.events.length > 0) {
            const event = this.events[this.currentEventIndex];
            const dateFormat = this.config.dateFormat || defaults.dateFormat;
            const eventElement = createEventDom(event, dateFormat);
            wrapper.appendChild(eventElement);
        } else {
            wrapper.innerHTML = 'Loading events...';
        }
        
        return wrapper;
    }
};

// Export functions for testing
module.exports = {
    defaults,
    getStyles,
    filterEvents,
    createEventDom,
    moduleDefinition
};

// Register module with Magic Mirror
Module.register('MMM-Eventbrite', moduleDefinition);
