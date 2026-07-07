const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'src', 'pages');

fs.readdirSync(dir).filter(f=>f.endsWith('.astro')).forEach(f => {
  let content = fs.readFileSync(path.join(dir, f), 'utf8');
  
  // 1. Fix toggle-container trailing tag.
  // Previous script turned </div> into </h2> for the toggle-container ending.
  content = content.replace(/<\/label>\s*<span([^>]*)>cm<\/span>\s*<\/h2>/g, '</label>\n          <span$1>cm</span>\n        </div>');
  
  // 2. Fix the card-title broken structure:
  // <h2 class="card-title">
  //   <div class="card-icon">ICON</div>
  //   Text
  // </div>
  // Turn that </div> into </h2>
  content = content.replace(/<h2 class="card-title">\s*<div class="card-icon">([^<]+)<\/div>\s*([^<]+)\s*<\/div>/g, '<h2 class="card-title">\n          <div class="card-icon">$1</div>\n          $2\n        </h2>');
  
  // 3. Same for ref-card-title (H3)
  content = content.replace(/<h3 class="ref-card-title">\s*<div class="card-icon">([^<]+)<\/div>\s*([^<]+)\s*<\/div>/g, '<h3 class="ref-card-title">\n          <div class="card-icon">$1</div>\n          $2\n        </h3>');

  fs.writeFileSync(path.join(dir, f), content, 'utf8');
});

console.log('Fixed tags');
