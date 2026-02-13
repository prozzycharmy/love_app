# LoveNote - MVP Plan

## Project Overview
- **Project Name**: LoveNote
- **Type**: Lightweight appreciation web app
- **Core Functionality**: Create, store, and share heartfelt messages for loved ones
- **Target Users**: Anyone wanting to share special messages for occasions

## File Structure
```
c:/valapp/
├── index.html      (Home Page)
├── create.html     (Create Message Page)
├── preview.html    (View Message Page)
├── style.css       (All styles)
├── script.js       (All JavaScript logic)
├── messages.json   (Data storage)
└── PLAN.md         (This plan)
```

## Page Specifications

### 1. index.html - Home Page
- Hero section with headline
- Occasion selection buttons (6 occasions)
- CTA button to create note
- Floating hearts animation
- Romantic gradient background

### 2. create.html - Create Page
- Form fields:
  - Sender Name (text input)
  - Recipient Name (text input)
  - Occasion (dropdown: Valentine, New Year, Easter, Christmas, Birthday, Anniversary)
  - Theme (dropdown: Romantic, Friendly, Family, Elegant)
  - Message (textarea)
- Preview button
- Submit button
- Form validation

### 3. preview.html - View Message Page
- Read message ID from URL query parameter
- Fetch from JSON and display
- Styled digital card format
- Copy Link button
- Share buttons (WhatsApp, Facebook)
- Occasion-themed backgrounds

## Design System

### Color Palette
- Primary: #E91E63 (Rose Pink)
- Secondary: #F48FB1 (Light Pink)
- Accent: #C2185B (Deep Pink)
- Background: #FFF0F5 (Lavender Blush)
- Text: #2D2D2D (Dark Gray)
- White: #FFFFFF

### Typography
- Headings: 'Playfair Display' (elegant serif)
- Body: 'Quicksand' (modern rounded sans-serif)

### Animations
- Floating hearts (CSS keyframes)
- Fade-in effects for cards
- Smooth transitions
- Hover effects on buttons

### Occasion Themes
1. Valentine → hearts theme, red/pink
2. Christmas → red & gold, festive
3. New Year → fireworks style, gold/purple
4. Easter → pastel colors, soft greens/pinks
5. Birthday → balloons, colorful
6. Anniversary → elegant dark theme, gold

## Functionality

### JavaScript Features
- Generate unique ID (timestamp + random string)
- Save message to JSON (using localStorage as fallback since we can't write to files in browser)
- Fetch message by ID from JSON
- URL query parameter handling
- Copy to clipboard functionality
- Share to social media

### Data Structure
```
json
{
  "messages": [
    {
      "id": "abc123",
      "sender": "John",
      "recipient": "Sarah",
      "occasion": "Valentine",
      "theme": "Romantic",
      "message": "You mean the world to me ❤️",
      "date": "2026-02-14"
    }
  ]
}
```

## Implementation Steps

### Step 1: Create messages.json
- Initialize with empty messages array

### Step 2: Create style.css
- Global styles
- Color variables
- Typography
- Animations
- All page-specific styles

### Step 3: Create index.html
- Hero section
- Occasion buttons
- Links to create.html

### Step 4: Create create.html
- Form layout
- Input validation
- JavaScript for form handling

### Step 5: Create preview.html
- Read URL parameter
- Display message card
- Share functionality

### Step 6: Create script.js
- All JavaScript functions
- JSON handling (using localStorage for browser compatibility)
- Event listeners

## Notes
- Since we cannot actually write to a JSON file from browser JavaScript, we'll use localStorage to simulate the backend
- The messages.json file will serve as a template/initial structure
- In a real deployment, this would be replaced with actual backend API
