// All project content lives here. Edit text, add images or add a project in this one file.
// cats: games | ar | mobile | ai   ·  featured: shown on the "All" grid in this order  ·  imgs: number of files in assets/img/<slug>/
window.PROJECTS = [
  {
    slug: 'ataraxia', title: 'Ataraxia', featured: true, cats: ['games'],
    meta: 'Game · iPhone · Team of 5', stack: 'Unity · C# · Objective-C++', badge: 'On the App Store',
    tile: 'ataraxia/01.webp', imgs: 4, alts: ['Chaining number orbs', 'Title screen', 'Boss fight', 'Element combos'],
    short: 'A space action survivor game: chain number orbs into sums that call down air strikes.',
    text: 'A space action survivor game: chain number orbs into sums that call down air strikes. I worked on the tutorial and first-time experience, boss cutscenes, region flow, strike Mods and game feel, and published it from my developer account after a public TestFlight playtest.',
    link: 'https://apps.apple.com/id/app/ataraxia/id6825618043', linkLabel: 'View on the App Store'
  },
  {
    slug: 'martian-ar', title: 'Martian AR', featured: true, cats: ['ar'],
    meta: 'AR · iPhone · Team of 6', stack: 'RealityKit · Reality Composer Pro · ARKit', badge: 'On the App Store',
    tile: 'martian-ar/01.webp', icon: 'martian-ar', imgs: 5, alts: ['Martian title screen: What if you could give a robot vision?', 'Help Martin the robot assemble the colour sensor', 'See the world through the robot’s view', 'Find the missing components around you', 'Martian AR at the Academy showcase'],
    short: 'A robot crash-lands on Mars. Find its parts, then see the world through its colour sensor.',
    text: 'A robot crash-lands on Mars. Find its scattered parts, then see the world through its broken colour sensor while it explains how that sensor turns light into an RGB reading. I made the Reality Composer Pro content, the surface detection and AR anchors, and the RealityKit ECS architecture, where part hunting, colour sampling and the explainer each run as their own system.',
    link: 'https://apps.apple.com/id/app/martian-ar/id6802488875', linkLabel: 'View on the App Store'
  },
  {
    slug: 'last-hearth', title: 'Last Hearth', featured: true, cats: ['games'],
    meta: 'Game · iPhone & iPad · Solo', stack: 'Swift · SpriteKit · GameplayKit',
    tile: 'last-hearth/01.webp', icon: 'last-hearth', imgs: 4, alts: ['Wave 4', 'Wave 1', 'Wave 3', 'Title screen'],
    short: 'Pixel-art wave defense. Five waves, one house, make every shot count.',
    text: 'Pixel-art wave defense: five waves, one house, make every shot count. I built everything, from the wave flow on a GameplayKit state machine and waves and enemies defined as data, to a “Perfect Shot” slow-motion mechanic.',
    link: 'https://github.com/Brand750/LastHearth', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'department-of-truth', title: 'Department of Truth', featured: true, cats: ['games'],
    meta: 'Game jam · Godot · Team of 6', stack: 'Godot 4 · GDScript', badge: '#11 of 42 · Game jam',
    tile: 'department-of-truth/01.webp', imgs: 3, alts: ['Department of Truth title screen', 'Redacting an extra eye on a document', 'The clipboard rule board next to a document'],
    short: 'Paperwork horror made in one week: check, redact and file documents.',
    text: 'A paperwork horror game built in one week. You work nights as an archivist: check each document against the rules, black out what shouldn’t be there, and file it in one of three drawers. I built the clipboard rule boards, the filing log and the Slips scene, and shipped the build to TestFlight. It placed 11th of 42 in the Very Disco Game Jam 2026.',
    link: 'https://github.com/NathanaelWilson/archivist', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'ar-garuda', title: 'AR Garuda', featured: true, cats: ['ar'],
    meta: 'AR · Android · Team of 5', stack: 'Unity · AR Foundation · ARCore',
    tile: 'ar-garuda/01.webp', imgs: 3, alts: ['The 3D Garuda on its marker card', 'Another marker card in AR', 'The project in Unity'],
    short: 'Scan a marker card and a 3D Garuda Pancasila appears with an info panel.',
    text: 'Teaches students about the Garuda Pancasila: scan a marker card and a 3D Garuda appears with an info panel. I did all the Unity development, from marker image tracking and the info panel that appears in the scene to the model rotation. My teammates made the physical cards.',
    link: 'https://github.com/Brand750/AR-Garuda', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'ar-sensor-cards', title: 'AR Sensor Cards', featured: true, cats: ['ar'],
    meta: 'Web AR · Solo', stack: 'AR.js · A-Frame · JavaScript',
    imgs: 0,
    short: 'Move printed cards under a phone to see how an ultrasonic sensor works.',
    text: 'Students move printed cards under a phone camera to see how an ultrasonic sensor measures distance. I built it solo as a web prototype: one core that only knows the car’s position, fed either by tracked AR cards or a finger on a flat screen, with Echo and Blind spot steps in Indonesian and English.',
    link: 'https://github.com/Brand750/AR-education', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'air-quality-monitor', title: 'Air Quality Monitor', featured: true, cats: ['ar', 'ai'],
    meta: 'IoT · Web AR · Team of 3', stack: 'ESP32 · Firebase · AR.js',
    tile: 'air-quality-monitor/01.webp', imgs: 5, alts: ['Live readings on the OLED next to the PMS5003 sensor', 'The finished device', 'The device and its power bank', 'The ESP32 on a breadboard', 'The project poster at the exhibition'],
    short: 'An ESP32 particle sensor whose live PM2.5 readings show up as AR scenes in the browser.',
    text: 'An ESP32 particle sensor whose live PM2.5 readings show up as AR scenes in the browser. I assembled the hardware (ESP32, PMS5003 sensor and OLED, which need different voltages), wrote the code that sends readings to Firebase, and built the AR.js marker scene that shows the live data.',
    link: 'https://github.com/Brand750/ar-air-quality-monitor', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'transeat', title: 'Transeat', cats: ['mobile'], icon: 'transeat',
    meta: 'iOS · watchOS · Team of 6', stack: 'Swift · SwiftUI · watchOS',
    imgs: 1, alts: ['Transeat on iPhone and Apple Watch'],
    short: 'Helps pregnant women get a priority seat on the train.',
    text: 'An iPhone and Apple Watch app that helps pregnant women get a priority seat on the train, using a beacon on board. I built the receiver side: beacon detection, camera person detection and the seat confirmation flow.',
    link: 'https://github.com/jonathanbasuki/ios-amd-transeat', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'smart-cane', title: 'Smart Cane', cats: ['ai'], icon: 'smart-cane',
    meta: 'Computer vision · Team of 2', stack: 'Python · YOLO · OpenCV',
    imgs: 4, alts: ['The cane prototype', 'Detecting cars and where they are', 'Detecting chairs', 'Detecting a table and chairs'],
    short: 'A camera for a white cane that says where obstacles are.',
    text: 'A camera add-on for a white cane that detects obstacles with YOLO and announces where they are by voice. It splits the view into a 3×3 grid, ranks objects by how important and how close they are, and includes a door detector trained on a custom dataset.',
    link: 'https://github.com/Brand750/smart-cane', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'snippets', title: 'SnipPets', cats: ['mobile'], icon: 'snippets',
    meta: 'iOS · Solo', stack: 'Swift · SwiftUI',
    imgs: 4, alts: ['Home, Style and Memories screens', 'Home: feed and pet your cat', 'Style: choose your pet and its aura colour', 'Memories: save a photo of your real pet'],
    short: 'A cozy pixel-art virtual pet for iPhone.',
    text: 'A cozy pixel-art virtual pet app for iPhone: feed it, pet it, and save a photo of your real pet. I built it solo in SwiftUI, with a hunger state machine, sprite animation and sound effects.',
    link: 'https://github.com/Brand750/SnipPets', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'boxmaxxing', title: 'BoxMaxxing', cats: ['mobile'], icon: 'boxmaxxing',
    meta: 'iOS · Team of 5', stack: 'SwiftUI · Core ML · Vision',
    imgs: 2, alts: ['Picking a combo, the session review and a flagged punch', 'Training and review screens'],
    short: 'An on-device AI boxing coach.',
    text: 'An on-device AI boxing coach that watches you shadow-box and breaks down your form. I worked on the AI video analysis.',
    link: 'https://github.com/Brand750/BoxMaxxingFinal', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'foundit', title: 'FoundIT', cats: ['mobile'], icon: 'foundit',
    meta: 'Android · Team of 5', stack: 'Kotlin · Jetpack Compose · Firebase',
    imgs: 5, alts: ['The lost items feed', 'Opening, sign-up and sign-in designs', 'Report confirmation designs', 'Building it in Android Studio', 'A lost item stored in Firestore'],
    short: 'Lost and found for campus.',
    text: 'A campus lost-and-found app with real-time listings. I built the backend: Firebase Auth and Firestore, with image uploads through Imgur.',
    link: 'https://github.com/Brand750/FoundIt', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'littlecarts', title: 'LittleCarts', cats: ['mobile'], icon: 'littlecarts',
    meta: 'Android · Team of 5', stack: 'Kotlin · Jetpack Compose · Firebase',
    imgs: 5, alts: ['The home screen', 'The profile screen in Android Studio', 'A product in Firestore', 'An order in Firestore', 'A cart in Firestore'],
    short: 'A cart that syncs across devices.',
    text: 'A shopping app with a cart that stays in sync across devices. I built the real-time cart sync, product CRUD and transaction history on Firestore.',
    link: 'https://github.com/Brand750/LittleCarts', linkLabel: 'View on GitHub', git: true
  },
  {
    slug: 'attendsnap', title: 'AttendSnap', cats: ['ai'], icon: 'attendsnap',
    meta: 'Python · AI · Team of 3', stack: 'Python · OpenCV · TensorFlow',
    imgs: 3, alts: ['The home screen', 'Registering a new face', 'Recognising a student'],
    short: 'Attendance by face recognition.',
    text: 'A face-recognition attendance system with a small CNN and OpenCV. I worked on the backend, connecting the camera, model and interface.',
    link: 'https://github.com/Brand750/AttendSnap', linkLabel: 'View on GitHub', git: true
  }
];
