const https = require('https');
const fs = require('fs');
const sharp = require('sharp');

const url = 'https://www.codebuff.com/api/v1/generate-image/2dde7c24-3a58-46fb-9125-026361f62732.jpg';

function get(u) {
    return new Promise((resolve, reject) => {
        https.get(u, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return get(res.headers.location).then(resolve, reject);
            }
            if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode));
            const chunks = [];
            res.on('data', (c) => chunks.push(c));
            res.on('end', () => resolve(Buffer.concat(chunks)));
        }).on('error', reject);
    });
}

function patch(file, pairs) {
    let s = fs.readFileSync(file, 'utf8');
    const eol = s.includes('\r\n') ? '\r\n' : '\n';
    for (const [oldS, newS] of pairs) {
        const o = oldS.replace(/\n/g, eol);
        const n = newS.replace(/\n/g, eol);
        const parts = s.split(o);
        if (parts.length !== 2) throw new Error(file + ': expected 1 match, got ' + (parts.length - 1) + ' for ' + oldS.slice(0, 50));
        s = parts.join(n);
    }
    fs.writeFileSync(file, s);
}

const indexPairs = [
    [
`                    <img src="https://images.pexels.com/photos/30265371/pexels-photo-30265371.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1600"
                         alt="Gaming desk with a monitor and a blue-lit PC tower with a glass side panel"
                         width="1600" height="1066">`,
`                    <img src="hero-abs-cyclone.jpg"
                         alt="Gaming desk setup with the ABS Cyclone Aqua: a black tower with a glass side panel and blue and purple RGB fans, a curved monitor, keyboard, mouse, and headset in a midnight-blue lit room"
                         width="1248" height="832">`
    ],
    [
`                            Each build uses a photo from its Newegg, Amazon, or
                            Walmart listing, so you see the exact PC. The home
                            page photo is from Pexels.`,
`                            Each build uses a photo from its Newegg, Amazon, or
                            Walmart listing, so you see the exact PC. The home
                            page setup image is an illustration made for this
                            demo, based on the ABS Cyclone Aqua listing photo.`
    ],
    [
`                            take place. Product names, brands, and logos belong
                            to their owners, and the photos come from Pexels.
                            VOLTIX is not affiliated with Newegg, Amazon, or
                            Walmart.`,
`                            take place. Product names, brands, and logos belong
                            to their owners. Product photos come from the store
                            listings, and the home page setup image is an
                            illustration made for this demo. VOLTIX is not
                            affiliated with Newegg, Amazon, or Walmart.`
    ],
    [
`                <p>Photos from <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer">Pexels</a>.</p>`,
`                <p>Product photos from store listings. Home page setup image is an illustration made for this demo.</p>`
    ],
    [
`                    <li>Product photos come from each Newegg, Amazon, and Walmart listing. They belong to their owners.</li>
                    <li><a href="https://www.pexels.com/photo/modern-desktop-setup-with-gaming-pc-and-monitor-30265371/" target="_blank" rel="noopener noreferrer">Modern Desktop Setup with Gaming PC and Monitor</a> by Atahan Demir, from Pexels (home page photo)</li>`,
`                    <li>Product photos come from each Newegg, Amazon, and Walmart listing. They belong to their owners.</li>
                    <li>Home page setup image: an illustration made for this demo, based on the ABS Cyclone Aqua listing photo. It is not a photo of a physical PC.</li>`
    ]
];

const readmePairs = [
    [
`- Each build card, build detail, and top deal uses a product photo loaded from the store's own listing image. The home page photo is from Pexels (see [CREDITS.md](CREDITS.md)).`,
`- Each build card, build detail, and top deal uses a product photo loaded from the store's own listing image. The home page setup image is an illustration made for this demo, based on the ABS Cyclone Aqua listing photo (see [CREDITS.md](CREDITS.md)).`
    ],
    [
`- \`favicon.svg\` — site icon (emblem only)
`,
`- \`favicon.svg\` — site icon (emblem only)
- \`hero-abs-cyclone.jpg\` — home page setup image (illustration based on the ABS Cyclone Aqua listing photo)
`
    ]
];

const creditsPairs = [
    [
`## Home page photo

The home page hero photo is from Pexels and is used under the free Pexels license:
https://www.pexels.com/license/

| Where it is used | Photo title | Photographer | Source |
| --- | --- | --- | --- |
| Home hero | Modern Desktop Setup with Gaming PC and Monitor | Atahan Demir | https://www.pexels.com/photo/modern-desktop-setup-with-gaming-pc-and-monitor-30265371/ |`,
`## Home page image

The home page hero image (\`hero-abs-cyclone.jpg\`) is an illustration made for this demo. It was generated for VOLTIX with the ABS Cyclone Aqua listing photo as a reference:
https://c1.neweggimages.com/productimage/nb1280/83-362-066-02.jpg

It shows a gaming desk setup with a tower styled like the ABS Cyclone Aqua. It is not a photo of a physical PC, and the tower in it is not an exact unit.`
    ]
];

(async () => {
    const buf = await get(url);
    console.log('downloaded bytes', buf.length);
    const info = await sharp(buf).jpeg({ quality: 84, mozjpeg: true }).toFile('hero-abs-cyclone.jpg');
    console.log('wrote hero-abs-cyclone.jpg', info.width, info.height, info.size);

    patch('index.html', indexPairs);
    patch('README.md', readmePairs);
    patch('CREDITS.md', creditsPairs);
    console.log('text files patched');
})().catch((e) => { console.error(e); process.exit(1); });
