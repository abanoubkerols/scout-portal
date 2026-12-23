// EXAMPLE: How to use the new StageDetails components in App.tsx

// Historical reference: the current app already wires ScoutGroups and StageDetails in src/App.tsx.
// StagesPage and ScoutGroupsEnhanced were removed because the app does not import them.

// ============================================
// OPTION 1: Keep current ScoutGroups (Recommended)
// ============================================
// The ScoutGroups component has already been updated to use the new stagesData.ts
// No changes needed - it now shows:
// - Stage cards with quick statistics
// - Benefits information grid
// - Hash-based links to detailed pages

// Current App.tsx usage (already working):
import ScoutGroups from './components/ScoutGroups';

function AppInner() {
  return (
    <main>
      {/* ... other sections ... */}
      <ScoutGroups /> {/* Now uses new data and features */}
      {/* ... other sections ... */}
    </main>
  );
}

// ============================================
// OPTION 2: Use StagesPage for full routing
// ============================================
// Replace ScoutGroups with StagesPage for hash-based routing
// This shows the stage list by default and detailed views when navigating

// Updated App.tsx:
import StagesPage from './components/StagesPage';

function AppInner() {
  return (
    <main>
      {/* ... other sections ... */}
      <StagesPage /> {/* Shows list, then details when #stage/[id] is used */}
      {/* ... other sections ... */}
    </main>
  );
}

// ============================================
// OPTION 3: Custom implementation
// ============================================
// Show only stage details for a specific stage

import StageDetails from './components/StageDetails';

function CustomStagePage() {
  return (
    <div>
      <StageDetails stageId="cubs" /> {/* Shows only cubs stage details */}
    </div>
  );
}

// ============================================
// NAVIGATION EXAMPLES
// ============================================

// In your navigation or links:
<a href="#groups">المجموعات</a>
<a href="#stage/cubs">براعم</a>
<a href="#stage/lions">الأشبال والزهرات</a>
<a href="#stage/beginners">المبتدأ والمرشدات</a>
<a href="#stage/advanced">المتقدم والرائدات</a>
<a href="#stage/rovers">الجوالة والجوالات</a>

// Or programmatically:
const handleClickStage = (stageId: string) => {
  window.location.hash = `#stage/${stageId}`;
};

// ============================================
// ACCESSING STAGE DATA
// ============================================

import { scoutStages } from './data/stagesData';

// Get all stages
const allStages = scoutStages;

// Get specific stage
const cubsStage = scoutStages.find(s => s.id === 'cubs');

// Get stage by name
const lionStage = scoutStages.find(s => s.name === 'الأشبال والزهرات');

// Use stage data
console.log(cubsStage.lessons.length); // 5
console.log(cubsStage.activities.length); // 4
console.log(cubsStage.objectives); // Array of objectives
console.log(cubsStage.skillsDeveloped); // Array of skills
console.log(cubsStage.testimonials); // Array of testimonials

// ============================================
// COMPONENT PROPS
// ============================================

// StageDetails props:
<StageDetails
  stageId="cubs" // Required: Use stage id from scoutStages
/>

// StagesPage props: (none - manages its own state)
<StagesPage />

// ScoutGroupsEnhanced props:
<ScoutGroupsEnhanced
  onSelectStage={(stageId) => {
    // Handle stage selection
    window.location.hash = `#stage/${stageId}`;
  }}
/>

// ============================================
// ADDING NEW STAGES
// ============================================

// Edit src/data/stagesData.ts and add to the scoutStages array:

export const scoutStages: ScoutStage[] = [
  // ... existing stages ...
  {
    id: 'new-stage', // Unique ID
    icon: '🎯',
    name: 'المرحلة الجديدة',
    nameEn: 'New Stage',
    age: '13 – 14 سنة',
    color: 'from-pink-400 to-rose-600',
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    desc: 'وصف المرحلة الجديدة.',
    features: ['ميزة 1', 'ميزة 2', 'ميزة 3', 'ميزة 4'],
    fullDescription: 'وصف مفصل للمرحلة الجديدة...',
    objectives: ['الهدف 1', 'الهدف 2', ...],
    skillsDeveloped: ['المهارة 1', 'المهارة 2', ...],
    programDuration: 'سنة واحدة',
    meetingSchedule: 'اجتماع أسبوعي',
    lessons: [/* 5 lessons */],
    activities: [/* 4 activities */],
    photos: [/* 3 photos */],
    testimonials: [/* 2+ testimonials */],
  },
];

// ============================================
// STYLING CUSTOMIZATION
// ============================================

// Colors are defined per stage in stagesData.ts:
// - color: Gradient for headers and main elements
// - bg: Background color for cards
// - border: Border color

// To change colors for a stage, edit in stagesData.ts:
{
  color: 'from-green-400 to-emerald-600', // Gradient colors
  bg: 'bg-green-50',                       // Card background
  border: 'border-green-200',              // Card border
  // ...
}

// Available Tailwind gradient options:
// from-green-400 to-emerald-600
// from-amber-400 to-orange-500
// from-blue-400 to-blue-600
// from-purple-400 to-purple-600
// from-rose-400 to-red-600
// from-pink-400 to-rose-600
// etc.
