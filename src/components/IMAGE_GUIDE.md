# How to Add High-Quality Images to the Slider

## Quick Steps

1. **Get High-Quality Images**
   - Download from Unsplash, Pexels, or Pixabay
   - Minimum resolution: 1920x1080 (Full HD)
   - Recommended: 3840x2160 (4K) for best quality

2. **Optimize Images**
   - Use [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/)
   - Target file size: 200KB - 1MB
   - Format: AVIF (best) or WebP/JPG (high quality)

3. **Add to Project**
   - Place image in `src/assets/` folder
   - Name it descriptively (e.g., `solar-rooftop.jpg`)

4. **Update Slider.jsx**
   ```javascript
   // Step 1: Import the image
   import img5 from "../assets/solar-rooftop.jpg";
   
   // Step 2: Add to slides array
   {
     img: img5,
     title: "Your Title Here",
     desc: "Your description here.",
     alt: "Descriptive alt text for screen readers"
   }
   ```

## Example

```javascript
// Import
import img5 from "../assets/solar-commercial.jpg";
import img6 from "../assets/solar-residential.jpg";

// Add to slides array
const slides = [
  // ... existing slides ...
  {
    img: img5,
    title: "Commercial Solar Solutions",
    desc: "Power your business with clean, renewable energy.",
    alt: "Large commercial building with solar panel installation"
  },
  {
    img: img6,
    title: "Residential Solar Power",
    desc: "Transform your home into an energy-efficient powerhouse.",
    alt: "Modern home with rooftop solar panels"
  },
];
```

## Image Quality Tips

- **Resolution**: Higher is better (4K recommended)
- **Compression**: Balance quality vs file size
- **Format**: AVIF > WebP > JPG
- **Aspect Ratio**: 16:9 works best for full-screen slider
- **Content**: Ensure images are relevant to solar energy theme

## Free Image Resources

- **Unsplash**: https://unsplash.com/s/photos/solar-panels
- **Pexels**: https://www.pexels.com/search/solar/
- **Pixabay**: https://pixabay.com/images/search/solar/

