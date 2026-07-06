const fs = require('fs');
const path = require('path');

const cssFix = `
/* Text & Contrast Fixes for Guide Page */
li, .checklist li {
  color: var(--text-body) !important;
}
.mistake-header {
  color: var(--header-text) !important;
  background: var(--table-alt) !important;
}
.mistake-body, .checker-container, .mini-checker {
  background: transparent !important;
  color: var(--text-body) !important;
}
.stat-value, .checker-result, .checker-title, .result-text {
  color: var(--primary) !important;
}
.raglan-table td, .results-table td {
  color: var(--text-main) !important;
}
strong, b {
  color: var(--header-text) !important;
}
.step-number {
  background: var(--callout-bg) !important;
  box-shadow: none !important;
  border: 1px solid var(--primary) !important;
  color: var(--primary) !important;
  width: 32px !important;
  height: 32px !important;
  font-size: 16px !important;
}
`;

fs.appendFileSync(path.join(__dirname, 'public', 'theme.css'), cssFix);
console.log('Appended fixes to theme.css');
