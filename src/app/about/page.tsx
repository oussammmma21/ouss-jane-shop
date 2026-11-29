import { Metadata } from 'next';
export const metadata: Metadata = { title: 'About | Ouss Jane Shop' };

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16 space-y-6">
      <h1 className="text-4xl font-semibold">About Ouss Jane Shop</h1>
      <p className="text-ink/80 text-lg">Ouss Jane Shop shares simple picks for women in their thirties and forties across skincare, makeup, hair, fitness, healthy eating, pets and gifts.</p>
      <p className="text-ink/80">We list real, well-known products and describe them plainly. We do not invent reviews, ratings or discounts. When you buy through some of our links, we may earn a commission at no extra cost to you. That is how this site is funded.</p>
      <p className="text-ink/80">We are not doctors. Nothing here is medical advice. Please talk to a qualified professional before changing your diet, starting a supplement or beginning a new exercise plan.</p>
    </div>
  );
}
