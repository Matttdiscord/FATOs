var MOTIONCRAFT_CLIP_EXAMPLE = [
  '{',
  '  "id": "custom_wave",',
  '  "category": "interaction",',
  '  "duration": 1.0,',
  '  "loop": false,',
  '  "keyframes": [',
  '    { "time": 0.0, "bones": { "right_arm": { "pitch": 0 } } },',
  '    { "time": 0.5, "easing": "sine_in_out",',
  '      "bones": { "right_arm": { "pitch": -90 } } },',
  '    { "time": 1.0, "bones": { "right_arm": { "pitch": 0 } } }',
  '  ]',
  '}'
];

window.FATOS_DATA = {
  syncedAt: '2026-12-15',

  links: {
    modrinthOrg: 'https://modrinth.com/organization/fatos',
    aethertune: 'https://modrinth.com/mod/aethertune',
    motioncraft: 'https://modrinth.com/mod/motioncraft-a',
    motioncraftGithub: 'https://github.com/Matttdiscord/motioncraft',
    discord: 'https://discord.gg/9Kqh7qkwQQ'
  },

  mods: {
    aethertune: {
      id: 'aethertune',
      order: 1,
      name: 'AetherTune',
      status: 'available', // 'available' | 'unavailable'
      statusNote: null,
      theme: 'lime',
      icon: 'assets/img/mods/aethertune/icon.webp',
      modrinth: 'https://modrinth.com/mod/aethertune',
      downloads: 1726,
      followers: 5,
      publishedVersions: 21,
      firstPublished: '2026-09-01',
      updated: '2026-12-10',
      latestVersion: '1.1.0-26.4',
      license: 'MIT',
      loaders: ['Fabric', 'NeoForge'],
      environment: { en: 'Client-side only', es: 'Solo lado del cliente' },
      gameVersions: [
        '1.20', '1.20.1', '1.20.2', '1.20.3', '1.20.4', '1.20.5', '1.20.6',
        '1.21', '1.21.1', '1.21.2', '1.21.3', '1.21.4', '1.21.5', '1.21.6',
        '1.21.7', '1.21.8', '1.21.9', '1.21.10', '1.21.11',
        '26.1', '26.1.1', '26.1.2', '26.2', '26.3', '26.4'
      ],
      versionGroups: [
        { label: '1.20.x', versions: ['1.20', '1.20.1', '1.20.2', '1.20.3', '1.20.4', '1.20.5', '1.20.6'] },
        { label: '1.21.x', versions: ['1.21', '1.21.1', '1.21.2', '1.21.3', '1.21.4', '1.21.5', '1.21.6', '1.21.7', '1.21.8', '1.21.9', '1.21.10', '1.21.11'] },
        { label: '26.x', versions: ['26.1', '26.1.1', '26.1.2', '26.2', '26.3', '26.4'] }
      ],
      loaderVersions: {
        Fabric: '1.20 – 1.20.6 · 1.21 – 1.21.11 · 26.1 – 26.4',
        NeoForge: '26.1 – 26.4'
      },
      requirements: [
        { name: 'Sodium', note: { en: 'Required', es: 'Obligatorio' }, url: 'https://modrinth.com/mod/sodium' },
        { name: 'Fabric API', note: { en: 'Required on Fabric', es: 'Obligatorio en Fabric' }, url: 'https://modrinth.com/mod/fabric-api' }
      ],
      optional: ['Sodium Extra', 'ImmediatelyFast', 'EntityCulling', 'More Culling', 'Dynamic FPS', 'ModernFix', 'Lithium'],

      downloadsList: [],

      i18n: {
        en: {
          tagline: 'Automatic optimizer for Sodium. Tunes everything to your RAM.',
          tags: ['Optimization', 'Utility'],
          cardDescription: 'A client-side optimizer that tunes Sodium, Sodium Extra and Minecraft to your hardware in one click — no manual settings required.',
          about: [
            'AetherTune takes the guesswork out of tuning Minecraft. It reads your hardware — available RAM, CPU and GPU — and adjusts Sodium, Sodium Extra and vanilla settings to deliver a smoother experience without manual configuration.',
            'Choose one of the RAM-based profiles or let AUTO pick the best fit for your computer, then apply every change in a single click. Sodium is the only required mod: any other supported optimization mod you have installed is detected and configured automatically.'
          ],
          latest: {
            version: '1.1.0-26.4',
            date: '2026-12-10',
            dateText: 'Dec 10, 2026',
            type: 'update',
            title: 'Minecraft 26.4 support',
            items: [
              'Minecraft 26.4 is now supported on both Fabric and NeoForge, fully compatible and functional — no other changes were needed.'
            ]
          },
          profiles: {
            title: 'Five profiles. One click.',
            lead: 'Pick a profile based on your RAM, or let AUTO decide for you.',
            autoLabel: 'AUTO',
            autoText: 'Detects RAM, CPU and GPU, then picks the best profile.',
            items: [
              { ram: '4 GB', name: 'Potato / Low-End' },
              { ram: '8 GB', name: 'Balanced' },
              { ram: '12 GB', name: 'Smooth' },
              { ram: '16 GB', name: 'High Performance' },
              { ram: '32 GB', name: 'Ultra / Future' }
            ]
          },
          features: [
            { icon: 'layers', title: 'Automatic render & simulation distance', text: 'Adjusts render and simulation distances to match your hardware.' },
            { icon: 'gauge', title: 'FPS optimization', text: 'Sets your maximum FPS for smoother, more consistent gameplay.' },
            { icon: 'image', title: 'Graphics optimization', text: 'Balances particles, clouds and graphics quality automatically.' },
            { icon: 'sun', title: 'Lighting & VSync', text: 'Optimizes lighting, VSync and related display settings.' },
            { icon: 'cube', title: 'Entity optimization', text: 'Tunes entity distance and shadows to keep scenes fluid.' },
            { icon: 'sliders', title: 'Advanced Sodium settings', text: 'Configures performance and quality options from Sodium 0.8.x.' },
            { icon: 'cpu', title: 'Hardware detection', text: 'Detects available RAM, CPU and GPU to choose the right profile.' },
            { icon: 'refresh', title: 'Configuration management', text: 'Saves and restores your optimization settings.' }
          ],
          compatNotes: [
            'You do not need to install every supported mod: Sodium is the only requirement, and any compatible mod you already use is configured automatically when you apply a profile.'
          ],
          gallery: [
            {
              src: 'assets/img/mods/aethertune/gallery-1.webp',
              caption: 'The minimalist AetherTune interface: RAM-based profiles, a clear details panel and one-click apply.'
            },
            {
              src: 'assets/img/mods/aethertune/gallery-2.webp',
              caption: 'Open AetherTune straight from the shortcut in Minecraft\'s options menu.'
            }
          ],
          changelog: [
            {
              version: '1.1.0-26.4', date: '2026-12-10', dateText: 'Dec 10, 2026', type: 'update',
              title: 'Minecraft 26.4 support',
              items: [
                'Minecraft 26.4 is now supported on AetherTune for both Fabric and NeoForge, fully compatible and functional.'
              ]
            },
            {
              version: '1.1.1', date: '2026-11-27', dateText: 'Nov 27, 2026', type: 'update',
              title: 'Six more mods, one click',
              items: [
                'AetherTune can now detect and configure 6 additional mods across all optimization profiles: ImmediatelyFast, EntityCulling, More Culling, Dynamic FPS, ModernFix and Lithium.',
                'You do not need to install all supported mods. Sodium remains the only required mod; any supported mod you already have is configured automatically when you apply a profile.'
              ]
            },
            {
              version: '1.1.0', date: '2026-11-19', dateText: 'Nov 19 – 25, 2026', type: 'release',
              title: 'NeoForge, deep Sodium tuning and a smarter AUTO',
              items: [
                'AetherTune arrives on NeoForge for Minecraft 26.x.',
                'Deeper Sodium 26.x optimization: chunk builder threads, quad splitting, hidden fluid culling, pixel filtering, staging buffers and CPU/GPU render-ahead limits.',
                'Full Sodium Extra integration: fluid and block animations, granular particles, sky, fog and environmental details.',
                'Smarter AUTO profile: evaluates total RAM, CPU cores and architecture, and GPU type (integrated or dedicated).',
                'Refreshed interface, fully translated into English, with Sodium video menu integration.'
              ]
            },
            {
              version: '1.0.1', date: '2026-11-14', dateText: 'Nov 14, 2026', type: 'update',
              title: 'Back to Minecraft 1.20 – 1.20.6',
              items: [
                'AetherTune 1.0.1 becomes available for Minecraft 1.20 through 1.20.6 on Fabric.'
              ]
            },
            {
              version: '1.0.1', date: '2026-09-02', dateText: 'Sep 2, 2026', type: 'release',
              title: 'A refined look and full 1.21.x support',
              items: [
                'Minimalist, elegant interface: renewed dark theme, stylized profile cards with a side selection bar and automatic text wrapping on the Hardware screen.',
                'Works on any Minecraft version between 1.21 and 1.21.11.',
                'Fixed layout of the Hardware and Sodium buttons so they no longer overlap the AUTO profile.'
              ]
            },
            {
              version: '1.0.0', date: '2026-09-01', dateText: 'Sep 1, 2026', type: 'beta',
              title: 'The first release',
              items: [
                'Automatically optimizes Sodium (Performance, Quality and Advanced settings) and vanilla options — render distance, particles, clouds and lighting — for 4, 8, 12, 16 and 32 GB RAM profiles.',
                'Hardware detection (RAM, CPU, GPU) with a saved profile.',
                'Dark, professional interface with profiles on the left, details on the right and a custom Aether icon.',
                'Requires Fabric Loader, Fabric API and Sodium.'
              ]
            }
          ]
        },

        es: {
          tagline: 'Optimizador automático para Sodium. Lo ajusta todo a tu RAM.',
          tags: ['Optimización', 'Utilidad'],
          cardDescription: 'Un optimizador de cliente que ajusta Sodium, Sodium Extra y Minecraft a tu hardware con un solo clic, sin configurar nada a mano.',
          about: [
            'AetherTune elimina las dudas a la hora de ajustar Minecraft. Lee tu hardware —la RAM disponible, la CPU y la GPU— y adapta Sodium, Sodium Extra y los ajustes del juego para ofrecer una experiencia más fluida sin configuración manual.',
            'Elige uno de los perfiles basados en RAM o deja que AUTO escoja el que mejor encaja con tu equipo y aplica todos los cambios con un solo clic. Sodium es el único mod obligatorio: cualquier otro mod de optimización compatible que tengas instalado se detecta y configura automáticamente.'
          ],
          latest: {
            version: '1.1.0-26.4',
            date: '2026-12-10',
            dateText: '10 dic 2026',
            type: 'update',
            title: 'Compatibilidad con Minecraft 26.4',
            items: [
              'Minecraft 26.4 ya es compatible con AetherTune tanto en Fabric como en NeoForge, totalmente funcional y sin cambios adicionales.'
            ]
          },
          profiles: {
            title: 'Cinco perfiles. Un clic.',
            lead: 'Elige un perfil según tu RAM o deja que AUTO decida por ti.',
            autoLabel: 'AUTO',
            autoText: 'Detecta la RAM, la CPU y la GPU y elige el mejor perfil.',
            items: [
              { ram: '4 GB', name: 'Potato / Low-End' },
              { ram: '8 GB', name: 'Balanced' },
              { ram: '12 GB', name: 'Smooth' },
              { ram: '16 GB', name: 'High Performance' },
              { ram: '32 GB', name: 'Ultra / Future' }
            ]
          },
          features: [
            { icon: 'layers', title: 'Distancia de render y simulación automática', text: 'Ajusta las distancias de render y simulación según tu hardware.' },
            { icon: 'gauge', title: 'Optimización de FPS', text: 'Configura tus FPS máximos para una experiencia más fluida y estable.' },
            { icon: 'image', title: 'Optimización gráfica', text: 'Equilibra partículas, nubes y calidad gráfica de forma automática.' },
            { icon: 'sun', title: 'Iluminación y VSync', text: 'Optimiza la iluminación, el VSync y otros ajustes de pantalla.' },
            { icon: 'cube', title: 'Optimización de entidades', text: 'Ajusta la distancia de entidades y las sombras para mantener la fluidez.' },
            { icon: 'sliders', title: 'Ajustes avanzados de Sodium', text: 'Configura las opciones de rendimiento y calidad de Sodium 0.8.x.' },
            { icon: 'cpu', title: 'Detección de hardware', text: 'Detecta la RAM, la CPU y la GPU disponibles para elegir el perfil adecuado.' },
            { icon: 'refresh', title: 'Gestión de la configuración', text: 'Guarda y restaura tus ajustes de optimización.' }
          ],
          compatNotes: [
            'No necesitas instalar todos los mods compatibles: Sodium es el único requisito y cualquier mod compatible que ya uses se configura automáticamente al aplicar un perfil.'
          ],
          gallery: [
            {
              src: 'assets/img/mods/aethertune/gallery-1.webp',
              caption: 'La interfaz minimalista de AetherTune: perfiles según tu RAM, un panel de detalles claro y aplicación en un clic.'
            },
            {
              src: 'assets/img/mods/aethertune/gallery-2.webp',
              caption: 'Abre AetherTune directamente desde el acceso directo del menú de opciones de Minecraft.'
            }
          ],
          changelog: [
            {
              version: '1.1.0-26.4', date: '2026-12-10', dateText: '10 dic 2026', type: 'update',
              title: 'Compatibilidad con Minecraft 26.4',
              items: [
                'Minecraft 26.4 ya es compatible con AetherTune tanto en Fabric como en NeoForge, totalmente funcional.'
              ]
            },
            {
              version: '1.1.1', date: '2026-11-27', dateText: '27 nov 2026', type: 'update',
              title: 'Seis mods más, un solo clic',
              items: [
                'AetherTune ya puede detectar y configurar 6 mods adicionales en todos sus perfiles de optimización: ImmediatelyFast, EntityCulling, More Culling, Dynamic FPS, ModernFix y Lithium.',
                'No hace falta instalar todos los mods compatibles. Sodium sigue siendo el único obligatorio; cualquier mod compatible que ya tengas se configura automáticamente al aplicar un perfil.'
              ]
            },
            {
              version: '1.1.0', date: '2026-11-19', dateText: '19 – 25 nov 2026', type: 'release',
              title: 'NeoForge, optimización profunda de Sodium y AUTO más inteligente',
              items: [
                'AetherTune llega a NeoForge para Minecraft 26.x.',
                'Optimización más profunda de Sodium 26.x: hilos del constructor de chunks, división de quads, ocultación de fluidos, filtrado de píxeles, buffers de staging y límites de render-ahead de CPU/GPU.',
                'Integración completa con Sodium Extra: animaciones de fluidos y bloques, partículas, cielo, niebla y detalles del entorno.',
                'Perfil AUTO más inteligente: evalúa la RAM total, los núcleos y la arquitectura de la CPU y el tipo de GPU (integrada o dedicada).',
                'Interfaz renovada, totalmente traducida al inglés, con integración en el menú de vídeo de Sodium.'
              ]
            },
            {
              version: '1.0.1', date: '2026-11-14', dateText: '14 nov 2026', type: 'update',
              title: 'Vuelve a Minecraft 1.20 – 1.20.6',
              items: [
                'AetherTune 1.0.1 se publica para Minecraft 1.20 hasta 1.20.6 en Fabric.'
              ]
            },
            {
              version: '1.0.1', date: '2026-09-02', dateText: '2 sep 2026', type: 'release',
              title: 'Un aspecto más cuidado y soporte completo para 1.21.x',
              items: [
                'Interfaz minimalista y elegante: tema oscuro renovado, tarjetas de perfil estilizadas con barra de selección lateral y ajuste automático del texto en la pantalla de Hardware.',
                'Funciona en cualquier versión de Minecraft entre 1.21 y 1.21.11.',
                'Corregida la posición de los botones de Hardware y Sodium para que no se solapen con el perfil AUTO.'
              ]
            },
            {
              version: '1.0.0', date: '2026-09-01', dateText: '1 sep 2026', type: 'beta',
              title: 'Primera versión',
              items: [
                'Optimiza automáticamente Sodium (ajustes de rendimiento, calidad y avanzados) y las opciones del juego base —distancia de render, partículas, nubes e iluminación— con perfiles de 4, 8, 12, 16 y 32 GB de RAM.',
                'Detección de hardware (RAM, CPU y GPU) con perfil guardado.',
                'Interfaz oscura y profesional, con perfiles a la izquierda, detalles a la derecha y un icono propio de Aether.',
                'Requiere Fabric Loader, Fabric API y Sodium.'
              ]
            }
          ]
        }
      }
    },

    motioncraft: {
      id: 'motioncraft',
      order: 2,
      name: 'MotionCraft',
      status: 'unavailable', // Modrinth page not public yet (checked 2026-12-15)
      statusNote: {
        en: 'Pending publication on Modrinth',
        es: 'Pendiente de publicación en Modrinth'
      },
      theme: 'violet',
      icon: 'assets/img/mods/motioncraft/icon.webp',
      modrinth: 'https://modrinth.com/mod/motioncraft-a',
      github: 'https://github.com/Matttdiscord/motioncraft',
      openSourceCode: MOTIONCRAFT_CLIP_EXAMPLE,
      downloads: null,
      followers: null,
      publishedVersions: null,
      firstPublished: '2026-12-10',
      updated: '2026-12-10',
      latestVersion: '1.3.0-Animations',
      license: 'MIT',
      loaders: ['Fabric'],
      environment: { en: 'Client-side (emotes shared if the server has it)', es: 'Lado del cliente (emotes compartidos si el servidor lo tiene)' },
      gameVersions: ['26.1', '26.2', '26.3', '26.4'],
      versionGroups: [
        { label: '26.x', versions: ['26.1', '26.2', '26.3', '26.4'] }
      ],
      loaderVersions: {
        Fabric: '26.1 · 26.2 · 26.3 · 26.4'
      },
      requirements: [
        { name: 'Fabric Loader', note: { en: '0.20.1 or higher', es: '0.20.1 o superior' } },
        { name: 'Fabric API', note: { en: 'Required', es: 'Obligatorio' }, url: 'https://modrinth.com/mod/fabric-api' },
        { name: 'Java 25', note: { en: 'Required', es: 'Obligatorio' } }
      ],
      optional: [],
      controls: [
        { key: 'M', action: { en: 'Open settings', es: 'Abrir los ajustes' } },
        { key: 'G', action: { en: 'Open the emote wheel', es: 'Abrir la rueda de emotes' } },
        { key: 'F9', action: { en: 'Show or hide the debug HUD', es: 'Mostrar u ocultar el HUD de depuración' } }
      ],

      downloadsList: [],

      i18n: {
        en: {
          tagline: 'Contextual player animations for Minecraft Java (Fabric).',
          tags: ['Animation', 'Utility', 'Open source'],
          cardDescription: 'An open-source client-side Fabric mod that brings the player to life with contextual animations for movement, combat, tools, emotes and more — and lets you add your own.',
          about: [
            'MotionCraft is a client-side mod for Minecraft Java (Fabric) that adds contextual animations to the player: movement, combat, tools, emotes and reactions to the environment. Every action is driven by a lightweight additive pose engine: characters shift their weight while walking, brake, land, swim, climb, crawl and glide, and react to what happens around them.',
            'Beyond automatic animations, MotionCraft adds a radial emote wheel, a dedicated settings screen and a debug HUD. With 1.3.0-Animations you can also override or add clips using JSON files, and other mods can register new animations at runtime.',
            'MotionCraft is open source under the MIT license. Its source code is public on GitHub, and anyone can add or override animations with JSON files — no programming required — or register new clips from another mod.'
          ],
          latest: {
            version: '1.3.0-Animations',
            date: '2026-12-10',
            dateText: 'Dec 10, 2026',
            type: 'update',
            title: 'Your own animations',
            items: [
              'Custom animations can be added as JSON files in config/motioncraft/animations/.',
              'Any clip can be overridden or extended, and other mods can register new clips at runtime.',
              'New commands: /motioncraft reload and /motioncraft play <id>.'
            ]
          },
          controlsNote: 'All keys can be changed in Options → Controls.',
          features: [
            { icon: 'activity', title: 'Contextual movement', text: 'Weighted locomotion, braking, landing, swimming, climbing, crawling and elytra flight — with a cape layer that reacts to movement.' },
            { icon: 'zap', title: 'Combat & tools', text: 'Combat swings, damage reactions, bow draw, mace landings and idle inspections for sword, pickaxe, spear and mace.' },
            { icon: 'smile', title: 'Emote wheel', text: 'A radial emote wheel with icon-based selection. Emotes are shared with nearby players when the server also has MotionCraft, and play locally on vanilla servers.' },
            { icon: 'leaf', title: 'Environmental reactions', text: 'Hunger pangs, potion effects such as nausea, poison and weakness, and reactions when opening containers.' },
            { icon: 'eye', title: 'First-person poses', text: 'Dedicated first-person poses for your hands and held items, so the view matches what your character is doing.' },
            { icon: 'code', title: 'Open source & custom JSON animations', text: 'Override or add clips with JSON files in config/motioncraft/animations/, reload with /motioncraft reload and play any clip with /motioncraft play <id>. Source code on GitHub under MIT.' },
            { icon: 'keyboard', title: 'Remappable controls', text: 'Open settings with M, the emote wheel with G and the debug HUD with F9 — or rebind any key from Options → Controls.' },
            { icon: 'monitor', title: 'Client-side & server-friendly', text: 'Works in singleplayer and on any server. Install it only on the server as well if you want emotes to be shared with nearby players.' }
          ],
          openSource: {
            title: 'Open source — add your own animations',
            lead: 'MotionCraft is free and open source under the MIT license. The full source code is on GitHub, and anyone can add new animations or override the built-in ones without touching Java.',
            points: [
              { title: 'Drop in a JSON file', text: 'Place a file in config/motioncraft/animations/ with one clip or a list of clips, and define keyframes for the head, body, arms and legs.' },
              { title: 'Reload and play in-game', text: 'Run /motioncraft reload to load your files and /motioncraft play <id> to preview any clip straight away.' },
              { title: 'Extend it from another mod', text: 'Other mods can register clips at runtime with MotionClipRegistry.shared().register(clip).' },
              { title: 'MIT licensed', text: 'Read, fork, modify and share the code. Issues and pull requests are welcome on GitHub.' }
            ],
            ctaGithub: 'View source on GitHub',
            ctaReadme: 'Read the README',
            codeTitle: 'config/motioncraft/animations/custom_wave.json',
            bonesNote: 'Bones: head, body, right_arm, left_arm, right_leg, left_leg. Easing: linear, sine_in_out, quad_in_out, cubic_in_out.'
          },
          compatNotes: [
            'Works in singleplayer and on any server. If the server also has MotionCraft installed, emotes are shared with nearby players; on a vanilla server they play locally only.',
            'Custom clips are stored in config/motioncraft/animations/ and configuration in config/motioncraft.json, both editable and reloadable in-game.'
          ],
          gallery: [
            {
              src: 'assets/img/mods/motioncraft/banner.webp',
              caption: 'MotionCraft title sequence — an early look at the mod\'s visual identity in motion.',
              wide: true
            }
          ],
          changelog: [
            {
              version: '1.3.0-Animations', date: '2026-12-10', dateText: 'Dec 10, 2026', type: 'update',
              title: 'Your own animations',
              items: [
                'Custom animations as JSON files in config/motioncraft/animations/.',
                'Clips can be overridden or added, and other mods can register them at runtime.',
                'New commands: /motioncraft reload and /motioncraft play <id>.'
              ]
            },
            {
              version: '1.3.0', date: '2026-12-09', dateText: 'Dec 9, 2026', type: 'release',
              title: 'More versions, more life',
              items: [
                'Compatible with Minecraft 26.1, 26.2, 26.3 and 26.4.',
                'New animations: hunger pangs, potion states (nausea, poison, weakness), mace landing and opening containers.',
                'Overhead wave, V celebration and palms-together applause.',
                'Emote wheel with icons instead of labels and more reliable selection with G.',
                'Fixed the black flicker when opening and closing the wheel.'
              ]
            },
            {
              version: '1.2.0', date: '2026-12-09', dateText: 'Dec 9, 2026', type: 'release',
              title: 'Elytra, tools and a cleaner emote set',
              items: [
                'Elytra landing, wider gliding and bow draw.',
                'Idle inspection of sword, pickaxe, spear and mace.',
                'Emotes trimmed to greeting, applause, anger and celebration.',
                'Emote protocol updated to version 2.'
              ]
            },
            {
              version: '1.1.0', date: '2026-12-08', dateText: 'Dec 8, 2026', type: 'release',
              title: 'First-person poses',
              items: [
                'First-person pose for hands and items.',
                'Improvements to the emote wheel and remote playback.',
                'Camera, rotation and transition adjustments.'
              ]
            },
            {
              version: '1.0.0', date: '2026-12-05', dateText: 'Dec 5, 2026', type: 'release',
              title: 'The first full release',
              items: [
                'Combat, tool, damage reaction and contextual ambient animations.',
                'Manual emotes with a radial wheel.',
                'Its own JSON configuration and a debug HUD.'
              ]
            },
            {
              version: '0.1.x', date: '2026-12-04', dateText: 'Dec 4, 2026', type: 'beta',
              title: 'The first steps',
              items: [
                'Additive pose engine and initial clips.',
                'Weighted locomotion, braking, landing, swimming, climbing, crawling and elytra.',
                'Cape layer with lateral turbulence.'
              ]
            }
          ]
        },

        es: {
          tagline: 'Animaciones contextuales para el jugador en Minecraft Java (Fabric).',
          tags: ['Animación', 'Utilidad', 'Código abierto'],
          cardDescription: 'Un mod de cliente para Fabric de código abierto que da vida al jugador con animaciones contextuales de movimiento, combate, herramientas, emotes y más, y te deja añadir las tuyas.',
          about: [
            'MotionCraft es un mod de cliente para Minecraft Java (Fabric) que añade animaciones contextuales al jugador: movimiento, combate, herramientas, emotes y reacciones al entorno. Cada acción está impulsada por un ligero motor de poses aditivas: el personaje cambia de peso al caminar, frena, aterriza, nada, trepa, gatea y planea, y reacciona a lo que ocurre a su alrededor.',
            'Además de las animaciones automáticas, MotionCraft incluye una rueda radial de emotes, una pantalla de ajustes propia y un HUD de depuración. Desde 1.3.0-Animations también puedes sobrescribir o añadir clips con archivos JSON, y otros mods pueden registrar nuevas animaciones en tiempo de ejecución.',
            'MotionCraft es de código abierto bajo licencia MIT. Su código fuente es público en GitHub y cualquiera puede añadir o sobrescribir animaciones con archivos JSON —sin necesidad de programar— o registrar clips nuevos desde otro mod.'
          ],
          latest: {
            version: '1.3.0-Animations',
            date: '2026-12-10',
            dateText: '10 dic 2026',
            type: 'update',
            title: 'Tus propias animaciones',
            items: [
              'Animaciones personalizadas como archivos JSON en config/motioncraft/animations/.',
              'Cualquier clip se puede sobrescribir o ampliar, y otros mods pueden registrar clips en tiempo de ejecución.',
              'Nuevos comandos: /motioncraft reload y /motioncraft play <id>.'
            ]
          },
          controlsNote: 'Todas las teclas se pueden cambiar en Opciones → Controles.',
          features: [
            { icon: 'activity', title: 'Movimiento contextual', text: 'Locomoción con peso, frenado, aterrizaje, natación, escalada, gateo y vuelo con elytras, con una capa que reacciona al movimiento.' },
            { icon: 'zap', title: 'Combate y herramientas', text: 'Golpes de combate, reacciones al daño, tensado del arco, aterrizaje con maza e inspección en reposo de espada, pico, lanza y maza.' },
            { icon: 'smile', title: 'Rueda de emotes', text: 'Rueda radial de emotes con selección por iconos. Los emotes se comparten con los jugadores cercanos si el servidor también tiene MotionCraft; en servidores vanilla se reproducen en local.' },
            { icon: 'leaf', title: 'Reacciones al entorno', text: 'Retortijones de hambre, efectos de pociones como náuseas, veneno y debilidad, y reacciones al abrir contenedores.' },
            { icon: 'eye', title: 'Poses en primera persona', text: 'Poses específicas en primera persona para las manos y los objetos en mano, para que la vista acompañe lo que hace tu personaje.' },
            { icon: 'code', title: 'Código abierto y animaciones JSON propias', text: 'Sobrescribe o añade clips con archivos JSON en config/motioncraft/animations/, recarga con /motioncraft reload y reproduce cualquier clip con /motioncraft play <id>. Código fuente en GitHub bajo MIT.' },
            { icon: 'keyboard', title: 'Controles reasignables', text: 'Abre los ajustes con M, la rueda de emotes con G y el HUD de depuración con F9, o cambia cualquier tecla en Opciones → Controles.' },
            { icon: 'monitor', title: 'De cliente y compatible con servidores', text: 'Funciona en un jugador y en cualquier servidor. Instálalo también en el servidor solo si quieres compartir emotes con los jugadores cercanos.' }
          ],
          openSource: {
            title: 'Código abierto: añade tus propias animaciones',
            lead: 'MotionCraft es gratuito y de código abierto bajo licencia MIT. El código fuente completo está en GitHub y cualquiera puede añadir animaciones nuevas o sobrescribir las incluidas sin tocar Java.',
            points: [
              { title: 'Suelta un archivo JSON', text: 'Coloca un archivo en config/motioncraft/animations/ con un clip o una lista de clips y define fotogramas clave para cabeza, cuerpo, brazos y piernas.' },
              { title: 'Recarga y reproduce en el juego', text: 'Ejecuta /motioncraft reload para cargar tus archivos y /motioncraft play <id> para previsualizar cualquier clip al instante.' },
              { title: 'Amplíalo desde otro mod', text: 'Otros mods pueden registrar clips en tiempo de ejecución con MotionClipRegistry.shared().register(clip).' },
              { title: 'Licencia MIT', text: 'Lee, haz fork, modifica y comparte el código. Los issues y pull requests son bienvenidos en GitHub.' }
            ],
            ctaGithub: 'Ver código en GitHub',
            ctaReadme: 'Leer el README',
            codeTitle: 'config/motioncraft/animations/custom_wave.json',
            bonesNote: 'Huesos: head, body, right_arm, left_arm, right_leg, left_leg. Easing: linear, sine_in_out, quad_in_out, cubic_in_out.'
          },
          compatNotes: [
            'Funciona en un jugador y en cualquier servidor. Si el servidor también tiene MotionCraft instalado, los emotes se comparten con los jugadores cercanos; en un servidor vanilla solo se reproducen en local.',
            'Los clips personalizados se guardan en config/motioncraft/animations/ y la configuración en config/motioncraft.json, ambos editables y recargables desde el juego.'
          ],
          gallery: [
            {
              src: 'assets/img/mods/motioncraft/banner.webp',
              caption: 'Secuencia de título de MotionCraft: un primer vistazo a la identidad visual del mod en movimiento.',
              wide: true
            }
          ],
          changelog: [
            {
              version: '1.3.0-Animations', date: '2026-12-10', dateText: '10 dic 2026', type: 'update',
              title: 'Tus propias animaciones',
              items: [
                'Animaciones personalizadas como archivos JSON en config/motioncraft/animations/.',
                'Se pueden sobrescribir o añadir clips, y otros mods pueden registrarlos en tiempo de ejecución.',
                'Nuevos comandos: /motioncraft reload y /motioncraft play <id>.'
              ]
            },
            {
              version: '1.3.0', date: '2026-12-09', dateText: '9 dic 2026', type: 'release',
              title: 'Más versiones, más vida',
              items: [
                'Compatible con Minecraft 26.1, 26.2, 26.3 y 26.4.',
                'Nuevas animaciones de hambre, estados de poción (náuseas, veneno, debilidad), aterrizaje de maza y apertura de contenedores.',
                'Saludo con el brazo por encima de la cabeza, celebración en V y aplausos con las palmas juntas.',
                'Rueda de emotes con iconos en lugar de etiquetas y selección más fiable con G.',
                'Corregido el parpadeo negro al abrir y cerrar la rueda.'
              ]
            },
            {
              version: '1.2.0', date: '2026-12-09', dateText: '9 dic 2026', type: 'release',
              title: 'Elytras, herramientas y una lista de emotes más limpia',
              items: [
                'Aterrizaje de elytras, planeo más amplio y tensado del arco.',
                'Inspección en reposo de espada, pico, lanza y maza.',
                'Emotes reducidos a saludo, aplausos, enojo y celebración.',
                'Protocolo de emotes actualizado a la versión 2.'
              ]
            },
            {
              version: '1.1.0', date: '2026-12-08', dateText: '8 dic 2026', type: 'release',
              title: 'Poses en primera persona',
              items: [
                'Pose de primera persona para manos y objetos.',
                'Mejoras en la rueda de emotes y en la reproducción remota.',
                'Ajustes de cámara, giro y transiciones.'
              ]
            },
            {
              version: '1.0.0', date: '2026-12-05', dateText: '5 dic 2026', type: 'release',
              title: 'Primera versión completa',
              items: [
                'Animaciones de combate, herramientas, reacciones al daño y ambiente contextual.',
                'Emotes manuales con rueda radial.',
                'Configuración propia en JSON y HUD de depuración.'
              ]
            },
            {
              version: '0.1.x', date: '2026-12-04', dateText: '4 dic 2026', type: 'beta',
              title: 'Primeros pasos',
              items: [
                'Motor de poses aditivas y clips iniciales.',
                'Locomoción con peso, frenado, aterrizaje, natación, escalada, gateo y elytras.',
                'Capa con turbulencia lateral.'
              ]
            }
          ]
        }
      }
    }
  },

  team: [
    {
      id: 'mat',
      name: 'Mat',
      fullName: 'Mat Rivera',
      avatar: 'assets/img/team/mat.webp',
      accent: 'lime',
      roles: { en: ['Project Lead', 'Developer'], es: ['Líder del proyecto', 'Desarrollador'] },
      badge: { en: 'Founder', es: 'Fundador' },
      bio: {
        en: 'Founded FATOs on August 18, 2026, after two months of shaping the idea. Mat leads the studio and develops its projects — from the first line of code to the final release.',
        es: 'Fundó FATOs el 18 de agosto de 2026, tras dos meses dando forma a la idea. Mat lidera el estudio y desarrolla sus proyectos, desde la primera línea de código hasta la versión final.'
      }
    },
    {
      id: 'rams',
      name: 'RAMs',
      fullName: 'RAMs',
      avatar: 'assets/img/team/rams.webp',
      accent: 'violet',
      roles: { en: ['Developer', 'Testing'], es: ['Desarrollador', 'Pruebas'] },
      badge: { en: 'Founding member', es: 'Miembro fundador' },
      bio: {
        en: 'The first person to join Mat\'s idea, back in July 2026. RAMs develops alongside Mat and is part of the testing team together with Brios.',
        es: 'La primera persona en sumarse a la idea de Mat, en julio de 2026. RAMs desarrolla junto a Mat y forma parte del equipo de pruebas junto a Brios.'
      }
    },
    {
      id: 'brios',
      name: 'Brios',
      fullName: 'Brios',
      avatar: 'assets/img/team/brios.webp',
      accent: 'orb',
      roles: { en: ['Testing', 'In-house AI'], es: ['Pruebas', 'IA propia'] },
      badge: { en: 'AI', es: 'IA' },
      bio: {
        en: 'FATOs\' own AI and, in the team\'s words, its third head. Brios automates updates, detects bugs, suggests improvements and helps test every release.',
        es: 'La IA propia de FATOs y, en palabras del equipo, su tercera cabeza. Brios automatiza actualizaciones, detecta errores, propone mejoras y ayuda a probar cada versión.'
      }
    }
  ]
};
