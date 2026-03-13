// Setup file for testing MMM-Eventbrite module
// Mock DOM elements for Node.js environment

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

    getAttribute(name) {
        return this.attributes[name];
    }
}

class MockImage extends MockElement {
    constructor() {
        super('img');
        this.src = '';
        this.alt = '';
    }
}

// Mock global Image constructor for Node.js environment
global.Image = MockImage;
global.document = {
    createElement: (tag) => {
        const tags = {
            'div': MockElement,
            'img': MockImage,
            'a': MockElement,
            'span': MockElement,
            'p': MockElement,
            'h2': MockElement,
            'h3': MockElement,
            'h4': MockElement,
            'strong': MockElement,
            'em': MockElement
        };
        return new (tags[tag] || MockElement)(tag);
    }
};
