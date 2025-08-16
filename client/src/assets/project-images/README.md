# Project Images

This folder contains all the project images for the MK Trio website.

## Folder Structure

- `custom-homes/` - Custom built homes
- `renovations/` - Home renovation projects  
- `interiors/` - Interior design and finishing work
- `exteriors/` - Exterior work and landscaping

## How to Add Images

1. Upload your project images to the appropriate subfolder
2. Use descriptive filenames (e.g., `modern-kitchen-renovation.jpg`, `luxury-bathroom-2024.jpg`)
3. Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`
4. Recommended size: 800x600 pixels or larger for best quality

## Using Images in the Website

To reference these images in the projects gallery, you can import them like this:

```typescript
import projectImage from '@/assets/project-images/custom-homes/your-image.jpg';
```

The website will automatically optimize and serve these images.