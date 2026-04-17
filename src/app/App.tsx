import React, { useState } from 'react';
import { Search, Heart, Wallet, BookOpen, Home, Bell, User, Info, CheckCircle, ShieldCheck, ChevronRight, Menu, MapPin, Share2 } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

// --- DATA ---
const categories = [
  { id: 'zakat', name: 'Zakat', icon: Wallet, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 'infaq', name: 'Infaq', icon: Heart, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 'sedekah', name: 'Sedekah', icon: Home, color: 'text-amber-500', bg: 'bg-amber-50' },
  { id: 'wakaf', name: 'Wakaf', icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50' },
];

const campaigns = [
  {
    id: 1,
    title: 'Bantu Pembangunan Masjid Pelosok Desa',
    image: 'https://images.unsplash.com/photo-1759167630469-da2f0be2ca9a?w=600&q=80',
    target: 500000000,
    raised: 350000000,
    donators: 1245,
    daysLeft: 12,
    org: 'LAZ Darul Hikam'
  },
  {
    id: 2,
    title: 'Sedekah Makanan Bergizi untuk Dhuafa',
    image: 'https://images.unsplash.com/photo-1714194822208-af85b88ffb80?w=600&q=80',
    target: 100000000,
    raised: 45000000,
    donators: 890,
    daysLeft: 5,
    org: 'LAZ Darul Hikam'
  },
  {
    id: 3,
    title: 'Beasiswa Anak Yatim & Dhuafa Berprestasi',
    image: 'https://images.unsplash.com/photo-1643216755260-cb0bc30473c8?w=600&q=80',
    target: 250000000,
    raised: 200000000,
    donators: 3120,
    daysLeft: 20,
    org: 'LAZ Darul Hikam'
  }
];

const quickNominals = [10000, 25000, 50000, 100000, 500000];

// --- HELPER COMPONENTS ---
const ProgressBar = ({ current, max }: { current: number; max: number }) => {
  const percentage = Math.min(100, Math.round((current / max) * 100));
  return (
    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
      <div 
        className="h-full bg-blue-500 rounded-full transition-all duration-500 ease-in-out" 
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);
};

export default function App() {
  const [selectedNominal, setSelectedNominal] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col items-center w-full">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full bg-white shadow-sm flex justify-center border-b border-slate-100">
        <div className="w-full max-w-[1440px] px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
            {/* Mobile menu icon */}
            <button className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-lg">
              <Menu size={24} />
            </button>
            
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg md:text-xl shadow-sm">
                DH
              </div>
              <div className="hidden md:block">
                <h1 className="font-bold text-lg leading-tight text-blue-900">LAZ Darul Hikam</h1>
                <p className="text-xs text-slate-500 font-medium tracking-wide">Amanah & Profesional</p>
              </div>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl px-8">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Cari program donasi, zakat, atau waqaf..." 
                className="w-full h-12 pl-12 pr-4 bg-slate-100/80 border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-2xl text-slate-700 outline-none transition-all placeholder:text-slate-400"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1 md:gap-3 flex-shrink-0">
            {/* Mobile Search Icon */}
            <button className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-lg">
              <Search size={24} />
            </button>
            <button className="hidden sm:flex items-center justify-center w-10 h-10 text-slate-600 hover:bg-slate-50 rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="h-6 w-px bg-slate-200 hidden md:block mx-1"></div>
            <button className="text-sm font-medium text-slate-700 hover:text-blue-600 px-3 py-2 hidden md:block">Masuk</button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-sm shadow-blue-600/20">
              Daftar
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="w-full max-w-[1440px] px-4 md:px-8 py-6 md:py-10 flex flex-col gap-8 md:gap-12">
        
        {/* HERO BANNER SECTION */}
        <section className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-sm bg-white">
          <div className="flex flex-col md:flex-row h-full">
            <div className="w-full md:w-1/2 p-6 md:p-12 lg:p-16 flex flex-col justify-center bg-blue-50">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold mb-4 md:mb-6 w-max">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Ramadhan Penuh Berkah
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
                Tunaikan Zakat,<br/>Bersihkan Harta,<br/><span className="text-blue-600">Bahagiakan Sesama</span>
              </h2>
              <p className="text-slate-600 text-base md:text-lg mb-8 max-w-lg leading-relaxed">
                Mari salurkan zakat, infaq, dan sedekah Anda melalui lembaga resmi yang amanah untuk membantu mereka yang membutuhkan.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 h-12 rounded-xl font-bold text-base transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2">
                  Donasi Sekarang <ChevronRight size={18} />
                </button>
                <button className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-6 h-12 rounded-xl font-semibold text-base transition-all">
                  Hitung Zakat
                </button>
              </div>
            </div>
            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1643019949853-cb9d2f5866cf?w=1000&q=80"
                alt="Happy child in village"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden"></div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg md:text-xl text-slate-800">Pilih Kategori Donasi</h3>
          </div>
          <div className="grid grid-cols-4 gap-3 md:gap-6">
            {categories.map((cat) => (
              <button key={cat.id} className="group flex flex-col items-center gap-3">
                <div className={`w-14 h-14 md:w-20 md:h-20 ${cat.bg} rounded-2xl md:rounded-[1.25rem] flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-md`}>
                  <cat.icon className={`${cat.color} w-6 h-6 md:w-8 md:h-8`} strokeWidth={2.5} />
                </div>
                <span className="font-medium text-sm md:text-base text-slate-700 group-hover:text-blue-600 transition-colors">
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* QUICK DONATE WIDGET */}
        <section className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="md:w-1/3">
              <h3 className="font-bold text-xl text-slate-800 mb-2">Donasi Cepat</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Salurkan kebaikan Anda kapan saja. Kami akan menyalurkannya ke program yang paling membutuhkan saat ini.</p>
            </div>
            <div className="md:w-2/3 flex flex-col gap-4">
              <div className="flex flex-wrap gap-2 md:gap-3">
                {quickNominals.map((nom) => (
                  <button 
                    key={nom}
                    onClick={() => setSelectedNominal(nom)}
                    className={`flex-1 min-w-[100px] h-12 rounded-xl border font-semibold text-sm transition-all
                      ${selectedNominal === nom 
                        ? 'bg-blue-50 border-blue-500 text-blue-700 ring-2 ring-blue-500/20' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50'
                      }`}
                  >
                    Rp {nom.toLocaleString('id-ID')}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">Rp</span>
                  <input 
                    type="number" 
                    placeholder="Nominal lainnya" 
                    className="w-full h-14 pl-12 pr-4 bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-xl text-slate-800 font-semibold outline-none transition-all placeholder:font-normal placeholder:text-slate-400"
                    value={selectedNominal || ''}
                    onChange={(e) => setSelectedNominal(Number(e.target.value))}
                  />
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 h-14 rounded-xl font-bold text-base transition-all shadow-md shadow-blue-600/20 whitespace-nowrap">
                  Donasi
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* URGENT CAMPAIGNS */}
        <section>
          <div className="flex items-end justify-between mb-6">
            <div>
              <h3 className="font-bold text-xl md:text-2xl text-slate-800 mb-1">Bantu Mereka Sekarang</h3>
              <p className="text-slate-500 text-sm">Program donasi mendesak yang butuh uluran tangan Anda.</p>
            </div>
            <button className="hidden md:flex items-center gap-1 text-blue-600 font-semibold text-sm hover:underline">
              Lihat Semua <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.map((camp) => (
              <div key={camp.id} className="bg-white rounded-2xl md:rounded-[1.25rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow group flex flex-col">
                {/* Card Image */}
                <div className="relative h-48 md:h-52 overflow-hidden bg-slate-100">
                  <ImageWithFallback 
                    src={camp.image} 
                    alt={camp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-bold text-slate-700 px-2.5 py-1 rounded-lg flex items-center gap-1">
                    <MapPin size={12} className="text-emerald-500" /> Pelosok
                  </div>
                </div>
                
                {/* Card Content */}
                <div className="p-4 md:p-5 flex flex-col flex-1">
                  <div className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-blue-500" /> Oleh {camp.org}
                  </div>
                  <h4 className="font-bold text-base md:text-lg text-slate-800 leading-snug mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {camp.title}
                  </h4>
                  
                  <div className="mt-auto">
                    <ProgressBar current={camp.raised} max={camp.target} />
                    <div className="flex justify-between items-end mt-3 mb-1">
                      <div>
                        <div className="text-xs text-slate-500 mb-0.5">Terkumpul</div>
                        <div className="font-bold text-blue-600 text-sm md:text-base">{formatCurrency(camp.raised)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-500 mb-0.5">Sisa Waktu</div>
                        <div className="font-bold text-slate-700 text-sm">{camp.daysLeft} Hari</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="md:hidden w-full mt-4 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-semibold text-sm">
            Lihat Semua Program
          </button>
        </section>

        {/* LATEST NEWS / BERITA */}
        <section className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h3 className="font-bold text-xl md:text-2xl text-slate-800 mb-1">Berita & Inspirasi</h3>
              <p className="text-slate-500 text-sm">Kabar terbaru seputar program kebaikan kita.</p>
            </div>
            <button className="hidden md:flex items-center gap-1 text-blue-600 font-semibold text-sm hover:underline">
              Lihat Semua <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 1, title: 'Menyambut Ramadhan dengan Hati yang Bersih', date: '15 Apr 2026', tag: 'Inspirasi' },
              { id: 2, title: 'Peresmian Masjid Al-Ikhlas di Pelosok Banten', date: '10 Apr 2026', tag: 'Kabar Program' },
              { id: 3, title: 'Keutamaan Sedekah Subuh di Bulan Mulia', date: '05 Apr 2026', tag: 'Edukasi Ziswaf' }
            ].map((news) => (
              <div key={news.id} className="group cursor-pointer flex flex-col gap-3">
                <div className="w-full h-40 bg-slate-100 rounded-2xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-blue-50/20 group-hover:scale-105 transition-transform duration-500"></div>
                  <div className="absolute top-3 left-3 bg-white text-blue-600 font-bold text-[10px] uppercase px-2 py-1 rounded-md shadow-sm">
                    {news.tag}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2">{news.title}</h4>
                  <p className="text-xs text-slate-500 mt-2">{news.date}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="md:hidden w-full mt-6 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-semibold text-sm">
            Lihat Semua Berita
          </button>
        </section>

        {/* TRUST & TRANSPARENCY SECTION */}
        <section className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-3xl p-6 md:p-12 text-white relative overflow-hidden shadow-lg">
          {/* Decorative shapes */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row gap-10 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 bg-blue-800/50 backdrop-blur px-3 py-1.5 rounded-full text-xs font-semibold text-blue-200 mb-4 border border-blue-700/50">
                <CheckCircle size={14} className="text-emerald-400" /> Lembaga Amil Zakat Resmi Kemenag
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">Kepercayaan Anda Adalah Amanah Terbesar Kami</h3>
              <p className="text-blue-100 text-sm md:text-base leading-relaxed mb-8 opacity-90">
                Setiap rupiah yang Anda donasikan dikelola secara profesional, transparan, dan diaudit secara berkala oleh akuntan publik serta lembaga terkait.
              </p>
              
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-1">1.2M+</div>
                  <div className="text-sm text-blue-200">Penerima Manfaat</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-blue-300 mb-1">500+</div>
                  <div className="text-sm text-blue-200">Program Berjalan</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-amber-300 mb-1">A</div>
                  <div className="text-sm text-blue-200">Akreditasi Kemenag</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">WTP</div>
                  <div className="text-sm text-blue-200">Audit Keuangan KAP</div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <BookOpen size={20} className="text-blue-300" /> Laporan Penyaluran Terbaru
                </h4>
                <div className="space-y-4">
                  {[
                    { id: 1, title: 'Bantuan Sembako Warga Terdampak Banjir Demak', date: '12 Apr 2026', rx: 500 },
                    { id: 2, title: 'Beasiswa Pendidikan Santri Penghafal Quran', date: '10 Apr 2026', rx: 120 },
                    { id: 3, title: 'Penyaluran Modal Usaha Bunda Yatim', date: '05 Apr 2026', rx: 35 }
                  ].map((item) => (
                    <div key={item.id} className="flex gap-4 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
                      <div className="w-12 h-12 bg-blue-800 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Share2 size={20} className="text-blue-300" />
                      </div>
                      <div>
                        <h5 className="font-medium text-sm md:text-base line-clamp-1">{item.title}</h5>
                        <p className="text-xs text-blue-200 mt-1">{item.date} • {item.rx} Penerima Manfaat</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 bg-white text-blue-900 font-semibold py-3 rounded-xl text-sm hover:bg-blue-50 transition-colors shadow-sm">
                  Lihat Semua Laporan
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS & PARTNERS */}
        <section className="py-8 border-t border-slate-200 mt-4">
          <div className="text-center mb-10">
            <h3 className="font-bold text-2xl text-slate-800 mb-3">Apa Kata Donatur</h3>
            <p className="text-slate-500">Ribuan orang percaya menitipkan kebaikannya bersama kami.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              { id: 1, name: 'Budi Santoso', role: 'Pengusaha', quote: 'Sangat memudahkan untuk berdonasi. Laporannya jelas dan transparan. Insya Allah amanah.' },
              { id: 2, name: 'Siti Aminah', role: 'Ibu Rumah Tangga', quote: 'Website-nya mudah dipakai, banyak pilihan program donasi. Semoga berkah untuk semua penerima.' },
              { id: 3, name: 'Ahmad Rizal', role: 'Pegawai Swasta', quote: 'Fitur donasi rutinnya sangat membantu saya untuk konsisten bersedekah setiap bulan. Terima kasih!' }
            ].map((testi) => (
              <div key={testi.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative">
                <div className="text-blue-500 opacity-20 absolute top-4 left-4 text-6xl font-serif leading-none">"</div>
                <p className="text-slate-600 text-sm md:text-base relative z-10 italic mb-6">"{testi.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                    <User size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-slate-800">{testi.name}</h5>
                    <p className="text-xs text-slate-500">{testi.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <p className="font-medium text-sm text-slate-400 mb-6 uppercase tracking-wider">Telah Dipercaya & Bekerjasama Dengan</p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
              {/* Using simple text placeholders for partner logos to maintain clean look */}
              <div className="font-bold text-xl text-slate-800 font-serif">Bank Syariah Indonesia</div>
              <div className="font-bold text-xl text-slate-800 font-serif">Baznas</div>
              <div className="font-bold text-xl text-slate-800 font-serif">Kemenag RI</div>
              <div className="font-bold text-xl text-slate-800 font-serif">Kitabisa</div>
              <div className="font-bold text-xl text-slate-800 font-serif">Tokopedia</div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="w-full bg-white border-t border-slate-200 mt-auto">
        <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm">
                  DH
                </div>
                <div>
                  <h4 className="font-bold text-lg text-blue-900">LAZ Darul Hikam</h4>
                  <p className="text-xs text-slate-500 font-medium">Lembaga Amil Zakat Nasional</p>
                </div>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                Platform donasi online terpercaya untuk menyalurkan Zakat, Infaq, Sedekah, dan Wakaf dengan mudah, transparan, dan berdampak.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer"><Heart size={18}/></div>
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer"><Share2 size={18}/></div>
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer"><Info size={18}/></div>
              </div>
            </div>
            
            <div>
              <h5 className="font-bold text-slate-800 mb-4">Program</h5>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Zakat Fitrah & Maal</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Infaq Pendidikan</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Sedekah Kemanusiaan</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Wakaf Pembangunan Masjid</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Qurban</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-slate-800 mb-4">Tentang Kami</h5>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Profil LAZ</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Legalitas & Akreditasi</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Laporan Keuangan</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Karir & Relawan</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Blog & Berita</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-slate-800 mb-4">Hubungi Kami</h5>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-slate-400 mt-0.5 flex-shrink-0" />
                  <span>Jl. Trunojoyo No. 123, Bandung, Jawa Barat 40115</span>
                </li>
                <li className="flex items-center gap-3">
                  <Info size={18} className="text-slate-400 flex-shrink-0" />
                  <span>support@darulhikam.org</span>
                </li>
                <li className="flex items-center gap-3">
                  <Search size={18} className="text-slate-400 flex-shrink-0" />
                  <span>0811-2222-3333 (WA Center)</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500 text-center md:text-left">
              &copy; {new Date().getFullYear()} LAZ Darul Hikam. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-slate-500">
              <a href="#" className="hover:text-slate-800">Syarat & Ketentuan</a>
              <a href="#" className="hover:text-slate-800">Kebijakan Privasi</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
