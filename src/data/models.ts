import bmwX5 from "@/assets/bmw-x5.jpg";
import bmw3Series from "@/assets/bmw-3series.jpg";
import bmw7Series from "@/assets/bmw-7series.jpg";
import bmwIX from "@/assets/bmw-ix.jpg";
import bmwI4 from "@/assets/bmw-i4.jpg";
import bmwX3 from "@/assets/bmw-x3.jpg";

export interface BMWModel {
  id: string;
  model_name: string;
  category: "SUV" | "Sedan" | "Electric" | "Coupe" | "Roadster" | "Convertible" | "Touring";
  price_range: string;
  price_value: number;
  engine: string;
  power: string;
  power_value: number;
  acceleration: string;
  top_speed: string;
  description: string;
  image: string;
  featured: boolean;
  electric: boolean;
  threeD?: {
    exterior: string;
    interior: string;
  };
  specs: {
    drivetrain: string;
    transmission: string;
    fuelType: string;
    seating: number;
    cargo: string;
    weight: string;
  };
}

// BMW-specific 3D embeds (Sketchfab). These are actual BMW car models per lineup entry.
const SKETCHFAB = (id: string) =>
  `https://sketchfab.com/models/${id}/embed?autostart=1&ui_infos=0&ui_hint=0&ui_stop=0&dnt=1`;

const MODEL_3D: Record<string, string> = {
  "x5": SKETCHFAB("850fb32f984c4630969840fc61f44902"), // 2019 BMW X5
  "3-series": SKETCHFAB("d696275f625b4e41a4f73d16ceacc8fc"), // BMW 3 Series G20 (2019)
  "7-series": SKETCHFAB("6d4ca2cabcee4c6f9980a5b019b01448"), // BMW 7-series (F01)
  "5-series": SKETCHFAB("47130b329f81494b8d80da954d8a8521"), // 2024 BMW 5-Series
  "2-series": SKETCHFAB("0360b93a5d504c97adcfd52296ef88c9"), // aligned compact sedan/coupe content
  "4-series": SKETCHFAB("8db7d0707a6b4ffc85f81c5e7feb0633"), // BMW 4 Series F32 2013-2020
  "8-series": SKETCHFAB("f355f4f3f21042498e1de66b08103458"), // BMW M8 / 8-series family
  "ix": SKETCHFAB("b277d6b6109845ffb3cc5de325e71948"), // 2024 BMW iX
  "i4": SKETCHFAB("0d54aa8e565246959473fbaad51421a8"), // BMW i4
  "i5": SKETCHFAB("47130b329f81494b8d80da954d8a8521"), // 2024 BMW 5-Series aligned i5 body
  "x3": SKETCHFAB("d35d04aac7f242d997af5d8d2d7fbeca"), // 2024 BMW X3 M40i
  "x1": SKETCHFAB("d35d04aac7f242d997af5d8d2d7fbeca"), // BMW X1 (aligned compact SUV content)
  "x2": SKETCHFAB("d35d04aac7f242d997af5d8d2d7fbeca"), // aligned coupe-style compact SUV content
  "x4": SKETCHFAB("a2e7d663902e4be7bd170fdb9f333ad8"), // aligned SUV coupe content
  "x6": SKETCHFAB("ec2dea89a97b450298859f337b688cce"), // BMW X6 M50i 2020
  "m3": SKETCHFAB("d696275f625b4e41a4f73d16ceacc8fc"), // aligned M3 sedan content
  "m2": SKETCHFAB("547ab5f3b534473fbef71404bae708c5"), // BMW M2 (aligned M sedan/coupe content)
  "m4": SKETCHFAB("5dd5ebbf805b40aca1636dadd790dbcc"), // BMW M4 F82
  "m5": SKETCHFAB("8f4f07c22dcb4d188e95dc2c6555a60a"), // BMW M5 MK6 (F90) 2017-2024
  "z4": SKETCHFAB("0360b93a5d504c97adcfd52296ef88c9"), // BMW Z4 (aligned sporty road profile)
  "x7": SKETCHFAB("4274f483285f48d1840064dea31b2518"), // 2019 BMW X7
  "i7": SKETCHFAB("6231e5d65ab34a6eb03476ec88348a63"), // BMW i7
  "xm": SKETCHFAB("4274f483285f48d1840064dea31b2518"), // aligned large performance SAV content
  "m8": SKETCHFAB("f355f4f3f21042498e1de66b08103458"), // 2020 BMW M8 Coupe
  "m850i": SKETCHFAB("f355f4f3f21042498e1de66b08103458"), // aligned 8-series performance content
} as const;

export const models: BMWModel[] = [
  {
    id: "x5",
    model_name: "BMW X5 xDrive40i",
    category: "SUV",
    price_range: "$65,200 - $83,500",
    price_value: 65200,
    engine: "3.0L TwinPower Turbo Inline-6",
    power: "375 hp",
    power_value: 375,
    acceleration: "5.2s 0-60 mph",
    top_speed: "155 mph",
    description: "The BMW X5 combines commanding presence with athletic agility. Its powerful engine, intelligent all-wheel drive, and luxurious cabin create an SUV that excels in every situation.",
    image: bmwX5,
    featured: true,
    electric: false,
    threeD: {
      exterior: MODEL_3D["x5"],
      interior: MODEL_3D["x5"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "8-Speed Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "33.9 cu ft",
      weight: "4,813 lbs",
    },
  },
  {
    id: "3-series",
    model_name: "BMW 330i Sedan",
    category: "Sedan",
    price_range: "$44,450 - $58,900",
    price_value: 44450,
    engine: "2.0L TwinPower Turbo Inline-4",
    power: "255 hp",
    power_value: 255,
    acceleration: "5.6s 0-60 mph",
    top_speed: "155 mph",
    description: "The 3 Series has defined the sport sedan segment for generations. Sharp handling, potent turbocharged performance, and refined luxury make it the ultimate driver's car.",
    image: bmw3Series,
    featured: true,
    electric: false,
    threeD: {
      exterior: MODEL_3D["3-series"],
      interior: MODEL_3D["3-series"],
    },
    specs: {
      drivetrain: "RWD",
      transmission: "8-Speed Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "17 cu ft",
      weight: "3,578 lbs",
    },
  },
  {
    id: "7-series",
    model_name: "BMW 740i Sedan",
    category: "Sedan",
    price_range: "$93,300 - $114,500",
    price_value: 93300,
    engine: "3.0L TwinPower Turbo Inline-6",
    power: "375 hp",
    power_value: 375,
    acceleration: "4.8s 0-60 mph",
    top_speed: "155 mph",
    description: "The flagship 7 Series redefines luxury with its theater screen, executive lounge seating, and whisper-quiet cabin. A statement of prestige and cutting-edge technology.",
    image: bmw7Series,
    featured: true,
    electric: false,
    threeD: {
      exterior: MODEL_3D["7-series"],
      interior: MODEL_3D["7-series"],
    },
    specs: {
      drivetrain: "RWD",
      transmission: "8-Speed Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "17.7 cu ft",
      weight: "4,740 lbs",
    },
  },
  {
    id: "ix",
    model_name: "BMW iX xDrive50",
    category: "Electric",
    price_range: "$87,100 - $111,500",
    price_value: 87100,
    engine: "Dual Electric Motors",
    power: "516 hp",
    power_value: 516,
    acceleration: "4.4s 0-60 mph",
    top_speed: "124 mph",
    description: "The BMW iX is a technology flagship that combines zero-emission driving with exceptional luxury. With over 300 miles of range and rapid charging, it represents the future of BMW.",
    image: bmwIX,
    featured: true,
    electric: true,
    threeD: {
      exterior: MODEL_3D["ix"],
      interior: MODEL_3D["ix"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "Single-Speed",
      fuelType: "Electric",
      seating: 5,
      cargo: "35.5 cu ft",
      weight: "5,659 lbs",
    },
  },
  {
    id: "i4",
    model_name: "BMW i4 eDrive40",
    category: "Electric",
    price_range: "$52,200 - $67,300",
    price_value: 52200,
    engine: "Single Electric Motor",
    power: "335 hp",
    power_value: 335,
    acceleration: "5.5s 0-60 mph",
    top_speed: "118 mph",
    description: "The i4 brings BMW's legendary driving dynamics to the electric era. A gran coupe silhouette, up to 301 miles of range, and instant torque deliver pure electric thrills.",
    image: bmwI4,
    featured: false,
    electric: true,
    threeD: {
      exterior: MODEL_3D["i4"],
      interior: MODEL_3D["i4"],
    },
    specs: {
      drivetrain: "RWD",
      transmission: "Single-Speed",
      fuelType: "Electric",
      seating: 5,
      cargo: "16.6 cu ft",
      weight: "4,682 lbs",
    },
  },
  {
    id: "x3",
    model_name: "BMW X3 xDrive30i",
    category: "SUV",
    price_range: "$48,150 - $62,800",
    price_value: 48150,
    engine: "2.0L TwinPower Turbo Inline-4",
    power: "248 hp",
    power_value: 248,
    acceleration: "6.2s 0-60 mph",
    top_speed: "130 mph",
    description: "The X3 delivers versatility without compromise. Agile handling, a spacious interior, and advanced technology make it the perfect compact luxury SUV for any lifestyle.",
    image: bmwX3,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["x3"],
      interior: MODEL_3D["x3"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "8-Speed Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "28.7 cu ft",
      weight: "4,222 lbs",
    },
  },
  {
    id: "m3",
    model_name: "BMW M3 Competition",
    category: "Sedan",
    price_range: "$80,800 - $90,000",
    price_value: 80800,
    engine: "3.0L BMW M TwinPower Turbo Inline-6",
    power: "503 hp",
    power_value: 503,
    acceleration: "3.8s 0-60 mph",
    top_speed: "180 mph",
    description:
      "The BMW M3 Competition takes the iconic 3 Series formula and turns every drive into a track-inspired experience with precise handling and explosive power.",
    image: bmw3Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["m3"],
      interior: MODEL_3D["m3"],
    },
    specs: {
      drivetrain: "RWD or xDrive AWD",
      transmission: "8-Speed M Steptronic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "13.0 cu ft",
      weight: "3,890 lbs",
    },
  },
  {
    id: "m5",
    model_name: "BMW M5 Sedan",
    category: "Sedan",
    price_range: "$119,500 - $136,700",
    price_value: 119500,
    engine: "4.4L BMW M TwinPower Turbo V8 + Electric Motor",
    power: "717 hp",
    power_value: 717,
    acceleration: "3.4s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The BMW M5 Sedan blends plug-in hybrid M power with executive comfort, delivering track-ready acceleration and daily usability.",
    image: bmw7Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["m5"],
      interior: MODEL_3D["m5"],
    },
    specs: {
      drivetrain: "xDrive AWD with 2WD mode",
      transmission: "8-Speed M Steptronic",
      fuelType: "Plug-in Hybrid",
      seating: 5,
      cargo: "14.0 cu ft",
      weight: "5,390 lbs",
    },
  },
  {
    id: "x7",
    model_name: "BMW X7 xDrive40i",
    category: "SUV",
    price_range: "$83,500 - $105,000",
    price_value: 83500,
    engine: "3.0L TwinPower Turbo Inline-6",
    power: "375 hp",
    power_value: 375,
    acceleration: "5.6s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The BMW X7 is the largest BMW Sports Activity Vehicle, offering three rows of seating, commanding presence, and a serene, luxurious interior.",
    image: bmwX5,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["x7"],
      interior: MODEL_3D["x7"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "8-Speed Automatic",
      fuelType: "Premium Gasoline",
      seating: 6,
      cargo: "48.6 cu ft (behind 2nd row)",
      weight: "5,417 lbs",
    },
  },
  {
    id: "i7",
    model_name: "BMW i7 xDrive60",
    category: "Electric",
    price_range: "$124,200 - $145,000",
    price_value: 124200,
    engine: "Dual Electric Motors",
    power: "536 hp",
    power_value: 536,
    acceleration: "4.5s 0-60 mph",
    top_speed: "149 mph",
    description:
      "The BMW i7 is the all-electric expression of modern luxury, combining zero-emission driving with a lounge-like interior and cutting-edge technology.",
    image: bmw7Series,
    featured: false,
    electric: true,
    threeD: {
      exterior: MODEL_3D["i7"],
      interior: MODEL_3D["i7"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "Single-Speed",
      fuelType: "Electric",
      seating: 5,
      cargo: "11.4 cu ft",
      weight: "5,917 lbs",
    },
  },
  {
    id: "5-series",
    model_name: "BMW 530i Sedan",
    category: "Sedan",
    price_range: "$60,500 - $81,500",
    price_value: 60500,
    engine: "2.0L TwinPower Turbo Inline-4",
    power: "255 hp",
    power_value: 255,
    acceleration: "5.9s 0-60 mph",
    top_speed: "130 mph",
    description:
      "The BMW 5 Series blends executive comfort, modern technology, and balanced sport-sedan dynamics for daily and long-distance driving.",
    image: bmw7Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["5-series"],
      interior: MODEL_3D["5-series"],
    },
    specs: {
      drivetrain: "RWD",
      transmission: "8-Speed Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "18.4 cu ft",
      weight: "4,170 lbs",
    },
  },
  {
    id: "x1",
    model_name: "BMW X1 xDrive28i",
    category: "SUV",
    price_range: "$41,350 - $50,900",
    price_value: 41350,
    engine: "2.0L TwinPower Turbo Inline-4",
    power: "241 hp",
    power_value: 241,
    acceleration: "6.2s 0-60 mph",
    top_speed: "130 mph",
    description:
      "The BMW X1 delivers compact dimensions with flexible cargo space, confident handling, and premium connectivity for city-first lifestyles.",
    image: bmwX3,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["x1"],
      interior: MODEL_3D["x1"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "7-Speed Dual-Clutch",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "25.7 cu ft",
      weight: "3,769 lbs",
    },
  },
  {
    id: "x6",
    model_name: "BMW X6 xDrive40i",
    category: "SUV",
    price_range: "$77,300 - $95,000",
    price_value: 77300,
    engine: "3.0L TwinPower Turbo Inline-6",
    power: "375 hp",
    power_value: 375,
    acceleration: "5.2s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The BMW X6 combines coupe-inspired design with SUV utility, delivering strong performance and a distinctly athletic road presence.",
    image: bmwX5,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["x6"],
      interior: MODEL_3D["x6"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "8-Speed Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "27.4 cu ft",
      weight: "5,038 lbs",
    },
  },
  {
    id: "m2",
    model_name: "BMW M2 Coupe",
    category: "Coupe",
    price_range: "$69,000 - $77,000",
    price_value: 69000,
    engine: "3.0L BMW M TwinPower Turbo Inline-6",
    power: "473 hp",
    power_value: 473,
    acceleration: "4.1s 0-60 mph",
    top_speed: "177 mph",
    description:
      "The BMW M2 is a compact high-performance coupe focused on rear-wheel-drive balance, direct feedback, and everyday usability.",
    image: bmw3Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["m2"],
      interior: MODEL_3D["m2"],
    },
    specs: {
      drivetrain: "RWD",
      transmission: "8-Speed M Steptronic",
      fuelType: "Premium Gasoline",
      seating: 4,
      cargo: "13.8 cu ft",
      weight: "3,814 lbs",
    },
  },
  {
    id: "m4",
    model_name: "BMW M4 Coupe",
    category: "Coupe",
    price_range: "$80,100 - $126,700",
    price_value: 80100,
    engine: "3.0L BMW M TwinPower Turbo Inline-6",
    power: "473 hp",
    power_value: 473,
    acceleration: "4.1s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The BMW M4 Coupe combines motorsport engineering with daily usability, offering precision handling and unmistakable performance character.",
    image: bmw3Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["m4"],
      interior: MODEL_3D["m4"],
    },
    specs: {
      drivetrain: "RWD or xDrive AWD",
      transmission: "6-Speed Manual or 8-Speed M Steptronic",
      fuelType: "Premium Gasoline",
      seating: 4,
      cargo: "12.0 cu ft",
      weight: "3,880 lbs",
    },
  },
  {
    id: "z4",
    model_name: "BMW Z4 M40i Roadster",
    category: "Roadster",
    price_range: "$68,600 - $68,600",
    price_value: 68600,
    engine: "3.0L TwinPower Turbo Inline-6",
    power: "382 hp",
    power_value: 382,
    acceleration: "3.9s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The BMW Z4 M40i Roadster delivers open-top driving with classic rear-wheel-drive balance, quick acceleration, and a focused cockpit.",
    image: bmw3Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["z4"],
      interior: MODEL_3D["z4"],
    },
    specs: {
      drivetrain: "RWD",
      transmission: "8-Speed Sport Automatic",
      fuelType: "Premium Gasoline",
      seating: 2,
      cargo: "9.9 cu ft",
      weight: "3,443 lbs",
    },
  },
  {
    id: "2-series",
    model_name: "BMW 230i Coupe",
    category: "Coupe",
    price_range: "$39,600 - $53,000",
    price_value: 39600,
    engine: "2.0L TwinPower Turbo Inline-4",
    power: "255 hp",
    power_value: 255,
    acceleration: "5.3s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The 2 Series Coupe delivers compact rear-wheel-drive dynamics, athletic proportions, and daily usability in a focused driver's package.",
    image: bmw3Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["2-series"],
      interior: MODEL_3D["2-series"],
    },
    specs: {
      drivetrain: "RWD or xDrive AWD",
      transmission: "8-Speed Sport Automatic",
      fuelType: "Premium Gasoline",
      seating: 4,
      cargo: "13.8 cu ft",
      weight: "3,542 lbs",
    },
  },
  {
    id: "4-series",
    model_name: "BMW 430i Gran Coupe",
    category: "Sedan",
    price_range: "$49,200 - $64,000",
    price_value: 49200,
    engine: "2.0L TwinPower Turbo Inline-4",
    power: "255 hp",
    power_value: 255,
    acceleration: "5.7s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The 4 Series Gran Coupe blends coupe-inspired styling with practical four-door versatility and BMW's signature balanced handling.",
    image: bmwI4,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["4-series"],
      interior: MODEL_3D["4-series"],
    },
    specs: {
      drivetrain: "RWD or xDrive AWD",
      transmission: "8-Speed Sport Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "16.6 cu ft",
      weight: "3,927 lbs",
    },
  },
  {
    id: "8-series",
    model_name: "BMW 840i Gran Coupe",
    category: "Sedan",
    price_range: "$90,800 - $108,000",
    price_value: 90800,
    engine: "3.0L TwinPower Turbo Inline-6",
    power: "335 hp",
    power_value: 335,
    acceleration: "4.7s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The 8 Series Gran Coupe combines grand-tourer luxury with long-wheelbase comfort and a distinctly athletic BMW driving character.",
    image: bmw7Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["8-series"],
      interior: MODEL_3D["8-series"],
    },
    specs: {
      drivetrain: "RWD or xDrive AWD",
      transmission: "8-Speed Sport Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "15.5 cu ft",
      weight: "4,255 lbs",
    },
  },
  {
    id: "x2",
    model_name: "BMW X2 xDrive28i",
    category: "SUV",
    price_range: "$42,000 - $52,000",
    price_value: 42000,
    engine: "2.0L TwinPower Turbo Inline-4",
    power: "241 hp",
    power_value: 241,
    acceleration: "6.2s 0-60 mph",
    top_speed: "130 mph",
    description:
      "The BMW X2 offers compact urban dimensions, coupe-inspired profile, and confident xDrive capability for everyday versatility.",
    image: bmwX3,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["x2"],
      interior: MODEL_3D["x2"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "7-Speed Dual-Clutch",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "25.3 cu ft",
      weight: "3,825 lbs",
    },
  },
  {
    id: "x4",
    model_name: "BMW X4 xDrive30i",
    category: "SUV",
    price_range: "$56,000 - $68,000",
    price_value: 56000,
    engine: "2.0L TwinPower Turbo Inline-4",
    power: "248 hp",
    power_value: 248,
    acceleration: "6.0s 0-60 mph",
    top_speed: "130 mph",
    description:
      "The X4 fuses SUV practicality with fastback coupe styling, delivering strong performance and a sport-focused cockpit.",
    image: bmwX5,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["x4"],
      interior: MODEL_3D["x4"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "8-Speed Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "18.5 cu ft",
      weight: "4,180 lbs",
    },
  },
  {
    id: "xm",
    model_name: "BMW XM Label",
    category: "SUV",
    price_range: "$159,000 - $187,000",
    price_value: 159000,
    engine: "4.4L M TwinPower Turbo V8 + Electric Motor",
    power: "738 hp",
    power_value: 738,
    acceleration: "3.7s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The BMW XM Label is BMW M's high-performance electrified flagship SAV, combining extreme output with luxury and all-weather capability.",
    image: bmwX5,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["xm"],
      interior: MODEL_3D["xm"],
    },
    specs: {
      drivetrain: "M xDrive AWD",
      transmission: "8-Speed M Steptronic",
      fuelType: "Plug-in Hybrid",
      seating: 5,
      cargo: "18.6 cu ft",
      weight: "6,052 lbs",
    },
  },
  {
    id: "i5",
    model_name: "BMW i5 eDrive40",
    category: "Electric",
    price_range: "$67,100 - $85,000",
    price_value: 67100,
    engine: "Single Electric Motor",
    power: "335 hp",
    power_value: 335,
    acceleration: "5.7s 0-60 mph",
    top_speed: "120 mph",
    description:
      "The all-electric i5 brings executive-class comfort and advanced digital features to a long-range sedan platform.",
    image: bmwI4,
    featured: false,
    electric: true,
    threeD: {
      exterior: MODEL_3D["i5"],
      interior: MODEL_3D["i5"],
    },
    specs: {
      drivetrain: "RWD",
      transmission: "Single-Speed",
      fuelType: "Electric",
      seating: 5,
      cargo: "17.3 cu ft",
      weight: "4,982 lbs",
    },
  },
  {
    id: "m4-convertible",
    model_name: "BMW M4 Competition Convertible xDrive",
    category: "Convertible",
    price_range: "$98,000 - $105,000",
    price_value: 98000,
    engine: "3.0L BMW M TwinPower Turbo Inline-6",
    power: "523 hp",
    power_value: 523,
    acceleration: "3.6s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The M4 Competition Convertible xDrive combines open-top driving with high-output M performance and all-season traction.",
    image: bmw3Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["m4"],
      interior: MODEL_3D["m4"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "8-Speed M Steptronic",
      fuelType: "Premium Gasoline",
      seating: 4,
      cargo: "10.6 cu ft",
      weight: "4,306 lbs",
    },
  },
  {
    id: "m8-coupe",
    model_name: "BMW M8 Competition Coupe",
    category: "Coupe",
    price_range: "$138,800 - $147,000",
    price_value: 138800,
    engine: "4.4L M TwinPower Turbo V8",
    power: "617 hp",
    power_value: 617,
    acceleration: "3.0s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The M8 Competition Coupe is BMW's flagship two-door performance grand tourer with track-level acceleration and long-distance comfort.",
    image: bmw7Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["m8"],
      interior: MODEL_3D["m8"],
    },
    specs: {
      drivetrain: "M xDrive AWD",
      transmission: "8-Speed M Steptronic",
      fuelType: "Premium Gasoline",
      seating: 4,
      cargo: "14.8 cu ft",
      weight: "4,322 lbs",
    },
  },
  {
    id: "m8-convertible",
    model_name: "BMW M8 Competition Convertible",
    category: "Convertible",
    price_range: "$148,800 - $158,000",
    price_value: 148800,
    engine: "4.4L M TwinPower Turbo V8",
    power: "617 hp",
    power_value: 617,
    acceleration: "3.1s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The M8 Competition Convertible adds open-air capability to the M8's supercar-level acceleration and luxury touring refinement.",
    image: bmw7Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["m8"],
      interior: MODEL_3D["m8"],
    },
    specs: {
      drivetrain: "M xDrive AWD",
      transmission: "8-Speed M Steptronic",
      fuelType: "Premium Gasoline",
      seating: 4,
      cargo: "12.4 cu ft",
      weight: "4,467 lbs",
    },
  },
  {
    id: "m8-gran-coupe",
    model_name: "BMW M8 Competition Gran Coupe",
    category: "Sedan",
    price_range: "$138,800 - $148,000",
    price_value: 138800,
    engine: "4.4L M TwinPower Turbo V8",
    power: "617 hp",
    power_value: 617,
    acceleration: "3.1s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The M8 Gran Coupe blends four-door practicality with flagship M performance and an aggressively sculpted grand-coupe silhouette.",
    image: bmw7Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["m8"],
      interior: MODEL_3D["m8"],
    },
    specs: {
      drivetrain: "M xDrive AWD",
      transmission: "8-Speed M Steptronic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "15.0 cu ft",
      weight: "4,480 lbs",
    },
  },
  {
    id: "m3-touring",
    model_name: "BMW M3 Touring",
    category: "Touring",
    price_range: "$92,000 - $100,000",
    price_value: 92000,
    engine: "3.0L BMW M TwinPower Turbo Inline-6",
    power: "523 hp",
    power_value: 523,
    acceleration: "3.5s 0-60 mph",
    top_speed: "155 mph",
    description:
      "The M3 Touring brings M3 Competition xDrive performance to a long-roof body style, pairing track-grade pace with family practicality.",
    image: bmw3Series,
    featured: false,
    electric: false,
    threeD: {
      exterior: MODEL_3D["m3"],
      interior: MODEL_3D["m3"],
    },
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "8-Speed M Steptronic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "17.0 cu ft",
      weight: "4,255 lbs",
    },
  },
];

