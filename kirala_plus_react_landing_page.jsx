import React from "react";

// KiralaPlus - Ajax-style Landing Page
// Single-file React component (TailwindCSS required)
// Designed to visually follow ajax.systems: dark hero, large centered emblem, clean sections.

export default function KiralaPlusLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white antialiased">
      {/* Header */}
      <header className="fixed w-full z-50 top-0 left-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Emblem size={44} />
            <span className="font-semibold text-lg tracking-tight">KiralaPlus</span>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-sm text-gray-300">
            <a href="#products" className="hover:text-white">Kategoriler</a>
            <a href="#how" className="hover:text-white">Nasıl Çalışır</a>
            <a href="#pricing" className="hover:text-white">Fiyatlar</a>
            <a href="#contact" className="hover:text-white">İletişim</a>
            <a className="ml-4 px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-sm font-medium shadow" href="#signup">Kayıt Ol</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="pt-28">
        <section className="relative overflow-hidden py-28">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-6/12 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="bg-white/4 rounded-xl p-3 backdrop-blur-sm shadow-lg">
                  <Emblem size={96} large />
                </div>
              </div>

              <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">Her Şeyi Kirala — <span className="text-blue-400">KiralaPlus</span></h1>
              <p className="mt-6 text-gray-300 text-lg max-w-2xl">Elektronikten araca, ev eşyasından günlük ihtiyaçlara kadar geniş envanter. Hızlı rezervasyon, güvenli ödeme ve kapıya teslimat ile kiralama deneyimini yeniden tanımlıyoruz.</p>

              <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start">
                <a href="#signup" className="px-6 py-3 rounded-md bg-blue-500 hover:bg-blue-400 font-semibold shadow">Hemen Başla</a>
                <a href="#how" className="px-6 py-3 rounded-md border border-white/10 hover:bg-white/5">Nasıl Çalışır?</a>
              </div>

              <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-gray-400">
                <div className="flex items-center gap-3"><BadgeIcon /> Güvenli Ödeme</div>
                <div className="flex items-center gap-3"><BadgeIcon /> Kapıya Teslim</div>
                <div className="flex items-center gap-3"><BadgeIcon /> 7/24 Destek</div>
              </div>
            </div>

            <div className="lg:w-6/12 flex justify-center lg:justify-end">
              <div className="w-full max-w-md bg-gradient-to-b from-white/5 to-white/3 rounded-3xl p-6 shadow-2xl backdrop-blur-sm">
                <div className="text-xs text-gray-300">Öne Çıkan Kategoriler</div>
                <div className="mt-4 grid grid-cols-1 gap-3">
                  <ProductRow title="Elektronik" price="Günlük 120₺" />
                  <ProductRow title="Araçlar" price="Günlük 450₺" />
                  <ProductRow title="Ev Eşyası" price="Günlük 80₺" />
                </div>

                <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
                  <div className="text-sm text-gray-200">Kısa Dönem Fırsatı</div>
                  <a className="px-3 py-2 bg-blue-500 rounded-md text-sm font-medium" href="#">Kirala</a>
                </div>
              </div>
            </div>
          </div>

          {/* subtle decorative circles like ajax.systems */}
          <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-gradient-to-tr from-blue-700/30 to-transparent blur-3xl pointer-events-none" />
          <div className="absolute -left-32 -bottom-32 w-72 h-72 rounded-full bg-gradient-to-br from-purple-600/20 to-transparent blur-2xl pointer-events-none" />
        </section>

        {/* Products / categories with clean cards */}
        <section id="products" className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <h2 className="text-3xl font-semibold text-white">Popüler Kategoriler</h2>
          <p className="mt-2 text-gray-400 max-w-2xl">Elektronik, araç, ev eşyası ve daha fazlası — ihtiyacına göre kirala.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <CategoryCard name="Elektronik" desc="Kamera, laptop, telefon" />
            <CategoryCard name="Araçlar" desc="Kısa & uzun dönem" />
            <CategoryCard name="Ev Eşyası" desc="Mobilya, beyaz eşya" />
            <CategoryCard name="Günlük İhtiyaç" desc="Parti ekipmanı, spor" />
          </div>
        </section>

        {/* How it works in 3 steps */}
        <section id="how" className="bg-black/30 py-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h3 className="text-2xl font-semibold">Nasıl Çalışır?</h3>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <StepCard num={1} title="Araştır" desc="Ürünleri filtrele ve en uygununu seç." />
              <StepCard num={2} title="Kirala" desc="Kolay rezervasyon ve güvenli ödeme." />
              <StepCard num={3} title="Kullan & İade" desc="Esnek sürelerle, kolay iade." />
            </div>
          </div>
        </section>

        {/* Features / trust */}
        <section id="features" className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-semibold">Güven & Kolaylık</h3>
              <p className="mt-4 text-gray-300">Sigorta, kimlik doğrulama, ve kalite kontrol. KiralaPlus ile riski minimumda tutar, deneyimi maksimuma çıkarırız.</p>

              <ul className="mt-6 space-y-4 text-gray-300">
                <li className="flex items-start gap-3"><CheckIcon /> Sigortalı ürünler</li>
                <li className="flex items-start gap-3"><CheckIcon /> 7/24 destek</li>
                <li className="flex items-start gap-3"><CheckIcon /> Kapıya teslimat</li>
              </ul>
            </div>

            <div>
              <div className="bg-white/5 rounded-2xl p-6 shadow-lg">
                <div className="text-sm text-gray-200">Hızlı Başlangıç</div>
                <div className="mt-4">
                  <a className="block w-full px-4 py-3 rounded-md bg-blue-500 text-center font-semibold" href="#signup">Ücretsiz Kayıt Ol</a>
                  <div className="mt-3 text-xs text-gray-400">İlk kiralamana özel %10 indirim.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="bg-black/40 mt-12 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-4">
                <Emblem size={40} />
                <div>
                  <div className="font-semibold">KiralaPlus</div>
                  <div className="text-xs text-gray-400">Her şey kiralık — güvenle.</div>
                </div>
              </div>
            </div>

            <div>
              <div className="font-semibold mb-3">Hızlı Linkler</div>
              <ul className="text-gray-400 text-sm space-y-2">
                <li><a href="#products" className="hover:underline">Kategoriler</a></li>
                <li><a href="#how" className="hover:underline">Nasıl Çalışır</a></li>
                <li><a href="#features" className="hover:underline">Neden KiralaPlus</a></li>
              </ul>
            </div>

            <div>
              <div className="font-semibold mb-3">İletişim</div>
              <div className="text-gray-400 text-sm">
                help@kiralaplus.com<br />
                +90 555 555 55 55
              </div>
            </div>

            <div className="md:col-span-3 text-center text-xs text-gray-500 mt-6">© {new Date().getFullYear()} KiralaPlus. Tüm hakları saklıdır.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}


/* ---------- Logo / Emblem Component (SVG) ---------- */
function Emblem({ size = 48, large = false }) {
  const s = large ? 120 : size;
  return (
    <svg width={s} height={s} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* Outer shield shape with subtle gradient */}
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#2b6ef6" stopOpacity="1" />
          <stop offset="100%" stopColor="#5ad0ff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="g2" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#0ea5a4" stopOpacity="1" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="1" />
        </linearGradient>
      </defs>

      <g transform="translate(10,6)">
        <path d="M50 0 C30 0 10 12 10 34 C10 62 50 74 50 74 C50 74 90 62 90 34 C90 12 70 0 50 0 Z" fill="url(#g1)" opacity="0.98" />

        {/* Circular arrows forming a subtle loop around the plus */}
        <path d="M32 38 C28 30 36 22 44 26" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
        <path d="M68 26 C76 22 84 30 80 38" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />

        {/* Plus in center with slight rounded corners - smiling curve integrated */}
        <rect x="46" y="34" width="8" height="28" rx="2" fill="#ffffff" />
        <rect x="34" y="46" width="28" height="8" rx="2" fill="#ffffff" />

        {/* Smile curve under plus to give 'gülümseyen +' hissi */}
        <path d="M36 64 C46 74 64 74 74 64" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      </g>
    </svg>
  );
}

/* ---------- Small UI helper components ---------- */
function ProductRow({ title, price }) {
  return (
    <div className="flex items-center justify-between bg-white/3 rounded-lg p-3">
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-xs text-gray-300">{price}</div>
      </div>
      <div className="text-sm text-gray-200">→</div>
    </div>
  );
}

function CategoryCard({ name, desc }) {
  return (
    <div className="bg-gradient-to-b from-white/6 to-white/3 rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-white/4 flex items-center justify-center font-semibold">{name[0]}</div>
        <div>
          <div className="font-semibold">{name}</div>
          <div className="text-sm text-gray-300">{desc}</div>
        </div>
      </div>
    </div>
  );
}

function StepCard({ num, title, desc }) {
  return (
    <div className="bg-transparent border border-white/6 rounded-2xl p-6">
      <div className="text-2xl font-bold text-blue-400">{num}</div>
      <div className="mt-3 font-semibold">{title}</div>
      <div className="mt-2 text-gray-300 text-sm">{desc}</div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 text-green-400" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6L9 17l-5-5" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BadgeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2l2.5 5L20 9l-4 3 1 6-5-3-5 3 1-6L4 9l5.5-2L12 2z" fill="#fff" opacity="0.9" />
    </svg>
  );
}
