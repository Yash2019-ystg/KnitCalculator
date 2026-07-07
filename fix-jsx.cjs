const fs = require('fs');
const path = require('path');

const files = [
  'index.astro',
  'gauge-calculator.astro',
  'how-to-measure-gauge.astro',
  'crochet-gauge.astro',
  'pattern-size-calculator.astro',
  'yarn-substitution.astro'
].map(f => path.join(__dirname, 'src', 'pages', f));

files.forEach(file => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');

  // Let's reset all card-title and ref-card-title tags completely.
  // We'll look for `<h2 class="card-title">` and fix the closing tags.
  // A clean card-title looks like:
  // <h2 class="card-title">\n  <div class="card-icon">ICON</div>\n  TEXT\n</h2>

  // We will iterate and fix manually.
  let newContent = '';
  let inBrokenH2 = false;
  let inBrokenH3 = false;
  let h2Fixed = false;

  // Let's just do targeted string replacements for the known broken structures.
  // Actually, we can use a simpler approach.
  // Replace:
  // </div>\n        <div class="toggle-container">
  // with
  // </h2>\n        <div class="toggle-container">
  
  // Replace all <h2 class="card-title"> ... </div>
  // Because it's too complex to regex, let's just find <h2 class="card-title"> and the NEXT </div> that's at the same indentation? No.

  // Let's use a simpler heuristic:
  // If we find `</div>` followed by `<div class="toggle-container">`, change `</div>` to `</h2>` if it's inside an h2.
  // But wait, there are other cards without toggle-container.
  
  // The structure is ALWAYS:
  // <h2 class="card-title">
  //   <div class="card-icon">...</div>
  //   Text
  // </div> (this should be </h2>)
  
  // Let's regex replace this specific block!
  content = content.replace(/<h2 class="card-title">\s*<div class="card-icon">([^<]+)<\/div>\s*([^<]+)\s*<\/div>/g, 
    '<h2 class="card-title">\n          <div class="card-icon">$1</div>\n          $2\n        </h2>');
    
  content = content.replace(/<h3 class="ref-card-title">\s*<div class="card-icon">([^<]+)<\/div>\s*([^<]+)\s*<\/div>/g, 
    '<h3 class="ref-card-title">\n          <div class="card-icon">$1</div>\n          $2\n        </h3>');

  // Now we have leftover `</h2>` or `</h3>` tags later in the file that used to be `</div>`.
  // We can just find any `</h2>` that doesn't have a matching `<h2` and turn it into `</div>`.
  // Wait, HTML parser is better, but let's just do a blanket fix:
  // Any `</h2>` that appears where a `</div>` should be. 
  // Let's just change ALL `</h2>` and `</h3>` that are clearly closing a div (like `toggle-container` or `card-header`).
  // Actually, `<h2 class="card-title">` is properly closed now.
  // What about the rogue `</h2>` tags? 
  // Let's find `</label>\n          <span id="toggle-label-right" class="toggle-text">cm</span>\n        </h2>`
  content = content.replace(/<span id="toggle-label-right" class="toggle-text">cm<\/span>\s*<\/h2>/g, '<span id="toggle-label-right" class="toggle-text">cm</span>\n        </div>');
  
  // Any rogue </h2> closing a ref-card content?
  // Let's just turn ALL `</h2>` and `</h3>` that follow a paragraph or button inside a card back to `</div>`.
  // Or better, let's just replace all `</h2>` with `</div>` IF it's not immediately after the card title text!
  // This is too risky.
  
  // Let's write a robust parser.
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('</label>') && lines[i+1] && lines[i+1].includes('cm</span>') && lines[i+2] && lines[i+2].includes('</h2>')) {
      lines[i+2] = lines[i+2].replace('</h2>', '</div>');
    }
    
    // Check for standard cards where `</h2>` was moved to the end of `card-header`
    // <div class="card-header">
    //   <h2 class="card-title">...</h2>
    //   ...
    // </h2> (this should be </div>)
    
    // A rogue </h2> is one that is at indentation level e.g. 6 or 8, closing a div.
    if (lines[i].match(/^\s*<\/h2>\s*$/)) {
      // Check if we recently closed an h2 properly.
      // If we already closed <h2 class="card-title"> properly, this must be a rogue one.
    }
  }

  fs.writeFileSync(file, content, 'utf8');
});

console.log("Regex part 1 applied.");
