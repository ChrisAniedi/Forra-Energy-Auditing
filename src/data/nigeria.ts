/** Peak Sun Hours (hours/day) by Nigerian state */
export const PEAK_SUN_HOURS: Record<string, number> = {
  'Lagos': 5, 'Ogun': 5, 'Oyo': 5, 'Osun': 5, 'Ondo': 5, 'Ekiti': 5,
  'Rivers': 4, 'Cross River': 3.5, 'Akwa Ibom': 3.5, 'Bayelsa': 3.5,
  'Delta': 4, 'Edo': 4.5,
  'Anambra': 4, 'Imo': 4, 'Abia': 4, 'Enugu': 4, 'Ebonyi': 4,
  'Kano': 6.5, 'Kaduna': 6, 'Katsina': 6.5, 'Sokoto': 7,
  'Zamfara': 6.5, 'Kebbi': 6.5,
  'Borno': 6, 'Yobe': 6.5, 'Adamawa': 5.5, 'Gombe': 5.5,
  'Bauchi': 5.5, 'Taraba': 5,
  'FCT - Abuja': 5.5, 'Niger': 5.5, 'Kwara': 5.2,
  'Kogi': 5, 'Benue': 4.5, 'Nasarawa': 5, 'Plateau': 5.5, 'Jigawa': 6,
}

export const NIGERIAN_STATES = Object.keys(PEAK_SUN_HOURS).sort()

export const PROPERTY_TYPES = [
  'Home', 'Apartment', 'Office', 'School', 'Church',
  'Hospital', 'Hotel', 'Factory', 'Farm', 'Other',
]

export const getPSH = (state: string): number => PEAK_SUN_HOURS[state] ?? 5
