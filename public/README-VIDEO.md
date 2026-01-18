# Video Background Setup

## Required File
Please add your video file as `bg_vid.mp4` in this `/public` directory.

## Video Requirements
- **Format**: MP4 (H.264 codec recommended)
- **Duration**: 10-30 seconds (will loop automatically)
- **Resolution**: 1920x1080 or higher for best quality
- **File Size**: Keep under 10MB for optimal loading
- **Aspect Ratio**: 16:9 recommended

## Video Characteristics for Best Results
- **Content**: Subtle, non-distracting background motion
- **Colors**: Darker tones work best with the overlay
- **Motion**: Slow, smooth movements (avoid rapid changes)
- **Audio**: Not needed (video will be muted)

## Current Implementation
The video background is now implemented on:
- About page (`/about`)
- Work page (`/work`) 
- Connect page (`/connect`)
- Contact page (`/contact`)

The video will:
- Loop continuously
- Be muted by default
- Pause when tab is not visible (performance optimization)
- Have a dark overlay for better text readability
- Fallback to a gradient background if video fails to load

## File Location
```
public/
├── bg_vid.mp4  ← Add your video file here
└── README-VIDEO.md
```