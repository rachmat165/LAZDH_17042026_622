import { ArrowRight, CheckCircle2, HeartHandshake, Instagram, Leaf, Mail, MapPin, Menu, Phone, PlayCircle, ShieldCheck, Sparkles, Star, Users } from 'lucide-react';

const navItems = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Program', href: '#program' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Berita', href: '#berita' },
  { label: 'Donasi', href: '#donasi' },
];

const featuredPrograms = [
  {
    title: 'Pendidikan Berkah',
    description: 'Mendukung beasiswa, fasilitas belajar, dan peningkatan kualitas pendidikan anak yatim dan dhuafa.',
    icon: Users,
  },
  {
    title: 'Kesehatan Umat',
    description: 'Membantu layanan kesehatan, ambulans, dan bantuan bagi keluarga yang membutuhkan.',
    icon: HeartHandshake,
  },
  {
    title: 'Kemandirian Ekonomi',
    description: 'Mendorong pemberdayaan melalui modal usaha, pelatihan, dan pendampingan berkelanjutan.',
    icon: Leaf,
  },
];

const impactStats = [
  { value: '1.250+', label: 'Penerima manfaat' },
  { value: '48', label: 'Program aktif' },
  { value: '12', label: 'Wilayah layanan' },
  { value: 'Rp 8,4M', label: 'Dana tersalurkan' },
];

const stories = [
  {
    title: 'Raih harapan lewat beasiswa',
    excerpt: 'Bantuan pendidikan membuka kesempatan belajar bagi anak-anak dari keluarga prasejahtera.',
  },
  {
    title: 'Layanan kesehatan untuk semua',
    excerpt: 'Kolaborasi donatur dan relawan menghadirkan akses layanan kesehatan yang lebih dekat.',
  },
  {
    title: 'Pemberdayaan yang berkelanjutan',
    excerpt: 'Program ekonomi mendorong keluarga agar mandiri dan bertumbuh bersama komunitas.',
  },
];

function App() {
  return (
    <div className="min-h-screen bg-[#f7f6f1] text-[#17324d]">
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#beranda" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0f766e] text-white shadow-lg shadow-emerald-900/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#0f766e]">LAZ Darul Hikam</p>
              <p className="text-xs text-slate-500">Lembaga Amil Zakat</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-[#0f766e]">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href="#donasi" className="inline-flex items-center gap-2 rounded-full bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-[#0b5d56]">
              Donasi Sekarang
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden" aria-label="Buka menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main>
        <section id="beranda" className="relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
            <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-amber-100/80 blur-3xl" />
            <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sky-100/70 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
            <div className="flex flex-col justify-center">
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-[#0f766e] shadow-sm">
                <Star className="h-4 w-4 fill-current" />
                Tebar manfaat, kuatkan umat
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight text-[#17324d] sm:text-5xl lg:text-6xl">
                Bersama menyalurkan zakat, infak, dan sedekah untuk Indonesia yang lebih berdaya.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                LAZ Darul Hikam hadir sebagai mitra kebaikan untuk menghimpun dan menyalurkan amanah donatur kepada program pendidikan, kesehatan, ekonomi, dan dakwah.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#donasi" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0f766e] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-[#0b5d56]">
                  Tunaikan Donasi
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#program" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-[#0f766e] hover:text-[#0f766e]">
                  Lihat Program
                  <PlayCircle className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {impactStats.map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                    <p className="text-2xl font-bold text-[#17324d]">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-6 top-10 hidden rounded-3xl bg-white p-4 shadow-xl shadow-slate-200/70 lg:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#0f766e]">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#17324d]">Amanah Terverifikasi</p>
                    <p className="text-sm text-slate-500">Transparan dan akuntabel</p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[2rem] bg-[#17324d] p-4 shadow-2xl shadow-slate-300/60">
                <div className="rounded-[1.5rem] bg-white p-5">
                  <div className="rounded-[1.25rem] bg-gradient-to-br from-[#0f766e] via-[#16918a] to-[#17324d] p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm/none uppercase tracking-[0.22em] text-white/70">Laporan Amanah</p>
                        <h2 className="mt-2 text-2xl font-bold">Distribusi Program 2026</h2>
                      </div>
                      <div className="rounded-2xl bg-white/15 px-3 py-2 text-sm font-semibold">Live</div>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-3xl bg-white/12 p-5 backdrop-blur">
                        <p className="text-sm text-white/80">Donasi masuk bulan ini</p>
                        <p className="mt-2 text-3xl font-bold">Rp 412 Jt</p>
                        <div className="mt-4 h-2 rounded-full bg-white/15">
                          <div className="h-2 w-[78%] rounded-full bg-amber-300" />
                        </div>
                      </div>
                      <div className="rounded-3xl bg-white/12 p-5 backdrop-blur">
                        <p className="text-sm text-white/80">Penerima manfaat</p>
                        <p className="mt-2 text-3xl font-bold">864 Orang</p>
                        <div className="mt-4 flex items-center gap-2 text-sm text-white/80">
                          <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                          Tersalurkan tepat sasaran
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {featuredPrograms.map((program) => {
                      const Icon = program.icon;
                      return (
                        <div key={program.title} className="rounded-3xl bg-slate-50 p-4">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-[#0f766e]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="mt-4 text-sm font-semibold text-[#17324d]">{program.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-slate-500">{program.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="program" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0f766e]">Program Unggulan</p>
              <h2 className="mt-3 text-3xl font-bold text-[#17324d] sm:text-4xl">Program yang hadir untuk solusi nyata</h2>
            </div>
            <p className="max-w-2xl text-slate-600">
              Kami merancang program berbasis kebutuhan agar setiap titipan kebaikan memberi dampak yang terukur dan berkelanjutan.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredPrograms.map((program) => {
              const Icon = program.icon;
              return (
                <article key={program.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0f766e]/10 text-[#0f766e]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[#17324d]">{program.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{program.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="layanan" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0f766e]">Mengapa Kami</p>
              <h2 className="mt-3 text-3xl font-bold text-[#17324d] sm:text-4xl">Pendampingan amanah dari donasi hingga laporan</h2>
              <p className="mt-5 max-w-xl text-slate-600">
                Dari penghimpunan, verifikasi mustahik, hingga distribusi dan pelaporan, seluruh proses dilakukan dengan prinsip transparan, profesional, dan berkelanjutan.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  'Proses pengelolaan yang transparan',
                  'Relawan dan mitra yang aktif di lapangan',
                  'Laporan program yang mudah diakses',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#0f766e]" />
                    <p className="text-sm leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {stories.map((story, index) => (
                <article key={story.title} className={`rounded-[2rem] p-6 shadow-sm ${index === 0 ? 'bg-[#17324d] text-white sm:mt-10' : 'bg-[#f7f6f1] text-[#17324d]'}`}>
                  <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${index === 0 ? 'text-white/70' : 'text-[#0f766e]'}`}>Cerita Dampak</p>
                  <h3 className="mt-4 text-xl font-semibold">{story.title}</h3>
                  <p className={`mt-3 text-sm leading-7 ${index === 0 ? 'text-white/80' : 'text-slate-600'}`}>{story.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="berita" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-[#0f766e] px-6 py-10 text-white shadow-xl shadow-emerald-900/20 sm:px-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/70">Update Kegiatan</p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Ikuti perkembangan program dan kegiatan sosial kami</h2>
                <p className="mt-4 max-w-2xl text-white/80">
                  Kami rutin membagikan informasi program, penyaluran, serta peluang kolaborasi kebaikan untuk masyarakat luas.
                </p>
              </div>
              <a href="#donasi" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0f766e] transition hover:bg-emerald-50">
                Jadilah Mitra Kebaikan
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section id="donasi" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0f766e]">Ayo Berdonasi</p>
              <h2 className="mt-3 text-3xl font-bold text-[#17324d] sm:text-4xl">Setiap rupiah Anda menjadi harapan bagi banyak keluarga</h2>
              <p className="mt-4 max-w-2xl text-slate-600">
                Salurkan zakat, infak, dan sedekah melalui LAZ Darul Hikam untuk memperkuat program-program yang berdampak langsung.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  'Zakat maal dan zakat penghasilan',
                  'Infak pendidikan dan kesehatan',
                  'Sedekah rutin untuk program berkelanjutan',
                  'Kolaborasi program kemanusiaan',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                    <CheckCircle2 className="h-5 w-5 text-[#0f766e]" />
                    <p className="text-sm text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-slate-900 p-6 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Hubungi Kami</p>
                  <p className="text-sm text-white/70">Siap membantu Anda menyalurkan kebaikan</p>
                </div>
              </div>

              <div className="mt-8 space-y-4 text-sm text-white/80">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4" />
                  <span>+62 812 3456 7890</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4" />
                  <span>Bandung, Jawa Barat</span>
                </div>
                <div className="flex items-center gap-3">
                  <Instagram className="h-4 w-4" />
                  <span>@lazdarulhikam</span>
                </div>
              </div>

              <a href="mailto:info@lazdarulhikam.id" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0f766e] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0b5d56]">
                Kirim Pesan
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-sm font-semibold text-[#17324d]">LAZ Darul Hikam</p>
            <p className="mt-1 text-sm text-slate-500">Menebar manfaat, menumbuhkan keberkahan.</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#0f766e]" />Amanah</span>
            <span className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-[#0f766e]" />Berdaya</span>
            <span className="inline-flex items-center gap-2"><HeartHandshake className="h-4 w-4 text-[#0f766e]" />Berkelanjutan</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;