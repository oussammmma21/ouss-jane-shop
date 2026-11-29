export type Category = 'Fitness & Movement' | 'Healthy Eating' | 'Sleep & Stress' | 'Supplements & Daily Care';

export interface Product {
  id: string;
  title: string;
  description: string;
  category: Category;
  highlights: string[];
  /** Set to the real affiliate URL when available. Empty means "coming soon". */
  affiliateLink: string;
  featured?: boolean;
}

export const CATEGORIES: ('All' | Category)[] = [
  'All',
  'Fitness & Movement',
  'Healthy Eating',
  'Sleep & Stress',
  'Supplements & Daily Care',
];

// Placeholder shortlist. Products, descriptions and links get replaced with
// real, verified offers (ClickBank / MarketHealth) once affiliate links exist.
export const PRODUCTS: Product[] = [
  { id: 'yoga-program', title: 'Yoga Program for Women', description: 'A guided, video-based yoga program to build strength and flexibility at home.', category: 'Fitness & Movement', highlights: ['Video workouts', 'Beginner friendly', 'At-home routine'], affiliateLink: '', featured: true },
  { id: 'home-pilates', title: 'Home Pilates Plan', description: 'Short low-impact sessions that fit a busy week.', category: 'Fitness & Movement', highlights: ['Low impact', '20-minute sessions'], affiliateLink: '' },
  { id: 'mobility-routine', title: 'Daily Mobility Routine', description: 'Gentle stretching and joint mobility for desk days.', category: 'Fitness & Movement', highlights: ['Gentle', 'No equipment'], affiliateLink: '' },
  { id: 'meal-plans', title: 'Personalized Meal Plans', description: 'Meal plans and shopping lists built around your food preferences.', category: 'Healthy Eating', highlights: ['Weekly plans', 'Shopping lists'], affiliateLink: '', featured: true },
  { id: 'smoothie-guide', title: 'Smoothie and Snack Guide', description: 'Simple recipes for quick breakfasts and snacks.', category: 'Healthy Eating', highlights: ['Quick recipes', 'Whole ingredients'], affiliateLink: '' },
  { id: 'gut-care', title: 'Gut Health Guide', description: 'An easy introduction to eating for digestion and comfort.', category: 'Healthy Eating', highlights: ['Beginner guide', 'Food-first'], affiliateLink: '' },
  { id: 'sleep-routine', title: 'Better Sleep Routine', description: 'Evening habits and a wind-down plan for more restful nights.', category: 'Sleep & Stress', highlights: ['Evening routine', 'Habit tracker'], affiliateLink: '', featured: true },
  { id: 'guided-meditation', title: 'Guided Meditation Pack', description: 'Short guided sessions for calm and focus.', category: 'Sleep & Stress', highlights: ['5 to 15 minutes', 'Audio guides'], affiliateLink: '' },
  { id: 'daily-vitamins', title: 'Daily Wellness Supplements', description: 'Vitamin and mineral support for everyday routines. Not a substitute for medical advice.', category: 'Supplements & Daily Care', highlights: ['Daily use', 'Check with your doctor'], affiliateLink: '' },
];
