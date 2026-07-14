# 🌴 Plan: Website 3D Villa Bali Portfolio

## Overview
Website portfolio 3D interaktif untuk bisnis villa di Bali menggunakan **Three.js vanilla** dengan fitur immersive experience, villa listings, dan contact form.

---

## Tech Stack
| Kategori | Pilihan | Alasan |
|----------|---------|--------|
| 3D Engine | Three.js (CDN) | Rekomendasi user, lightweight, dokumentasi lengkap |
| Styling | Vanilla CSS + CSS Variables | Simple, no build step |
| Hosting | Netlify | Rekomendasi user, gratis, easy CI/CD |
| Build | Single HTML + JS | Simple deployment |

---

## Features
1. **Hero Section** - Full-screen 3D scene dengan villa model
2. **Interactive 3D Showcase** - Orbit controls, zoom, clickable hotspots
3. **Villa Listings** - Grid gallery villa dengan filter
4. **Villa Detail Modal** - Info lengkap (fasilitas, harga, foto)
5. **Contact Section** - Booking inquiry form + WhatsApp CTA
6. **Immersive Animations** - Smooth scroll, parallax, transitions
7. **Responsive Design** - Mobile-friendly

---

## Project Structure
```
villa-bali-website/
├── index.html          # Main entry point
├── css/
│   └── style.css        # All styles
├── js/
│   ├── main.js          # Entry point, initialization
│   ├── scene.js         # Three.js scene setup
│   ├── villa-model.js   # Villa 3D model creation
│   ├── controls.js      # OrbitControls, interactions
│   ├── animations.js    # GSAP/Scroll animations
│   └── ui.js            # DOM interactions, modals
├── assets/
│   └── textures/        # 3D textures (placeholder)
├── README.md
└── netlify.toml         # Netlify config
```

---

## Implementation Phases

### Phase 1: Project Setup
- [ ] Buat folder structure
- [ ] Setup basic HTML dengan semantic structure
- [ ] Setup CSS variables untuk theming (Bali/nature colors)
- [ ] Include Three.js dari CDN

### Phase 2: 3D Scene Foundation
- [ ] Setup Three.js scene, camera, renderer
- [ ] Setup lighting (ambient + directional + point lights)
- [ ] Add OrbitControls untuk interaksi
- [ ] Add fog/atmosphere untuk depth
- [ ] Setup responsive canvas

### Phase 3: Villa 3D Model
- [ ] Create low-poly villa menggunakan Three.js primitives:
  - Main building (BoxGeometry)
  - Roof (ConeGeometry/Custom)
  - Pool (BoxGeometry dengan transparent material)
  - Trees (CylinderGeometry + ConeGeometry)
  - Ground plane dengan texture
- [ ] Add materials (PBR-like dengan MeshStandardMaterial)
- [ ] Create 3-4 villa variants

### Phase 4: Interactive Features
- [ ] Clickable hotspots di villa
- [ ] Camera animation ke villa saat diklik
- [ ] Info popup di hotspot locations
- [ ] Smooth camera transitions

### Phase 5: UI Components
- [ ] Navigation header
- [ ] Hero overlay dengan CTA
- [ ] Villa listings grid
- [ ] Villa detail modal
- [ ] Contact form
- [ ] WhatsApp floating button
- [ ] Footer

### Phase 6: Animations
- [ ] Scroll-triggered animations (Intersection Observer)
- [ ] Page load animation sequence
- [ ] Smooth scroll behavior
- [ ] Hover effects pada villa cards
- [ ] Parallax effects pada sections

### Phase 7: Content & Polish
- [ ] Add villa data (nama, deskripsi, fasilitas, harga)
- [ ] Placeholder images untuk villa gallery
- [ ] Add loading screen
- [ ] Error handling

### Phase 8: Deployment
- [ ] Setup GitHub repository
- [ ] Connect ke Netlify
- [ ] Setup custom domain (optional)
- [ ] SEO meta tags
- [ ] Performance optimization

---

## Design Direction

### Color Palette
```
Primary:     #2D5016 (Deep Forest Green)
Secondary:   #C4A962 (Golden Bamboo)
Accent:      #1E5631 (Tropical Green)
Background:  #FAF8F5 (Warm White)
Text:        #2C2C2C (Dark Gray)
```

### Typography
- Headings: Playfair Display (elegant, resort feel)
- Body: Inter (clean, readable)

### Visual Style
- Clean, minimalist dengan sentuhan luxury
- Warm, inviting atmosphere
- Natural materials visual (wood, stone, water)
- Smooth, elegant animations

---

## Villa Data (Placeholder)
```
Villa 1: Villa Serenity
- 3 Bedroom, Private Pool
- Rp 2.500.000/night
- Ubud Area

Villa 2: Villa Harmony
- 4 Bedroom, Ocean View
- Rp 4.500.000/night
- Canggu Area

Villa 3: Villa Tranquility
- 2 Bedroom, Rice Field View
- Rp 1.800.000/night
- Tegallalang Area
```

---

## Next Steps After Approval

1. **Setup Project** - Buat folder dan basic files
2. **Build 3D Scene** - Initialize Three.js dengan villa model
3. **Add Interactivity** - Controls dan hotspots
4. **Build UI** - HTML/CSS components
5. **Polish** - Animations dan responsive
6. **Deploy** - Netlify setup

---

## Estimated Timeline
- Phase 1-3: 2-3 hours
- Phase 4-5: 2-3 hours
- Phase 6-7: 1-2 hours
- Phase 8: 30 minutes
- **Total: ~6-8 hours development time**
