import {
  OsPreference,
  PortabilityPreference,
  PurposeBlueprint,
  PurposeId,
  SpecBlueprintItem,
} from '../types/laptop';

export const PURPOSE_BLUEPRINTS: Record<PurposeId, PurposeBlueprint> = {
  'student-everyday': {
    id: 'student-everyday',
    title: 'College, Study & Everyday Productivity',
    shortTitle: 'Study & Everyday',
    tagline: 'Research, MS Office, browser multitasking, coding basics, and long campus days.',
    typicalBudgetINR: [45000, 95000],
    summary:
      'Prioritize 16 GB RAM, an SSD of at least 512 GB, a crisp 100% sRGB/OLED screen for reading, and 10+ hours of real battery life under 1.5 kg. Avoid paying for a heavy gaming GPU unless your degree specifically requires CAD or 3D modeling.',
    specs: [
      {
        label: 'Processor (CPU)',
        recommended: 'Apple M4, Intel Core Ultra 5 (Series 2), AMD Ryzen 7 8840U/8845HS, or Snapdragon X Plus',
        minimum: 'Intel Core i5 (13th Gen+) or AMD Ryzen 5 (7000/8000 series)',
        reasoning:
          'Modern efficiency cores keep 30+ browser tabs, PDFs, Zoom calls, and IDE assignments smooth while running cool and quiet in lecture halls.',
      },
      {
        label: 'Memory (RAM)',
        recommended: '16 GB LPDDR5X / Unified Memory',
        minimum: '16 GB DDR4 / DDR5 (avoid 8 GB in 2026)',
        reasoning:
          'Windows 11 and modern browsers consume 7–9 GB at idle. 16 GB ensures your laptop stays fast for a full 4–5 year degree without slowing down.',
      },
      {
        label: 'Storage (SSD)',
        recommended: '512 GB – 1 TB PCIe Gen4 NVMe SSD',
        minimum: '512 GB NVMe SSD (256 GB only if using cloud storage)',
        reasoning:
          'Fast NVMe drives boot in seconds and handle software installs, notes, and media cleanly. Check for a second M.2 slot if you plan to expand later.',
      },
      {
        label: 'Graphics (GPU)',
        recommended: 'Modern Integrated (Apple M4, Intel Arc 140V, AMD Radeon 780M)',
        minimum: 'Intel Iris Xe / AMD Radeon Integrated',
        reasoning:
          'Integrated graphics avoid extra weight, fan noise, and battery drain while still handling 4K media playback, Canva, Figma, and light esports.',
      },
      {
        label: 'Display',
        recommended: '14" – 15.3" · 16:10 aspect ratio · 100% sRGB IPS or OLED · 350+ nits',
        minimum: '1920 × 1080 IPS Anti-Glare (300 nits)',
        reasoning:
          'A taller 16:10 display shows more lines of text and spreadsheets. Avoid dull 45% NTSC 250-nit panels if your budget exceeds ₹55,000.',
      },
      {
        label: 'Battery & Weight',
        recommended: '≤ 1.5 kg · 60–75 Wh battery · USB-C PD charging',
        minimum: '≤ 1.7 kg · 50 Wh+ battery',
        reasoning:
          'Carrying a laptop across campus daily makes every 300 g noticeable. USB-C charging lets you travel with a compact 65W GaN charger.',
      },
    ],
    watchOutFor: [
      'Avoid 8 GB soldered-RAM laptops even on steep India festival discounts — they age poorly within 18 months.',
      'Check if MS Office Home & Student lifetime license is bundled on Windows models in India.',
      'Verify Windows-on-ARM compatibility (Snapdragon X) if your college mandates legacy x86 exam proctoring tools.',
    ],
    recommendedFilter: {
      minRamGB: 16,
      minStorageGB: 512,
      maxWeightKg: 1.65,
      priceMin: 40000,
      priceMax: 115000,
      purposeFilter: 'student-everyday',
    },
  },

  'software-dev': {
    id: 'software-dev',
    title: 'Software Engineering, Full-Stack & DevOps',
    shortTitle: 'Software Dev',
    tagline: 'Docker containers, local databases, multiple IDEs, compilation, and Linux/Unix workflows.',
    typicalBudgetINR: [75000, 185000],
    summary:
      'Memory capacity, fast single-core + multi-core CPU compilation speed, a sharp high-DPI display for crisp code fonts, and a great keyboard matter far more than a dedicated gaming GPU. Aim for 24–32 GB RAM if you run Docker, Kubernetes, or Android emulators.',
    specs: [
      {
        label: 'Processor (CPU)',
        recommended: 'Apple M4 / M4 Pro / M5, Intel Core Ultra 7 (258V / 255H), or AMD Ryzen 7 8845HS / AI 9',
        minimum: '10+ core Intel Core Ultra 5 / AMD Ryzen 7 / Apple M4',
        reasoning:
          'Compilation (Rust, TypeScript, Go, Java, Xcode) scales directly with multi-core speed and cache bandwidth while IDE indexing benefits from strong single-core clocks.',
      },
      {
        label: 'Memory (RAM)',
        recommended: '24 GB – 32 GB LPDDR5X / DDR5 / Unified Memory',
        minimum: '16 GB (adequate for web dev; tight for Docker + Android Studio)',
        reasoning:
          'Running VS Code/JetBrains, Docker Desktop, local Postgres/Redis, and Chrome dev tools regularly uses 18–24 GB of RAM.',
      },
      {
        label: 'Storage (SSD)',
        recommended: '1 TB PCIe Gen4 NVMe SSD',
        minimum: '512 GB NVMe SSD',
        reasoning:
          'Docker images, node_modules, SDKs, and virtual machines consume 250–400 GB quickly. 1 TB prevents constant disk cleanup.',
      },
      {
        label: 'Graphics (GPU)',
        recommended: 'High-efficiency Integrated (Apple M-series / Intel Arc 140V / Radeon 780M)',
        minimum: 'Integrated GPU (unless doing Unity/Unreal or CUDA ML)',
        reasoning:
          'Skipping a dGPU keeps your laptop under 1.6 kg, maximizes battery life, and avoids Linux/WSL GPU driver headaches.',
      },
      {
        label: 'Display & Keyboard',
        recommended: '14" – 16" · 2.5K / 2.8K / Retina · 16:10 or 3:2 · 1.5 mm tactile keyboard',
        minimum: '1920 × 1200 IPS with sharp subpixel rendering',
        reasoning:
          'High pixel density (>200 PPI) keeps small monospace code razor sharp for 8+ hours daily. A 16:10 or 3:2 aspect ratio displays significantly more vertical code.',
      },
      {
        label: 'Ports & OS',
        recommended: '2× Thunderbolt 4/5 + HDMI 2.1 · macOS (native Unix) or Windows 11 (WSL2) / Linux',
        minimum: 'Dual external monitor support via USB-C / HDMI',
        reasoning:
          'Developers frequently dock into ultrawide or dual 4K monitors; check native multi-display output limits before buying.',
      },
    ],
    watchOutFor: [
      'If building iOS/Swift apps, macOS (MacBook Air/Pro) is mandatory for Xcode.',
      'Many sleek 14" Windows laptops solder RAM — buy the 32 GB variant upfront or pick an upgradeable ThinkPad/Legion.',
      'OLED screens with lower-resolution PenTile subpixels can show slight text fringing; 2.8K+ OLED or Mini-LED/IPS avoids this completely.',
    ],
    recommendedFilter: {
      minRamGB: 16,
      minStorageGB: 512,
      priceMin: 70000,
      priceMax: 210000,
      purposeFilter: 'software-dev',
    },
  },

  'ai-ml-data': {
    id: 'ai-ml-data',
    title: 'AI / Machine Learning, Local LLMs & Data Science',
    shortTitle: 'AI & Data Science',
    tagline: 'PyTorch, CUDA fine-tuning, local open-weight LLMs, vector pipelines, and heavy datasets.',
    typicalBudgetINR: [120000, 360000],
    summary:
      'GPU memory (VRAM) or high-bandwidth Unified Memory is the #1 bottleneck in AI work. Choose either an NVIDIA RTX laptop with 12–24 GB VRAM for CUDA/PyTorch training, or a 36 GB+ Apple Silicon MacBook Pro for running quantized 30B–70B local LLMs quietly on the go.',
    specs: [
      {
        label: 'Graphics (GPU & VRAM)',
        recommended: 'NVIDIA RTX 5070 Ti (12 GB) / RTX 5080 (16 GB) / RTX 5090 (24 GB) — or Apple M4 Max (36 GB+ Unified)',
        minimum: 'NVIDIA RTX 4060 / 4070 (8 GB VRAM) for prototyping & smaller models',
        reasoning:
          'CUDA ecosystem support is universal in PyTorch, TensorFlow, and Diffusion pipelines. For local LLMs (Ollama/llama.cpp), Apple’s high-bandwidth unified memory lets the GPU access 75% of total RAM.',
      },
      {
        label: 'Memory (RAM)',
        recommended: '32 GB – 64 GB DDR5 / Unified Memory',
        minimum: '32 GB (or 16 GB upgradeable to 64 GB via 2 SO-DIMM slots)',
        reasoning:
          'Loading Pandas/Polars dataframes, embeddings, and Dockerized notebooks alongside model weights easily exceeds 24 GB.',
      },
      {
        label: 'Processor (CPU)',
        recommended: 'Intel Core Ultra 9 275HX / 285HX, AMD Ryzen AI 9 HX 370, or Apple M4 Pro / Max',
        minimum: 'Intel Core Ultra 7 H/HX or AMD Ryzen 7 HS',
        reasoning:
          'Fast multi-core CPUs accelerate ETL preprocessing, tokenization, and data augmentation before batches hit the GPU.',
      },
      {
        label: 'Storage (SSD)',
        recommended: '1 TB – 2 TB PCIe Gen4/Gen5 NVMe (with 2nd M.2 slot)',
        minimum: '1 TB NVMe SSD',
        reasoning:
          'Model checkpoints (10–40 GB each), datasets, and Conda environments fill a 512 GB drive within weeks.',
      },
      {
        label: 'Thermals & Power',
        recommended: 'Vapor chamber cooling · High TGP (110W–175W) for NVIDIA GPUs',
        minimum: 'Dual-fan dedicated cooling with MUX switch',
        reasoning:
          'Training loops hold GPU utilization at 100% for hours. Under-cooled thin laptops throttle heavily during sustained epochs.',
      },
      {
        label: 'Display & OS',
        recommended: '15" – 18" QHD+ / 4K · Dual-boot Linux / WSL2 / macOS Metal (MPS)',
        minimum: '14" – 16" high-resolution screen for wide notebooks & charts',
        reasoning:
          'Most ML libraries are Linux-first; Windows laptops with strong WSL2 CUDA passthrough or macOS Apple Silicon work seamlessly.',
      },
    ],
    watchOutFor: [
      'Always check GPU VRAM capacity — an 8 GB RTX 4070 cannot fit models that a 12 GB RTX 5070 Ti or 16 GB RTX 5080 loads effortlessly.',
      'If you rely on cloud GPUs (Colab/Lambda/RunPod) for training, you can instead buy a lightweight 32 GB ultrabook and save ₹1 lakh+.',
      'Check maximum GPU TGP wattage: a 60W RTX 4070 is significantly slower than a 140W RTX 4070.',
    ],
    recommendedFilter: {
      minRamGB: 16,
      minStorageGB: 1024,
      priceMin: 95000,
      priceMax: 450000,
      purposeFilter: 'ai-ml-data',
    },
  },

  'creative-video': {
    id: 'creative-video',
    title: '4K Video Editing, Photography & Motion Graphics',
    shortTitle: 'Video & Creative',
    tagline: 'Premiere Pro, DaVinci Resolve, After Effects, Lightroom, and color-critical media work.',
    typicalBudgetINR: [100000, 290000],
    summary:
      'Color accuracy (100% DCI-P3, Delta E < 2), hardware video encode/decode engines, 32 GB RAM for smooth timeline scrubbing, and a fast 1 TB+ SSD are non-negotiable. A built-in full-size SD card reader saves daily frustration.',
    specs: [
      {
        label: 'Display (Critical)',
        recommended: '14" – 16" OLED or Mini-LED · 2.8K / 4K · 100% DCI-P3 · Factory Calibrated (Delta E < 2)',
        minimum: '100% sRGB IPS/OLED · 400+ nits brightness',
        reasoning:
          'Accurate contrast and wide P3 gamut ensure skin tones, shadows, and HDR exports match across client monitors and phones.',
      },
      {
        label: 'Processor & Media Engines',
        recommended: 'Apple M4 Pro / M4 Max / M5, AMD Ryzen AI 9 HX 370, or Intel Core Ultra 7/9 H-series',
        minimum: 'Intel Core Ultra 5/7 H-series or Apple M4',
        reasoning:
          'Dedicated H.265, AV1, and ProRes hardware decoders let you scrub 10-bit 4:2:2 4K footage smoothly without generating proxies.',
      },
      {
        label: 'Graphics (GPU)',
        recommended: 'NVIDIA RTX 4060 / 4070 / 5070 Ti (Studio Drivers) or Apple M4 Pro / Max GPU',
        minimum: 'NVIDIA RTX 4050 (6 GB) or Apple M4 10-core GPU',
        reasoning:
          'DaVinci Resolve noise reduction, Fusion effects, and Premiere GPU-accelerated LUTs scale directly with GPU compute and VRAM.',
      },
      {
        label: 'Memory (RAM)',
        recommended: '32 GB – 36 GB RAM (64 GB for heavy After Effects)',
        minimum: '16 GB (acceptable for 1080p/light 4K cuts)',
        reasoning:
          'After Effects RAM previews and multi-cam 4K timelines quickly saturate 16 GB.',
      },
      {
        label: 'Storage & Ports',
        recommended: '1 TB – 2 TB NVMe SSD + Full-size SDXC/SD Express reader + Thunderbolt 4/5',
        minimum: '1 TB NVMe SSD + USB4/Thunderbolt for external SSD editing',
        reasoning:
          '4K RAW and ProRes clips rapidly consume internal drives; Thunderbolt 4/5 allows editing directly off fast external NVMe enclosures.',
      },
      {
        label: 'Battery & Unplugged Speed',
        recommended: 'Apple Silicon for full speed on battery; 80–100 Wh on Windows creator laptops',
        minimum: '70 Wh+ battery with USB-C fast charging',
        reasoning:
          'Windows RTX laptops reduce export speed by 30–50% when unplugged; MacBook Pro retains 100% performance on battery.',
      },
    ],
    watchOutFor: [
      'Never buy a 45% NTSC screen for photo/video editing — colors will look completely different on phones and TVs.',
      'Install NVIDIA Studio Drivers instead of Game Ready drivers on Windows creator laptops for better stability in Adobe & Resolve.',
      'Check if the SD card slot is full-size (SDXC) or microSD; full-size eliminates dongles for mirrorless cameras.',
    ],
    recommendedFilter: {
      minRamGB: 16,
      minStorageGB: 512,
      priceMin: 75000,
      priceMax: 360000,
      purposeFilter: 'creative-video',
    },
  },

  'design-3d': {
    id: 'design-3d',
    title: 'Architecture CAD, 3D Rendering & Product Design',
    shortTitle: '3D, CAD & Design',
    tagline: 'Blender, AutoCAD, Revit, SolidWorks, Lumion, Unreal Engine, and Figma/UI design.',
    typicalBudgetINR: [95000, 260000],
    summary:
      '3D viewport responsiveness and ray-traced rendering depend heavily on NVIDIA RTX GPUs (OptiX/CUDA) and strong single-core CPU speeds for CAD modeling. Choose Windows 11 if your studio relies on Revit, SolidWorks, Lumion, or 3ds Max.',
    specs: [
      {
        label: 'Graphics (GPU)',
        recommended: 'NVIDIA RTX 4070 / 5060 / 5070 / 5070 Ti (8–12 GB+ VRAM)',
        minimum: 'NVIDIA RTX 4050 / 4060 (6–8 GB VRAM)',
        reasoning:
          'Blender Cycles OptiX, Enscape, Lumion, and V-Ray GPU render 4–8× faster on NVIDIA RTX cards than on integrated graphics.',
      },
      {
        label: 'Processor (CPU)',
        recommended: 'Intel Core Ultra 7/9 HX or AMD Ryzen AI 9 HX 370 (high single-thread boost)',
        minimum: 'Intel Core i7 H-series or AMD Ryzen 7 HS',
        reasoning:
          'AutoCAD, Revit, and SolidWorks modeling operations are heavily single-threaded, while baking and simulation use all cores.',
      },
      {
        label: 'Memory (RAM)',
        recommended: '32 GB DDR5 (upgradeable to 64 GB for large Revit/Unreal scenes)',
        minimum: '16 GB DDR5 with open upgrade slot',
        reasoning:
          'Complex architectural assemblies, 4K PBR textures, and multi-app workflows (Rhino + Photoshop + Lumion) thrive on 32 GB+.',
      },
      {
        label: 'Display',
        recommended: '16" QHD+ / 4K · 100% DCI-P3 or sRGB · Pantone Validated',
        minimum: '15.6" – 16" · 100% sRGB · 350+ nits',
        reasoning:
          'A larger 16-inch high-resolution viewport leaves room for dense toolbars, property inspectors, and 3D perspective grids.',
      },
      {
        label: 'Operating System',
        recommended: 'Windows 11 (required natively for Revit, SolidWorks, Lumion, 3ds Max)',
        minimum: 'macOS only if strictly using Figma, Blender, Cinema 4D, or Rhino',
        reasoning:
          'Most Indian architecture and mechanical engineering curricula mandate Windows-native CAD plugins.',
      },
      {
        label: 'Storage & Cooling',
        recommended: '1 TB – 2 TB NVMe SSD (2 slots) + dual-fan/vapor chamber cooling',
        minimum: '1 TB NVMe SSD',
        reasoning:
          'Asset libraries, BIM models, and Unreal projects are huge; strong cooling prevents thermal throttling during overnight renders.',
      },
    ],
    watchOutFor: [
      'Confirm software OS requirements first: SolidWorks, Lumion, and Revit do not run natively on macOS.',
      'For pure UI/UX (Figma, Framer, Webflow) without 3D rendering, a lightweight 16–32 GB ultrabook or MacBook is far more ergonomic.',
      'Choose a laptop with upgradeable DDR5 slots if buying a 16 GB configuration on a tighter budget.',
    ],
    recommendedFilter: {
      minRamGB: 16,
      minStorageGB: 512,
      priceMin: 75000,
      priceMax: 320000,
      purposeFilter: 'design-3d',
    },
  },

  'gaming-esports': {
    id: 'gaming-esports',
    title: 'AAA Gaming & High-Refresh Esports',
    shortTitle: 'Gaming & Esports',
    tagline: 'Modern AAA titles at 1440p, competitive 144Hz–240Hz FPS, DLSS Frame Gen, and streaming.',
    typicalBudgetINR: [70000, 230000],
    summary:
      'GPU tier and TGP wattage govern frame rates far more than CPU brand. Pair a full-wattage RTX 4060/5060 (1080p–1440p) or RTX 5070/5070 Ti/5080 (1440p Ultra) with a 144Hz–240Hz G-SYNC display and strong cooling.',
    specs: [
      {
        label: 'Graphics (GPU & TGP)',
        recommended: 'RTX 4060 / 5060 (100W–120W) for ₹90k–₹1.4L · RTX 5070 / 5070 Ti / 5080 (110W–175W) for ₹1.6L+',
        minimum: 'RTX 4050 (75W–105W TGP, 6 GB VRAM) for ₹70k–₹85k',
        reasoning:
          'Always check TGP wattage alongside GPU model. NVIDIA DLSS 3/4 and Frame Generation add massive longevity in modern UE5 titles.',
      },
      {
        label: 'Display Refresh & Sync',
        recommended: '15" – 16" · QHD+ (2560 × 1600) · 165Hz – 240Hz · 100% sRGB/DCI-P3 · G-SYNC + MUX Switch',
        minimum: '1080p 144Hz IPS (prefer 100% sRGB over 45% NTSC)',
        reasoning:
          'A MUX switch/Advanced Optimus routes GPU frames directly to the panel for 8–15% higher esports FPS and lower input latency.',
      },
      {
        label: 'Processor (CPU)',
        recommended: 'AMD Ryzen 7 8845HS / AI 9 HX 370 or Intel Core Ultra 7/9 HX',
        minimum: 'Intel Core i5-13420H / AMD Ryzen 7 7435HS',
        reasoning:
          'High single-core boost keeps competitive shooters (Valorant, CS2, Apex) locked above 200 FPS without CPU bottlenecks.',
      },
      {
        label: 'Memory (RAM)',
        recommended: '16 GB – 32 GB DDR5-5600 (dual-channel upgradeable)',
        minimum: '16 GB DDR5 (upgradeable via 2 SO-DIMM slots)',
        reasoning:
          'Modern AAA releases (Cyberpunk, Starfield, Alan Wake 2) plus Discord and overlays comfortably use 16–24 GB RAM.',
      },
      {
        label: 'Storage (SSD)',
        recommended: '1 TB PCIe Gen4 NVMe SSD + empty 2nd M.2 slot',
        minimum: '512 GB NVMe SSD (with 2nd slot for expansion)',
        reasoning:
          'Single AAA installations routinely exceed 100–150 GB; a second M.2 slot makes adding a 2 TB game drive effortless.',
      },
      {
        label: 'Thermals & Chassis',
        recommended: 'Rear-exhaust dual/tri-fan cooling, liquid metal or PTM7950, RJ-45 Ethernet',
        minimum: 'Dedicated performance modes and elevated intake airflow',
        reasoning:
          'Indian summer ambient temperatures (32–40°C) test laptop coolers hard; strong thermal headroom prevents FPS drops.',
      },
    ],
    watchOutFor: [
      'Watch out for low-wattage 45W GPUs disguised as high-tier chips in thin budget gaming laptops.',
      'Avoid 45% NTSC washed-out screens if you can step up to a 100% sRGB or OLED model like Lenovo LOQ/Legion or HP Victus.',
      'CPUs without an integrated GPU (e.g., Ryzen 7 7435HS) deliver great gaming value plugged in but only ~4 hours on battery.',
    ],
    recommendedFilter: {
      minRamGB: 16,
      minRefreshHz: 120,
      gpuCategories: ['Entry Dedicated', 'Midrange Dedicated', 'High-End Dedicated', 'Flagship Dedicated'],
      priceMin: 65000,
      priceMax: 360000,
      purposeFilter: 'gaming-esports',
    },
  },

  'business-travel': {
    id: 'business-travel',
    title: 'Executive Business, Consulting & Frequent Travel',
    shortTitle: 'Business & Travel',
    tagline: 'Flights, client decks, heavy Excel models, all-day video calls, and effortless portability.',
    typicalBudgetINR: [95000, 210000],
    summary:
      'Weight under 1.3 kg, 15+ hours of genuine unplugged battery life, an anti-glare bright screen, a crisp 1080p/9MP webcam, and durable metal/carbon build define a great travel machine. Intel Core Ultra Series 2, Apple M4, and Snapdragon X excel here.',
    specs: [
      {
        label: 'Weight & Build',
        recommended: '0.98 – 1.28 kg · Carbon fiber, magnesium alloy, or CNC aluminum (MIL-STD-810H)',
        minimum: '≤ 1.4 kg solid metal chassis',
        reasoning:
          'Sub-1.3 kg laptops disappear inside cabin backpacks and survive years of airport security trays and cab commutes.',
      },
      {
        label: 'Battery & Efficiency CPU',
        recommended: 'Intel Core Ultra 7 (Series 2 Lunar Lake), Apple M4, or Snapdragon X Plus/Elite',
        minimum: '60 Wh+ battery · 14+ hours real-world productivity',
        reasoning:
          'These architectures deliver instant wake, whisper-quiet acoustics, and multi-day meetings without hunting for airport wall outlets.',
      },
      {
        label: 'Display',
        recommended: '13.6" – 15.3" · 400–600 nits · Anti-Glare IPS or Anti-Reflective OLED',
        minimum: '350+ nits · 100% sRGB · 16:10 or 3:2 aspect ratio',
        reasoning:
          'Bright anti-reflective panels remain legible in sunlit cafés, window airplane seats, and harsh conference room lighting.',
      },
      {
        label: 'Memory & Storage',
        recommended: '16 GB – 32 GB LPDDR5X · 512 GB – 1 TB NVMe SSD',
        minimum: '16 GB RAM · 512 GB SSD',
        reasoning:
          'Keeps massive Excel financial models, PowerPoint decks, Slack, Teams, and dozens of Chrome tabs completely lag-free.',
      },
      {
        label: 'Webcam, Audio & Security',
        recommended: '1080p / 1440p / 9 MP IR webcam · Hardware privacy shutter · Fingerprint/Windows Hello',
        minimum: '1080p webcam + dual noise-canceling mics',
        reasoning:
          'Clear video presence and reliable biometric login save friction across dozens of weekly client calls.',
      },
      {
        label: 'Ports & Connectivity',
        recommended: '2× Thunderbolt 4 + HDMI 2.1 + USB-A · Wi-Fi 7',
        minimum: '2× USB-C PD + Wi-Fi 6E',
        reasoning:
          'Built-in HDMI and USB-A mean you never panic when a client boardroom projector lacks a USB-C cable.',
      },
    ],
    watchOutFor: [
      'Heavy Excel VBA macros and legacy enterprise VPNs work most seamlessly on x86 Windows (Intel Core Ultra Series 2) rather than macOS or ARM.',
      'Check adapter size: look for compact 65W USB-C GaN chargers you can also use for your phone.',
      'Consider onsite accidental damage protection (ADP) plans offered by Dell, Lenovo, HP, and AppleCare+ in India.',
    ],
    recommendedFilter: {
      minRamGB: 16,
      maxWeightKg: 1.55,
      priceMin: 85000,
      priceMax: 215000,
      purposeFilter: 'business-travel',
    },
  },

  'budget-home': {
    id: 'budget-home',
    title: 'Home Essentials, Browsing & First Laptop',
    shortTitle: 'Budget & Home',
    tagline: 'Online classes, banking, streaming, documents, and reliable everyday family use under ₹55,000.',
    typicalBudgetINR: [28000, 55000],
    summary:
      'Even on a tight budget in India, insist on 16 GB RAM, a 512 GB NVMe SSD, and a Full HD IPS panel — never settle for a 2020-era 8 GB / HDD or TN screen. Several brands now offer aluminum builds and 100% sRGB displays under ₹55,000.',
    specs: [
      {
        label: 'Processor (CPU)',
        recommended: 'AMD Ryzen 5 7430U / 7530U or Intel Core i5-1334U / i5-13420H',
        minimum: 'Intel Core i5 (12th Gen+) or AMD Ryzen 5 (7000 series)',
        reasoning:
          '6-to-10-core midrange chips keep everyday browsing, video streaming, and office apps fast for 4+ years without lag.',
      },
      {
        label: 'Memory (RAM)',
        recommended: '16 GB RAM (DDR4 or LPDDR5)',
        minimum: '16 GB (or 8 GB ONLY if an open upgrade slot is confirmed)',
        reasoning:
          '16 GB is the single biggest differentiator between a budget laptop that feels sluggish in a year versus one that stays crisp.',
      },
      {
        label: 'Storage (SSD)',
        recommended: '512 GB NVMe SSD',
        minimum: '512 GB SSD (avoid eMMC storage)',
        reasoning:
          'NVMe SSDs ensure 10-second bootups and plenty of space for family photos, PDFs, and Windows updates.',
      },
      {
        label: 'Display',
        recommended: '15.6" – 16" IPS · 100% sRGB (e.g., Tecno T1 / Honor X16 Pro / Infinix OLED)',
        minimum: '1920 × 1080 IPS Anti-Glare (strictly avoid TN panels)',
        reasoning:
          'IPS panels provide wide viewing angles and comfortable text clarity; avoid washed-out TN displays common under ₹30,000.',
      },
      {
        label: 'Battery & Charging',
        recommended: '55–70 Wh battery with 65W USB-C charging',
        minimum: '41 Wh+ battery (6+ hours browsing)',
        reasoning:
          'USB-C charging simplifies cable replacement and extends battery convenience around the home.',
      },
      {
        label: 'Service & Warranty',
        recommended: 'Official India 1-year warranty with accessible city service centers',
        minimum: 'Verified India retail SKU with Windows 11 Home pre-installed',
        reasoning:
          'If living outside metro cities, HP, Dell, Lenovo, Acer, and ASUS have the widest walk-in service center networks across India.',
      },
    ],
    watchOutFor: [
      'Avoid Intel Celeron, Pentium, or 4 GB / 8 GB soldered-RAM models — spend ₹5k–₹8k more for an i5/Ryzen 5 + 16 GB configuration.',
      'Avoid "TN" (Twisted Nematic) screens; always verify "IPS" or "OLED" in the spec sheet.',
      'Watch for free MS Office Home & Student inclusion during India online sales.',
    ],
    recommendedFilter: {
      minRamGB: 16,
      minStorageGB: 512,
      priceMin: 25000,
      priceMax: 60000,
      purposeFilter: 'budget-home',
    },
  },
};

export const PURPOSE_LIST: PurposeBlueprint[] = Object.values(PURPOSE_BLUEPRINTS);

export function refineBlueprintSpecs(
  blueprint: PurposeBlueprint,
  portability: PortabilityPreference,
  osPref: OsPreference,
  targetBudgetINR: number
): {
  specs: SpecBlueprintItem[];
  advisoryNote: string;
  computedFilter: Partial<import('../types/laptop').FilterState>;
} {
  const specs = blueprint.specs.map((item) => ({ ...item }));
  const notes: string[] = [];

  const computedFilter: Partial<import('../types/laptop').FilterState> = {
    ...blueprint.recommendedFilter,
    os: osPref === 'any' ? 'all' : osPref,
  };

  // Price block window around the user's chosen target budget
  const spread = targetBudgetINR <= 60000 ? 15000 : targetBudgetINR <= 150000 ? 30000 : 55000;
  computedFilter.priceMin = Math.max(25000, Math.floor((targetBudgetINR - spread) / 5000) * 5000);
  computedFilter.priceMax = Math.min(450000, Math.ceil((targetBudgetINR + spread) / 5000) * 5000);

  if (portability === 'ultralight') {
    computedFilter.maxWeightKg = 1.45;
    notes.push('Filtered for ultra-portable laptops (≤ 1.45 kg) suited for daily commutes and flights.');
  } else if (portability === 'balanced') {
    computedFilter.maxWeightKg = 1.95;
    notes.push('Balanced portability cap (≤ 1.95 kg) keeping strong thermals without bulky bricks.');
  } else if (portability === 'desktop-replacement') {
    computedFilter.maxWeightKg = null;
    notes.push('Removed weight limits to unlock full-wattage 16–18" cooling and upgradeable slots.');
  }

  if (osPref === 'macOS') {
    if (blueprint.id === 'gaming-esports') {
      notes.push('Note: Native AAA PC gaming libraries are heavily Windows-first; consider Windows 11 for full game support.');
    } else if (blueprint.id === 'design-3d') {
      notes.push('Note: Verify that your CAD tools (e.g., Revit/SolidWorks) do not require Windows before committing to macOS.');
    } else {
      notes.push('Tailored for macOS (Apple Silicon M4 / M4 Pro / M4 Max / M5) with silent unplugged performance.');
    }
    // macOS laptops don't use NVIDIA dedicated categories for standard student/dev filters
    computedFilter.gpuCategories = [];
  } else if (osPref === 'Windows 11') {
    notes.push('Tailored for Windows 11 models officially distributed with India warranty.');
  }

  if (targetBudgetINR < blueprint.typicalBudgetINR[0]) {
    notes.push(
      `Your target budget (₹${targetBudgetINR.toLocaleString('en-IN')}) sits below the typical sweet spot for ${blueprint.shortTitle}; focus on hitting the minimum RAM and CPU specs first.`
    );
  }

  return {
    specs,
    advisoryNote: notes.join(' '),
    computedFilter,
  };
}
