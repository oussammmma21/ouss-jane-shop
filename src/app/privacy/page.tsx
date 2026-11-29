import { Metadata } from 'next';
export const metadata: Metadata = { title: 'Privacy Policy | Ouss Jane Shop' };

export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-16 space-y-5 text-ink/80">
      <h1 className="text-4xl font-semibold text-ink">Privacy Policy</h1>
      <p>Last updated: November 2026.</p>
      <p>Ouss Jane Shop does not ask you to create an account and does not collect personal details through this site.</p>
      <h2 className="text-2xl font-semibold text-ink pt-2">Analytics and cookies</h2>
      <p>The site may use basic, privacy-friendly analytics provided by our hosting platform to count visits. Affiliate partners may set their own cookies after you click a link to their site, so they can credit a sale. Their cookies are governed by their own privacy policies.</p>
      <h2 className="text-2xl font-semibold text-ink pt-2">Third-party sites</h2>
      <p>Links lead to sites we do not control. Please read their privacy policies before sharing any information.</p>
      <h2 className="text-2xl font-semibold text-ink pt-2">Contact</h2>
      <p>For privacy questions, message us on Instagram or Pinterest (see the Contact page).</p>
    </div>
  );
}
