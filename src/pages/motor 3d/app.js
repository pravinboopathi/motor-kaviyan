// FA-SynRM Motor Assembly Application - PREMIUM COLOR SPECIFICATION
// Enhanced realistic colors for maximum visual appeal and professional appearance
const COLOR_PALETTE = {
  // PRIMARY COMPONENTS (PREMIUM SPECIFICATION)
  STATOR_HOUSING: 0xA9A9A9,           // Grey #A9A9A9 - Industrial aluminum appearance
  STATOR_LAMINATIONS: 0xA9A9A9,       // Grey #A9A9A9 - Matching stator core
  ROTOR_CORE_LAMINATED: 0xC0C0C0,     // Silver #C0C0C0 - Polished silver chrome (PREMIUM)
  FERRITE_MAGNETS: 0xFF8C00,          // Orange #FF8C00 - Bright ceramic magnets (VISUAL FOCUS)
  ROTOR_SHAFT_STEEL: 0xE8E8E8,        // Silver/Chrome #E8E8E8 - Polished bright shaft
  
  // SECONDARY COMPONENTS
  ROTOR_END_CAP: 0xFFD700,            // Golden Yellow #FFD700
  BEARINGS_SILVER: 0xC0C0C0,          // Silver Gray #C0C0C0
  JUNCTION_BOX: 0x333333,             // Dark Gray #333333
  MOUNTING_FEET: 0x808080,            // Medium Gray #808080
  FASTENERS: 0xD3D3D3,                // Light Silver #D3D3D3
  MOUNTING_BRACKET: 0xA9A9A9,         // Dark Gray #A9A9A9
  COPPER_WINDINGS: 0xCD7F32           // Bronze/copper visible windings (warm accent)
};

const motorData = {
  specs: {
    name: "Ferrite-Assisted Synchronous Reluctance Motor (FA-SynRM)",
    poles: 12,
    flux_barriers: 3,
    rotor_material: "Silicon Steel Laminations",
    magnet_type: "Ceramic Ferrite (NdFeB alternative)",
    shaft_material: "Stainless Steel",
    nominal_speed: 200,
    rated_torque: 800,
    efficiency: "92-94%",
    power_factor: "0.95 @ 130°C"
  },
  components: [
    { name: "Stator_Assembly", color: COLOR_PALETTE.STATOR_HOUSING, description: "Medium-dark gray cylindrical stator with copper windings and laminated core" },
    { name: "Rotor_Core", color: COLOR_PALETTE.ROTOR_CORE_LAMINATED, description: "Silver polished laminated rotor with visible lamination layers and flux barriers" },
    { name: "Ferrite_Magnets_L1", color: COLOR_PALETTE.FERRITE_MAGNETS, description: "Brownish ceramic ferrite magnet segments - Layer 1 (innermost)" },
    { name: "Ferrite_Magnets_L2", color: COLOR_PALETTE.FERRITE_MAGNETS, description: "Brownish ceramic ferrite magnet segments - Layer 2 (middle)" },
    { name: "Ferrite_Magnets_L3", color: COLOR_PALETTE.FERRITE_MAGNETS, description: "Brownish ceramic ferrite magnet segments - Layer 3 (outermost)" },
    { name: "Rotor_Shaft", color: COLOR_PALETTE.ROTOR_SHAFT_STEEL, description: "Dark gray polished steel shaft - 55mm diameter" },
    { name: "Rotor_End_Cap_Yellow", color: COLOR_PALETTE.COOLING_FAN, description: "Light gray plastic cooling fan/end cap" },
    { name: "Housing_Front", color: COLOR_PALETTE.STATOR_HOUSING, description: "Gray cast aluminum front housing with bearing seat" },
    { name: "Housing_Back", color: COLOR_PALETTE.STATOR_HOUSING, description: "Gray rear housing with junction box and mounting feet" },
    { name: "Mounting_Bracket_Aluminum", color: COLOR_PALETTE.BEARINGS_SILVER, description: "L-shaped brushed silver aluminum mounting bracket" },
    { name: "Front_Bearing", color: COLOR_PALETTE.BEARINGS_SILVER, description: "Silver tapered roller bearing - front journal" },
    { name: "Rear_Bearing", color: COLOR_PALETTE.BEARINGS_SILVER, description: "Silver tapered roller bearing - rear journal" },
    { name: "Fastener_1", color: COLOR_PALETTE.FASTENERS, description: "M10 Gray Socket Head Cap Screw" },
    { name: "Fastener_2", color: COLOR_PALETTE.FASTENERS, description: "M10 Gray Socket Head Cap Screw" },
    { name: "Fastener_3", color: COLOR_PALETTE.FASTENERS, description: "M10 Gray Socket Head Cap Screw" },
    { name: "Fastener_4", color: COLOR_PALETTE.FASTENERS, description: "M10 Gray Socket Head Cap Screw" },
    { name: "Fastener_5", color: COLOR_PALETTE.FASTENERS, description: "M10 Gray Socket Head Cap Screw" },
    { name: "Fastener_6", color: COLOR_PALETTE.FASTENERS, description: "M10 Gray Socket Head Cap Screw" },
    { name: "Fastener_7", color: COLOR_PALETTE.FASTENERS, description: "M10 Gray Socket Head Cap Screw" },
    { name: "Fastener_8", color: COLOR_PALETTE.FASTENERS, description: "M10 Gray Socket Head Cap Screw" },
    { name: "Fastener_9", color: COLOR_PALETTE.FASTENERS, description: "M8 Gray Socket Head Cap Screw" },
    { name: "Fastener_10", color: COLOR_PALETTE.FASTENERS, description: "M8 Gray Socket Head Cap Screw" },
    { name: "Fastener_11", color: COLOR_PALETTE.FASTENERS, description: "M8 Gray Socket Head Cap Screw" },
    { name: "Fastener_12", color: COLOR_PALETTE.FASTENERS, description: "M8 Gray Socket Head Cap Screw" },
    { name: "Fastener_13", color: COLOR_PALETTE.FASTENERS, description: "M8 Gray Socket Head Cap Screw" },
    { name: "Fastener_14", color: COLOR_PALETTE.FASTENERS, description: "M8 Gray Socket Head Cap Screw" },
    { name: "Fastener_15", color: COLOR_PALETTE.FASTENERS, description: "M8 Gray Socket Head Cap Screw" },
    { name: "Fastener_16", color: COLOR_PALETTE.FASTENERS, description: "M8 Gray Socket Head Cap Screw" }
  ],
  assemblySequence: [
    { step: 0, action: "Initial exploded view - PREMIUM COLOR SCHEME", parts: [], notes: "All components separated: GREY stator (top), SILVER rotor (bottom - polished appearance), ORANGE magnets (3 layers - highly visible), SILVER shaft (back), GOLD end cap. Professional premium appearance.", duration_ms: 0 },
    { step: 1, action: "Prepare GREY stator housing assembly", parts: ["Stator_Assembly"], notes: "Grey #A9A9A9 cast aluminum housing with cooling fins - Professional industrial appearance", duration_ms: 800 },
    { step: 2, action: "Insert SILVER rotor core into grey stator", parts: ["Rotor_Core", "Stator_Assembly"], notes: "Silver #C0C0C0 polished laminated rotor with visible striations - Creates sophisticated contrast against grey stator. Maintain proper air gap (0.5-1.5mm)", duration_ms: 1200 },
    { step: 3, action: "Install SILVER/CHROME rotor shaft", parts: ["Rotor_Shaft", "Rotor_Core"], notes: "Silver #E8E8E8 polished steel shaft (55mm × 320mm) - Highly reflective surface provides bright accent. Stepped geometry with bearing journals.", duration_ms: 800 },
    { step: 4, action: "Install ORANGE Ferrite Magnets - Layer 1 (Innermost)", parts: ["Ferrite_Magnets_L1"], notes: "⚠ ORANGE #FF8C00 ceramic magnets create stunning visual contrast against SILVER rotor. Install 12 innermost magnets (28×15×12mm) into flux barriers at ~100mm radius. Use non-ferrous tools only.", duration_ms: 1000 },
    { step: 5, action: "Install ORANGE Ferrite Magnets - Layer 2 (Middle)", parts: ["Ferrite_Magnets_L2"], notes: "⚠ ORANGE magnets highly visible in exploded view. Magnetic pull force: 60-80 N per magnet. Install 12 middle-layer magnets (35×18×15mm) at ~145mm radius. Two-person installation recommended.", duration_ms: 1000 },
    { step: 6, action: "Install ORANGE Ferrite Magnets - Layer 3 (Outermost)", parts: ["Ferrite_Magnets_L3"], notes: "⚠ CRITICAL: LARGEST & MOST VISIBLE orange magnets. Pull force 100-150 N per magnet. Install 12 magnets (42×22×18mm) at ~180mm radius. Orange-on-silver creates premium visual impact. Primary flux producers.", duration_ms: 1000 },
    { step: 7, action: "Install GOLDEN YELLOW Rotor End Cap", parts: ["Rotor_End_Cap_Yellow"], notes: "Thread golden yellow #FFD700 aluminum end cap onto silver shaft. Creates warm accent. Torque: 10-15 Nm. Apply Loctite® 243. Install M8 lock bolt.", duration_ms: 800 },
    { step: 8, action: "Attach GREY Front Housing with Bearing", parts: ["Housing_Front"], notes: "Grey #A9A9A9 cast aluminum front end cover. Install with bearing seat. Use 8-10 M10 bolts in cross-pattern. Torque: 50-60 Nm. Apply Loctite® 243.", duration_ms: 1000 },
    { step: 9, action: "Attach GREY Rear Housing & Junction Box", parts: ["Housing_Back"], notes: "Grey housing with dark grey #333333 junction box. Install rear bearing and housing. Attach junction box with 6-8 M8 bolts (20-25 Nm). Verify grounding stud.", duration_ms: 1000 },
    { step: 10, action: "Install SILVER Aluminum Mounting Bracket", parts: ["Mounting_Bracket_Aluminum"], notes: "Silver grey #C0C0C0 L-shaped aluminum bracket. Position on motor side. Install 4 M10 bolts, torque 45-50 Nm. Supports 200-300 kg motor weight.", duration_ms: 800 },
    { step: 11, action: "Final SILVER Fastener Tightening", parts: ["Fastener_1", "Fastener_2", "Fastener_3", "Fastener_4", "Fastener_5", "Fastener_6", "Fastener_7", "Fastener_8"], notes: "Light silver #D3D3D3 stainless steel fasteners. Retorque all in cross-pattern using calibrated torque wrench. Apply Loctite® 243. Allow 24 hours for full cure.", duration_ms: 1200 },
    { step: 12, action: "Assembly Complete - PREMIUM APPEARANCE", parts: [], notes: "Final motor features: GREY stator housing, SILVER rotor core with visible laminations, ORANGE magnets (36 total in 3 layers), SILVER shaft, GOLD end cap. Premium professional appearance with excellent contrast. Rotate by hand to verify smooth operation. Ready for commissioning.", duration_ms: 500 }
  ]
};

// Three.js Scene Setup
let scene, camera, renderer, controls;
let motorParts = {};
let animationState = {
  isAnimating: false,
  isPlaying: false,
  currentStep: 0,
  animationSpeed: 1.0,
  autoRotate: true,
  direction: 'assemble',
  showLabels: false,
  wireframe: false,
  shadows: true,
  showGrid: true
};
let labels = [];
let selectedPart = null;

function init() {
  const container = document.getElementById('canvas-container');
  
  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xF5F5F5);  // Light gray background
  
  // Camera - Isometric view
  camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 2000);
  camera.position.set(22, 14, 22);
  
  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  container.appendChild(renderer.domElement);
  
  // Add grid helper
  const gridHelper = new THREE.GridHelper(50, 50, 0xD0D0D0, 0xE8E8E8);
  gridHelper.material.opacity = 0.25;
  gridHelper.material.transparent = true;
  gridHelper.position.y = -10;
  gridHelper.name = 'gridHelper';
  scene.add(gridHelper);
  
  // Lighting - Premium studio lighting for realistic materials
  const ambientLight = new THREE.AmbientLight(0xF0F0F0, 0.5);
  scene.add(ambientLight);
  
  const hemisphereLight = new THREE.HemisphereLight(0xFFFFFF, 0xE8E8E8, 0.5);
  scene.add(hemisphereLight);
  
  // Key light - Bright white primary illumination (enhanced)
  const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.2);
  keyLight.position.set(30, 30, 30);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 2048;
  keyLight.shadow.mapSize.height = 2048;
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 150;
  keyLight.shadow.camera.left = -40;
  keyLight.shadow.camera.right = 40;
  keyLight.shadow.camera.top = 40;
  keyLight.shadow.camera.bottom = -40;
  keyLight.shadow.bias = -0.0001;
  scene.add(keyLight);
  
  // Fill light - Cool soft fill (enhances blue tones)
  const fillLight = new THREE.DirectionalLight(0xD0E8FF, 0.7);
  fillLight.position.set(-25, 10, 15);
  scene.add(fillLight);
  
  // Rim light - Warm backlight for edge definition
  const rimLight = new THREE.DirectionalLight(0xFFE0B0, 0.8);
  rimLight.position.set(-15, -10, -25);
  scene.add(rimLight);
  
  // Additional accent light from below
  const accentLight = new THREE.PointLight(0xF0F0F0, 0.3, 100);
  accentLight.position.set(0, -15, 0);
  scene.add(accentLight);
  
  // Controls - Smooth orbit with damping
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.8;
  controls.minDistance = 10;
  controls.maxDistance = 80;
  controls.maxPolarAngle = Math.PI * 0.95;
  controls.target.set(0, 0, 0);
  
  // Create motor parts
  createMotorParts();
  
  // Set initial exploded positions
  setExplodedPositions();
  
  // Event listeners
  setupEventListeners();
  
  // Handle window resize
  window.addEventListener('resize', onWindowResize);
  
  // Raycaster for tooltips
  setupTooltips();
  
  // Start animation loop
  animate();
}

function createMotorParts() {
  // Create realistic motor components with proper geometry and materials
  
  // STATOR ASSEMBLY - Realistic housing with cooling fins and internal structure
  const statorGroup = new THREE.Group();
  statorGroup.userData.name = 'Stator_Assembly';
  statorGroup.userData.description = 'GREY #A9A9A9 industrial stator housing with cooling fins (380mm OD × 260mm) - Cast aluminum appearance';
  
  // Main stator housing cylinder - Light gray industrial motor body
  const statorOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(5.2, 5.2, 8.5, 64),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.STATOR_HOUSING,
      metalness: 0.7,
      roughness: 0.4,
      emissive: 0x000000
    })
  );
  statorOuter.castShadow = true;
  statorOuter.receiveShadow = true;
  statorGroup.add(statorOuter);
  
  // Stator bore - Inner light gray surface
  const statorBore = new THREE.Mesh(
    new THREE.CylinderGeometry(3.74, 3.74, 8.6, 64),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.STATOR_LAMINATIONS,
      metalness: 0.6,
      roughness: 0.4
    })
  );
  statorBore.castShadow = true;
  statorBore.receiveShadow = true;
  statorGroup.add(statorBore);
  
  // Stator slots - 36 slots for windings
  for (let i = 0; i < 36; i++) {
    const slot = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 8.6, 0.7),
      new THREE.MeshStandardMaterial({ 
        color: 0x909090,
        metalness: 0.4,
        roughness: 0.7
      })
    );
    const angle = (i / 36) * Math.PI * 2;
    slot.position.x = Math.cos(angle) * 3.5;
    slot.position.z = Math.sin(angle) * 3.5;
    slot.rotation.y = angle;
    statorGroup.add(slot);
  }
  
  // Copper windings visible in slots
  const windingGroup = new THREE.Group();
  for (let i = 0; i < 36; i++) {
    const winding = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 7.5, 0.5),
      new THREE.MeshStandardMaterial({ 
        color: COLOR_PALETTE.COPPER_WINDINGS,
        metalness: 0.8,
        roughness: 0.3
      })
    );
    const angle = (i / 36) * Math.PI * 2;
    winding.position.x = Math.cos(angle) * 3.4;
    winding.position.z = Math.sin(angle) * 3.4;
    winding.rotation.y = angle;
    windingGroup.add(winding);
  }
  statorGroup.add(windingGroup);
  
  // Cooling fins - 16 radial fins protruding from outer surface
  for (let i = 0; i < 16; i++) {
    const finGeometry = new THREE.BoxGeometry(0.18, 7.5, 0.8);
    const fin = new THREE.Mesh(
      finGeometry,
      new THREE.MeshStandardMaterial({ 
        color: COLOR_PALETTE.STATOR_HOUSING,
        metalness: 0.4,
        roughness: 0.6
      })
    );
    fin.castShadow = true;
    fin.receiveShadow = true;
    const angle = (i / 16) * Math.PI * 2;
    fin.position.x = Math.cos(angle) * 5.8;
    fin.position.z = Math.sin(angle) * 5.8;
    fin.rotation.y = angle;
    statorGroup.add(fin);
  }
  
  // Lamination texture rings
  for (let i = 0; i < 20; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(5.1, 0.015, 8, 48),
      new THREE.MeshStandardMaterial({ 
        color: COLOR_PALETTE.STATOR_LAMINATIONS,
        metalness: 0.7,
        roughness: 0.4
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -4 + (i * 0.4);
    statorGroup.add(ring);
  }
  
  statorGroup.castShadow = true;
  statorGroup.receiveShadow = true;
  motorParts.Stator_Assembly = statorGroup;
  scene.add(statorGroup);
  
  // ROTOR CORE - Laminated steel with 3 flux barrier layers and structural ribs
  const rotorGroup = new THREE.Group();
  rotorGroup.userData.name = 'Rotor_Core';
  rotorGroup.userData.description = 'SILVER #C0C0C0 polished laminated rotor with visible striations - Premium appearance with 3 flux barrier layers (374mm OD)';
  
  // Main rotor cylinder - Silicon steel laminations with polished silver finish
  const rotorCore = new THREE.Mesh(
    new THREE.CylinderGeometry(3.7, 3.7, 8, 64),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.ROTOR_CORE_LAMINATED,
      metalness: 0.9,
      roughness: 0.2,
      envMapIntensity: 1.2
    })
  );
  rotorCore.castShadow = true;
  rotorCore.receiveShadow = true;
  rotorGroup.add(rotorCore);
  
  // Shaft bore in center
  const shaftBore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.6, 8.2, 32),
    new THREE.MeshStandardMaterial({ 
      color: 0xA0A0A0,
      metalness: 0.8,
      roughness: 0.4
    })
  );
  rotorGroup.add(shaftBore);
  
  // THREE FLUX BARRIER LAYERS - Concentric rings with air gaps
  const barrierLayers = [
    { radius: 1.5, depth: 0.25, width: 0.6 },  // Layer 1 innermost
    { radius: 2.2, depth: 0.35, width: 0.8 },  // Layer 2 middle
    { radius: 2.9, depth: 0.45, width: 1.0 }   // Layer 3 outermost
  ];
  
  barrierLayers.forEach((layer, layerIdx) => {
    for (let i = 0; i < 12; i++) {
      // Flux barrier cavity (air gap)
      const cavity = new THREE.Mesh(
        new THREE.BoxGeometry(layer.width, 7.8, layer.depth),
        new THREE.MeshStandardMaterial({ 
          color: 0x707070,
          metalness: 0.2,
          roughness: 0.8
        })
      );
      const angle = (i / 12) * Math.PI * 2;
      cavity.position.x = Math.cos(angle) * layer.radius;
      cavity.position.z = Math.sin(angle) * layer.radius;
      cavity.rotation.y = angle;
      rotorGroup.add(cavity);
    }
  });
  
  // RADIAL RIBS - 24 structural spokes from center to outer diameter
  for (let i = 0; i < 24; i++) {
    const rib = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 7.8, 3.2),
      new THREE.MeshStandardMaterial({ 
        color: COLOR_PALETTE.ROTOR_CORE_LAMINATED,
        metalness: 0.85,
        roughness: 0.25
      })
    );
    const angle = (i / 24) * Math.PI * 2;
    rib.position.x = Math.cos(angle) * 1.6;
    rib.position.z = Math.sin(angle) * 1.6;
    rib.rotation.y = angle;
    rotorGroup.add(rib);
  }
  
  // TANGENTIAL RIBS - 16 circumferential supports between layers
  for (let i = 0; i < 16; i++) {
    const tangRib = new THREE.Mesh(
      new THREE.TorusGeometry(2.5, 0.08, 8, 24, Math.PI / 8),
      new THREE.MeshStandardMaterial({ 
        color: COLOR_PALETTE.ROTOR_CORE_LAMINATED,
        metalness: 0.85,
        roughness: 0.25
      })
    );
    tangRib.rotation.x = Math.PI / 2;
    tangRib.rotation.z = (i / 16) * Math.PI * 2;
    tangRib.position.y = -3 + (i * 0.4);
    rotorGroup.add(tangRib);
  }
  
  // Lamination striations - VISIBLE for realism (lighter silver tone)
  for (let i = 0; i < 25; i++) {
    const lamRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.65, 0.015, 6, 48),
      new THREE.MeshStandardMaterial({ 
        color: 0xD0D0D0,
        metalness: 0.9,
        roughness: 0.2,
        emissive: 0x000000,
        emissiveIntensity: 0.0
      })
    );
    lamRing.rotation.x = Math.PI / 2;
    lamRing.position.y = -3.8 + (i * 0.32);
    rotorGroup.add(lamRing);
  }
  
  rotorGroup.castShadow = true;
  rotorGroup.receiveShadow = true;
  motorParts.Rotor_Core = rotorGroup;
  scene.add(rotorGroup);
  
  // FERRITE MAGNETS - 36 red ceramic magnets in 3 layers (12 per layer)
  for (let layer = 1; layer <= 3; layer++) {
    const magnetGroup = new THREE.Group();
    const layerNames = ['innermost', 'middle', 'outermost'];
    magnetGroup.userData.name = `Ferrite_Magnets_L${layer}`;
    magnetGroup.userData.description = `ORANGE #FF8C00 ceramic ferrite magnets - Layer ${layer} (${layerNames[layer-1]}) - 12 segments, ${layer === 1 ? '28×15×12mm' : layer === 2 ? '35×18×15mm' : '42×22×18mm'} - VIBRANT VISUAL ACCENT`;
    
    // Accurate dimensions per spec (scaled to scene units)
    const dimensions = {
      1: { width: 0.40, height: 2.0, depth: 0.20, radius: 1.5 },   // 28×15×12mm
      2: { width: 0.50, height: 2.5, depth: 0.25, radius: 2.2 },   // 35×18×15mm
      3: { width: 0.60, height: 3.0, depth: 0.30, radius: 2.8 }    // 42×22×18mm - PRIMARY
    };
    
    const dim = dimensions[layer];
    
    for (let i = 0; i < 12; i++) {
      // Create rectangular magnet block
      const magnetGeometry = new THREE.BoxGeometry(dim.width, dim.height, dim.depth);
      const magnet = new THREE.Mesh(
        magnetGeometry,
        new THREE.MeshStandardMaterial({ 
          color: COLOR_PALETTE.FERRITE_MAGNETS,
          metalness: 0.0,
          roughness: 0.8,
          emissive: 0x000000
        })
      );
      magnet.castShadow = true;
      magnet.receiveShadow = true;
      
      // Position in 12-pole pattern (30° spacing)
      const angle = (i / 12) * Math.PI * 2;
      magnet.position.x = Math.cos(angle) * dim.radius;
      magnet.position.z = Math.sin(angle) * dim.radius;
      magnet.position.y = -2.5 + (layer * 1.5);
      magnet.rotation.y = angle;
      
      magnetGroup.add(magnet);
    }
    
    magnetGroup.castShadow = true;
    magnetGroup.receiveShadow = true;
    motorParts[`Ferrite_Magnets_L${layer}`] = magnetGroup;
    scene.add(magnetGroup);
  }
  
  // ROTOR SHAFT - Polished steel with stepped geometry and keyway
  const shaftGroup = new THREE.Group();
  shaftGroup.userData.name = 'Rotor_Shaft';
  shaftGroup.userData.description = 'SILVER/CHROME #E8E8E8 polished steel shaft - 55mm diameter × 320mm length - Highly reflective';
  
  // Main shaft body
  const shaftMain = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 12, 32),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.ROTOR_SHAFT_STEEL,
      metalness: 1.0,
      roughness: 0.15,
      envMapIntensity: 1.0
    })
  );
  shaftMain.castShadow = true;
  shaftMain.receiveShadow = true;
  shaftGroup.add(shaftMain);
  
  // Front journal (bearing seat)
  const frontJournal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.52, 0.52, 1.5, 32),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.ROTOR_SHAFT_STEEL,
      metalness: 0.9,
      roughness: 0.2
    })
  );
  frontJournal.position.y = 6.75;
  shaftGroup.add(frontJournal);
  
  // Rear journal (bearing seat)
  const rearJournal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.52, 0.52, 1.5, 32),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.ROTOR_SHAFT_STEEL,
      metalness: 0.9,
      roughness: 0.2
    })
  );
  rearJournal.position.y = -6.75;
  shaftGroup.add(rearJournal);
  
  // Keyway slot
  const keyway = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 2, 0.08),
    new THREE.MeshStandardMaterial({ 
      color: 0xA0A0A0,
      metalness: 0.7,
      roughness: 0.5
    })
  );
  keyway.position.set(0.52, 6, 0);
  shaftGroup.add(keyway);
  
  shaftGroup.castShadow = true;
  shaftGroup.receiveShadow = true;
  motorParts.Rotor_Shaft = shaftGroup;
  scene.add(shaftGroup);
  
  // ROTOR END CAP - Golden yellow aluminum retaining ring
  const endCapGroup = new THREE.Group();
  endCapGroup.userData.name = 'Rotor_End_Cap_Yellow';
  endCapGroup.userData.description = 'GOLDEN YELLOW #FFD700 aluminum end cap - 385mm OD × 10mm thick';
  
  const endCapMain = new THREE.Mesh(
    new THREE.CylinderGeometry(3.85, 3.85, 0.4, 64),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.ROTOR_END_CAP,
      metalness: 0.6,
      roughness: 0.4
    })
  );
  endCapMain.castShadow = true;
  endCapMain.receiveShadow = true;
  endCapGroup.add(endCapMain);
  
  // Center threaded bore
  const threadedBore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 0.45, 32),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.ROTOR_CAN_ALUMINUM,
      metalness: 0.5,
      roughness: 0.5
    })
  );
  endCapGroup.add(threadedBore);
  
  // Thread detail rings
  for (let i = 0; i < 8; i++) {
    const thread = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.02, 8, 24),
      new THREE.MeshStandardMaterial({ 
        color: COLOR_PALETTE.ROTOR_END_CAP,
        metalness: 0.6,
        roughness: 0.4
      })
    );
    thread.rotation.x = Math.PI / 2;
    thread.position.y = -0.15 + (i * 0.04);
    endCapGroup.add(thread);
  }
  
  endCapGroup.position.y = 4.5;
  endCapGroup.castShadow = true;
  endCapGroup.receiveShadow = true;
  motorParts.Rotor_End_Cap_Yellow = endCapGroup;
  scene.add(endCapGroup);
  
  // HOUSING FRONT - Blue cast aluminum end cover with bearing seat
  const housingFrontGroup = new THREE.Group();
  housingFrontGroup.userData.name = 'Housing_Front';
  housingFrontGroup.userData.description = 'Gray cast aluminum front end cover - 400mm diameter × 30mm thick with bearing seat';
  
  const frontCover = new THREE.Mesh(
    new THREE.CylinderGeometry(6, 6, 1.2, 64),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.STATOR_HOUSING,
      metalness: 0.4,
      roughness: 0.6
    })
  );
  frontCover.castShadow = true;
  frontCover.receiveShadow = true;
  housingFrontGroup.add(frontCover);
  
  // Bearing seat recess
  const bearingSeat = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.5, 0.8, 32),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.BEARINGS_SILVER,
      metalness: 0.85,
      roughness: 0.2
    })
  );
  bearingSeat.position.y = -0.2;
  housingFrontGroup.add(bearingSeat);
  
  // Bolt holes (10× M10)
  for (let i = 0; i < 10; i++) {
    const boltHole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.5, 16),
      new THREE.MeshStandardMaterial({ 
        color: 0x909090,
        metalness: 0.6,
        roughness: 0.6
      })
    );
    const angle = (i / 10) * Math.PI * 2;
    boltHole.position.x = Math.cos(angle) * 5.5;
    boltHole.position.z = Math.sin(angle) * 5.5;
    boltHole.position.y = 0.35;
    housingFrontGroup.add(boltHole);
  }
  
  housingFrontGroup.position.y = 5.5;
  housingFrontGroup.castShadow = true;
  housingFrontGroup.receiveShadow = true;
  motorParts.Housing_Front = housingFrontGroup;
  scene.add(housingFrontGroup);
  
  // HOUSING BACK - Blue rear cover with junction box and mounting feet
  const housingBackGroup = new THREE.Group();
  housingBackGroup.userData.name = 'Housing_Back';
  housingBackGroup.userData.description = 'Gray rear housing - 420mm diameter × 35mm thick with junction box and ventilation';
  
  const backCover = new THREE.Mesh(
    new THREE.CylinderGeometry(6.3, 6.3, 1.4, 64),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.STATOR_HOUSING,
      metalness: 0.4,
      roughness: 0.6
    })
  );
  backCover.castShadow = true;
  backCover.receiveShadow = true;
  housingBackGroup.add(backCover);
  
  // Junction box - Black polycarbonate
  const junctionBox = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 1.6, 1.2),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.JUNCTION_BOX,
      metalness: 0.2,
      roughness: 0.8
    })
  );
  junctionBox.castShadow = true;
  junctionBox.receiveShadow = true;
  junctionBox.position.set(0, 1.5, 0);
  housingBackGroup.add(junctionBox);
  
  // Terminal studs (U, V, W, PE)
  const terminalPositions = [-0.8, -0.3, 0.3, 0.8];
  terminalPositions.forEach((xPos, idx) => {
    const terminal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.3, 12),
      new THREE.MeshStandardMaterial({ 
        color: idx === 3 ? 0x2a9d2a : 0xc0a060,
        metalness: 1.0,
        roughness: 0.2
      })
    );
    terminal.position.set(xPos, 1.7, 0.5);
    terminal.rotation.x = Math.PI / 2;
    housingBackGroup.add(terminal);
  });
  
  // Ventilation slots (4 slots)
  for (let i = 0; i < 4; i++) {
    const ventSlot = new THREE.Mesh(
      new THREE.BoxGeometry(3, 0.3, 0.5),
      new THREE.MeshStandardMaterial({ 
        color: 0x808080,
        metalness: 0.4,
        roughness: 0.7
      })
    );
    ventSlot.position.set(0, -0.3, 6);
    ventSlot.position.y += (i * 0.4);
    housingBackGroup.add(ventSlot);
  }
  
  // Mounting feet (4 feet at base)
  for (let i = 0; i < 4; i++) {
    const foot = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.8, 0.4),
      new THREE.MeshStandardMaterial({ 
        color: COLOR_PALETTE.MOUNTING_FEET,
        metalness: 0.3,
        roughness: 0.75
      })
    );
    foot.castShadow = true;
    foot.receiveShadow = true;
    const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
    foot.position.x = Math.cos(angle) * 5.8;
    foot.position.z = Math.sin(angle) * 5.8;
    foot.position.y = -1;
    
    // Bolt hole in foot
    const boltHole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.9, 12),
      new THREE.MeshStandardMaterial({ 
        color: 0xA0A0A0,
        metalness: 0.6,
        roughness: 0.5
      })
    );
    boltHole.position.copy(foot.position);
    housingBackGroup.add(boltHole);
    
    housingBackGroup.add(foot);
  }
  
  // Bolt holes (12× M10)
  for (let i = 0; i < 12; i++) {
    const boltHole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.6, 16),
      new THREE.MeshStandardMaterial({ 
        color: 0x2a2a2a,
        metalness: 0.5,
        roughness: 0.7
      })
    );
    const angle = (i / 12) * Math.PI * 2;
    boltHole.position.x = Math.cos(angle) * 5.8;
    boltHole.position.z = Math.sin(angle) * 5.8;
    boltHole.position.y = -0.4;
    housingBackGroup.add(boltHole);
  }
  
  housingBackGroup.position.y = -5.5;
  housingBackGroup.castShadow = true;
  housingBackGroup.receiveShadow = true;
  motorParts.Housing_Back = housingBackGroup;
  scene.add(housingBackGroup);
  
  // MOUNTING BRACKET - L-shaped brushed aluminum
  const bracketGroup = new THREE.Group();
  bracketGroup.userData.name = 'Mounting_Bracket_Aluminum';
  bracketGroup.userData.description = 'L-shaped brushed silver aluminum bracket - 150×100×15mm with 4 mounting holes';
  
  // Horizontal plate
  const bracketHorizontal = new THREE.Mesh(
    new THREE.BoxGeometry(3, 0.3, 2),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.BEARINGS_SILVER,
      metalness: 0.85,
      roughness: 0.3
    })
  );
  bracketHorizontal.castShadow = true;
  bracketHorizontal.receiveShadow = true;
  bracketHorizontal.position.set(0, -6.5, 0);
  bracketGroup.add(bracketHorizontal);
  
  // Vertical plate
  const bracketVertical = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 2.5, 2),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.BEARINGS_SILVER,
      metalness: 0.85,
      roughness: 0.3
    })
  );
  bracketVertical.castShadow = true;
  bracketVertical.receiveShadow = true;
  bracketVertical.position.set(1.35, -5.35, 0);
  bracketGroup.add(bracketVertical);
  
  // 4 mounting bolt holes
  const holePositions = [
    { x: -1, y: -6.5, z: 0.6 },
    { x: 1, y: -6.5, z: 0.6 },
    { x: -1, y: -6.5, z: -0.6 },
    { x: 1, y: -6.5, z: -0.6 }
  ];
  
  holePositions.forEach(pos => {
    const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.10, 0.10, 0.35, 16),
      new THREE.MeshStandardMaterial({ 
        color: 0xB0B0B0,
        metalness: 0.6,
        roughness: 0.5
      })
    );
    hole.position.set(pos.x, pos.y, pos.z);
    bracketGroup.add(hole);
  });
  
  bracketGroup.position.x = 7;
  bracketGroup.castShadow = true;
  bracketGroup.receiveShadow = true;
  motorParts.Mounting_Bracket_Aluminum = bracketGroup;
  scene.add(bracketGroup);
  
  // FRONT BEARING - Tapered roller bearing
  const frontBearingGroup = new THREE.Group();
  frontBearingGroup.userData.name = 'Front_Bearing';
  frontBearingGroup.userData.description = 'Silver tapered roller bearing - 45mm bore × 100mm OD × 35mm width';
  
  const frontBearingOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.5, 0.7, 32),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.BEARINGS_SILVER,
      metalness: 0.95,
      roughness: 0.15
    })
  );
  frontBearingOuter.castShadow = true;
  frontBearingGroup.add(frontBearingOuter);
  
  const frontBearingInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 0.75, 32),
    new THREE.MeshStandardMaterial({ 
      color: 0xC0C0C0,
      metalness: 0.85,
      roughness: 0.25
    })
  );
  frontBearingGroup.add(frontBearingInner);
  
  frontBearingGroup.position.y = 6.5;
  motorParts.Front_Bearing = frontBearingGroup;
  scene.add(frontBearingGroup);
  
  // REAR BEARING - Tapered roller bearing
  const rearBearingGroup = new THREE.Group();
  rearBearingGroup.userData.name = 'Rear_Bearing';
  rearBearingGroup.userData.description = 'Silver tapered roller bearing - matched pair';
  
  const rearBearingOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.5, 0.7, 32),
    new THREE.MeshStandardMaterial({ 
      color: COLOR_PALETTE.BEARINGS_SILVER,
      metalness: 0.95,
      roughness: 0.15
    })
  );
  rearBearingOuter.castShadow = true;
  rearBearingGroup.add(rearBearingOuter);
  
  const rearBearingInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 0.75, 32),
    new THREE.MeshStandardMaterial({ 
      color: 0x8a8a8a,
      metalness: 0.9,
      roughness: 0.3
    })
  );
  rearBearingGroup.add(rearBearingInner);
  
  rearBearingGroup.position.y = -6.5;
  motorParts.Rear_Bearing = rearBearingGroup;
  scene.add(rearBearingGroup);
  
  // FASTENERS - M10 and M8 socket head cap screws with washers
  const fastenerTypes = [
    { count: 8, size: 0.15, length: 0.6, name: 'M10' },
    { count: 8, size: 0.12, length: 0.5, name: 'M8' }
  ];
  
  let fastenerIndex = 1;
  fastenerTypes.forEach(type => {
    for (let i = 0; i < type.count; i++) {
      const fastener = new THREE.Group();
      
      // Socket head cap screw
      const boltHead = new THREE.Mesh(
        new THREE.CylinderGeometry(type.size, type.size, type.size * 0.7, 6),
        new THREE.MeshStandardMaterial({ 
          color: COLOR_PALETTE.FASTENERS,
          metalness: 0.9,
          roughness: 0.25
        })
      );
      boltHead.castShadow = true;
      fastener.add(boltHead);
      
      // Bolt body (threaded shaft)
      const boltBody = new THREE.Mesh(
        new THREE.CylinderGeometry(type.size * 0.5, type.size * 0.5, type.length, 12),
        new THREE.MeshStandardMaterial({ 
          color: COLOR_PALETTE.FASTENERS,
          metalness: 0.9,
          roughness: 0.3
        })
      );
      boltBody.castShadow = true;
      boltBody.position.y = -(type.length / 2 + type.size * 0.35);
      fastener.add(boltBody);
      
      // Flat washer
      const washer = new THREE.Mesh(
        new THREE.CylinderGeometry(type.size * 1.4, type.size * 1.4, 0.03, 24),
        new THREE.MeshStandardMaterial({ 
          color: COLOR_PALETTE.FASTENERS,
          metalness: 0.9,
          roughness: 0.2
        })
      );
      washer.position.y = type.size * 0.38;
      fastener.add(washer);
      
      // Position fasteners around motor
      const angle = (i / type.count) * Math.PI * 2;
      const radius = 7 + (fastenerIndex % 3);
      fastener.position.x = Math.cos(angle) * radius;
      fastener.position.z = Math.sin(angle) * radius;
      fastener.position.y = 4 - (fastenerIndex * 0.4);
      
      fastener.userData.name = `Fastener_${fastenerIndex}`;
      fastener.userData.description = `${type.name} Gray socket head cap screw with washer`;
      fastener.castShadow = true;
      fastener.receiveShadow = true;
      
      motorParts[`Fastener_${fastenerIndex}`] = fastener;
      scene.add(fastener);
      
      fastenerIndex++;
    }
  });
}

function setExplodedPositions() {
  // Stator pulls upward (TOP)
  motorParts.Stator_Assembly.position.set(0, 12, 0);
  
  // Rotor core separates downward (BOTTOM)
  motorParts.Rotor_Core.position.set(0, -8, 0);
  
  // Shaft extends backward along Z-axis (BACK)
  motorParts.Rotor_Shaft.position.set(0, 0, -8);
  
  // Ferrite magnets spread downward and outward (BOTTOM - 3 layers visible)
  motorParts.Ferrite_Magnets_L1.position.set(-6, -10, 0);
  motorParts.Ferrite_Magnets_L2.position.set(0, -10, 0);
  motorParts.Ferrite_Magnets_L3.position.set(6, -10, 0);
  
  // Yellow end cap pulls backward (BACK)
  motorParts.Rotor_End_Cap_Yellow.position.set(0, 0, -10);
  
  // Front housing translates left (LEFT SIDE)
  motorParts.Housing_Front.position.set(-10, 5.5, 0);
  
  // Rear housing translates right (RIGHT SIDE)
  motorParts.Housing_Back.position.set(10, -5.5, 0);
  
  // Bearings with housings
  if (motorParts.Front_Bearing) motorParts.Front_Bearing.position.set(-12, 6.5, 0);
  if (motorParts.Rear_Bearing) motorParts.Rear_Bearing.position.set(12, -6.5, 0);
  
  // Mounting bracket away from base (LEFT SIDE)
  motorParts.Mounting_Bracket_Aluminum.position.set(-8, -10, -3);
  
  // Fasteners scattered around (VARIOUS POSITIONS)
  for (let i = 1; i <= 16; i++) {
    if (motorParts[`Fastener_${i}`]) {
      const angle = (i / 16) * Math.PI * 2;
      const radius = 10 + (i % 3) * 1.5;
      motorParts[`Fastener_${i}`].position.set(
        Math.cos(angle) * radius,
        3 - (i * 0.4),
        Math.sin(angle) * radius
      );
    }
  }
}

function setAssembledPositions() {
  // All internal components centered - fully assembled motor
  motorParts.Stator_Assembly.position.set(0, 0, 0);
  motorParts.Rotor_Core.position.set(0, 0, 0);
  motorParts.Rotor_Shaft.position.set(0, 0, 0);
  
  // All magnet layers inside rotor at proper positions
  motorParts.Ferrite_Magnets_L1.position.set(0, 0, 0);
  motorParts.Ferrite_Magnets_L2.position.set(0, 0, 0);
  motorParts.Ferrite_Magnets_L3.position.set(0, 0, 0);
  
  // End cap securing rotor
  motorParts.Rotor_End_Cap_Yellow.position.set(0, 4.5, 0);
  
  // Housings enclosing motor
  motorParts.Housing_Front.position.set(0, 5.5, 0);
  motorParts.Housing_Back.position.set(0, -5.5, 0);
  
  // Bearings in proper positions
  if (motorParts.Front_Bearing) motorParts.Front_Bearing.position.set(0, 6.5, 0);
  if (motorParts.Rear_Bearing) motorParts.Rear_Bearing.position.set(0, -6.5, 0);
  
  // Bracket mounted to motor side
  motorParts.Mounting_Bracket_Aluminum.position.set(7, -6, 0);
  
  // Fasteners at mounting holes around motor
  for (let i = 1; i <= 16; i++) {
    if (motorParts[`Fastener_${i}`]) {
      const angle = (i / 16) * Math.PI * 2;
      const radius = i <= 10 ? 5.8 : 6.1;
      motorParts[`Fastener_${i}`].position.set(
        Math.cos(angle) * radius,
        i % 2 === 0 ? 5.2 : -5.2,
        Math.sin(angle) * radius
      );
    }
  }
}

function animateToPosition(targetPositions, duration, callback) {
  if (animationState.isAnimating) return;
  
  animationState.isAnimating = true;
  const startTime = Date.now();
  const startPositions = {};
  
  // Store starting positions
  Object.keys(targetPositions).forEach(partName => {
    const part = motorParts[partName];
    if (part) {
      startPositions[partName] = part.position.clone();
    }
  });
  
  function update() {
    const elapsed = Date.now() - startTime;
    const adjustedDuration = duration / animationState.animationSpeed;
    const progress = Math.min(elapsed / adjustedDuration, 1);
    
    // Easing function (ease-in-out)
    const eased = progress < 0.5 
      ? 2 * progress * progress 
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    
    Object.keys(targetPositions).forEach(partName => {
      const part = motorParts[partName];
      if (part && startPositions[partName]) {
        part.position.lerpVectors(
          startPositions[partName],
          targetPositions[partName],
          eased
        );
      }
    });
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      animationState.isAnimating = false;
      if (callback) callback();
    }
  }
  
  update();
}

function assembleMotor() {
  if (animationState.isAnimating) return;
  
  const targetPositions = {};
  Object.keys(motorParts).forEach(partName => {
    const part = motorParts[partName];
    const tempPart = motorParts[partName].clone();
    scene.add(tempPart);
    setAssembledPositions();
    targetPositions[partName] = motorParts[partName].position.clone();
    scene.remove(tempPart);
  });
  
  // Restore current positions before animating
  Object.keys(motorParts).forEach(partName => {
    const part = motorParts[partName];
    if (part) {
      part.position.copy(part.position);
    }
  });
  
  setAssembledPositions();
  const finalPositions = {};
  Object.keys(motorParts).forEach(partName => {
    finalPositions[partName] = motorParts[partName].position.clone();
  });
  
  // Get current positions
  const currentPositions = {};
  Object.keys(motorParts).forEach(partName => {
    currentPositions[partName] = motorParts[partName].position.clone();
  });
  
  // Restore and animate
  Object.keys(currentPositions).forEach(partName => {
    motorParts[partName].position.copy(currentPositions[partName]);
  });
  
  animationState.currentStep = motorData.assemblySequence.length - 1;
  updateStepDisplay();
  animateToPosition(finalPositions, 4000);
}

function disassembleMotor() {
  if (animationState.isAnimating) return;
  
  const targetPositions = {};
  const currentPositions = {};
  
  Object.keys(motorParts).forEach(partName => {
    currentPositions[partName] = motorParts[partName].position.clone();
  });
  
  setExplodedPositions();
  Object.keys(motorParts).forEach(partName => {
    targetPositions[partName] = motorParts[partName].position.clone();
  });
  
  // Restore current positions
  Object.keys(currentPositions).forEach(partName => {
    motorParts[partName].position.copy(currentPositions[partName]);
  });
  
  animationState.currentStep = 0;
  updateStepDisplay();
  animateToPosition(targetPositions, 4000);
}

function playAnimationLoop() {
  if (animationState.isPlaying) {
    animationState.isPlaying = false;
    const playBtn = document.getElementById('playBtn');
    if (playBtn) playBtn.textContent = '▶ Play Loop';
    return;
  }
  
  animationState.isPlaying = true;
  const playBtn = document.getElementById('playBtn');
  if (playBtn) playBtn.textContent = '⏸ Pause Loop';
  
  function loop() {
    if (!animationState.isPlaying) return;
    
    // Assemble
    assembleMotor();
    
    setTimeout(() => {
      if (!animationState.isPlaying) return;
      // Wait
      setTimeout(() => {
        if (!animationState.isPlaying) return;
        // Disassemble
        disassembleMotor();
        
        setTimeout(() => {
          if (!animationState.isPlaying) return;
          // Wait before next loop
          setTimeout(loop, 1000 / animationState.animationSpeed);
        }, 2000 / animationState.animationSpeed);
      }, 1000 / animationState.animationSpeed);
    }, 2000 / animationState.animationSpeed);
  }
  
  loop();
}

function updateStepDisplay() {
  const step = motorData.assemblySequence[animationState.currentStep];
  const stepNum = document.getElementById('stepNumber');
  const stepAction = document.getElementById('stepAction');
  const stepNotes = document.getElementById('stepNotes');
  
  if (stepNum && stepAction && stepNotes) {
    stepNum.textContent = step.step === 0 ? 'Initial State' : `Step ${step.step} of 12`;
    stepAction.textContent = step.action;
    stepNotes.textContent = step.notes;
  }
}

function setupEventListeners() {
  // Assembly controls
  document.getElementById('assembleBtn').addEventListener('click', assembleMotor);
  document.getElementById('disassembleBtn').addEventListener('click', disassembleMotor);
  document.getElementById('playBtn').addEventListener('click', playAnimationLoop);
  document.getElementById('resetBtn').addEventListener('click', () => {
    animationState.isPlaying = false;
    const playBtn = document.getElementById('playBtn');
    if (playBtn) playBtn.textContent = '▶ Play Loop';
    disassembleMotor();
    camera.position.set(22, 14, 22);
    controls.target.set(0, 0, 0);
    controls.update();
  });
  
  // Speed control
  const speedSlider = document.getElementById('speedSlider');
  speedSlider.addEventListener('input', (e) => {
    animationState.animationSpeed = parseFloat(e.target.value);
    document.getElementById('speedValue').textContent = `${animationState.animationSpeed.toFixed(1)}x`;
  });
  
  // Auto-rotate toggle
  const autoRotateToggle = document.getElementById('autoRotateToggle');
  autoRotateToggle.addEventListener('click', () => {
    animationState.autoRotate = !animationState.autoRotate;
    controls.autoRotate = animationState.autoRotate;
    autoRotateToggle.classList.toggle('active');
  });
  
  // Labels toggle
  const labelsToggle = document.getElementById('labelsToggle');
  labelsToggle.addEventListener('click', () => {
    animationState.showLabels = !animationState.showLabels;
    labelsToggle.classList.toggle('active');
    updateLabels();
  });
  
  // Wireframe toggle
  const wireframeToggle = document.getElementById('wireframeToggle');
  wireframeToggle.addEventListener('click', () => {
    animationState.wireframe = !animationState.wireframe;
    wireframeToggle.classList.toggle('active');
    toggleWireframe();
  });
  
  // Shadows toggle
  const shadowsToggle = document.getElementById('shadowsToggle');
  shadowsToggle.addEventListener('click', () => {
    animationState.shadows = !animationState.shadows;
    shadowsToggle.classList.toggle('active');
    renderer.shadowMap.enabled = animationState.shadows;
  });
  
  // Grid toggle
  const gridToggle = document.getElementById('gridToggle');
  if (gridToggle) {
    gridToggle.addEventListener('click', () => {
      const grid = scene.getObjectByName('gridHelper');
      if (grid) {
        grid.visible = !grid.visible;
        gridToggle.classList.toggle('active');
      }
    });
  }
  
  // Step controls
  document.getElementById('nextStepBtn').addEventListener('click', () => {
    if (animationState.currentStep < motorData.assemblySequence.length - 1) {
      animationState.currentStep++;
      updateStepDisplay();
    }
  });
  
  document.getElementById('prevStepBtn').addEventListener('click', () => {
    if (animationState.currentStep > 0) {
      animationState.currentStep--;
      updateStepDisplay();
    }
  });
  
  // Camera view presets
  document.getElementById('frontViewBtn').addEventListener('click', () => {
    camera.position.set(0, 0, 30);
    controls.target.set(0, 0, 0);
  });
  
  document.getElementById('sideViewBtn').addEventListener('click', () => {
    camera.position.set(30, 0, 0);
    controls.target.set(0, 0, 0);
  });
  
  document.getElementById('topViewBtn').addEventListener('click', () => {
    camera.position.set(0, 30, 0);
    controls.target.set(0, 0, 0);
  });
  
  document.getElementById('isoViewBtn').addEventListener('click', () => {
    camera.position.set(22, 14, 22);
    controls.target.set(0, 0, 0);
  });
}

function updateLabels() {
  // Remove existing labels
  labels.forEach(label => {
    if (label.element && label.element.parentNode) {
      label.element.parentNode.removeChild(label.element);
    }
  });
  labels = [];
  
  if (!animationState.showLabels) return;
  
  // Create labels for each part
  Object.keys(motorParts).forEach(partName => {
    const part = motorParts[partName];
    const labelDiv = document.createElement('div');
    labelDiv.className = 'part-label';
    labelDiv.textContent = partName.replace(/_/g, ' ');
    document.body.appendChild(labelDiv);
    
    labels.push({
      element: labelDiv,
      part: part
    });
  });
}

function updateLabelPositions() {
  if (!animationState.showLabels) {
    labels.forEach(label => {
      if (label.element) label.element.style.display = 'none';
    });
    return;
  }
  
  labels.forEach(label => {
    const vector = new THREE.Vector3();
    label.part.getWorldPosition(vector);
    vector.project(camera);
    
    const x = (vector.x * 0.5 + 0.5) * renderer.domElement.clientWidth;
    const y = (vector.y * -0.5 + 0.5) * renderer.domElement.clientHeight;
    
    label.element.style.left = `${x}px`;
    label.element.style.top = `${y}px`;
    label.element.style.display = vector.z < 1 ? 'block' : 'none';
  });
}

function toggleWireframe() {
  Object.keys(motorParts).forEach(partName => {
    const part = motorParts[partName];
    part.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material.wireframe = animationState.wireframe;
      }
    });
  });
}

function setupTooltips() {
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  const tooltip = document.getElementById('tooltip');
  
  // Click to select parts
  renderer.domElement.addEventListener('click', (event) => {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    
    let foundPart = null;
    Object.keys(motorParts).forEach(partName => {
      const part = motorParts[partName];
      const intersects = raycaster.intersectObject(part, true);
      if (intersects.length > 0) {
        foundPart = partName;
      }
    });
    
    // Reset previous selection
    if (selectedPart && motorParts[selectedPart]) {
      motorParts[selectedPart].traverse((child) => {
        if (child.isMesh && child.material) {
          if (child.material.emissive) {
            child.material.emissive.setHex(0x000000);
            child.material.emissiveIntensity = 1.0;
          }
        }
      });
    }
    
    // Highlight new selection
    if (foundPart) {
      selectedPart = foundPart;
      motorParts[foundPart].traverse((child) => {
        if (child.isMesh && child.material) {
          if (child.material.emissive) {
            child.material.emissive.setHex(0x32B8C5);
            child.material.emissiveIntensity = 0.3;
          }
        }
      });
      
      // Show info
      const component = motorData.components.find(c => 
        foundPart.includes(c.name.split('_')[0]) || foundPart === c.name
      );
      if (component) {
        console.log(`Selected: ${foundPart}`, component);
      }
    } else {
      selectedPart = null;
    }
  });
  
  renderer.domElement.addEventListener('mousemove', (event) => {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    
    let foundPart = null;
    Object.keys(motorParts).forEach(partName => {
      const part = motorParts[partName];
      const intersects = raycaster.intersectObject(part, true);
      if (intersects.length > 0) {
        foundPart = partName;
      }
    });
    
    if (foundPart) {
      const component = motorData.components.find(c => 
        foundPart.includes(c.name.split('_')[0]) || foundPart === c.name
      );
      if (component) {
        tooltip.textContent = `${foundPart.replace(/_/g, ' ')}: ${component.description}`;
        tooltip.style.display = 'block';
        tooltip.style.left = `${event.clientX + 10}px`;
        tooltip.style.top = `${event.clientY + 10}px`;
      }
    } else {
      tooltip.style.display = 'none';
    }
  });
}

function onWindowResize() {
  const container = document.getElementById('canvas-container');
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  updateLabelPositions();
  renderer.render(scene, camera);
}

// Initialize on load
window.addEventListener('load', init);