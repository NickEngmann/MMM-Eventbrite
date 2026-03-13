// Magic Mirror module for Eventbrite events
// This file exports the module definition for testing purposes

const defaults = {
    updateInterval: 1800000, // How often to fetch new data (in milliseconds)
    rotateInterval: 25000, // How often to switch between events (in milliseconds)
    apiKey: "",
    organizerId: "",
    timeZone: "America/New_York",
    doNotShow: [] // Default to an empty array if not specified
};

const getStyles = function() {
    return ["MMM-Eventbrite.css"];
};

const filterEvents = function(events, doNotShow) {
    if (!doNotShow || !Array.isArray(doNotShow)) {
        return events; // Return early if doNotShow is not configured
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
                return true; // Keep the event, assuming the pattern is invalid
            }
        }
        return true; // Include this event if none of the patterns matched
    });
};

const createEventDom = function(event, timeZone) {
    var wrapper = document.createElement("div");
    wrapper.className = "event-module-wrapper";
    
    if (event) {
        var eventName = document.createElement("div");
        eventName.className = "event-name";
        eventName.innerHTML = `${event.name}`;
        wrapper.appendChild(eventName);

        var eventSummary = document.createElement("div");
        eventSummary.className = "event-summary";
        eventSummary.innerHTML = `${event.summary}`;
        wrapper.appendChild(eventSummary);

        if (event.logoOriginalUrl !== "undefined") {
            var eventLogo = new Image();
            eventLogo.className = "event-logo";
            eventLogo.src = event.logoOriginalUrl;
            eventLogo.alt = "Event Logo";
            wrapper.appendChild(eventLogo);
        }

        if (event.url !== "undefined") {
            var eventUrl = document.createElement("div");
            eventUrl.className = "event-url";
            eventUrl.innerHTML = `${event.url}`;
            wrapper.appendChild(eventUrl);

            var qrCodeImage = new Image();
            qrCodeImage.className = "event-qr-code";
            qrCodeImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(event.url)}`;
            qrCodeImage.alt = "QR Code";
            qrCodeImage.style.paddingTop = "10px";
            qrCodeImage.style.width = "350px";
            wrapper.appendChild(qrCodeImage);
        }

        var startDateTime = new Date(event.start);
        var formattedStart = startDateTime.toLocaleString('en-US', {
            timeZone: timeZone,
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: true
        });
        var eventStart = document.createElement("div");
        eventStart.className = "event-start";
        eventStart.innerHTML = `Start: ${formattedStart}`;
        wrapper.appendChild(eventStart);

        var endDateTime = new Date(event.end);
        var formattedEnd = endDateTime.toLocaleString('en-US', {
            timeZone: timeZone,
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: true
        });
        var eventEnd = document.createElement("div");
        eventEnd.className = "event-end";
        eventEnd.innerHTML = `End: ${formattedEnd}`;
        wrapper.appendChild(eventEnd);
    } else {
        wrapper.innerHTML = "Loading events...";
    }

    return wrapper;
};

// Module definition for Magic Mirror
const moduleDefinition = {
    defaults: defaults,
    getStyles: getStyles,
    filterEvents: filterEvents,
    createEventDom: createEventDom,
    currentEventIndex: 0,
    events: [],
    
    start: function() {
        this.events = [];
        this.sendSocketNotification("GET_EVENT_DATA", {apiKey: this.config.apiKey, organizerId: this.config.organizerId});
        setInterval(() => {
            this.sendSocketNotification("GET_EVENT_DATA", {apiKey: this.config.apiKey, organizerId: this.config.organizerId});
        }, this.config.updateInterval);

        setInterval(() => {
            if(this.events.length > 0) {
                this.currentEventIndex = (this.currentEventIndex + 1) % this.events.length;
                this.updateDom(1000);
            }
        }, this.config.rotateInterval);
    },

    socketNotificationReceived: function(notification, payload) {
        if (notification === "EVENT_DATA_RESULT") {
            let events = payload.events.map(event => ({
                name: event.name.text || "undefined",
                summary: event.summary || "undefined",
                logoOriginalUrl: event.logo ? event.logo.original.url : "undefined",
                url: event.url || "undefined",
                start: event.start.local || "undefined",
                end: event.end.local || "undefined"
            }));

            events = this.filterEvents(events, this.config.doNotShow);

            this.events = events;
            this.currentEventIndex = 0;
            this.updateDom(1000);
        }
    },

    getDom: function() {
        const event = this.events[this.currentEventIndex];
        return createEventDom(event, this.config.timeZone);
    }
};

// Export for testing
module.exports = {
    defaults,
    getStyles,
    filterEvents,
    createEventDom,
    moduleDefinition
};

// Magic Mirror registration (only runs in Magic Mirror environment)
if (typeof Module !== 'undefined') {
    Module.register("MMM-Eventbrite", moduleDefinition);
}
