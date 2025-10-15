import React from "react";

// GS Rentals - Starter single-file React app
// Tailwind CSS utility classes are used throughout.
// Replace placeholder images in /public/assets (logo.png, hero.jpg, qr.png, gallery images).

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-neutral-900">
      {/* Container */}
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/assets/logo.png" alt="GS Rentals logo" className="w-16 h-16 object-contain" />
          <div>
            <h1 className="font-semibold text-xl">GS Rentals</h1>
            <p className="text-sm text-gray-600">Grand Swag Rentals</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#gallery" className="hover:underline">Gallery</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="btn-primary">Request a Quote</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        {/* Hero */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center py-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-gold leading-tight">Your Event, Your Style — We’ve Got You Covered!</h2>
            <p className="mt-4 text-lg text-gray-700">Premium tables, chairs, tablecloths and tents for weddings, parties, and corporate events across Sacramento & the Bay Area.</p>
            <div className="mt-6 flex gap-4">
              <a href="#contact" className="inline-block px-6 py-3 bg-gold text-white font-medium rounded shadow">Request a Quote</a>
              <a href="#services" className="inline-block px-6 py-3 border border-gray-300 rounded">Our Rentals</a>
            </div>

            {/* Quick contact */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m6 14h6M6 21v-2a4 4 0 014-4h6"></path></svg>
                <span className="text-sm">916-340-5602</span>
              </div>
              <div className="flex items-center gap-2">
                <img src="/assets/instagram-icon.png" alt="instagram" className="w-6 h-6" />
                <span className="text-sm">@g.s.rentals</span>
              </div>
            </div>
          </div>

          <div>
            <img src="/assets/hero.jpg" alt="Event setup" className="rounded-lg shadow-md w-full object-cover h-80" />
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-8">
          <h3 className="text-2xl font-semibold mb-4">Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h4 className="font-medium">Tents</h4>
              <p className="text-sm text-gray-600 mt-2">Variety of sizes available — 10x10, 20x20, 20x40, pole tents and frame tents. Ask about setup and delivery.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h4 className="font-medium">Chairs</h4>
              <p className="text-sm text-gray-600 mt-2">Resin folding chairs in white and black. Clean, durable, and comfortable for ceremonies and receptions.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h4 className="font-medium">Tables & Linens</h4>
              <p className="text-sm text-gray-600 mt-2">Round and rectangular tables; linens in multiple colors and materials for every style.</p>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="py-8">
          <h3 className="text-2xl font-semibold mb-4">Gallery</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Replace these src paths with your event photos */}
            <img src="/assets/gallery1.jpg" className="w-full h-32 object-cover rounded" alt="gallery1" />
            <img src="/assets/gallery2.jpg" className="w-full h-32 object-cover rounded" alt="gallery2" />
            <img src="/assets/gallery3.jpg" className="w-full h-32 object-cover rounded" alt="gallery3" />
            <img src="/assets/gallery4.jpg" className="w-full h-32 object-cover rounded" alt="gallery4" />
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-8">
          <h3 className="text-2xl font-semibold mb-4">About GS Rentals</h3>
          <p className="text-gray-700">Family-owned and operated, GS Rentals (Grand Swag Rentals) provides reliable event rental services across the Sacramento region. We started with essential rentals and are gradually expanding into more luxury items for weddings and high-end events. Our team handles delivery, setup, and pickup with care.</p>
        </section>

        {/* Contact */}
        <section id="contact" className="py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-4">Request a Quote</h3>
              <form action="#" className="space-y-4">
                <input className="w-full border rounded p-3" placeholder="Your name" />
                <input className="w-full border rounded p-3" placeholder="Email" />
                <input className="w-full border rounded p-3" placeholder="Phone" />
                <input className="w-full border rounded p-3" placeholder="Event date" />
                <textarea className="w-full border rounded p-3" placeholder="What do you need? (tables, chairs, tents...)" rows={4} />
                <div className="flex gap-4">
                  <button className="px-6 py-3 bg-gold text-white rounded">Submit</button>
                  <a href="tel:9163405602" className="px-6 py-3 border rounded">Call: 916-340-5602</a>
                </div>
              </form>
            </div>

            <div className="p-6">
              <h4 className="font-medium mb-3">Contact & Socials</h4>

              <div className="flex items-center gap-4 mb-4">
                <img src="/assets/qr.png" alt="instagram qr" className="w-36 h-36 object-contain border rounded" />
                <div>
                  <p className="text-sm">Instagram: <strong>@g.s.rentals</strong></p>
                  <p className="text-sm mt-2">Phone: <strong>916-340-5602</strong></p>
                  <div className="mt-4 flex gap-3">
                    <a href="#" aria-label="instagram" className="p-2 bg-neutral-900 text-white rounded-full w-10 h-10 flex items-center justify-center">IG</a>
                    <a href="#" aria-label="facebook" className="p-2 bg-neutral-900 text-white rounded-full w-10 h-10 flex items-center justify-center">f</a>
                    <a href="#" aria-label="youtube" className="p-2 bg-neutral-900 text-white rounded-full w-10 h-10 flex items-center justify-center">▶</a>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-sm text-gray-600">
                <p><strong>Service area:</strong> Sacramento, Bay Area & surrounding regions.</p>
                <p className="mt-2">Looking to add luxury items? Tell us your vision — we’ll make it happen.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t mt-8 py-6">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-600">© {new Date().getFullYear()} GS Rentals — Grand Swag Rentals</p>
          <div className="text-sm text-gray-600">Built with care • grandswagrentals.com</div>
        </div>
      </footer>

      {/* Tailwind-like utility color placeholders (if you use Tailwind config, add these colors) */}
      <style jsx>{`
        :root{--gold:#b6862b;--cream:#fbf6ee}
        .bg-cream{background-color:var(--cream)}
        .text-gold{color:var(--gold)}
        .bg-gold{background-color:var(--gold)}
      `}</style>
    </div>
  );
}
