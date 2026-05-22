import { Module, Badge } from '../types';

export const BADGES: Badge[] = [
  {
    id: 'first_steps',
    title: 'First Pixel',
    description: 'Complete your first lesson on Design Amigo.',
    icon: 'Sparkles',
    lessonCountThreshold: 1,
  },
  {
    id: 'streak_3',
    title: 'Stretching Out',
    description: 'Keep a 3-day design learning streak going!',
    icon: 'Flame',
    streakThreshold: 3,
  },
  {
    id: 'xp_elite',
    title: 'Design Master',
    description: 'Earn a total of 150 EXP points.',
    icon: 'Crown',
    xpThreshold: 150,
  },
  {
    id: 'typo_expert',
    title: 'Kerning King',
    description: 'Complete all Typography modules.',
    icon: 'Type',
    lessonCountThreshold: 5,
  },
  {
    id: 'color_harmony',
    title: 'Palette Picasso',
    description: 'Acquire color theory expertise.',
    icon: 'Palette',
    lessonCountThreshold: 10,
  }
];

export const MODULES: Module[] = [
  // ================= MODULE 1: TYPOGRAPHY =================
  {
    id: 'mod_typography',
    title: 'Typography Mastery',
    description: 'Learn hierarchy, line heights, letter spacing, font sizes, and brand archetypes.',
    topic: 'typography',
    icon: 'Type',
    lessons: [
      {
        id: 'typo_1',
        title: 'The Typographic Hierarchy',
        topic: 'typography',
        description: 'Establish scale, weight, and size boundaries to command scanning priority instantly.',
        xpReward: 30,
        segments: [
          {
            id: 'typo_1_s1',
            title: 'Hierarchy Scales',
            content: 'Typographic hierarchy uses font style, scale, and weight to establish an intellectual structure that directs reading flow.',
            visualType: 'hierarchy-demo',
            visualData: {
              before: {
                title: 'SYMPOSIUM FRIDAY NIGHT 8PM AT DOWNTOWN AUDITORIUM WITH GUEST SPEAKERS',
                body: 'REGISTER NOW FOR TEN DOLLARS NO TICKETS REFILL BY MONDAY PLEASE WEAR PROPER APPAREL'
              },
              after: {
                label: 'FRIDAY • 8:00 PM',
                title: 'Annual Design Symposium',
                venue: 'Downtown Auditorium',
                body: 'Join elite curators for keynotes. Door entry is $10. Register today.'
              }
            }
          }
        ],
        challenges: [
          {
            id: 'typo_1_c1',
            type: 'better-design',
            question: 'Which visual represents better typographic hierarchy structure?',
            explanation: 'The scaled option uses lightweight secondary dates paired with a bold title. Uniform bold caps generate cognitive stress.',
            points: 20,
            options: [
              {
                id: 'typo_1_c1_a',
                label: 'A: Uniform Sizes',
                isCorrect: false,
                visual: {
                  spacing: 'tight',
                  hierarchyHtml: [
                    { tag: 'b', text: 'ANNUAL TECH CARNIVAL 2026', sizeClass: 'text-sm font-semibold', colorClass: 'text-neutral-700' },
                    { tag: 'p', text: 'Innovative projects regarding smart grids, layout systems, and CSS rules. Meets 10AM.', sizeClass: 'text-sm', colorClass: 'text-neutral-600' }
                  ]
                }
              },
              {
                id: 'typo_1_c1_b',
                label: 'B: Perfect Scaling',
                isCorrect: true,
                visual: {
                  spacing: 'comfortable',
                  hierarchyHtml: [
                    { tag: 'div', text: 'KEYNOTE PRESENTATION', sizeClass: 'text-xs tracking-widest font-black text-amber-500 uppercase' },
                    { tag: 'h2', text: 'Silicon Carnival 2026', sizeClass: 'text-xl font-black tracking-tight', colorClass: 'text-neutral-900' },
                    { tag: 'p', text: 'Learn progressive layout rules from our grid curators. 10:00 AM, Arena C.', sizeClass: 'text-xs leading-relaxed', colorClass: 'text-neutral-600' }
                  ]
                }
              }
            ]
          }
        ]
      },
      {
        id: 'typo_2',
        title: 'Line Height & Readability',
        topic: 'typography',
        description: 'Calibrate spacing between text lines to optimize visual scanning speed.',
        xpReward: 30,
        segments: [
          {
            id: 'typo_2_s1',
            title: 'Avoid Text Blocks',
            content: 'When line-height is too tight, words smudge. Sweet spot for body paragraphs is 1.5x (150%) to 1.6x of font size.',
            visualType: 'typography-spec',
            visualData: {
              headerFont: 'Inter',
              bodyFont: 'System default',
              vibe: 'Modern sans'
            }
          }
        ],
        challenges: [
          {
            id: 'typo_2_c1',
            type: 'typography-slider',
            question: 'Adjust the line height (leading) slider until the sentences are spaced with premium visual balance! (Target: 1.50x to 1.70x)',
            explanation: 'Perfect! Spacing of 1.5x to 1.7x gives the human eye stable corridors of negative space to scan text efficiently.',
            points: 20,
            sliderConfig: {
              min: 0.9,
              max: 2.2,
              step: 0.05,
              initial: 1.0,
              targetMin: 1.5,
              targetMax: 1.7,
              unit: 'x',
              previewText: 'Design is not just what it looks like and feels like. Design is how it works. Adjust this live slider now to check line spacing bounds.',
              property: 'lineHeight'
            }
          }
        ]
      },
      {
        id: 'typo_3',
        title: 'Letter Spacing (Tracking)',
        topic: 'typography',
        description: 'Tweak tracking properties of heading labels to build premium branding presence.',
        xpReward: 30,
        segments: [
          {
            id: 'typo_3_s1',
            title: 'Tight Lettering',
            content: 'Large bold headings benefit from tighter spacing to look compact, while tiny labels need wide tracking to gain premium presence.',
            visualType: 'typography-spec',
            visualData: {
              leadingExample: 'Tiny tag uppercase labels look ultra-premium with wide letter-spacing values.'
            }
          }
        ],
        challenges: [
          {
            id: 'typo_3_c1',
            type: 'typography-slider',
            question: 'Adjust letter spacing (tracking) of this small uppercase tag until it looks elegant! (Target: 4px to 8px)',
            explanation: 'Subtle and stylish! Adding wide tracking to small caps gives your metadata and category tags a professional, curated feel.',
            points: 20,
            sliderConfig: {
              min: 0,
              max: 12,
              step: 1,
              initial: 0,
              targetMin: 4,
              targetMax: 8,
              unit: 'px',
              previewText: 'SPECS SHEET DETAILS',
              property: 'letterSpacing'
            }
          }
        ]
      },
      {
        id: 'typo_4',
        title: 'Body Text Size Metrics',
        topic: 'typography',
        description: 'Discover standard absolute sizes to make screens comfortable for the eye.',
        xpReward: 30,
        segments: [
          {
            id: 'typo_4_s1',
            title: 'Don\'t go too small',
            content: 'Avoid fonts below 12px for body copy. Standard body copy typically ranges from 14px to 16px to prevent sight exertion.',
            visualType: 'typography-spec',
            visualData: {
              vibe: 'Ideal sizes'
            }
          }
        ],
        challenges: [
          {
            id: 'typo_4_c1',
            type: 'typography-slider',
            question: 'Calibrate the font size to the ideal standard size for mobile paragraph text! (Target: 14px to 17px)',
            explanation: 'Fantastic! 14px to 17px is the ideal readable base for standard screen resolutions.',
            points: 20,
            sliderConfig: {
              min: 8,
              max: 28,
              step: 1,
              initial: 9,
              targetMin: 14,
              targetMax: 17,
              unit: 'px',
              previewText: 'A high-contrast typeface works wonders for overall mental processing speed.',
              property: 'fontSize'
            }
          }
        ]
      },
      {
        id: 'typo_5',
        title: 'Brand Archetype Pairing',
        topic: 'typography',
        description: 'Match font energies and styles to distinct brand personalities.',
        xpReward: 30,
        segments: [
          {
            id: 'typo_5_s1',
            title: 'Personality Clash',
            content: 'Pair geometric tech display typography with readable body sans-serifs, or classical serifs for luxury.',
            visualType: 'typography-spec',
            visualData: {
              headerFont: 'Playfair Display',
              bodyFont: 'Inter',
              vibe: 'Premium Editorial'
            }
          }
        ],
        challenges: [
          {
            id: 'typo_5_c1',
            type: 'brand-font-vibes',
            question: 'An elite luxury boutique hotel wants classical styling and historical weight. Which pairing works?',
            explanation: 'Elegant classical serifs represent heritage and extreme editorial luxury.',
            points: 20,
            options: [
              {
                id: 'typo_5_c1_a',
                label: 'Geometric Sans-Serif font paired with high-tech Monospace',
                isCorrect: false
              },
              {
                id: 'typo_5_c1_b',
                label: 'Editorial Serif Display paired with a warm, clean Sans-serif text font',
                isCorrect: true
              }
            ]
          }
        ]
      }
    ]
  },

  // ================= MODULE 2: COLOR & CONTRAST =================
  {
    id: 'mod_color',
    title: 'Color & Contrast',
    description: 'Master color harmony, active visual contrast ratios, and accessible themes.',
    topic: 'color',
    icon: 'Palette',
    lessons: [
      {
        id: 'color_1',
        title: 'WCAG Accessibility Standards',
        topic: 'color',
        description: 'Comply with Web Content Accessibility standard ratios (4.5:1 ratio) to support readability under sunlight.',
        xpReward: 30,
        segments: [
          {
            id: 'color_1_s1',
            title: 'The Contrast Minimum',
            content: 'Web standards require 4.5:1 minimum contrast. Dark text is mandatory on bright background surfaces to be accessible.',
            visualType: 'color-palette',
            visualData: {
              swatches: [
                { hex: '#FFFFFF', label: 'Solid White' },
                { hex: '#4F46E5', label: 'Primary Indigo' },
                { hex: '#111827', label: 'Neutral Slate' }
              ]
            }
          }
        ],
        challenges: [
          {
            id: 'color_1_c1',
            type: 'contrast-picker',
            question: 'Choose the correct readable text color to achieve WCAG compliance on this high-illumination yellow canvas!',
            explanation: 'Absolutely correct! Standard dark charcoal text achieves a massive 14.2:1 contrast scale, satisfying accessibility standards.',
            points: 20,
            contrastConfig: {
              backgroundColor: '#FDE047',
              sampleText: 'Click dark or light color choice below to test legibility.',
              correctColor: 'dark',
              darkColor: '#111827',
              lightColor: '#F3F4F6',
              darkRatio: '14.2 : 1',
              lightRatio: '1.2 : 1'
            }
          }
        ]
      },
      {
        id: 'color_2',
        title: 'Accent Color Legibility',
        topic: 'color',
        description: 'Determine readabilities when using vibrant accent colors inside callout labels.',
        xpReward: 30,
        segments: [
          {
            id: 'color_2_s1',
            title: 'Accent Contrast Rules',
            content: 'Neon colors are beautiful for borders and background buttons, but poor when applied directly as thin paragraph characters.',
            visualType: 'color-palette',
            visualData: {
              swatches: [
                { hex: '#3B82F6', label: 'Brilliant Blue' },
                { hex: '#10B981', label: 'Active Emerald' }
              ]
            }
          }
        ],
        challenges: [
          {
            id: 'color_2_c1',
            type: 'contrast-picker',
            question: 'Test accent accessibility on a pure black background. Pick the optimal green text color option!',
            explanation: 'Excellent selection! The bright light neon green stands out, while the dark forest green vanishes on black screens.',
            points: 20,
            contrastConfig: {
              backgroundColor: '#0F172A',
              sampleText: 'SYSTEM NOTIFICATION COMPLETED',
              correctColor: 'light',
              darkColor: '#065F46',
              lightColor: '#34D399',
              darkRatio: '2.1 : 1',
              lightRatio: '7.8 : 1'
            }
          }
        ]
      },
      {
        id: 'color_3',
        title: 'Dark Mode Text Balance',
        topic: 'color',
        description: 'Establish soft, high-performance typography contrast rates for eye-safe night curation.',
        xpReward: 30,
        segments: [
          {
            id: 'color_3_s1',
            title: 'Avoid Pure Black Glow',
            content: 'Pure white text on absolute pitch-black screens causes halo glow. Use soft off-whites (e.g. zinc colors) to reduce sight strain.',
            visualType: 'color-palette',
            visualData: {
              swatches: [
                { hex: '#18181B', label: 'Soft Coal' },
                { hex: '#E4E4E7', label: 'Soft Gray Typography' }
              ]
            }
          }
        ],
        challenges: [
          {
            id: 'color_3_c1',
            type: 'contrast-picker',
            question: 'Determine the most comfortable low-strain combination on a dark graphite background.',
            explanation: 'Spot on! Soft off-white text is readable without being bright enough to trigger severe halo strain.',
            points: 20,
            contrastConfig: {
              backgroundColor: '#1E293B',
              sampleText: 'Eye-Safe Night Theme Active.',
              correctColor: 'light',
              darkColor: '#475569',
              lightColor: '#F1F5F9',
              darkRatio: '1.9 : 1',
              lightRatio: '9.2 : 1'
            }
          }
        ]
      },
      {
        id: 'color_4',
        title: 'Visual CTA Buttons',
        topic: 'color',
        description: 'Verify if a call-to-action button pops correctly in our interface canvas.',
        xpReward: 30,
        segments: [
          {
            id: 'color_4_s1',
            title: 'CTAs Must Pop',
            content: 'The primary conversion CTA button must maintain high relative luminance contrast compared to surrounding content.',
            visualType: 'color-palette',
            visualData: {
              swatches: [
                { hex: '#2563EB', label: 'CTA Base Blue' },
                { hex: '#FFFFFF', label: 'Action text' }
              ]
            }
          }
        ],
        challenges: [
          {
            id: 'color_4_c1',
            type: 'better-design',
            question: 'Which action item has safer contrast for disabled visually-impaired users?',
            explanation: 'The solid indigo button has extremely prominent white text. Choice A consists of pink text on a light pink surface (low contrast).',
            points: 20,
            options: [
              {
                id: 'color_4_c1_a',
                label: 'Button Option A',
                isCorrect: false,
                visual: {
                  colorBg: '#FEF2F2',
                  colorFg: '#FCA5A5'
                }
              },
              {
                id: 'color_4_c1_b',
                label: 'Button Option B (High Contrasting)',
                isCorrect: true,
                visual: {
                  colorBg: '#4F46E5',
                  colorFg: '#FFFFFF'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'color_5',
        title: 'Color Palettes & Clashing',
        topic: 'color',
        description: 'Recognize standard combinations to establish functional branding harmonies.',
        xpReward: 30,
        segments: [
          {
            id: 'color_5_s1',
            title: 'Color Wheel Basics',
            content: 'Complementary colors reside on opposite poles. Clashing neon palettes degrade focus and compromise usability.',
            visualType: 'color-palette',
            visualData: {
              swatches: [
                { hex: '#1E1B4B', label: 'Deep Indigo Space' },
                { hex: '#6366F1', label: 'Accent Lavender' },
                { hex: '#10B981', label: 'Success Mint' }
              ]
            }
          }
        ],
        challenges: [
          {
            id: 'color_5_c1',
            type: 'quiz',
            question: 'Which setup provides a clean, modern aesthetic with high visual accessibility?',
            explanation: 'A deep charcoal or soft slate background paired with striking neon accents provides clarity and contrast.',
            points: 20,
            options: [
              {
                id: 'color_5_c1_a',
                label: 'Dark charcoal/slate backdrop with high-contrast neon accents',
                isCorrect: true
              },
              {
                id: 'color_5_c1_b',
                label: 'Clashing fluorescent blue and red text overlay with random drop-shadows',
                isCorrect: false
              }
            ]
          }
        ]
      }
    ]
  },

  // ================= MODULE 3: LAYOUT & ALIGNMENT =================
  {
    id: 'mod_layout',
    title: 'Layout & Alignment',
    description: 'Learn column structures, mathematical grids, and element snap lines.',
    topic: 'layout',
    icon: 'Grid',
    lessons: [
      {
        id: 'layout_1',
        title: 'The Design Grid Axis',
        topic: 'layout',
        description: 'Tame visual chaos. Align elements strictly to a vertical and horizontal grid spine.',
        xpReward: 30,
        segments: [
          {
            id: 'layout_1_s1',
            title: 'Use Grid Lines',
            content: 'Invisible alignment lines keep screens clean. Elements sliding off alignment look amateurish.',
            visualType: 'grid-blueprint',
            visualData: {
              columnsCount: 3,
              spacing: '16px'
            }
          }
        ],
        challenges: [
          {
            id: 'layout_1_c1',
            type: 'alignment-fix',
            question: 'Click the skewed, off-grid elements below to snap them back into perfect horizontal alignment!',
            explanation: 'Brilliant! Snapping the text boxes into a perfect vertical rhythm aligns elements comfortably.',
            points: 20,
            alignmentItems: [
              { id: 'l1_item_1', label: 'System Header Title', offset: 24, correctLabel: 'System Header Title' },
              { id: 'l1_item_2', label: 'Subtitle Description', offset: -16, correctLabel: 'Subtitle Description' },
              { id: 'l1_item_3', label: 'Card CTA Button', offset: 0, correctLabel: 'Card CTA Button' }
            ]
          }
        ]
      },
      {
        id: 'layout_2',
        title: 'Grid Columns & Overlaps',
        topic: 'layout',
        description: 'Discover how column systems prevent component overlap bugs.',
        xpReward: 30,
        segments: [
          {
            id: 'layout_2_s1',
            title: 'Consistent Column Widths',
            content: 'Most layouts use 12 columns for desktop and 1-2 for mobile. Keep elements aligned to column boundaries.',
            visualType: 'grid-blueprint',
            visualData: {
              columnsCount: 3,
              spacing: '12px'
            }
          }
        ],
        challenges: [
          {
            id: 'layout_2_c1',
            type: 'alignment-fix',
            question: 'Some items have slipped left/right! Tap them to restore correct layout alignment.',
            explanation: 'Perfect! Restoring alignment instantly creates professional structure.',
            points: 20,
            alignmentItems: [
              { id: 'l2_item_1', label: 'Grid Item A', offset: -30, correctLabel: 'Grid Item A' },
              { id: 'l2_item_2', label: 'Grid Item B', offset: 25, correctLabel: 'Grid Item B' }
            ]
          }
        ]
      },
      {
        id: 'layout_3',
        title: 'Grid Balancing',
        topic: 'layout',
        description: 'Structure horizontal content spacing consistently.',
        xpReward: 30,
        segments: [
          {
            id: 'layout_3_s1',
            title: 'Symmetrical Column Distribution',
            content: 'Ensure layout gutters are consistent. Irregular spacing disrupts the natural scanning pattern.',
            visualType: 'grid-blueprint',
            visualData: {
              columnsCount: 3,
              spacing: '24px'
            }
          }
        ],
        challenges: [
          {
            id: 'layout_3_c1',
            type: 'better-design',
            question: 'Which card displays metadata with clean, structured alignment?',
            explanation: 'Option B utilizes consistent layout grid alignment with distinct vertical rhythm.',
            points: 20,
            options: [
              {
                id: 'layout_3_c1_a',
                label: 'Option A: Random Align',
                isCorrect: false,
                visual: {
                  spacing: 'tight',
                  hierarchyHtml: [
                    { tag: 'b', text: 'PROJECT SUMMARY', sizeClass: 'text-xs text-neutral-400 font-bold' },
                    { tag: 'h4', text: 'Aesthetics report 2026', sizeClass: 'text-sm font-semibold text-center' }
                  ]
                }
              },
              {
                id: 'layout_3_c1_b',
                label: 'Option B: Aligned Grid',
                isCorrect: true,
                visual: {
                  spacing: 'comfortable',
                  hierarchyHtml: [
                    { tag: 'div', text: 'METADATA REPORT', sizeClass: 'text-xs tracking-wider text-teal-600 font-black uppercase' },
                    { tag: 'h4', text: 'Vibe Aesthetics Report 2026', sizeClass: 'text-lg font-black text-neutral-900' }
                  ]
                }
              }
            ]
          }
        ]
      },
      {
        id: 'layout_4',
        title: 'Grid Blueprints & Rows',
        topic: 'layout',
        description: 'Understand grid rows and flow directions.',
        xpReward: 30,
        segments: [
          {
            id: 'layout_4_s1',
            title: 'Keep grids clear',
            content: 'Make sure your text lines up along horizontal benchmarks to anchor details visually.',
            visualType: 'grid-blueprint',
            visualData: {
              columnsCount: 3,
              spacing: '8px'
            }
          }
        ],
        challenges: [
          {
            id: 'layout_4_c1',
            type: 'quiz',
            question: 'Why do designers use consistent grid alignments across screen transitions?',
            explanation: 'It maintains visual anchors, reducing reading fatigue as users navigate.',
            points: 20,
            options: [
              {
                id: 'layout_4_c1_a',
                label: 'To establish visual consistency, helping users predict locations of interactive buttons',
                isCorrect: true
              },
              {
                id: 'layout_4_c1_b',
                label: 'To pack as much text as possible onto the screen',
                isCorrect: false
              }
            ]
          }
        ]
      },
      {
        id: 'layout_5',
        title: 'Form Label Spine Alignment',
        topic: 'layout',
        description: 'Align input boxes and text labels with a single grid line.',
        xpReward: 30,
        segments: [
          {
            id: 'layout_5_s1',
            title: 'The Form Spine',
            content: 'Align input fields and their labels with a single vertical spine to keep forms scannable.',
            visualType: 'grid-blueprint',
            visualData: {
              columnsCount: 3,
              spacing: '16px'
            }
          }
        ],
        challenges: [
          {
            id: 'layout_5_c1',
            type: 'alignment-fix',
            question: 'The form fields below are misaligned. Tap to align them correctly!',
            explanation: 'Awesome! Aligning input labels and borders to the same grid spine makes forms fast to parse.',
            points: 20,
            alignmentItems: [
              { id: 'l5_item_1', label: 'Email Field Box', offset: -18, correctLabel: 'Email Field Box' },
              { id: 'l5_item_2', label: 'Password Field Box', offset: 22, correctLabel: 'Password Field Box' }
            ]
          }
        ]
      }
    ]
  },

  // ================= MODULE 4: VISUAL HIERARCHY =================
  {
    id: 'mod_hierarchy',
    title: 'Visual Hierarchy',
    description: 'Control user attention with focal points, size contrast, and prominent action paths.',
    topic: 'hierarchy',
    icon: 'Layers',
    lessons: [
      {
        id: 'hierarchy_1',
        title: 'Focal Points & Prominence',
        topic: 'hierarchy',
        description: 'Design a strong focal point on the screen to capture visitor attention.',
        xpReward: 30,
        segments: [
          {
            id: 'hierarchy_1_s1',
            title: 'Define an Entry Hub',
            content: 'If every title, secondary tag, body copy, and button is the same size, elements compete with each other.',
            visualType: 'hierarchy-demo',
            visualData: {
              title: 'Learn UX Hierarchy',
              body: 'Duolingo-style widgets provide bite-sized visual UI tasks.'
            }
          }
        ],
        challenges: [
          {
            id: 'hierarchy_1_c1',
            type: 'better-design',
            question: 'Which metadata card has the most effective visual hierarchy structure?',
            explanation: 'The balanced card uses contrast and tracking to anchor the eye on the main action title.',
            points: 20,
            options: [
              {
                id: 'hierarchy_1_c1_a',
                label: 'A: Overcrowded Text',
                isCorrect: false,
                visual: {
                  hierarchyHtml: [
                    { tag: 'b', text: 'WEEKLY ANALYSIS SUMMARY AND PROGRESS STATUS', sizeClass: 'text-sm text-neutral-800 font-bold uppercase' },
                    { tag: 'p', text: 'ALL STATS REPORT GENERATED BY SYSTEM DIRECTLY.', sizeClass: 'text-xs text-neutral-600 mt-2' }
                  ]
                }
              },
              {
                id: 'hierarchy_1_c1_b',
                label: 'B: Refined Hierarchy',
                isCorrect: true,
                visual: {
                  hierarchyHtml: [
                    { tag: 'b', text: 'WEEKLY PERFORMANCE ANALYTICS', sizeClass: 'text-xs text-indigo-500 font-black tracking-wider uppercase' },
                    { tag: 'h4', text: 'Users Up 14%', sizeClass: 'text-2xl font-black text-neutral-900 mt-1' },
                    { tag: 'p', text: 'Track core organic actions across systems.', sizeClass: 'text-xs text-neutral-500 mt-1.5' }
                  ]
                }
              }
            ]
          }
        ]
      },
      {
        id: 'hierarchy_2',
        title: 'Primary vs Secondary Buttons',
        topic: 'hierarchy',
        description: 'Differentiate your primary checkout or submit CTA from secondary Cancel buttons.',
        xpReward: 30,
        segments: [
          {
            id: 'hierarchy_2_s1',
            title: 'Action Button Hierarchy',
            content: 'Primary actions need high-contrast fills, while secondary actions should be outline or link options.',
            visualType: 'hierarchy-demo',
            visualData: {
              title: 'Contrast Roles',
              body: 'Primary Fill vs Ghost Border.'
            }
          }
        ],
        challenges: [
          {
            id: 'hierarchy_2_c1',
            type: 'better-design',
            question: 'Which CTA representation creates a distinct primary action?',
            explanation: 'Option B utilizes a high-contrast accent background fill for the click target.',
            points: 20,
            options: [
              {
                id: 'hierarchy_2_c1_a',
                label: 'Outline Ghost Button',
                isCorrect: false,
                visual: {
                  colorBg: '#FAF9F5',
                  colorFg: '#94A3B8'
                }
              },
              {
                id: 'hierarchy_2_c1_b',
                label: 'Prominent High-Contrast Fill Button',
                isCorrect: true,
                visual: {
                  colorBg: '#00E5A3',
                  colorFg: '#111827'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'hierarchy_3',
        title: 'Visual Badges and Tags',
        topic: 'hierarchy',
        description: 'Draw quick attention to status updates using micro pill badges.',
        xpReward: 30,
        segments: [
          {
            id: 'hierarchy_3_s1',
            title: 'Pill Badges',
            content: 'Keep badges small. Overly large styling competes with titles.',
            visualType: 'color-palette',
            visualData: {
              swatches: [
                { hex: '#00E5A3', label: 'Success Tag' },
                { hex: '#FF6363', label: 'Unread Alert' }
              ]
            }
          }
        ],
        challenges: [
          {
            id: 'hierarchy_3_c1',
            type: 'quiz',
            question: 'Where is the ideal location to place an important dynamic status update badge (e.g. "NEW")?',
            explanation: 'Placing it at the top or immediately preceding the title ensures the user notices it.',
            points: 20,
            options: [
              {
                id: 'hierarchy_3_c1_a',
                label: 'Placed directly above or before the card\'s main heading block',
                isCorrect: true
              },
              {
                id: 'hierarchy_3_c1_b',
                label: 'Crammed at the bottom of the long body description copy',
                isCorrect: false
              }
            ]
          }
        ]
      },
      {
        id: 'hierarchy_4',
        title: 'Summarizing Density',
        topic: 'hierarchy',
        description: 'Tackle the wall of text. Condense redundant info into scannable lists.',
        xpReward: 30,
        segments: [
          {
            id: 'hierarchy_4_s1',
            title: 'Limit Visual Density',
            content: 'Separate text walls into scannable bullet points flanked by whitespace.',
            visualType: 'hierarchy-demo',
            visualData: {
              title: 'Visual density control',
              body: 'Clean up heavy paragraph segments into brief chunks.'
            }
          }
        ],
        challenges: [
          {
            id: 'hierarchy_4_c1',
            type: 'better-design',
            question: 'Which card maximizes readability through content structure?',
            explanation: 'The structured card splits dates, descriptions, and tag components cleanly.',
            points: 20,
            options: [
              {
                id: 'hierarchy_4_c1_a',
                label: 'Option A: Massive Block Copy',
                isCorrect: false,
                visual: {
                  spacing: 'tight',
                  hierarchyHtml: [
                    { tag: 'p', text: 'ANNUAL BRAND SHOWCASE IS REGISTERED FOR OCT 10 2026 IN THE THEATER ON 5TH STREET FROM 1PM TO 5PM FOR REGISTERED CLIENTS.', sizeClass: 'text-sm text-neutral-800' }
                  ]
                }
              },
              {
                id: 'hierarchy_4_c1_b',
                label: 'Option B: Clean Details Grid',
                isCorrect: true,
                visual: {
                  spacing: 'comfortable',
                  hierarchyHtml: [
                    { tag: 'b', text: 'OCTOBER 10 • THE THEATER', sizeClass: 'text-[10px] text-indigo-500 font-bold uppercase' },
                    { tag: 'h4', text: 'Brand Showcase 2026', sizeClass: 'text-lg font-bold' },
                    { tag: 'p', text: 'An elite client event highlighting interactive visual grids.', sizeClass: 'text-xs text-neutral-500' }
                  ]
                }
              }
            ]
          }
        ]
      },
      {
        id: 'hierarchy_5',
        title: 'Focus Priorities',
        topic: 'hierarchy',
        description: 'Direct attention using size contrast and hierarchy priority.',
        xpReward: 30,
        segments: [
          {
            id: 'hierarchy_5_s1',
            title: 'One Focal Point',
            content: 'Define a single visual entry point to establish clarity instantly.',
            visualType: 'grid-blueprint',
            visualData: {
              columnsCount: 3,
              spacing: '12px'
            }
          }
        ],
        challenges: [
          {
            id: 'hierarchy_5_c1',
            type: 'quiz',
            question: 'In a visual layout, what role does a high-contrast focal design serve?',
            explanation: 'It creates a clear starting point on the screen, guiding the user\'s next action.',
            points: 20,
            options: [
              {
                id: 'hierarchy_5_c1_a',
                label: 'It dictates where the user\'s eye should look first',
                isCorrect: true
              },
              {
                id: 'hierarchy_5_c1_b',
                label: 'It divides attention equally among all options',
                isCorrect: false
              }
            ]
          }
        ]
      }
    ]
  },

  // ================= MODULE 5: SPACING FUNDAMENTALS =================
  {
    id: 'mod_spacing',
    title: 'Spacing Fundamentals',
    description: 'Learn padding rules, vertical rhythm, gutters, and the 8px multiplier standard.',
    topic: 'spacing',
    icon: 'Maximize',
    lessons: [
      {
        id: 'spacing_1',
        title: 'Negative Space Padding',
        topic: 'spacing',
        description: 'Provide generous negative space inside elements to build readable layout bubbles.',
        xpReward: 30,
        segments: [
          {
            id: 'spacing_1_s1',
            title: 'Let Content Breathe',
            content: 'Cramped padding strains content readability. Setting standard 16px-24px gutters lets items stand out.',
            visualType: 'spacing-ruler',
            visualData: {
              activeUnits: [8, 16, 24, 32]
            }
          }
        ],
        challenges: [
          {
            id: 'spacing_1_c1',
            type: 'typography-slider',
            question: 'Adjust the card internal padding! Set the slider to the ideal 16px to 24px range to let are details breathe.',
            explanation: 'Premium! Spacing out card contents with comfortable gutters of 16px-24px makes components feel elegant and structured.',
            points: 20,
            sliderConfig: {
              min: 4,
              max: 48,
              step: 4,
              initial: 4,
              targetMin: 16,
              targetMax: 24,
              unit: 'px',
              previewText: 'This text bubble has active padding margins which you can increase using the interactive slider below.',
              property: 'padding'
            }
          }
        ]
      },
      {
        id: 'spacing_2',
        title: 'Vertical Rhythm Margins',
        topic: 'spacing',
        description: 'Balance vertical margins to group related concepts together.',
        xpReward: 30,
        segments: [
          {
            id: 'spacing_2_s1',
            title: 'Vertical Proximity Rules',
            content: 'Related elements should sit relatively near each other, while unrelated content blocks require larger margins.',
            visualType: 'spacing-ruler',
            visualData: {
              activeUnits: [8, 16, 24, 48]
            }
          }
        ],
        challenges: [
          {
            id: 'spacing_2_c1',
            type: 'better-design',
            question: 'Which card demonstrates an effective vertical rhythm of spacing?',
            explanation: 'The correct choice uses snug margins to group elements, with comfortable space between sections.',
            points: 20,
            options: [
              {
                id: 'spacing_2_c1_a',
                label: 'Card A: Tight & Compressed spacing',
                isCorrect: false,
                visual: {
                  spacing: 'tight',
                  hierarchyHtml: [
                    { tag: 'b', text: 'METADATA HEADER', sizeClass: 'text-xs text-indigo-500 font-bold' },
                    { tag: 'p', text: 'An generic info paragraph explaining system parameters.', sizeClass: 'text-xs' }
                  ]
                }
              },
              {
                id: 'spacing_2_c1_b',
                label: 'Card B: Balanced vertical rhythm',
                isCorrect: true,
                visual: {
                  spacing: 'comfortable',
                  hierarchyHtml: [
                    { tag: 'b', text: 'METADATA HEADER', sizeClass: 'text-xs text-indigo-500 font-bold tracking-wider' },
                    { tag: 'p', text: 'An elegant paragraph explaining system details.', sizeClass: 'text-xs mt-3 leading-relaxed text-neutral-600' }
                  ]
                }
              }
            ]
          }
        ]
      },
      {
        id: 'spacing_3',
        title: 'Gutter Consistency',
        topic: 'spacing',
        description: 'Unify visual margins across card structures to build neat columns.',
        xpReward: 30,
        segments: [
          {
            id: 'spacing_3_s1',
            title: 'Consistent Gutters',
            content: 'Always define uniform card spacing margins to maintain layout consistency.',
            visualType: 'spacing-ruler',
            visualData: {
              activeUnits: [16, 32]
            }
          }
        ],
        challenges: [
          {
            id: 'spacing_3_c1',
            type: 'quiz',
            question: 'If you have consecutive cards in a grid, what rule governs their spacing?',
            explanation: 'Consistent card gap margins preserve visual hierarchy and flow.',
            points: 20,
            options: [
              {
                id: 'spacing_3_c1_a',
                label: 'Use the same gutter size (e.g., 24px) for all card gaps',
                isCorrect: true
              },
              {
                id: 'spacing_3_c1_b',
                label: 'Vary the card margins randomly',
                isCorrect: false
              }
            ]
          }
        ]
      },
      {
        id: 'spacing_4',
        title: 'The 8px Multiplier Standard',
        topic: 'spacing',
        description: 'Understand the mathematical layout rules of the 8px multiplier standard.',
        xpReward: 30,
        segments: [
          {
            id: 'spacing_4_s1',
            title: 'Multiples of 8',
            content: 'Using 8px, 16px, 24px, 32px, 48px, etc. creates consistent mathematical scaling across screens.',
            visualType: 'spacing-ruler',
            visualData: {
              activeUnits: [8, 16, 24, 32, 48]
            }
          }
        ],
        challenges: [
          {
            id: 'spacing_4_c1',
            type: 'quiz',
            question: 'Which of the following spacing value sets is strictly compliant with the 8px layout standard?',
            explanation: '8px, 16px, 24px, and 32px values are exact multipliers of the 8px system grid.',
            points: 20,
            options: [
              {
                id: 'spacing_4_c1_a',
                label: '8px, 16px, 24px, 32px',
                isCorrect: true
              },
              {
                id: 'spacing_4_c1_b',
                label: '9px, 13px, 19px, 29px',
                isCorrect: false
              }
            ]
          }
        ]
      },
      {
        id: 'spacing_5',
        title: 'Nested Card Paddings',
        topic: 'spacing',
        description: 'Structure nested element spacing cleanly.',
        xpReward: 30,
        segments: [
          {
            id: 'spacing_5_s1',
            title: 'Outer vs Inner',
            content: 'Outer margins must always be equal to or greater than inner paddings to lock visual priority.',
            visualType: 'spacing-ruler',
            visualData: {
              activeUnits: [16, 24, 32]
            }
          }
        ],
        challenges: [
          {
            id: 'spacing_5_c1',
            type: 'better-design',
            question: 'Which visual represents better nested container margins?',
            explanation: 'The balanced card uses roomy outer margins for a clean, stable structure.',
            points: 20,
            options: [
              {
                id: 'spacing_5_c1_a',
                label: 'Cramped Layout Swatch',
                isCorrect: false,
                visual: {
                  colorBg: '#FFE1E6',
                  colorFg: '#EF4444'
                }
              },
              {
                id: 'spacing_5_c1_b',
                label: 'Balanced Handled Swatch',
                isCorrect: true,
                visual: {
                  colorBg: '#059669',
                  colorFg: '#FFFFFF'
                }
              }
            ]
          }
        ]
      }
    ]
  },

  // ================= MODULE 6: UX BASICS =================
  {
    id: 'mod_ux',
    title: 'UX Basics',
    description: 'Learn accessibility basics, cognitive loads, and frictionless user flows.',
    topic: 'ux',
    icon: 'Sparkles',
    lessons: [
      {
        id: 'ux_1',
        title: 'Hick\'s Law Options',
        topic: 'ux',
        description: 'Keep onboarding crisp. Avoid decision paralysis by reducing raw option count.',
        xpReward: 30,
        segments: [
          {
            id: 'ux_1_s1',
            title: 'Avoid Cognitive Fatigue',
            content: 'Hick\'s Law: Decision time grows with the number of choices. Keep critical tasks step-by-step.',
            visualType: 'hierarchy-demo',
            visualData: {
              title: 'Eliminate complexity',
              body: 'Prioritize single direct actions over overwhelming lists.'
            }
          }
        ],
        challenges: [
          {
            id: 'ux_1_c1',
            type: 'quiz',
            question: 'Which screen design minimizes cognitive strain for a mobile checkout flow?',
            explanation: 'Standard multi-step interactive workflows with a single clear CTA complete quicker.',
            points: 20,
            options: [
              {
                id: 'ux_1_c1_a',
                label: 'A single scannable screen and 1 prominent "Purchase" button',
                isCorrect: true
              },
              {
                id: 'ux_1_c1_b',
                label: 'A complex, dense panel displaying 12 conflicting checkout options at once',
                isCorrect: false
              }
            ]
          }
        ]
      },
      {
        id: 'ux_2',
        title: 'Active Interactive Feedback',
        topic: 'ux',
        description: 'Confirm user success visually during interactions.',
        xpReward: 30,
        segments: [
          {
            id: 'ux_2_s1',
            title: 'Tactile States',
            content: 'Interactive buttons must shift states under tap interaction to signal active processing.',
            visualType: 'hierarchy-demo',
            visualData: {
              title: 'Active Response',
              body: 'Hover, Active, and Focus states tell users the system is responding.'
            }
          }
        ],
        challenges: [
          {
            id: 'ux_2_c1',
            type: 'quiz',
            question: 'When a user clicks a "Submit" CTA, how should the UI respond immediately?',
            explanation: 'The system must immediately render a loading spinner or active success transition.',
            points: 20,
            options: [
              {
                id: 'ux_2_c1_a',
                label: 'Show a visual loading spinner status on the button itself',
                isCorrect: true
              },
              {
                id: 'ux_2_c1_b',
                label: 'Keep the button static and unreactive without any status changes',
                isCorrect: false
              }
            ]
          }
        ]
      },
      {
        id: 'ux_3',
        title: 'Clear Icon Helpers',
        topic: 'ux',
        description: 'Pair icons with text labels to lock universal user understanding.',
        xpReward: 30,
        segments: [
          {
            id: 'ux_3_s1',
            title: 'Universal Icons Requisite',
            content: 'Abstract icons alone trigger cognitive friction. Accompany critical action buttons with descriptive text.',
            visualType: 'color-palette',
            visualData: {
              swatches: [
                { hex: '#1E293B', label: 'Dark Charcoal' },
                { hex: '#00E5A3', label: 'Mint Clean Accent' }
              ]
            }
          }
        ],
        challenges: [
          {
            id: 'ux_3_c1',
            type: 'better-design',
            question: 'Which panel configuration ensures the clearest navigation cue for a newcomer?',
            explanation: 'Pairing unambiguous labeling with clean matching icons eliminates visual guesswork.',
            points: 20,
            options: [
              {
                id: 'ux_3_c1_a',
                label: 'Purely abstract single line illustrations',
                isCorrect: false,
                visual: {
                  colorBg: '#FFF1F2',
                  colorFg: '#FDA4AF'
                }
              },
              {
                id: 'ux_3_c1_b',
                label: 'Clean Text alongside paired visual icons',
                isCorrect: true,
                visual: {
                  colorBg: '#4F46E5',
                  colorFg: '#FFFFFF'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ux_4',
        title: 'Visual Input Errors Helper',
        topic: 'ux',
        description: 'Provide human, high-contrast, informative error feedback.',
        xpReward: 30,
        segments: [
          {
            id: 'ux_4_s1',
            title: 'Friendly Error Bounds',
            content: 'Do not just say "Invalid Entry". Highlight the specific field in alert colors and suggest steps to resolve the issue.',
            visualType: 'hierarchy-demo',
            visualData: {
              title: 'Help resolve issues',
              body: 'Show custom warning messages highlighting correction steps.'
            }
          }
        ],
        challenges: [
          {
            id: 'ux_4_c1',
            type: 'better-design',
            question: 'Which visual representation of an error validation state is easiest to address?',
            explanation: 'The warning badge is highly visible, providing clear instructions on how to proceed.',
            points: 20,
            options: [
              {
                id: 'ux_4_c1_a',
                label: 'A tiny generic asterisk with no helpful instructions',
                isCorrect: false,
                visual: {
                  colorBg: '#FAF9F5',
                  colorFg: '#94A3B8'
                }
              },
              {
                id: 'ux_4_c1_b',
                label: 'Clear warning badge highlighted in red with instructions',
                isCorrect: true,
                visual: {
                  colorBg: '#EF4444',
                  colorFg: '#FFFFFF'
                }
              }
            ]
          }
        ]
      },
      {
        id: 'ux_5',
        title: 'Progressive Onboarding Checkpoints',
        topic: 'ux',
        description: 'Break complex workflows down into digestible, bite-sized steps.',
        xpReward: 30,
        segments: [
          {
            id: 'ux_5_s1',
            title: 'Show a Progress Indicator',
            content: 'Visual builders and indicators reduce user stress by demonstrating exactly how close they are to completion.',
            visualType: 'spacing-ruler',
            visualData: {
              activeUnits: [25, 50, 75, 100]
            }
          }
        ],
        challenges: [
          {
            id: 'ux_5_c1',
            type: 'quiz',
            question: 'How do progressive progress indicators benefit complex online registration forms?',
            explanation: 'They reduce drop-offs by demonstrating progress and making long forms feel manageable.',
            points: 20,
            options: [
              {
                id: 'ux_5_c1_a',
                label: 'They reduce drop-offs by showing progress and keeping steps manageable',
                isCorrect: true
              },
              {
                id: 'ux_5_c1_b',
                label: 'They increase performance by hiding all user errors',
                isCorrect: false
              }
            ]
          }
        ]
      }
    ]
  }
];
