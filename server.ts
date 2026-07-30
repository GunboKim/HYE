import express from 'express';
import path from 'path';
import fs from 'fs';

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

// CORS & Cross-Origin-Resource-Policy for iframe previews
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  next();
});

// Serve static assets with proper headers
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { maxAge: '1h' }));
}
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir, { maxAge: '1h' }));
}
app.use(express.static(rootDir, { maxAge: '1h' }));

// Explicit static routes for images and logo
app.use('/images', express.static(path.join(rootDir, 'public/images')));
app.use('/images', express.static(path.join(rootDir, 'images')));
app.use('/logo', express.static(path.join(rootDir, 'public/logo')));
app.use('/logo', express.static(path.join(rootDir, 'logo')));

// HTML Page routing
app.get('/', (req, res) => {
  const fileInDist = path.join(distDir, 'index.html');
  if (fs.existsSync(fileInDist)) {
    res.sendFile(fileInDist);
  } else {
    res.sendFile(path.join(rootDir, 'index.html'));
  }
});

app.get('/company', (req, res) => {
  const fileInDist = path.join(distDir, 'company.html');
  if (fs.existsSync(fileInDist)) {
    res.sendFile(fileInDist);
  } else {
    res.sendFile(path.join(rootDir, 'company.html'));
  }
});

app.get('/products', (req, res) => {
  const fileInDist = path.join(distDir, 'products.html');
  if (fs.existsSync(fileInDist)) {
    res.sendFile(fileInDist);
  } else {
    res.sendFile(path.join(rootDir, 'products.html'));
  }
});

getContactRoute();

function getContactRoute() {
  app.get('/contact', (req, res) => {
    const fileInDist = path.join(distDir, 'contact.html');
    if (fs.existsSync(fileInDist)) {
      res.sendFile(fileInDist);
    } else {
      res.sendFile(path.join(rootDir, 'contact.html'));
    }
  });
}

// Fallback route handler
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.includes('.')) {
    const cleanPath = req.path.replace(/^\//, '');
    const distHtml = path.join(distDir, `${cleanPath}.html`);
    const rootHtml = path.join(rootDir, `${cleanPath}.html`);

    if (fs.existsSync(distHtml)) {
      return res.sendFile(distHtml);
    } else if (fs.existsSync(rootHtml)) {
      return res.sendFile(rootHtml);
    } else {
      return res.sendFile(path.join(rootDir, 'index.html'));
    }
  }
  next();
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`HANYANG ENTERPRISE Official Website running on http://0.0.0.0:${PORT}`);
});
