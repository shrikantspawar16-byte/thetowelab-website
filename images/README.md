# Images Directory

Place your image assets in this folder.

## Recommended Image Specifications

### Team Photos
- **Format**: JPG or PNG
- **Dimensions**: 400x400px (square, 1:1 ratio)
- **File size**: Under 200KB (optimize for web)
- **Naming**: `team-firstname-lastname.jpg`

### Hero/Banner Images
- **Format**: JPG
- **Dimensions**: 1920x1080px (16:9 ratio)
- **File size**: Under 500KB
- **Naming**: `hero-section-name.jpg`

### Research Icons/Graphics
- **Format**: PNG (for transparency) or SVG (for scalability)
- **Dimensions**: 512x512px or vector
- **File size**: Under 100KB
- **Naming**: `icon-research-area.png`

### Logos
- **Format**: SVG (preferred) or PNG
- **Dimensions**: Vector or 2x resolution
- **Naming**: `logo-organization.svg`

## Image Optimization Tips

1. **Compress images** before uploading:
   - Use tools like TinyPNG, ImageOptim, or Squoosh
   - Target: 70-80% quality for JPG

2. **Use appropriate formats**:
   - JPG for photos
   - PNG for graphics with transparency
   - SVG for logos and icons
   - WebP for modern browsers (with fallbacks)

3. **Provide alt text** in HTML for accessibility

## Current Placeholders

The website currently uses placeholder references. Replace these with actual images:

- `placeholder-pi.jpg` - Principal Investigator photo
- `placeholder-member.jpg` - Team member photos

## Example File Structure

```
images/
├── team/
│   ├── christopher-towe.jpg
│   ├── team-member-1.jpg
│   └── team-member-2.jpg
├── research/
│   ├── lab-equipment.jpg
│   └── surgery-innovation.jpg
├── logos/
│   ├── uh-logo.svg
│   └── cwru-logo.svg
└── icons/
    ├── icon-research.svg
    └── icon-publication.svg
```
