// The words and the usage code for React and Vue, read from src/js/13-framework-code.js. Used by parts.cjs and pattern-pages.cjs, so all pages say the same.
const fs = require('fs'), path = require('path');
const text = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', '13-framework-code.js'), 'utf8').replace(/\r\n/g, '\n');
const part = (text.match(/\/\* shared:start[^\n]*\n([\s\S]*?)\/\* shared:end \*\//) || [])[1];
if (!part) throw new Error('No shared part in src/js/13-framework-code.js');
module.exports = new Function(part + '\nreturn FW;')();
