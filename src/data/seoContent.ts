export interface SeoGuideSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface SeoGuideLink {
  label: string;
  path: string;
  description: string;
}

export interface SeoGuidePageData {
  slug: string;
  path: `/guides/${string}` | `/${string}`;
  navLabel: string;
  badge: string;
  title: string; // SEO <title> (<= 60 chars)
  description: string; // SEO meta description (<= 160 chars)
  h1: string;
  subtitle: string;
  publishedDate: string; // ISO YYYY-MM-DD
  updatedDate: string; // ISO YYYY-MM-DD
  displayPublished: string;
  displayUpdated: string;
  targetKeyword: string;
  sections: SeoGuideSectionBlock[];
  relatedLinks: SeoGuideLink[];
}

export interface BlogArticleData {
  slug: string;
  path: `/blog/${string}`;
  category: string;
  readTime: string;
  title: string; // SEO <title> (<= 60 chars)
  description: string; // SEO meta description (<= 160 chars)
  h1: string;
  excerpt: string;
  publishedDate: string; // ISO YYYY-MM-DD
  updatedDate: string; // ISO YYYY-MM-DD
  displayPublished: string;
  displayUpdated: string;
  author: string;
  sections: SeoGuideSectionBlock[];
  relatedLinks: SeoGuideLink[];
}

export const INDEPENDENT_DISCLAIMER_TEXT =
  'SensiVerse is an independent fan-made gaming utility. It is not affiliated with, endorsed by, or sponsored by Garena.';

export const SEO_GUIDE_PAGES: SeoGuidePageData[] = [
  {
    slug: 'free-fire-sensitivity-settings',
    path: '/free-fire-sensitivity-settings',
    navLabel: 'FF Sensitivity 2026',
    badge: 'COMPLETE 0–200 GUIDE',
    title: 'Free Fire Sensitivity Settings 2026 Guide | SensiVerse',
    description:
      'Complete Free Fire sensitivity settings 2026 guide: 0–200 starting baselines, Free Fire India & MAX tips, weapon ranges, and phone calibration.',
    h1: 'Free Fire Sensitivity Settings 2026: Complete 0–200 Guide',
    subtitle:
      'Learn how to build consistent Free Fire sensitivity settings for 2026 across Free Fire, Free Fire MAX, and Free Fire India using hardware-aware starting recommendations.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    targetKeyword: 'Free Fire Sensitivity Settings 2026',
    sections: [
      {
        heading: 'How the 0–200 Sensitivity Scale Works in 2026',
        paragraphs: [
          'Free Fire, Free Fire MAX, and Free Fire India use a 0–200 sensitivity scale. Higher values move your crosshair faster per millimeter of thumb travel, while lower values give steadier micro-adjustments during scoped tracking.',
          'Rather than copying random numbers from videos, use a personalized starting recommendation matched to your phone display refresh rate (60Hz–185Hz), screen size, and grip style, then fine-tune in the Training Ground by 2–3 points at a time.',
        ],
        table: {
          caption: 'General Starting Recommendation Ranges by Display Refresh Rate (Not Tested Guarantees)',
          headers: ['Display Tier', 'General', 'Red Dot', '2x Scope', '4x Scope', 'Sniper Scope', 'Fire Button'],
          rows: [
            ['60Hz Budget / Standard', '165–185', '150–170', '135–155', '115–135', '55–75', '48%–54%'],
            ['90Hz Smooth Mid-Range', '155–175', '142–162', '128–148', '110–130', '52–72', '46%–52%'],
            ['120Hz High-Refresh', '145–165', '135–155', '122–142', '105–125', '50–68', '44%–50%'],
            ['144Hz–185Hz Gaming', '138–158', '128–148', '116–136', '100–120', '48–66', '42%–48%'],
          ],
        },
      },
      {
        heading: 'Free Fire India vs Free Fire MAX Sensitivity Differences',
        paragraphs: [
          'Both editions support the same 0–200 slider limits, yet high-resolution textures and animation pacing in Free Fire MAX can make swipe speed feel slightly heavier on mid-range hardware. Keep your Free Fire India and Free Fire MAX profiles calibrated separately inside our Free Fire sensitivity calculator.',
          'All numbers shown in SensiVerse tables are personalized starting recommendations generated from hardware specs—never claimed as official Garena files or guaranteed headshot presets.',
        ],
        bullets: [
          'General: Controls non-scoped camera turning and initial upward drag speed.',
          'Red Dot: Governs close-to-mid tracking with Red Dot sights and iron-sight drag snaps.',
          '2x & 4x Scope: Balances horizontal tracking against vertical recoil climb on AR and Marksman rifles.',
          'Sniper Scope: Lower values (48–75) help steady AWM and M82B quick-scopes.',
          'Free Look: Optional camera glance sensitivity while sprinting; adjust to personal comfort.',
        ],
      },
      {
        heading: 'Step-by-Step Aim Improvement Workflow',
        paragraphs: [
          'Open the Training Ground after applying a starting recommendation. Practice ten stationary drags on target dummies, then ten lateral strafing targets with your main weapon class (SMG, Shotgun, or AR).',
          'If your crosshair consistently travels past the head, drop General by 3–5 points. If it stalls on chest armor, raise General by 3–5 points and verify your fire button sits in the lower 14%–18% of the screen.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Live Free Fire Sensitivity Calculator', path: '/', description: 'Generate personalized 0–200 starting settings for 1,089 phones.' },
      { label: 'Free Fire MAX Headshot Settings', path: '/free-fire-max-headshot-settings', description: 'Compare high-res drag pacing and 60 vs 90 FPS scaling.' },
      { label: 'Device-Wise Sensitivity Guide', path: '/device-wise-sensitivity-guide', description: 'Browse starting guidance across Samsung, Vivo, iPhone, and more.' },
      { label: 'DPI Settings Guide', path: '/dpi-settings-guide', description: 'No-DPI vs Android Smallest Width and iOS Retina PPI.' },
    ],
  },
  {
    slug: 'free-fire-max-headshot-settings',
    path: '/free-fire-max-headshot-settings',
    navLabel: 'FF MAX Headshot',
    badge: 'FREE FIRE MAX GUIDE',
    title: 'Free Fire MAX Headshot Sensitivity Guide | SensiVerse',
    description:
      'Optimize Free Fire MAX headshot sensitivity with hardware-matched 0–200 starting ranges, 60 vs 90 FPS pacing, scope stability, and fire button tips.',
    h1: 'Free Fire MAX Headshot Sensitivity Settings & Calibration',
    subtitle:
      'Practical 0–200 starting recommendations for Free Fire MAX focused on smooth drag control, frame-rate consistency, and reliable manual aim improvement.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    targetKeyword: 'Free Fire MAX Headshot Sensitivity',
    sections: [
      {
        heading: 'Why Free Fire MAX Aim Feels Different',
        paragraphs: [
          'Free Fire MAX renders sharper textures, richer lighting, and updated animations. On older or thermally throttled devices, slight frame drops can alter how fast your upward thumb swipe feels during close-range duels.',
          'Setting graphics to Smooth or Standard while keeping frame rate stable often helps headshot consistency more than chasing extreme sensitivity numbers. No sensitivity setting guarantees headshots—consistent crosshair placement and timing matter most.',
        ],
      },
      {
        heading: '60 FPS vs 90 FPS Sensitivity Scaling',
        paragraphs: [
          'At 60 FPS, a frame updates every 16.6ms. At 90 FPS, updates arrive every 11.1ms. Faster visual feedback makes identical drag movements feel slightly brisker on 90Hz+ screens, so lowering General and Red Dot by 4–8 points when stepping up from 60 FPS to 90 FPS helps prevent over-drag.',
        ],
        bullets: [
          '60 FPS Cap (60Hz displays & budget chips): Slightly higher General starting range for snappy upward travel.',
          '90 FPS Eligible (90Hz+ mid-range & flagships): Slightly calmer General to preserve neck-to-head precision.',
          'Graphics Preset Tip: Prioritize steady frame pacing over Ultra shadows in ranked Clash Squad matches.',
        ],
      },
      {
        heading: 'Weapon Role Tuning in Free Fire MAX',
        paragraphs: [
          'Aggressive SMG rushers (MP40, UMP) benefit from responsive General and Red Dot sliders for fast bursts, while AR and Marksman players (AK, SCAR, Woodpecker) should stabilize 2x and 4x scopes to keep sprays controlled.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'One Tap Headshot Guide', path: '/one-tap-headshot-guide', description: 'Crisp flick mechanics for M1887, Desert Eagle, and Marksman rifles.' },
      { label: 'Drag Headshot Guide', path: '/drag-headshot-guide', description: 'Straight drag vs curved J-drag movement explained.' },
      { label: 'Low-End Phone Sensitivity', path: '/low-end-phone-sensitivity', description: 'Stability tuning for 60Hz and 2GB–4GB RAM devices.' },
      { label: 'Browse All 1,089 Phone Profiles', path: '/phones', description: 'Check your exact phone model starting recommendation.' },
    ],
  },
  {
    slug: 'one-tap-headshot-guide',
    path: '/one-tap-headshot-guide',
    navLabel: 'One Tap Guide',
    badge: 'AIM IMPROVEMENT',
    title: 'Free Fire One Tap Headshot Settings Guide | SensiVerse',
    description:
      'Master Free Fire one tap headshot settings with crisp flick timing, Desert Eagle & M1887 calibration, fire button sizing, and crosshair placement.',
    h1: 'Free Fire One Tap Headshot Settings & Technique Guide',
    subtitle:
      'Build repeatable one-tap habits with single-shot weapons using balanced starting sensitivity, clean fire button runway, and fair-play aim practice.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    targetKeyword: 'Free Fire One Tap Headshot Settings',
    sections: [
      {
        heading: 'Crosshair Placement Before You Tap',
        paragraphs: [
          'Most missed one-taps happen before the drag even starts. Keep your white crosshair resting at chest-to-shoulder height—not at the enemy’s feet—and avoid firing while running directly perpendicular to the target without stopping.',
          'Remember: one-tap sensitivity settings are personalized starting recommendations, never automatic headshot tricks. Consistent muscle memory develops through short, deliberate Training Ground reps.',
        ],
      },
      {
        heading: 'Recommended Starting Settings for One-Tap Weapons',
        paragraphs: [
          'Single-shot guns like the Desert Eagle, M1887, M1014, and Woodpecker reward a short, decisive upward flick paired with a crisp release so recoil resets cleanly.',
        ],
        table: {
          caption: 'One-Tap Starting Focus by Weapon Class',
          headers: ['Weapon Class', 'Example Weapons', 'Fire Button Size', 'Drag Technique'],
          rows: [
            ['Shotgun', 'M1887, M1014', '48%–54%', 'Short, crisp upward flick'],
            ['Pistol', 'Desert Eagle, M500', '46%–52%', 'Controlled straight or J-drag'],
            ['Marksman', 'Woodpecker, SVD, AC80', '44%–50%', 'Steady tap + brief pause reset'],
          ],
        },
      },
      {
        heading: 'Fire Button Position & Rotation Rhythm',
        paragraphs: [
          'Place the fire button in the lower 14%–18% right quadrant so your thumb always has clear upward screen runway. Combine a quick upward swipe with a brief movement-button release (or weapon switch after the shot) for smoother reset cadence.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Drag Headshot Guide', path: '/drag-headshot-guide', description: 'Compare one-tap flicks with continuous SMG/AR drag sprays.' },
      { label: 'Sensitivity Troubleshooting', path: '/sensitivity-troubleshooting', description: 'Fix over-drag above the head and sticky chest-lock.' },
      { label: 'Live Sensitivity Calculator', path: '/', description: 'Select Shotgun, Pistol, or Marksman in Step 4.' },
      { label: 'Blog: Improve Aim Mechanics', path: '/blog/improve-aim-drag-headshot-mechanics', description: 'Read the full editorial training routine.' },
    ],
  },
  {
    slug: 'dpi-settings-guide',
    path: '/dpi-settings-guide',
    navLabel: 'DPI Guide',
    badge: 'ANDROID & iOS SCALING',
    title: 'Free Fire DPI Settings Guide (No-DPI & Safe) | SensiVerse',
    description:
      'Safe Free Fire DPI settings guide: no-DPI stock baselines, Android Smallest Width (411–460), and why Apple iPhone uses iOS Retina PPI instead.',
    h1: 'Free Fire DPI Settings Guide: Safe Android DPI vs No-DPI',
    subtitle:
      'Understand what Developer Options Smallest Width (DPI) actually changes on Android, how to play comfortably with zero DPI changes, and how iPhone scaling differs.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    targetKeyword: 'Free Fire DPI Settings',
    sections: [
      {
        heading: 'Can You Play Well With No-DPI Settings?',
        paragraphs: [
          'Yes. Because Free Fire and Free Fire MAX now support a 0–200 in-game sensitivity range, you do not need to modify Android system settings to play smoothly. Keeping your stock Smallest Width avoids tiny UI text, cramped keyboards, and accidental display glitches.',
          'Always record your phone’s original default Smallest Width number before testing any Android DPI adjustment so you can revert instantly.',
        ],
      },
      {
        heading: 'Safe Android Smallest Width (DPI) Band Explained',
        paragraphs: [
          'If you still prefer slightly crisper swipe scaling on Android, staying within a conservative 411–460 Smallest Width band provides smoother micro-movement without straining display layouts. Avoid extreme values like 900+ DPI, which can crash launchers or force a factory reset on certain skins.',
        ],
        table: {
          caption: 'Platform Scaling Reference (Starting Recommendations)',
          headers: ['Platform / Mode', 'Recommended Setting', 'Why It Works'],
          rows: [
            ['Android No-DPI (Stock)', 'Keep factory default (usually 360–411)', 'Zero UI glitches, safe long-term, relies on 0–200 sliders'],
            ['Android Mild DPI', '411–460 Smallest Width', 'Balanced micro-swipe responsiveness with readable text'],
            ['Apple iPhone (iOS)', 'Native Retina PPI (no DPI override)', 'iOS has no Android-style Smallest Width developer option'],
          ],
        },
      },
      {
        heading: 'Why Apple iPhone Shows Retina PPI Instead of DPI',
        paragraphs: [
          'iOS does not provide an Android-style Smallest Width override. On SensiVerse, all Apple iPhone pages calibrate directly around native Retina pixel density (PPI), display size, and ProMotion/60Hz frame cadence rather than inventing fake iOS DPI numbers.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Apple iPhone Sensitivity Hub', path: '/phones/apple', description: 'Explore iOS Retina PPI starting profiles for iPhone models.' },
      { label: 'Blog: DPI vs No-DPI Aim Control', path: '/blog/dpi-vs-no-dpi-aim-control-education', description: 'Deep dive into Android scaling and touch control.' },
      { label: 'Low-End Phone Sensitivity', path: '/low-end-phone-sensitivity', description: 'Why stock no-DPI is often best on budget devices.' },
      { label: 'Live Calculator', path: '/', description: 'Check your exact phone’s no-DPI and Android DPI guidance.' },
    ],
  },
  {
    slug: 'device-wise-sensitivity-guide',
    path: '/device-wise-sensitivity-guide',
    navLabel: 'Device Guide',
    badge: 'ALL PHONE BRANDS',
    title: 'Free Fire Sensitivity for All Phones by Brand | SensiVerse',
    description:
      'Device-wise Free Fire sensitivity for all phones: Samsung, Vivo, Oppo, Realme, Redmi, Xiaomi, iQOO, OnePlus, Motorola & iPhone starting guides.',
    h1: 'Device-Wise Free Fire Sensitivity Guide for All Phones',
    subtitle:
      'Find personalized starting recommendations organized across major smartphone brands. All values are hardware-based starting baselines—never invented lab test claims.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    targetKeyword: 'Free Fire Sensitivity for All Phones',
    sections: [
      {
        heading: 'Why Brand & Display Hardware Matter',
        paragraphs: [
          'Different brands tune touch digitizer curves, display refresh rates, and gaming overlays differently. A 60Hz budget panel requires slightly higher camera responsiveness than a 120Hz or 144Hz esports display to produce the same visual rotation distance per thumb swipe.',
          'Every profile in SensiVerse’s 1,089-phone catalog is clearly labeled as a personalized starting recommendation derived from hardware specifications (screen size, refresh rate, and touch polling tier), ready for you to fine-tune in the Training Ground.',
        ],
      },
      {
        heading: 'Major Free Fire Smartphone Brands Covered',
        paragraphs: [
          'Select your brand below to jump directly to its dedicated SensiVerse directory with both Free Fire India and Free Fire MAX starting baselines:',
        ],
        table: {
          caption: 'Quick Brand Hardware Overview (Click Brand Links Below for Full Model Lists)',
          headers: ['Brand', 'Typical Display Profile', 'Scaling Approach'],
          rows: [
            ['Samsung', '60Hz A-series to 120Hz S-series AMOLED', 'Stock no-DPI or mild 411–440 DPI'],
            ['Vivo', '60Hz–120Hz AMOLED & Y/T/V/X lines', 'Balanced drag damping on 120Hz'],
            ['Oppo', '60Hz–120Hz Reno, F & A series', 'Stock no-DPI with smooth Red Dot'],
            ['Realme', '90Hz–120Hz GT & Narzo series', 'Calmed General for fast touch panels'],
            ['Redmi', '60Hz–120Hz Note & numeric models', 'No-DPI friendly on budget tiers'],
            ['Xiaomi', '120Hz–144Hz flagship & T-series', 'Lower General to prevent over-drag'],
            ['iQOO', '120Hz–144Hz Neo, Z & flagship gaming', 'Disciplined high-polling stability'],
            ['OnePlus', '90Hz–120Hz Nord & numbered flagships', 'Smooth claw/thumb balance'],
            ['Motorola', '90Hz–144Hz Edge & Moto G line', 'Responsive vertical drag baseline'],
            ['Apple iPhone', '60Hz standard to 120Hz ProMotion', 'iOS Retina PPI (no Android DPI)'],
          ],
        },
      },
      {
        heading: 'How to Personalize Any Phone Profile',
        paragraphs: [
          'Pick your exact model inside the brand directory, launch it inside the main SensiVerse generator, select 2-finger thumb or 3/4-finger claw, and test in the Training Ground before entering ranked matches.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Samsung Sensitivity', path: '/phones/samsung', description: 'Galaxy S, A & M series Free Fire starting settings.' },
      { label: 'Vivo Sensitivity', path: '/phones/vivo', description: 'Vivo X, V, T & Y series starting settings.' },
      { label: 'Oppo Sensitivity', path: '/phones/oppo', description: 'Oppo Reno, F & A series starting settings.' },
      { label: 'Realme Sensitivity', path: '/phones/realme', description: 'Realme GT, Narzo & Number series settings.' },
      { label: 'Redmi Sensitivity', path: '/phones/redmi', description: 'Redmi Note & budget series starting settings.' },
      { label: 'Xiaomi Sensitivity', path: '/phones/xiaomi', description: 'Xiaomi flagship & T-series starting settings.' },
      { label: 'iQOO Sensitivity', path: '/phones/iqoo', description: 'iQOO Neo, Z & flagship gaming settings.' },
      { label: 'OnePlus Sensitivity', path: '/phones/oneplus', description: 'OnePlus Nord & numbered flagship settings.' },
      { label: 'Motorola Sensitivity', path: '/phones/motorola', description: 'Motorola Edge & G-series starting settings.' },
      { label: 'Apple iPhone Sensitivity', path: '/phones/apple', description: 'iPhone iOS Retina PPI starting settings.' },
    ],
  },
  {
    slug: 'low-end-phone-sensitivity',
    path: '/low-end-phone-sensitivity',
    navLabel: 'Low-End Phones',
    badge: 'BUDGET & 60HZ GUIDE',
    title: 'Free Fire Low End Device Sensitivity Guide | SensiVerse',
    description:
      'Low-end device Free Fire sensitivity guide for 60Hz and 2GB–4GB RAM phones: smooth graphics, stock no-DPI, stable 0–200 baselines & drag tips.',
    h1: 'Free Fire Low-End Device Sensitivity & Lag-Reduction Guide',
    subtitle:
      'Practical starting recommendations for 60Hz screens and 2GB–4GB RAM Android phones so your aim feels steady without unsafe DPI tweaks or fake booster apps.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    targetKeyword: 'Free Fire Low End Device Sensitivity',
    sections: [
      {
        heading: 'Prioritize Frame Stability Over Extreme Graphics',
        paragraphs: [
          'On budget processors and 2GB–4GB RAM phones, stuttering frames make upward drags feel unpredictable. Using Smooth graphics with steady 60 FPS target pacing, clearing background apps before playing, and avoiding overheating while charging will improve aim feel far more than extreme DPI changes.',
        ],
        bullets: [
          'Set Graphics to Smooth so touch response stays consistent during squad fights.',
          'Keep your factory default DPI (no-DPI) to avoid system lag or UI crashes.',
          'Keep General in a responsive 165–185 starting range to compensate for 60Hz frame spacing.',
          'Use a slightly larger 48%–54% fire button to avoid missed taps on smaller displays.',
        ],
      },
      {
        heading: 'Why We Avoid Fake Booster or Injector Claims',
        paragraphs: [
          'Never install third-party APK “sensitivity boosters,” config editors, or auto-headshot scripts. They violate fair-play rules and risk permanent account bans. Stick strictly to native in-game 0–200 sensitivity sliders and legitimate hardware hygiene.',
        ],
      },
      {
        heading: 'Quick Check for Touch Dead-Zones',
        paragraphs: [
          'Thick tempered glass protectors, sweaty thumbs, or low battery power-saving modes can slow digitizer polling on budget phones. Clean your screen and disable Battery Saver during competitive sessions for steadier swipes.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Free Fire Sensitivity Settings 2026', path: '/free-fire-sensitivity-settings', description: 'Compare 60Hz vs 90Hz/120Hz starting baselines.' },
      { label: 'Sensitivity Troubleshooting', path: '/sensitivity-troubleshooting', description: 'Resolve chest-lock and sluggish upward drags.' },
      { label: 'DPI Settings Guide', path: '/dpi-settings-guide', description: 'Why stock no-DPI is safest on low-end Android phones.' },
      { label: 'Redmi & Budget Phone Profiles', path: '/phones/redmi', description: 'Browse calibrated starting ranges for Redmi phones.' },
    ],
  },
  {
    slug: 'drag-headshot-guide',
    path: '/drag-headshot-guide',
    navLabel: 'Drag Headshot',
    badge: 'DRAG MECHANICS',
    title: 'Free Fire Drag Headshot Settings & Technique | SensiVerse',
    description:
      'Learn Free Fire drag headshot settings: straight vs curved J-drag, fire button placement, SMG & AR burst control, and fixing over-drag safely.',
    h1: 'Free Fire Drag Headshot Settings: Straight & J-Drag Guide',
    subtitle:
      'Understand how vertical thumb speed, fire button runway, and General/Red Dot balance work together for smoother manual drag control in Free Fire and MAX.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    targetKeyword: 'Free Fire Drag Headshot Settings',
    sections: [
      {
        heading: 'Straight Drag vs Curved J-Drag',
        paragraphs: [
          'Use a straight vertical drag when an enemy is stationary or running straight toward you. When an enemy sprints sideways (left or right), initiate a curved J-drag: dip slightly downward on the fire button and curve upward toward the direction the enemy is running.',
        ],
        bullets: [
          'Close Range (SMG / Shotgun): Shorter, brisker upward pull so your crosshair reaches head level quickly.',
          'Mid Range (AR / SMG burst): Smoother, medium-speed drag in 3–5 bullet bursts to avoid bloom.',
          'Long Range (2x / 4x Scope): Controlled, slower upward pull paired with brief crouch or pause resets.',
        ],
      },
      {
        heading: 'Fire Button Size & Bottom-Quadrant Runway',
        paragraphs: [
          'Keep your right-hand fire button inside the recommended 40%–55% range and anchored in the lower 14%–18% of the screen. Buttons that sit too high run out of vertical runway before your thumb finishes the drag, while oversized buttons reduce travel efficiency.',
        ],
      },
      {
        heading: 'Distance-Matched Drag Practice',
        paragraphs: [
          'Warm up for 5 minutes in the Training Ground by alternating 5 close-range SMG bursts, 5 mid-range AR sprays, and 5 lateral J-drags against moving targets. Note whether your shots land above or below head height and adjust only one slider (General or Red Dot) by 2–3 points.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'One Tap Headshot Guide', path: '/one-tap-headshot-guide', description: 'Single-shot flick technique for Desert Eagle & M1887.' },
      { label: 'Sensitivity Troubleshooting', path: '/sensitivity-troubleshooting', description: 'Fix overshooting, chest-lock, and recoil bloom.' },
      { label: 'Live Fire Button HUD Visualizer', path: '/', description: 'Preview 42%, 46%, 50%, and 54% button geometry.' },
      { label: 'Blog: Improve Aim Mechanics', path: '/blog/improve-aim-drag-headshot-mechanics', description: 'Read the complete practice drill breakdown.' },
    ],
  },
  {
    slug: 'sensitivity-troubleshooting',
    path: '/sensitivity-troubleshooting',
    navLabel: 'Troubleshooting',
    badge: 'DIAGNOSTIC FIXES',
    title: 'Free Fire Sensitivity Troubleshooting Guide | SensiVerse',
    description:
      'Fix Free Fire sensitivity problems: crosshair dragging over heads, chest-lock, shaky sight, recoil bloom, and sluggish post-update aim.',
    h1: 'Free Fire Sensitivity Troubleshooting: Fix Aim Issues Fast',
    subtitle:
      'Diagnose the most common manual aiming problems in Free Fire and Free Fire MAX using small, controlled slider adjustments rather than starting from zero.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    targetKeyword: 'Free Fire Aim Improvement',
    sections: [
      {
        heading: 'Quick Symptom-to-Fix Table',
        paragraphs: [
          'Always change just one variable at a time and test for at least 3 minutes in the Training Ground before making another adjustment.',
        ],
        table: {
          caption: 'Common Aim Issues & Recommended Micro-Adjustments',
          headers: ['Symptom', 'Likely Cause', 'Recommended First Adjustment'],
          rows: [
            ['Over-Drag (aim flies above head)', 'General too high or button placed too high', 'Lower General by 3–5 points; anchor fire button lower'],
            ['Chest Lock (aim sticks on torso)', 'General too low or slow initial swipe', 'Raise General by 3–5 points; start flick crisper'],
            ['Shaky Sight (jittery tracking)', 'High polling sensitivity or sweaty screen', 'Lower Red Dot / 2x by 2–4 points; clean display'],
            ['Recoil Bloom (bullets spread wide)', 'Continuous full-auto sprays without reset', 'Lower 2x/4x slightly and shoot in 3–5 bullet bursts'],
            ['Missed Fire Button Taps', 'Fire button too small for thumb arc', 'Increase fire button size within 44%–54% range'],
          ],
        },
      },
      {
        heading: 'Why Aim Changes After a Phone or Game Update',
        paragraphs: [
          'Major OS updates can reset display refresh rate settings back to 60Hz or re-enable battery optimization. After any update, confirm your phone’s refresh rate, Game Mode touch settings, and Free Fire graphics preset before rewriting your sensitivity values.',
        ],
      },
      {
        heading: 'Use the Interactive Training Ground Lab',
        paragraphs: [
          'SensiVerse’s homepage generator includes a built-in diagnostic calibration panel (Overshooting, Chest Lock, Recoil Bloom, Shaky Sight) with safe cumulative bounds and one-click Revert so you can experiment without losing your favorite preset.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Open Live Diagnostic Lab', path: '/', description: 'Apply bounded adjustments and revert anytime.' },
      { label: 'Blog: Post-Update Sensitivity Guide', path: '/blog/free-fire-update-sensitivity-changes-guide', description: 'Learn what to check after Free Fire or OS patches.' },
      { label: 'Drag Headshot Guide', path: '/drag-headshot-guide', description: 'Dial in straight drag vs J-drag control.' },
      { label: 'Low-End Phone Sensitivity', path: '/low-end-phone-sensitivity', description: 'Eliminate lag-driven aiming inconsistency.' },
    ],
  },
];

export const BLOG_ARTICLES: BlogArticleData[] = [
  {
    slug: 'free-fire-sensitivity-settings-2026-explained',
    path: '/blog/free-fire-sensitivity-settings-2026-explained',
    category: 'Sensitivity Guide',
    readTime: '5 min read',
    title: 'Free Fire Sensitivity Settings 2026 Explained | SensiVerse',
    description:
      'How the 0–200 Free Fire sensitivity scale works in 2026, why copying pro codes fails, and how to build hardware-matched starting settings.',
    h1: 'Free Fire Sensitivity Settings 2026: How the 0–200 Scale Actually Works',
    excerpt:
      'A clear breakdown of General, Red Dot, 2x, 4x, Sniper, and Free Look sliders—and how screen refresh rate shapes your starting baseline.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    author: 'SensiVerse Editorial Team',
    sections: [
      {
        heading: 'Why Copying Pro Player Numbers Often Backfires',
        paragraphs: [
          'Esports players typically compete on flagship 120Hz–165Hz devices with high touch polling rates, custom claw grips, and years of muscle memory. Putting those exact sliders onto a 60Hz smartphone with a different display width usually produces either sluggish chest-lock or erratic overshooting.',
        ],
      },
      {
        heading: 'Starting From Hardware Physics Instead of Guesswork',
        paragraphs: [
          'The 0–200 sensitivity scale in Free Fire, Free Fire MAX, and Free Fire India scales camera velocity linearly. Matching your starting recommendation to your actual screen dimensions, refresh rate, and grip style puts you in a playable band immediately—then small 2–3 point personal tweaks finish the job.',
        ],
      },
      {
        heading: 'Fair-Play Calibration Checklist',
        paragraphs: [
          'SensiVerse never promises automatic headshots or secret publisher files. Save your baseline, test each slider in the Training Ground, and revert anytime if a tweak feels uncomfortable.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Free Fire Sensitivity Settings 2026 Guide', path: '/free-fire-sensitivity-settings', description: 'Complete table of 60Hz–185Hz starting ranges.' },
      { label: 'Try the Live Sensitivity Calculator', path: '/', description: 'Generate starting numbers for your phone model.' },
    ],
  },
  {
    slug: 'improve-aim-drag-headshot-mechanics',
    path: '/blog/improve-aim-drag-headshot-mechanics',
    category: 'Headshot Tutorial',
    readTime: '6 min read',
    title: 'Improve Free Fire Aim & Drag Mechanics | SensiVerse Blog',
    description:
      'Step-by-step Free Fire aim improvement tutorial covering crosshair height, thumb runway, straight vs J-drag drills, and burst pacing.',
    h1: 'How to Improve Aim & Drag Headshot Consistency Without Tricks',
    excerpt:
      'A repeatable 10-minute Training Ground drill that sharpens manual thumb control, fire button timing, and close-to-mid tracking.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    author: 'SensiVerse Editorial Team',
    sections: [
      {
        heading: 'Minute 1–3: Crosshair Height Discipline',
        paragraphs: [
          'Walk through the Training Ground keeping your crosshair centered at shoulder height rather than looking downward at the terrain. Starting closer to the upper hitbox shortens the upward swipe needed when a duel begins.',
        ],
      },
      {
        heading: 'Minute 4–7: Straight Drags & Curved J-Drags',
        paragraphs: [
          'Spend two minutes practicing crisp straight drags on stationary targets with an M1887 or Desert Eagle, then two minutes practicing curved J-drags against lateral running targets with an MP40 or UMP.',
        ],
      },
      {
        heading: 'Minute 8–10: Micro-Tuning One Slider at a Time',
        paragraphs: [
          'Review where your bullets land. Consistently above the head? Lower General by 3 points. Stuck on the vest? Raise General by 3 points. Stop tweaking once shots land comfortably around upper torso and head height.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'One Tap Headshot Guide', path: '/one-tap-headshot-guide', description: 'Single-shot weapon starting focus.' },
      { label: 'Drag Headshot Guide', path: '/drag-headshot-guide', description: 'Straight drag vs J-drag breakdown.' },
    ],
  },
  {
    slug: 'choosing-sensitivity-by-phone-brand-refresh-rate',
    path: '/blog/choosing-sensitivity-by-phone-brand-refresh-rate',
    category: 'Device Settings',
    readTime: '5 min read',
    title: 'Free Fire Sensitivity by Phone Brand & Hz | SensiVerse',
    description:
      'How display refresh rate (60Hz–185Hz) affects Free Fire sensitivity across Samsung, Vivo, Oppo, Realme, Redmi, Xiaomi, iQOO, OnePlus, Motorola & iPhone.',
    h1: 'Choosing Sensitivity by Phone Brand & Refresh Rate (Samsung to iPhone)',
    excerpt:
      'Compare how 60Hz, 90Hz, 120Hz, and 144Hz+ screens shape starting sensitivity baselines across the ten most popular Free Fire phone brands.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    author: 'SensiVerse Editorial Team',
    sections: [
      {
        heading: 'Refresh Rate Drives Frame Cadence',
        paragraphs: [
          'A 60Hz phone draws a frame every 16.6ms; a 120Hz phone draws every 8.3ms; a 185Hz esports screen draws every 5.4ms. Across brands like Samsung, Vivo, Oppo, Realme, Redmi, Xiaomi, iQOO, OnePlus, Motorola, and Apple iPhone, refresh rate tier is the biggest hardware factor influencing how fast camera drag feels.',
        ],
      },
      {
        heading: 'Android vs iOS Calibration Differences',
        paragraphs: [
          'Android phones offer optional Developer Options Smallest Width (DPI) scaling, though stock no-DPI works smoothly for most players. Apple iPhones do not expose an Android DPI setting, so iPhone calibration focuses on native Retina PPI and 60Hz vs 120Hz ProMotion frame pacing.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Device-Wise Sensitivity Guide', path: '/device-wise-sensitivity-guide', description: 'Compare all 10 major smartphone brands.' },
      { label: 'Browse All 1,089 Phone Models', path: '/phones', description: 'Open exact starting baselines by model.' },
    ],
  },
  {
    slug: 'free-fire-update-sensitivity-changes-guide',
    path: '/blog/free-fire-update-sensitivity-changes-guide',
    category: 'Game Updates',
    readTime: '4 min read',
    title: 'Why Free Fire Updates Change Aim Feel | SensiVerse Blog',
    description:
      'Practical checklist when Free Fire OB updates or phone OS patches make your sensitivity feel slower, faster, or inconsistent.',
    h1: 'Why Free Fire Updates Can Make Your Aim Feel Different (And How to Adjust)',
    excerpt:
      'Before rewriting your entire HUD after a patch, verify these five game, display, and weapon-balance factors first.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    author: 'SensiVerse Editorial Team',
    sections: [
      {
        heading: 'Check Reset Settings Immediately After Patching',
        paragraphs: [
          'Both game patches and Android/iOS system updates can occasionally revert graphics quality, high-FPS toggles, or custom HUD button coordinates. Always verify FPS, screen refresh rate, and fire button size before editing your sliders.',
        ],
      },
      {
        heading: 'Account for Weapon Recoil or Spread Adjustments',
        paragraphs: [
          'When an update tweaks an SMG or AR’s recoil curve or firing rate, only the relevant scope slider usually needs a 2–4 point tweak. Keep your General and Free Look untouched if non-scoped camera movement still feels natural.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Sensitivity Troubleshooting Guide', path: '/sensitivity-troubleshooting', description: 'Quick symptom-to-fix table for common issues.' },
      { label: 'Free Fire MAX Headshot Settings', path: '/free-fire-max-headshot-settings', description: 'FPS scaling and graphics tips.' },
    ],
  },
  {
    slug: 'dpi-vs-no-dpi-aim-control-education',
    path: '/blog/dpi-vs-no-dpi-aim-control-education',
    category: 'DPI & Aim Control',
    readTime: '5 min read',
    title: 'DPI vs No-DPI Aim Control Explained | SensiVerse Blog',
    description:
      'Educational breakdown of Android Smallest Width (DPI) vs no-DPI stock scaling, safe 411–460 limits, and iOS Retina PPI in Free Fire.',
    h1: 'DPI vs No-DPI Aim Control: Android Smallest Width & iOS Scaling Explained',
    excerpt:
      'Learn what Smallest Width actually changes inside Android, why stock no-DPI is completely viable, and how to stay safe from display glitches.',
    publishedDate: '2026-12-12',
    updatedDate: '2026-12-12',
    displayPublished: 'December 12, 2026',
    displayUpdated: 'December 12, 2026',
    author: 'SensiVerse Editorial Team',
    sections: [
      {
        heading: 'What Android Smallest Width (DPI) Actually Does',
        paragraphs: [
          'Developer Options Smallest Width tells Android how many logical pixels fit across the shortest screen edge. Raising that number makes UI elements smaller and slightly increases how quickly swipe gestures translate across pixels—both in menus and inside touch games.',
        ],
      },
      {
        heading: 'When No-DPI Is the Smarter Choice',
        paragraphs: [
          'If you already feel comfortable with the 0–200 in-game sliders, staying on stock no-DPI keeps text sharp, keyboards normal, and avoids risking launcher bugs on budget phones. When experimenting, stay inside a conservative 411–460 band and write down your factory default first.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'DPI Settings Guide', path: '/dpi-settings-guide', description: 'Safe Android DPI band and iOS Retina PPI table.' },
      { label: 'Low-End Phone Sensitivity', path: '/low-end-phone-sensitivity', description: 'Best practices for 60Hz budget devices.' },
    ],
  },
];

export const GUIDE_ROUTE_PATHS = SEO_GUIDE_PAGES.map((g) => g.path);
export const BLOG_ARTICLE_PATHS = BLOG_ARTICLES.map((a) => a.path);
export const BLOG_HUB_PATH = '/blog' as const;

export function findSeoGuideByPath(pathname: string): SeoGuidePageData | undefined {
  const clean = (pathname || '/').split('?')[0].split('#')[0].replace(/\/+$/, '').toLowerCase();
  return SEO_GUIDE_PAGES.find((g) => g.path === clean);
}

export function findBlogArticleByPath(pathname: string): BlogArticleData | undefined {
  const clean = (pathname || '/').split('?')[0].split('#')[0].replace(/\/+$/, '').toLowerCase();
  return BLOG_ARTICLES.find((a) => a.path === clean);
}
