const fs = require('fs');
const path = require('path');

const cssFix = `
/* Fixes for specific pattern-size-calculator sections */
.limitation-item, .callout-box {
  color: var(--text-body) !important;
}
.callout-box {
  background: var(--callout-bg) !important;
  border-left-color: var(--primary) !important;
}
.limitation-item {
  border-bottom-color: var(--table-border) !important;
}
.limitation-icon {
  color: #ef4444 !important;
}
`;

fs.appendFileSync(path.join(__dirname, 'public', 'theme.css'), cssFix);
console.log('Appended fixes to theme.css');
