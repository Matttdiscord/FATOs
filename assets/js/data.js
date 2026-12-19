window.FATOS_DATA = {
  syncedAt: '2026-12-15',

  links: {
    modrinthOrg: 'https://modrinth.com/organization/fatos',
    aethertune: 'https://modrinth.com/mod/aethertune',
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
