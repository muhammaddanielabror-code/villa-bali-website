# 🌴 Villa Bali - Luxury 3D Villa Rental Website

Website portfolio 3D interaktif untuk bisnis villa di Bali menggunakan Three.js vanilla.

![Villa Bali](https://via.placeholder.com/1200x600/2D5016/FFFFFF?text=Villa+Bali+Luxury+Villas)

## ✨ Features

- **🖼️ Interactive 3D Scene** - Full-screen Three.js scene dengan villa model
- **🏠 3D Villa Models** - 6 villa unik dengan model 3D low-poly yang berbeda
- **🎯 Interactive Hotspots** - Klik untuk lihat detail area villa
- **📱 Responsive Design** - Tampil sempurna di semua device
- **🎬 Smooth Animations** - Scroll animations, hover effects, transitions
- **📝 Villa Listings** - Grid gallery dengan filter lokasi
- **📧 Contact Form** - Booking inquiry form
- **💬 WhatsApp Integration** - Floating button untuk direct chat
- **⚡ Performance Optimized** - CDN resources, optimized 3D

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic structure |
| CSS3 | Styling with CSS Variables |
| JavaScript (ES6+) | Vanilla JS - no frameworks |
| Three.js | 3D rendering engine |
| Three.js OrbitControls | Camera controls |

## 📁 Project Structure

```
villa-bali-website/
├── index.html              # Main entry point
├── css/
│   └── style.css           # All styles
├── js/
│   ├── main.js             # Entry point
│   ├── scene.js            # Three.js scene setup
│   ├── villa-model.js      # 3D villa models
│   ├── controls.js         # User interactions
│   ├── animations.js       # Scroll & UI animations
│   ├── ui.js               # DOM & modal interactions
│   └── villa-data.js       # Villa data
├── netlify.toml            # Netlify config
├── PLAN.md                 # Project plan
└── README.md               # This file
```

## 🚀 Quick Start

### Local Development

1. **Clone atau download** folder project

2. **Buka dengan Live Server**
   ```bash
   # Using Python
   python -m http.server 8000

   # Or use VS Code Live Server extension
   ```

3. **Buka browser** ke `http://localhost:8000`

### Deployment ke Netlify

1. **Push ke GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/villa-bali-website.git
   git push -u origin main
   ```

2. **Connect ke Netlify**
   - Buka [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import from Git"
   - Connect GitHub repo
   - Deploy!

3. **Custom Domain** (optional)
   - Settings → Domain management → Add custom domain

## 🎨 Customization

### Ganti Villa Data

Edit `js/villa-data.js`:

```javascript
const villasData = {
    your-villa: {
        id: 'your-villa',
        name: 'Your Villa Name',
        location: 'Location, Bali',
        price: 2500000,
        priceDisplay: 'Rp 2.500.000',
        description: 'Your description...',
        features: ['Feature 1', 'Feature 2'],
        // ...
    }
};
```

### Ganti Color Theme

Edit `:root` section di `css/style.css`:

```css
:root {
    --color-primary: #YOUR_COLOR;
    --color-secondary: #YOUR_COLOR;
    --color-accent: #YOUR_COLOR;
    /* ... */
}
```

### Ganti WhatsApp Number

1. Search dan replace semua instance:
   - `6281234567890` → nomor baru (tanpa +)
   - Format: `62` + nomor (tanpa 0)

2. Contoh: `+62 812 3456 7890` → `6281234567890`

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ Safari iOS (limited WebGL performance)
- ⚠️ Low-end devices (may experience lag)

## ⚠️ Performance Notes

- 3D rendering requires WebGL support
- Recommended: devices with dedicated GPU
- Mobile: may experience reduced FPS
- Consider lazy loading 3D for mobile

## 📄 License

This project is for portfolio/demo purposes.

## 🙏 Credits

- [Three.js](https://threejs.org/) - 3D engine
- [Google Fonts](https://fonts.google.com/) - Typography
- [Netlify](https://netlify.com/) - Hosting

---

Made with ❤️ for Villa Bali
