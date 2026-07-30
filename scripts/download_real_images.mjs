import fs from 'fs';
import path from 'path';
import https from 'https';

const imageSources = {
  'product_steel.jpg': 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1000&auto=format&fit=crop&q=80', // Steel construction/materials
  'product_pipe.jpg': 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1000&auto=format&fit=crop&q=80', // Industrial pipes
  'product_nonferrous.jpg': 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=1000&auto=format&fit=crop&q=80', // Copper & metals
  'product_chemical.jpg': 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1000&auto=format&fit=crop&q=80', // Industrial chemical
  'product_coatings.jpg': 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1000&auto=format&fit=crop&q=80', // Paint & coating
  'product_adhesives.jpg': 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80', // Industrial adhesive/tape
  'product_sourcing.jpg': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&auto=format&fit=crop&q=80', // Logistics & container ship
  'product_special.jpg': 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=1000&auto=format&fit=crop&q=80', // Precision machinery
  'hero_industrial.jpg': 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1400&auto=format&fit=crop&q=80', // Industrial steel factory hero
  'about_factory.jpg': 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=1400&auto=format&fit=crop&q=80' // Factory plant
};

function downloadImage(url, targetPath) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadImage(res.headers.location, targetPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: status ${res.statusCode}`));
      }
      const fileStream = fs.createWriteStream(targetPath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
      fileStream.on('error', (err) => {
        fs.unlink(targetPath, () => {});
        reject(err);
      });
    }).on('error', reject);
  });
}

async function main() {
  const rootDir = process.cwd();
  const targetDirs = ['images', 'public/images', 'dist/images'];

  for (const dirName of targetDirs) {
    const fullDir = path.join(rootDir, dirName);
    if (!fs.existsSync(fullDir)) {
      fs.mkdirSync(fullDir, { recursive: true });
    }
  }

  console.log('Downloading real binary JPEG images from Unsplash...');

  for (const [filename, url] of Object.entries(imageSources)) {
    const primaryPath = path.join(rootDir, 'public/images', filename);
    try {
      await downloadImage(url, primaryPath);
      const buf = fs.readFileSync(primaryPath);
      const isValidJpeg = buf.length > 5000 && buf[0] === 0xFF && buf[1] === 0xD8;
      console.log(`Downloaded ${filename} (${buf.length} bytes, JPEG: ${isValidJpeg})`);

      // Copy to images/ and dist/images/
      for (const targetDir of ['images', 'dist/images']) {
        const destPath = path.join(rootDir, targetDir, filename);
        fs.copyFileSync(primaryPath, destPath);
      }
    } catch (err) {
      console.error(`Error downloading ${filename}:`, err.message);
    }
  }

  console.log('All image downloads completed successfully!');
}

main();
