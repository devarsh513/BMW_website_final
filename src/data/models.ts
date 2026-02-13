import bmwX5 from "@/assets/bmw-x5.jpg";
import bmw3Series from "@/assets/bmw-3series.jpg";
import bmw7Series from "@/assets/bmw-7series.jpg";
import bmwIX from "@/assets/bmw-ix.jpg";
import bmwI4 from "@/assets/bmw-i4.jpg";
import bmwX3 from "@/assets/bmw-x3.jpg";

export interface BMWModel {
  id: string;
  model_name: string;
  category: "SUV" | "Sedan" | "Electric";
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
  specs: {
    drivetrain: string;
    transmission: string;
    fuelType: string;
    seating: number;
    cargo: string;
    weight: string;
  };
}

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
    description: "The i4 brings BMW's legendary driving dynamics to the electric era. A gran coupé silhouette, up to 301 miles of range, and instant torque deliver pure electric thrills.",
    image: bmwI4,
    featured: false,
    electric: true,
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
    specs: {
      drivetrain: "xDrive AWD",
      transmission: "8-Speed Automatic",
      fuelType: "Premium Gasoline",
      seating: 5,
      cargo: "28.7 cu ft",
      weight: "4,222 lbs",
    },
  },
];
