# Scout Stages Pages - Implementation Guide

> Historical reference: the current app uses `src/components/ScoutGroups.tsx` and routes stage details through `src/App.tsx` and `src/components/StageDetails.tsx`. The unused `StagesPage.tsx` and `ScoutGroupsEnhanced.tsx` alternatives were removed; snippets below that import them are not active setup instructions.

## Overview
This package includes comprehensive detailed pages for each scout group stage, displaying lessons, activities, photos, and testimonials.

## Files & Components

### Core Files
1. **stagesData.ts** - Data file with all stage information
   - 5 complete scout stages with full content
   - Lessons, activities, photos, testimonials per stage

2. **StageDetails.tsx** - Main detailed page component
   - Displays comprehensive information about a single stage
   - Features 5 tabs: Overview, Lessons, Activities, Gallery, Testimonials
   - Fully responsive and styled

3. **StagesPage.tsx** - Router/wrapper component
   - Manages hash-based routing (#stage/[id])
   - Shows stage list or detail view
   - Includes back navigation

4. **ScoutGroupsEnhanced.tsx** - Enhanced version of group cards
   - Shows quick statistics (lessons count, activities count, etc.)
   - Additional benefits information

## Implementation

### Option 1: Replace ScoutGroups Component
The existing `ScoutGroups.tsx` has been updated to use the new `stagesData.ts` file. It now includes:
- Quick stats on each card
- Hash-based navigation to detailed pages
- Information grid about benefits

### Option 2: Use StagesPage as Main Section
To use the full router with stage details:

```tsx
// In App.tsx, replace the ScoutGroups import/usage with:
import StagesPage from './components/StagesPage';

// Then in your JSX:
<StagesPage />
```

This will show the groups list by default and load detailed pages when navigating via hash.

### Option 3: Use Components Independently
```tsx
// Show stage details for a specific stage
import StageDetails from './components/StageDetails';

<StageDetails stageId="cubs" />

// Show enhanced cards
import ScoutGroupsEnhanced from './components/ScoutGroupsEnhanced';

<ScoutGroupsEnhanced />
```

## Stage IDs
Use these IDs in URLs and code:
- `cubs` - براعم (6-9 years)
- `lions` - الأشبال والزهرات (9-12 years)
- `beginners` - المبتدأ والمرشدات (12-15 years)
- `advanced` - المتقدم والرائدات (15-18 years)
- `rovers` - الجوالة والجوالات (18+ years)

## Hash-Based Navigation
The system uses hash-based routing for smooth navigation:

```
# Show groups list
#groups

# Show specific stage details
#stage/cubs
#stage/lions
#stage/beginners
#stage/advanced
#stage/rovers
```

## Data Structure

### ScoutStage Interface
```typescript
interface ScoutStage {
  id: string;
  icon: string;
  name: string;
  nameEn: string;
  age: string;
  color: string;
  bg: string;
  border: string;
  desc: string;
  features: string[];
  fullDescription: string;
  lessons: StageLesson[];
  activities: StageActivity[];
  photos: Array<{
    id: string;
    title: string;
    image: string;
    caption: string;
  }>;
  testimonials: Array<{
    name: string;
    role: string;
    message: string;
    avatar: string;
  }>;
  objectives: string[];
  skillsDeveloped: string[];
  programDuration: string;
  meetingSchedule: string;
}
```

## Content Available Per Stage

Each stage includes:
- **5 Lessons** - Structured learning topics with duration and category
- **4 Activities** - Main program activities with benefits
- **3 Photos** - Sample images of the stage in action
- **2 Testimonials** - Real stories from members/leaders
- **Multiple Objectives** - Goals for the stage
- **Skills List** - Competencies developed in the stage
- **Program Info** - Duration and meeting frequency

## Customization

### Adding More Content
Edit `src/data/stagesData.ts`:

```typescript
// Add a new lesson
lessons: [
  ...existing lessons,
  {
    id: 'lesson-new',
    title: 'New Topic',
    description: 'Description here',
    duration: '60 دقيقة',
    icon: '📚',
    category: 'Category',
  }
]

// Add a new activity
activities: [
  ...existing activities,
  {
    id: 'activity-new',
    title: 'New Activity',
    description: 'Description here',
    icon: '🎯',
    benefits: ['Benefit 1', 'Benefit 2', 'Benefit 3'],
  }
]

// Add a new photo
photos: [
  ...existing photos,
  {
    id: 'photo-new',
    title: 'Photo Title',
    image: 'https://...',
    caption: 'Photo caption',
  }
]

// Add a new testimonial
testimonials: [
  ...existing testimonials,
  {
    name: 'Person Name',
    role: 'Member/Leader',
    message: 'Their testimonial...',
    avatar: '👤',
  }
]
```

### Styling
Each stage has its own color scheme:
- `color` - Gradient colors for headers and buttons
- `bg` - Background color for cards
- `border` - Border color for emphasis

Change these in stagesData.ts to update the visual theme.

## Features

### StageDetails Component
- **5 Tab Interface**
  - Overview: Objectives, skills, program info, features
  - Lessons: All lessons with duration and category
  - Activities: Main activities with benefits
  - Gallery: Photo gallery with captions
  - Testimonials: Member and leader testimonials

- **Responsive Design**
  - Mobile-friendly layouts
  - Grid adjusts from 1-4 columns based on screen size
  - Touch-friendly buttons and navigation

- **Visual Elements**
  - Stage-specific color gradients
  - Icon integration throughout
  - Hover animations and transitions
  - Shadow effects on hover

### ScoutGroups Component (Updated)
- Quick statistics on each stage card
  - Number of lessons
  - Number of activities
  - Number of photos
- Hash-based navigation links
- Benefits information grid

## Integration with Existing App

The components work seamlessly with your existing app:

1. The updated ScoutGroups.tsx integrates with your current layout
2. It uses the same Tailwind CSS styling
3. It maintains RTL (right-to-left) support
4. It works with your existing navigation and routing

No changes needed to other components - just use the updated files!

## Browser Support
- Works on all modern browsers
- Responsive design supports mobile, tablet, desktop
- CSS gradients and transitions widely supported
- Hash-based routing works everywhere

## Performance
- All data is statically defined
- Images use external URLs (Unsplash) for quick loading
- No API calls required for this feature
- Lazy loading ready for images

## Future Enhancements
Potential additions to expand functionality:
- Dynamic image upload
- Member registration per stage
- Lesson videos or PDFs
- Real member testimonials with photos
- Event calendars per stage
- Achievement tracking
- Leaderboards
- Discussion forums
