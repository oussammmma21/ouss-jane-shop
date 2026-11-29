import { Metadata } from 'next';
export const metadata: Metadata = { title: 'Contact | Ouss Jane Shop' };

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16 space-y-6">
      <h1 className="text-4xl font-semibold">Contact</h1>
      <p className="text-ink/80 text-lg">Questions, feedback or a product you would like us to look at? Send us a message on social media.</p>
      <ul className="space-y-3 text-lg">
        <li><a className="text-sage-dark underline" href="https://www.instagram.com/oussjaneshop/" target="_blank" rel="noopener noreferrer">Instagram @oussjaneshop</a></li>
        <li><a className="text-sage-dark underline" href="https://www.pinterest.com/oussjaneshop/" target="_blank" rel="noopener noreferrer">Pinterest oussjaneshop</a></li>
      </ul>
    </div>
  );
}
