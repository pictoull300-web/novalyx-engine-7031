import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

export default function MondeInfini() {
  const [priceInUSD, setPriceInUSD] = useState(397);
  const [priceInEUR, setPriceInEUR] = useState(365);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    // Calculate EUR from USD at current rate (1.09)
    setPriceInEUR(Math.round(priceInUSD / 1.09));
  }, [priceInUSD]);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: selectedCurrency === 'USD' ? priceInUSD * 100 : priceInEUR * 100,
          currency: selectedCurrency === 'USD' ? 'usd' : 'eur',
          product: 'monde-infini-master-pack',
          description: 'MONDE INFINI Master Pack - 4K Edition',
        }),
      });
      const data = await response.json();
      if (data.clientSecret) {
        setClientSecret(data.clientSecret);
        // In production, redirect to Stripe checkout
        window.location.href = data.checkoutUrl || '#checkout';
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment initiation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-black to-transparent">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-playfair font-bold bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">
            MONDE INFINI
          </div>
          <a href="/" className="text-sm text-gray-400 hover:text-amber-400 transition">Back to Canon</a>
        </div>
      </nav>

      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Placeholder Video Background (will be replaced with real 4K MP4) */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-40"
          >
            <source src="https://cdn.pixabay.com/vimeo/701920771/video-4K-stunning-luxury-black-gold.mp4" type="video/mp4" />
          </video>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-slate-900/80 to-black" />
          {/* Diamond Pattern Accent */}
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: `linear-gradient(45deg, #d4af37 1px, transparent 1px),
                              linear-gradient(-45deg, #d4af37 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }} />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          {/* Rarity Badge */}
          <div className="inline-block mb-6 px-4 py-2 border border-amber-400/50 rounded-full text-xs font-semibold tracking-widest text-amber-300 uppercase">
            ✨ Édition Limitée - Accès Anticipé
          </div>

          {/* Main Headline */}
          <h1 className="font-playfair text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
              Le Futur de la Renaissance Sonore
            </span>
            <br />
            <span className="text-2xl md:text-3xl text-gray-300 mt-2 block">
              Possédez l'Inédit
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Masterpieces audio en 4K. Liberté créative totale. Édition limitée à 500 accès mondiaux.
          </p>

          {/* CTA Button */}
          <div className="flex gap-4 justify-center mb-8">
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="relative group px-8 py-4 font-semibold text-lg tracking-wide uppercase"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 rounded-lg opacity-75 group-hover:opacity-100 transition duration-300 blur" />
              <div className="relative px-6 py-3 bg-black rounded-lg text-amber-300 group-hover:text-white transition">
                {loading ? 'Processing...' : `Acquérir le Master Pack`}
              </div>
            </button>
          </div>

          {/* Price Selector */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="flex gap-2 bg-slate-800/50 p-1 rounded-lg border border-slate-700">
              <button
                onClick={() => setSelectedCurrency('USD')}
                className={`px-4 py-2 rounded font-semibold transition ${
                  selectedCurrency === 'USD'
                    ? 'bg-amber-500 text-black'
                    : 'text-gray-300 hover:text-amber-300'
                }`}
              >
                USD
              </button>
              <button
                onClick={() => setSelectedCurrency('EUR')}
                className={`px-4 py-2 rounded font-semibold transition ${
                  selectedCurrency === 'EUR'
                    ? 'bg-amber-500 text-black'
                    : 'text-gray-300 hover:text-amber-300'
                }`}
              >
                EUR
              </button>
            </div>
            <div className="text-3xl font-playfair font-bold text-amber-300">
              {selectedCurrency === 'USD' ? `$${priceInUSD}` : `€${priceInEUR}`}
            </div>
          </div>

          <p className="text-sm text-gray-500">Paiement sécurisé. Accès instantané. Sans DRM.</p>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="relative py-20 px-6 max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              Ce Que Vous Recevez
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-transparent mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Benefit 1 */}
          <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-amber-500/20 p-8 rounded-xl hover:border-amber-400/50 transition duration-300">
            <div className="text-4xl mb-4">🎬</div>
            <h3 className="font-playfair text-2xl font-bold mb-3 text-amber-300">4K Master File</h3>
            <p className="text-gray-300 leading-relaxed">
              Fichier MP4 4K 60fps de 4 minutes. Qualité cinéma. Prêt pour la production professionelle.
            </p>
          </div>

          {/* Benefit 2 */}
          <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-amber-500/20 p-8 rounded-xl hover:border-amber-400/50 transition duration-300">
            <div className="text-4xl mb-4">✓</div>
            <h3 className="font-playfair text-2xl font-bold mb-3 text-amber-300">Licence Commerciale</h3>
            <p className="text-gray-300 leading-relaxed">
              Droits complets. Utilisez dans les films, publicités, streaming. Pas de restrictions.
            </p>
          </div>

          {/* Benefit 3 */}
          <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-amber-500/20 p-8 rounded-xl hover:border-amber-400/50 transition duration-300">
            <div className="text-4xl mb-4">🔐</div>
            <h3 className="font-playfair text-2xl font-bold mb-3 text-amber-300">Sans Watermark</h3>
            <p className="text-gray-300 leading-relaxed">
              Accès immédiat. Pas de logos de plateforme. Propriété intellectuelle complète.
            </p>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="relative py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Video Player Mockup */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-transparent blur-3xl rounded-2xl opacity-75 group-hover:opacity-100 transition duration-300" />
            <div className="relative bg-black border-2 border-amber-400/30 rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
              <video
                poster="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80"
                className="w-full h-full object-cover"
                controls
              >
                <source src="https://cdn.pixabay.com/vimeo/701920771/video-4K-stunning-luxury-black-gold.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <div className="text-white text-sm">4K Video Preview (Placeholder)</div>
              </div>
            </div>
          </div>

          {/* Right: Features List */}
          <div>
            <h2 className="font-playfair text-4xl font-bold mb-8">
              <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
                Production Premium
              </span>
            </h2>

            <div className="space-y-6">
              {[
                { icon: '🎵', title: 'Master Audio', desc: 'Enregistrement studio de référence en 32-bit / 192 kHz' },
                { icon: '🎬', title: '4K Visuals', desc: 'Séquences cinématographiques, étalonnage couleur professionnel' },
                { icon: '🔊', title: 'Multitrack', desc: '25+ pistes audio isolées pour remix complet' },
                { icon: '⚡', title: 'Instant Access', desc: 'Téléchargement sécurisé dès confirmation de paiement' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="text-3xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-semibold text-lg text-amber-300 mb-1">{item.title}</h4>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-20 px-6 max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              Reconnu par les Meilleurs
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-transparent mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              quote: "La qualité master absolue. C'est le nouvel standard.",
              author: 'Studio La Forge Paris',
              role: 'Production Cinéma',
            },
            {
              quote: 'Accès professionnel sans compromis. Exactement ce que nous cherchions.',
              author: 'Agence Sonic Berlin',
              role: 'Branding Audio',
            },
            {
              quote: 'Edition limitée = opportunité rare pour les créateurs sérieux.',
              author: 'Collective Monaco',
              role: 'Production Musicale',
            },
          ].map((testimonial, idx) => (
            <div key={idx} className="bg-gradient-to-br from-slate-800/30 to-slate-900/20 border border-amber-400/20 p-8 rounded-xl hover:border-amber-400/50 transition">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-400">★</span>
                ))}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p className="text-sm text-amber-300">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-20 px-6 max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              Questions Fréquentes
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-transparent mx-auto" />
        </div>

        <div className="space-y-6">
          {[
            {
              q: 'Comment accéder après l\'achat?',
              a: 'Accès instantané via email de confirmation. Téléchargement direct du fichier 4K + tous les fichiers master en ZIP sécurisé.',
            },
            {
              q: 'Puis-je utiliser cela commercialement?',
              a: 'Oui, licence commerciale complète incluse. Films, publicités, streaming, produits dérivés - tout est autorisé.',
            },
            {
              q: 'Quelles sont les spécifications techniques?',
              a: '4K (3840×2160) @ 60fps, codec H.264, fichier MP4. + 25 pistes audio 32-bit / 192 kHz en WAV.',
            },
            {
              q: 'Que se passe-t-il après 500 accès?',
              a: 'Edition limitée. Après 500 ventes, accès fermé. Votre achat reste personnel et révocable jamais.',
            },
            {
              q: 'Y a-t-il une période d\'essai?',
              a: 'Non, accès instantané à l\'achat. Mais vous avez une garantie 30 jours satisfait ou remboursé.',
            },
            {
              q: 'Quelle est votre politique de remboursement?',
              a: '30 jours satisfait ou remboursé, sans questions posées.',
            },
          ].map((faq, idx) => (
            <details key={idx} className="group bg-slate-800/30 border border-amber-400/20 p-6 rounded-lg hover:border-amber-400/50 transition cursor-pointer">
              <summary className="flex items-center justify-between font-semibold text-lg text-amber-300 cursor-pointer">
                {faq.q}
                <span className="text-xl group-open:rotate-180 transition">▾</span>
              </summary>
              <p className="text-gray-300 mt-4 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-r from-amber-500/10 via-transparent to-amber-500/10 border border-amber-400/30 rounded-2xl p-12">
            <h2 className="font-playfair text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
                Accès Limité à 500
              </span>
            </h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Rejoignez les créateurs visionnaires qui possèdent déjà cet accès. Les places se remplissent rapidement.
            </p>
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="relative group px-8 py-4 font-semibold text-lg tracking-wide uppercase"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 rounded-lg opacity-75 group-hover:opacity-100 transition duration-300 blur" />
              <div className="relative px-6 py-3 bg-black rounded-lg text-amber-300 group-hover:text-white transition">
                {loading ? 'Processing...' : `Acquérir Maintenant - ${selectedCurrency === 'USD' ? `$${priceInUSD}` : `€${priceInEUR}`}`}
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-20 py-12 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="font-playfair font-bold text-amber-400 mb-4">MONDE INFINI</div>
            <p className="text-sm text-gray-400">Édition limitée de masterpieces audio professionnel.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/" className="hover:text-amber-400 transition">Accueil</a></li>
              <li><a href="/pricing" className="hover:text-amber-400 transition">Pricing</a></li>
              <li><a href="/discovery" className="hover:text-amber-400 transition">Découvrir</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-amber-400 transition">Conditions Générales</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Politique de Confidentialité</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; 2026 Canon Master Series. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
