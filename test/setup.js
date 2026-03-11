// Setup file for testing MMM-Eventbrite module
// Mock DOM elements for Node.js environment

class MockElement {
    constructor(tagName) {
        this.tagName = tagName;
        this.className = '';
        this.innerHTML = '';
        this.children = [];
        this.childNodes = [];
        this.style = {};
        this.dataset = {};
    }

    appendChild(child) {
        this.children.push(child);
        this.childNodes.push(child);
    }

    setAttribute(name, value) {
        if (name === 'class') {
            this.className = value;
        } else if (name.startsWith('data-')) {
            this.dataset[name.slice(5)] = value;
        }
    }

    getAttribute(name) {
        if (name === 'class') {
            return this.className;
        } else if (name.startsWith('data-')) {
            return this.dataset[name.slice(5)];
        }
        return null;
    }

    insertBefore(newNode, refNode) {
        if (refNode) {
            const index = this.childNodes.indexOf(refNode);
            this.childNodes.splice(index, 0, newNode);
        } else {
            this.appendChild(newNode);
        }
    }

    removeChild(child) {
        const index = this.childNodes.indexOf(child);
        if (index > -1) {
            this.childNodes.splice(index, 1);
        }
    }

    replaceChild(newChild, oldChild) {
        const index = this.childNodes.indexOf(oldChild);
        if (index > -1) {
            this.childNodes[index] = newChild;
        }
    }

    querySelector(selector) {
        // Simple selector implementation for testing
        if (selector.startsWith('.')) {
            const className = selector.slice(1);
            return this.children.find(child => child.className.includes(className));
        } else if (selector.startsWith('#')) {
            const id = selector.slice(1);
            return this.children.find(child => child.id === id);
        }
        return null;
    }

    querySelectorAll(selector) {
        // Simple selector implementation for testing
        if (selector.startsWith('.')) {
            const className = selector.slice(1);
            return this.children.filter(child => child.className.includes(className));
        }
        return [];
    }
}

const mockDocument = {
    createElement: function(tag) {
        const tags = {
            'div': MockElement,
            'span': MockElement,
            'a': MockElement,
            'img': MockElement,
            'h1': MockElement,
            'h2': MockElement,
            'h3': MockElement,
            'h4': MockElement,
            'strong': MockElement,
            'em': MockElement
        };
        return new (tags[tag] || MockElement)(tag);
    }
};

global.document = mockDocument;
global.window = {};

// Mock Magic Mirror Module API
global.Module = {
    register: function(name, defaults) {
        console.log(`Module ${name} registered with defaults:`, defaults);
        return { defaults: defaults };
    }
};
