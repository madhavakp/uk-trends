// Loads ../data.js in Node. In the browser, data.js sets window.TOPICS;
// here we create a fake `window` object first so the same file works.
globalThis.window = {};
require('../data.js');
module.exports = window.TOPICS;
