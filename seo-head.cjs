const fs = require('fs');
const path = require('path');

const pageConfig = {
  'index.astro': {
    title: 'Free Knitting & Crochet Tools | StitchScale',
    description: 'Free knitting and crochet calculators — no sign-up required. Gauge converter, yarn substitution checker, pattern scaler, and beginner guide.',
    canonical: 'https://www.stitchscale.com/',
    schema: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "StitchScale",
      "url": "https://www.stitchscale.com",
      "description": "Free knitting and crochet calculators and guides",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://www.stitchscale.com/?s={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    }
  },
  'gauge-calculator.astro': {
    title: 'Knitting Gauge Calculator & Pattern Scaler | StitchScale',
    description: 'Free knitting gauge calculator. Paste your entire pattern and convert all stitch counts instantly. Includes repeat rounding and border stitch handling.',
    canonical: 'https://www.stitchscale.com/gauge-calculator',
    schema: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Knitting Gauge Calculator & Pattern Scaler",
      "url": "https://www.stitchscale.com/gauge-calculator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Web",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "description": "Free knitting gauge calculator. Paste your entire pattern and convert all stitch counts instantly. Includes repeat rounding and border stitch handling."
    }
  },
  'yarn-substitution.astro': {
    title: 'Yarn Substitution Calculator — Compatibility & Yardage | StitchScale',
    description: 'Check if your substitute yarn is compatible before you buy. Get a fiber behavior verdict and exact skein count — free, no sign-up.',
    canonical: 'https://www.stitchscale.com/yarn-substitution',
    schema: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Yarn Substitution Calculator",
      "url": "https://www.stitchscale.com/yarn-substitution",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Web",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "description": "Check if your substitute yarn is compatible before you buy. Get a fiber behavior verdict and exact skein count — free, no sign-up."
    }
  },
  'crochet-gauge.astro': {
    title: 'Crochet Gauge Calculator & Pattern Scaler | StitchScale',
    description: 'Free crochet gauge calculator and pattern scaler. Convert stitch counts, look up hook sizes, and decode crochet abbreviations instantly.',
    canonical: 'https://www.stitchscale.com/crochet-gauge',
    schema: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Crochet Gauge Calculator & Pattern Scaler",
      "url": "https://www.stitchscale.com/crochet-gauge",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Web",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "description": "Free crochet gauge calculator and pattern scaler. Convert stitch counts, look up hook sizes, and decode crochet abbreviations instantly."
    }
  },
  'how-to-measure-gauge.astro': {
    title: 'How to Measure Knitting Gauge — Complete Guide | StitchScale',
    description: 'Step-by-step guide to measuring knitting and crochet gauge correctly. Covers swatching, blocking, common mistakes, and what to do when gauge doesn\'t match.',
    canonical: 'https://www.stitchscale.com/how-to-measure-gauge',
    schema: {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "How to Measure Knitting & Crochet Gauge",
      "description": "Step-by-step guide to measuring knitting and crochet gauge correctly. Covers swatching, blocking, common mistakes, and what to do when gauge doesn't match.",
      "url": "https://www.stitchscale.com/how-to-measure-gauge",
      "author": { "@type": "Organization", "name": "StitchScale" },
      "publisher": { "@type": "Organization", "name": "StitchScale", "url": "https://www.stitchscale.com" }
    }
  },
  'pattern-size-calculator.astro': {
    title: 'Knitting Pattern Size Calculator — Resize Any Pattern | StitchScale',
    description: 'Scale knitting pattern measurements to fit your gauge. Includes construction type safety check — warns you when simple scaling won\'t work.',
    canonical: 'https://www.stitchscale.com/pattern-size-calculator',
    schema: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Knitting Pattern Size Calculator",
      "url": "https://www.stitchscale.com/pattern-size-calculator",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Web",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "description": "Scale knitting pattern measurements to fit your gauge. Includes construction type safety check — warns you when simple scaling won't work."
    }
  }
};

Object.keys(pageConfig).forEach(filename => {
  const filePath = path.join(__dirname, 'src', 'pages', filename);
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');
  const config = pageConfig[filename];

  // 1. Update <title>
  if (/<title>.*?<\/title>/s.test(content)) {
    content = content.replace(/<title>.*?<\/title>/s, `<title>${config.title}</title>`);
  } else {
    content = content.replace(/<head>/, `<head>\n  <title>${config.title}</title>`);
  }

  // 2. Update or insert <meta name="description">
  if (/<meta\s+name="description"\s+content="[^"]*".*?>/s.test(content)) {
    content = content.replace(/<meta\s+name="description"\s+content="[^"]*".*?>/s, `<meta name="description" content="${config.description}">`);
  } else {
    content = content.replace(/<head>/, `<head>\n  <meta name="description" content="${config.description}">`);
  }

  // 3. Update or insert <link rel="canonical">
  if (/<link\s+rel="canonical"\s+href="[^"]*".*?>/s.test(content)) {
    content = content.replace(/<link\s+rel="canonical"\s+href="[^"]*".*?>/s, `<link rel="canonical" href="${config.canonical}">`);
  } else {
    content = content.replace(/<head>/, `<head>\n  <link rel="canonical" href="${config.canonical}">`);
  }

  // 4. Update JSON-LD (remove existing if present, add new)
  content = content.replace(/<script type="application\/ld\+json">.*?<\/script>/gs, '');
  const jsonLd = `\n  <script type="application/ld+json">\n${JSON.stringify(config.schema, null, 2)}\n  </script>\n`;
  content = content.replace(/<\/head>/, `${jsonLd}</head>`);

  // 5. Fonts display=swap
  // Look for googleapis.com/css2 and ensure &display=swap is present
  content = content.replace(/href="https:\/\/fonts\.googleapis\.com\/css2\?family=([^"&]+)"/g, 'href="https://fonts.googleapis.com/css2?family=$1&display=swap"');
  
  // 6. Meta viewport
  if (!/<meta\s+name="viewport"/.test(content)) {
    content = content.replace(/<head>/, `<head>\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">`);
  }

  fs.writeFileSync(filePath, content, 'utf8');
});
console.log("Head tags updated successfully.");
