const fs = require('fs');
const path = require('path');

const gaCode = `
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-VBJEPFF37R"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());

    gtag('config', 'G-VBJEPFF37R');
  </script>`;

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.astro'));

for (const file of files) {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (!content.includes('G-VBJEPFF37R')) {
    // Inject right after the <head> tag
    content = content.replace(/<head>/, `<head>\n${gaCode}`);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Added Google Analytics to: ' + file);
  } else {
    console.log('Google Analytics already in: ' + file);
  }
}
console.log('Done injecting Google Analytics');
