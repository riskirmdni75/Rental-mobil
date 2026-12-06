# 🖼️ Images Guide - RentalMobil Website

## Current Implementation

Website ini menggunakan **Unsplash** sebagai sumber gambar mobil berkualitas tinggi.

### Image Sources

**Hero Section:**
```
https://images.unsplash.com/photo-1492144534655-ae79c964c9d7
Type: Luxury sports car
Quality: 1920x1080, optimized
```

**Car Cards:**

1. **BMW 3 Series**
   ```
   https://images.unsplash.com/photo-1555215695-3004980ad54e
   Type: BMW sedan, side view
   ```

2. **Mercedes-Benz C-Class**
   ```
   https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8
   Type: Mercedes luxury sedan
   ```

3. **Toyota Fortuner**
   ```
   https://images.unsplash.com/photo-1519641471654-76ce0107ad1b
   Type: Black SUV
   ```

4. **Honda CR-V**
   ```
   https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6
   Type: Modern SUV
   ```

5. **Toyota Alphard**
   ```
   https://images.unsplash.com/photo-1552519507-da3b142c6e3d
   Type: Luxury MPV/Van
   ```

6. **Hyundai Staria**
   ```
   https://images.unsplash.com/photo-1583121274602-3e2820c69888
   Type: Modern MPV
   ```

## Next.js Image Optimization

Website menggunakan Next.js Image component untuk:
- ✅ Automatic image optimization
- ✅ Lazy loading
- ✅ Responsive images
- ✅ Modern format conversion (WebP, AVIF)
- ✅ Blur placeholder support

### Configuration

**next.config.ts:**
```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
      port: '',
      pathname: '/**',
    },
  ],
}
```

### Implementation Example

```typescript
<Image
  src={car.image}
  alt={car.name}
  fill
  className="object-cover transition-transform duration-500 group-hover:scale-110"
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
/>
```

## Image Effects

### Hover Effects
- **Scale up:** `group-hover:scale-110` - 10% zoom on hover
- **Smooth transition:** `transition-transform duration-500`
- **Overlay:** Gradient overlay appears on hover

### Gradient Overlays
```typescript
// Bottom to top gradient for text readability
<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
```

## Using Your Own Images

### Option 1: Local Images (Recommended for Production)

1. **Create folder structure:**
```
public/
├── images/
│   ├── cars/
│   │   ├── bmw-3-series.jpg
│   │   ├── mercedes-c-class.jpg
│   │   ├── toyota-fortuner.jpg
│   │   ├── honda-crv.jpg
│   │   ├── toyota-alphard.jpg
│   │   └── hyundai-staria.jpg
│   └── hero/
│       └── hero-bg.jpg
```

2. **Update car data:**
```typescript
const cars = [
  { 
    id: 1, 
    name: "BMW 3 Series",
    image: "/images/cars/bmw-3-series.jpg", // Local path
    // ... other properties
  },
];
```

3. **Update Image component:**
```typescript
<Image
  src={car.image}
  alt={car.name}
  fill
  className="object-cover"
/>
```

**No config changes needed** for local images!

### Option 2: Cloud Storage (AWS S3, Cloudinary)

**AWS S3:**
```typescript
// next.config.ts
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'your-bucket.s3.amazonaws.com',
    },
  ],
}
```

**Cloudinary:**
```typescript
// next.config.ts
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'res.cloudinary.com',
    },
  ],
}
```

### Option 3: Other Image CDN

```typescript
// next.config.ts
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'your-cdn-domain.com',
    },
  ],
}
```

## Image Requirements

### Specifications

**Car Cards:**
- **Aspect Ratio:** 4:3 or 16:9
- **Resolution:** Minimum 800x600px
- **Recommended:** 1200x900px
- **Format:** JPG, PNG, or WebP
- **File Size:** < 500KB (before optimization)

**Hero Section:**
- **Aspect Ratio:** 16:9
- **Resolution:** Minimum 1920x1080px
- **Recommended:** 2560x1440px
- **Format:** JPG or WebP
- **File Size:** < 1MB (before optimization)

### Best Practices

1. **High Quality:** Use professional car photography
2. **Consistent Style:** Similar lighting and angles
3. **Clean Background:** Minimal distractions
4. **Brand Appropriate:** Match luxury/premium theme
5. **Properly Named:** Descriptive filenames

## Image Optimization

### Automatic (Next.js)
- Format conversion (WebP, AVIF)
- Size optimization
- Responsive breakpoints
- Lazy loading
- Blur placeholder

### Manual (Before Upload)

**Using ImageMagick:**
```bash
# Resize and optimize
magick input.jpg -resize 1200x900 -quality 85 output.jpg
```

**Using Sharp (Node.js):**
```javascript
const sharp = require('sharp');

sharp('input.jpg')
  .resize(1200, 900, { fit: 'cover' })
  .jpeg({ quality: 85 })
  .toFile('output.jpg');
```

**Using Online Tools:**
- [TinyPNG](https://tinypng.com/) - PNG/JPG compression
- [Squoosh](https://squoosh.app/) - Google's image optimizer
- [ImageOptim](https://imageoptim.com/) - Mac app

## Performance Tips

### 1. Use Appropriate Sizes
```typescript
// Responsive sizes
sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
```

### 2. Priority for Above-Fold
```typescript
// Hero image loads first
<Image priority />
```

### 3. Lazy Load Below-Fold
```typescript
// Car cards load when scrolled into view
<Image loading="lazy" />
```

### 4. Use Blur Placeholder
```typescript
<Image 
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

## Troubleshooting

### Images Not Loading

**Problem:** "Invalid src prop"

**Solution:**
1. Check domain is added to `next.config.ts`
2. Verify URL is correct and accessible
3. Restart dev server after config changes

### Images Too Large

**Problem:** Slow loading time

**Solution:**
1. Reduce source image size
2. Use lower quality setting (70-85)
3. Use modern formats (WebP, AVIF)
4. Implement lazy loading

### Images Blurry

**Problem:** Low quality output

**Solution:**
1. Use higher resolution source
2. Increase quality setting
3. Check `sizes` prop is correct
4. Use `quality={90}` for critical images

## Free Stock Photo Sources

### High-Quality Car Images

1. **Unsplash** (Current)
   - Free to use
   - High resolution
   - No attribution required
   - https://unsplash.com/s/photos/luxury-car

2. **Pexels**
   - Free stock photos
   - Good variety
   - https://www.pexels.com/search/car/

3. **Pixabay**
   - Free for commercial use
   - Various qualities
   - https://pixabay.com/images/search/car/

4. **Burst by Shopify**
   - Free for commercial
   - Business-focused
   - https://burst.shopify.com/cars

## Paid Stock Photo Sources

### Premium Quality

1. **Adobe Stock**
   - Professional quality
   - Large library
   - https://stock.adobe.com/

2. **Shutterstock**
   - Huge collection
   - Various licenses
   - https://www.shutterstock.com/

3. **Getty Images**
   - Premium quality
   - Editorial content
   - https://www.gettyimages.com/

## Alternative: 3D Rendered Cars

### Benefits
- Consistent lighting
- Any angle possible
- Brand colors accurate
- No copyright issues

### Tools
1. **Blender** (Free) - 3D modeling
2. **Cinema 4D** (Paid) - Professional
3. **Unreal Engine** (Free) - Real-time rendering

### Services
1. **CGTrader** - Buy 3D car models
2. **TurboSquid** - Premium 3D assets
3. **Sketchfab** - 3D model library

## Image SEO

### Alt Text
```typescript
// Descriptive and keyword-rich
alt="BMW 3 Series luxury sedan for rent in Jakarta"
alt={`${car.name} - ${car.type} available for rental`}
```

### File Names
```
Good:
- bmw-3-series-luxury-sedan-rental.jpg
- mercedes-benz-c-class-jakarta.jpg

Bad:
- IMG_1234.jpg
- car1.jpg
```

### Structured Data
```json
{
  "@type": "Product",
  "name": "BMW 3 Series Rental",
  "image": "https://yourdomain.com/images/bmw-3-series.jpg"
}
```

## Future Enhancements

### Phase 2
- [ ] Image gallery for each car (multiple angles)
- [ ] 360° car view
- [ ] Interior photos
- [ ] Video backgrounds

### Phase 3
- [ ] User-uploaded photos (reviews)
- [ ] Real-time car photos (actual fleet)
- [ ] Live inventory integration

### Phase 4
- [ ] AR car preview
- [ ] Virtual showroom
- [ ] 3D configurator

## Checklist

Before going live:
- [ ] Replace all Unsplash URLs with owned images
- [ ] Optimize all images (< 500KB each)
- [ ] Add descriptive alt text
- [ ] Test on slow connections
- [ ] Verify mobile performance
- [ ] Check all images load correctly
- [ ] Implement lazy loading
- [ ] Add blur placeholders
- [ ] Test different browsers
- [ ] Verify copyright/licensing

## Resources

- [Next.js Image Docs](https://nextjs.org/docs/api-reference/next/image)
- [Web.dev Image Guide](https://web.dev/fast/#optimize-your-images)
- [ImageOptim Tools](https://imageoptim.com/)
- [Can I Use WebP](https://caniuse.com/webp)

---

**Updated:** 2024
**Version:** 1.0
