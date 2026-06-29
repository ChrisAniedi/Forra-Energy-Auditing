import type { ApplianceDef, ApplianceCategory } from '@/types'

export const APPLIANCES: ApplianceDef[] = [
  // Lighting
  { id: 'led9',        name: 'LED Bulb (9W)',               icon: '💡', watts: 9,    category: 'Lighting', defaultHours: 6 },
  { id: 'led18',       name: 'LED Bulb (18W)',              icon: '💡', watts: 18,   category: 'Lighting', defaultHours: 6 },
  { id: 'led25',       name: 'LED Bulb (25W)',              icon: '💡', watts: 25,   category: 'Lighting', defaultHours: 6 },
  { id: 'seclight',    name: 'Security / Floodlight',       icon: '🔦', watts: 30,   category: 'Lighting', defaultHours: 8 },
  // Fans
  { id: 'fanceil',     name: 'Ceiling Fan',                 icon: '🌀', watts: 75,   category: 'Fans',     defaultHours: 8 },
  { id: 'fanstand',    name: 'Standing Fan',                icon: '🌀', watts: 50,   category: 'Fans',     defaultHours: 8 },
  // Cooling
  { id: 'ac1hp',       name: 'Air Conditioner (1HP)',       icon: '❄️', watts: 900,  category: 'Cooling',  defaultHours: 6 },
  { id: 'ac15hp',      name: 'Air Conditioner (1.5HP)',     icon: '❄️', watts: 1300, category: 'Cooling',  defaultHours: 6 },
  { id: 'ac2hp',       name: 'Air Conditioner (2HP)',       icon: '❄️', watts: 1750, category: 'Cooling',  defaultHours: 5 },
  // Screen / Entertainment
  { id: 'tv32',        name: 'Television (32")',            icon: '📺', watts: 70,   category: 'Screen',   defaultHours: 5 },
  { id: 'tv43',        name: 'Television (43")',            icon: '📺', watts: 100,  category: 'Screen',   defaultHours: 5 },
  { id: 'tv55',        name: 'Television (55")',            icon: '📺', watts: 150,  category: 'Screen',   defaultHours: 5 },
  { id: 'decoder',     name: 'DSTV / Decoder',              icon: '📡', watts: 30,   category: 'Screen',   defaultHours: 6 },
  { id: 'sound',       name: 'Sound System',                icon: '🔊', watts: 80,   category: 'Screen',   defaultHours: 5 },
  { id: 'projector',   name: 'Projector',                   icon: '📽️', watts: 300,  category: 'Screen',   defaultHours: 3 },
  { id: 'gaming',      name: 'Gaming Console (PS5 / Xbox)', icon: '🎮', watts: 200,  category: 'Screen',   defaultHours: 4 },
  { id: 'dvd',         name: 'DVD / Blu-ray Player',        icon: '💿', watts: 25,   category: 'Screen',   defaultHours: 3 },
  // Work / Office
  { id: 'laptop',      name: 'Laptop',                      icon: '💻', watts: 65,   category: 'Work',     defaultHours: 8 },
  { id: 'laptop-pro',  name: 'Laptop (High Performance)',   icon: '💻', watts: 100,  category: 'Work',     defaultHours: 8 },
  { id: 'desktop',     name: 'Desktop PC',                  icon: '🖥️', watts: 200,  category: 'Work',     defaultHours: 8 },
  { id: 'monitor24',   name: 'Computer Monitor (24")',       icon: '🖥️', watts: 30,   category: 'Work',     defaultHours: 8 },
  { id: 'monitor27',   name: 'Computer Monitor (27")',       icon: '🖥️', watts: 40,   category: 'Work',     defaultHours: 8 },
  { id: 'tablet',      name: 'Tablet / iPad',               icon: '📱', watts: 20,   category: 'Work',     defaultHours: 6 },
  { id: 'phone-charge',name: 'Phone Charging (x5 phones)',  icon: '📱', watts: 50,   category: 'Work',     defaultHours: 4 },
  { id: 'printer',     name: 'Printer',                     icon: '🖨️', watts: 150,  category: 'Work',     defaultHours: 2 },
  { id: 'router',      name: 'Router / Wi-Fi',              icon: '📶', watts: 15,   category: 'Work',     defaultHours: 24 },
  { id: 'cctv',        name: 'CCTV System (4 cameras)',     icon: '📷', watts: 40,   category: 'Work',     defaultHours: 24 },
  { id: 'pos',         name: 'POS Machine',                 icon: '💳', watts: 30,   category: 'Work',     defaultHours: 10 },
  { id: 'server',      name: 'Server',                      icon: '🖥️', watts: 300,  category: 'Work',     defaultHours: 24 },
  { id: 'ups',         name: 'UPS / Backup Unit',           icon: '🔋', watts: 60,   category: 'Work',     defaultHours: 24 },
  { id: 'intercom',    name: 'Intercom / Access System',    icon: '🔔', watts: 15,   category: 'Work',     defaultHours: 24 },
  // Grooming
  { id: 'clipper',     name: 'Hair Clipper / Barbing Machine', icon: '✂️', watts: 15, category: 'Work',    defaultHours: 3 },
  { id: 'dryer-hair',  name: 'Hair Dryer',                  icon: '💨', watts: 1200, category: 'Heavy',    defaultHours: 0.5 },
  { id: 'straightener',name: 'Hair Straightener',           icon: '🪮', watts: 100,  category: 'Work',     defaultHours: 0.5 },
  // Kitchen
  { id: 'fridge',      name: 'Refrigerator',                icon: '🧊', watts: 70,   category: 'Kitchen',  defaultHours: 20 },
  { id: 'freezer',     name: 'Deep Freezer',                icon: '🧊', watts: 150,  category: 'Kitchen',  defaultHours: 20 },
  { id: 'microwave',   name: 'Microwave Oven',              icon: '📦', watts: 1200, category: 'Kitchen',  defaultHours: 0.5 },
  { id: 'kettle',      name: 'Electric Kettle',             icon: '☕', watts: 1500, category: 'Kitchen',  defaultHours: 0.5 },
  { id: 'blender',     name: 'Blender / Mixer',             icon: '🫙', watts: 1000, category: 'Kitchen',  defaultHours: 0.25 },
  { id: 'rice-cooker', name: 'Rice Cooker',                 icon: '🍚', watts: 700,  category: 'Kitchen',  defaultHours: 1 },
  { id: 'toaster',     name: 'Toaster',                     icon: '🍞', watts: 800,  category: 'Kitchen',  defaultHours: 0.25 },
  { id: 'dispenser',   name: 'Water Dispenser',             icon: '🚰', watts: 100,  category: 'Kitchen',  defaultHours: 8 },
  // Heavy Loads
  { id: 'washing',     name: 'Washing Machine',             icon: '🫧', watts: 500,  category: 'Heavy',    defaultHours: 1 },
  { id: 'iron',        name: 'Electric Iron',               icon: '👔', watts: 1000, category: 'Heavy',    defaultHours: 1 },
  { id: 'pump05',      name: 'Water Pump (0.5HP)',          icon: '💧', watts: 373,  category: 'Heavy',    defaultHours: 1 },
  { id: 'pump1',       name: 'Water Pump (1HP)',            icon: '💧', watts: 746,  category: 'Heavy',    defaultHours: 1 },
  { id: 'borehole',    name: 'Borehole Pump (850W)',        icon: '🪣', watts: 850,  category: 'Heavy',    defaultHours: 2 },
  { id: 'churchpa',    name: 'Church PA System',            icon: '🎙️', watts: 500,  category: 'Heavy',    defaultHours: 5 },
  { id: 'gate',        name: 'Electric Gate / Fence',       icon: '🚧', watts: 200,  category: 'Heavy',    defaultHours: 1 },
  { id: 'dryer',       name: 'Tumble Dryer',                icon: '🫧', watts: 2000, category: 'Heavy',    defaultHours: 1 },
  { id: 'cpap',        name: 'CPAP / Medical Device',       icon: '🏥', watts: 60,   category: 'Heavy',    defaultHours: 8 },
  { id: 'oxygen',      name: 'Oxygen Concentrator',         icon: '🏥', watts: 300,  category: 'Heavy',    defaultHours: 12 },
]

export const APPLIANCE_CATEGORIES: ApplianceCategory[] = [
  'Lighting', 'Fans', 'Cooling', 'Screen', 'Work', 'Kitchen', 'Heavy',
]

export const PROPERTY_PRESETS: Record<string, string[]> = {
  Home:      ['led9', 'led18', 'fanceil', 'tv32', 'decoder', 'fridge', 'router', 'pump05', 'iron'],
  Apartment: ['led9', 'fanceil', 'tv32', 'decoder', 'fridge', 'router', 'laptop'],
  Office:    ['led18', 'fanceil', 'ac1hp', 'desktop', 'monitor24', 'laptop', 'printer', 'router', 'cctv', 'pos'],
  Church:    ['led25', 'fanceil', 'tv43', 'sound', 'churchpa', 'projector', 'router', 'cctv'],
  School:    ['led18', 'fanceil', 'desktop', 'monitor24', 'laptop', 'printer', 'router', 'cctv', 'projector'],
  Hospital:  ['led25', 'ac15hp', 'fridge', 'freezer', 'router', 'cctv', 'pump1', 'desktop'],
  Hotel:     ['led18', 'fanceil', 'ac1hp', 'tv43', 'fridge', 'washing', 'router', 'cctv', 'pump1'],
}
