import React, { useState, useEffect } from 'react';
import './index.css';
import { Calendar, MapPin, Shirt, Clock, ArrowUpRight, ChevronDown } from 'lucide-react';


function App() {
  // --- STATE COUNTDOWN ---
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);

  // Set Tanggal Target: 15 Maret 2026, Pukul 16:00
  // (Ubah tahun ke 2025 jika ingin melihat versi expired, atau sesuaikan tanggalnya)
  const targetDate = new Date(2026, 2, 15, 16, 0, 0).getTime();

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        setIsExpired(true);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // --- SCROLL HANDLER ---
  const scrollToDetails = () => {
    const section = document.getElementById('details');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans text-[#2D2420] bg-[#FDF8F0] overflow-x-hidden selection:bg-[#C06C53] selection:text-white">
      
      {/* --- INLINE STYLES FOR ANIMATIONS --- */}
      <style>{`
        @keyframes swing {
          0% { transform: rotate(5deg); }
          100% { transform: rotate(-5deg); }
        }
        .animate-swing {
          animation: swing 3s infinite ease-in-out alternate;
          transform-origin: top center;
        }
        .bg-pattern {
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238d4e3e' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
      `}</style>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center p-6 bg-gradient-to-b from-[#FFF5E6] to-[#E6B8A2] bg-pattern">
        
        {/* Lentera Kiri */}
          <img 
          src="https://cdn-icons-png.flaticon.com/512/2271/2271062.png" 
          alt="Lentera" 
          className="absolute top-0 left-[10%] w-16 md:w-20 animate-swing drop-shadow-xl z-10"
        />

        {/* Lentera Kanan */}
          <img 
            src="https://cdn-icons-png.flaticon.com/512/2271/2271062.png"  
            alt="Lentera" 
            className="absolute top-[-10px] right-[10%] w-20 md:w-24 animate-swing drop-shadow-xl z-10"
          />

        {/* Content Hero */}
        <div className="z-10 animate-fade-in-up">
          <p className="text-[#8D4E3E] tracking-[0.2em] font-semibold text-sm md:text-base mb-2 uppercase">
            Undangan Resmi
          </p>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8D4E3E] to-[#C06C53] mb-4 drop-shadow-sm leading-tight">
            Buka Puasa <br /> Bersama
          </h1>

          <div className="inline-block border-y border-[#8D4E3E]/30 py-3 px-8 mb-8 text-[#2D2420] font-medium text-lg">
            Sabtu, 15 Maret 2026 • Tax Laboratory
          </div>

          {/* Countdown Timer */}
          {!isExpired ? (
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="bg-white/80 backdrop-blur-sm border border-[#8D4E3E]/20 p-4 rounded-xl shadow-lg min-w-[90px] flex flex-col items-center">
                  <span className="text-3xl md:text-4xl font-bold text-[#8D4E3E] font-serif">
                    {value < 10 ? `0${value}` : value}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-gray-500 mt-1">{unit}</span>
                </div>
              ))}
            </div>
          ) : (
             <div className="mb-8 text-2xl font-bold text-[#8D4E3E]">Acara Telah Dimulai!</div>
          )}

          <p className="max-w-xl mx-auto text-gray-700 italic leading-relaxed mb-12">
            "Barangsiapa memberi makan orang yang berpuasa, maka baginya pahala seperti orang yang berpuasa tersebut..."
          </p>
        </div>

        {/* Scroll Button */}
        <button 
          onClick={scrollToDetails}
          className="absolute bottom-8 text-[#8D4E3E] animate-bounce hover:text-[#C06C53] transition-colors cursor-pointer flex flex-col items-center gap-2"
        >
          <span className="text-sm font-medium">Detail Acara</span>
          <ChevronDown size={24} />
        </button>
      </section>

      {/* --- DETAILS SECTION --- */}
      <section id="details" className="py-20 px-4 md:px-8 max-w-5xl mx-auto space-y-8">
        
        {/* Glass Card: Info Grid */}
        <div className="bg-white/60 backdrop-blur-md border border-white/50 rounded-3xl p-8 md:p-12 shadow-xl">
          <h2 className="text-3xl md:text-4xl font-serif text-center text-[#8D4E3E] mb-12 relative">
            <span className="relative z-10">Detail Acara</span>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[#D4AF37] text-2xl">♦</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Waktu */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-[#C06C53]">
                <Clock size={36} />
              </div>
              <h3 className="text-xl font-bold text-[#2D2420] mb-2">Waktu</h3>
              <p className="text-lg font-medium">16.00 WIB - Selesai</p>
              <p className="text-gray-500 text-sm">(Menunggu Adzan Maghrib)</p>
            </div>

            {/* Lokasi */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-[#C06C53]">
                <MapPin size={36} />
              </div>
              <h3 className="text-xl font-bold text-[#2D2420] mb-2">Lokasi</h3>
              <p className="text-lg font-medium">Pondok Laras</p>
              <p className="text-gray-500 text-sm px-4">Jl. Akses UI No.2, Tugu, Kec. Cimanggis, Depok</p>
              
              <a 
                href="https://goo.gl/maps/placeholder" 
                target="_blank" 
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 border border-[#8D4E3E] text-[#8D4E3E] rounded-full text-sm font-medium hover:bg-[#8D4E3E] hover:text-white transition-all"
              >
                Buka Maps <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Glass Card: Dresscode */}
        <div className="bg-white/60 backdrop-blur-md border border-white/50 rounded-3xl p-8 md:p-12 shadow-xl text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md mx-auto mb-6 text-[#C06C53]">
            <Shirt size={36} />
          </div>
          <h2 className="text-3xl font-serif text-[#8D4E3E] mb-2">Dresscode</h2>
          <p className="text-xl font-bold tracking-wide mb-2">TERRACOTTA & EARTH TONE</p>
          <p className="text-gray-600 mb-8">Silakan kenakan pakaian bernuansa hangat (Bata, Coklat, Cream).</p>

          {/* Palette Circles */}
          <div className="flex justify-center gap-4 flex-wrap">
            {[
              { color: '#8D4E3E', name: 'Deep Terracotta' },
              { color: '#C06C53', name: 'Soft Clay' },
              { color: '#D4AF37', name: 'Gold' },
              { color: '#F5DEB3', name: 'Cream' },
            ].map((item, idx) => (
              <div key={idx} className="group relative">
                <div 
                  className="w-14 h-14 rounded-full border-4 border-white shadow-lg cursor-pointer transition-transform hover:scale-110"
                  style={{ backgroundColor: item.color }}
                />
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RSVP Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#8D4E3E] to-[#C06C53] p-10 md:p-16 text-center text-white shadow-2xl">
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-serif mb-4">Konfirmasi Kehadiran</h2>
              <p className="opacity-90 mb-8 max-w-2xl mx-auto">
                Kehadiran Anda sangat berarti bagi kami. Mohon isi data diri melalui formulir di bawah ini untuk pendataan konsumsi.
              </p>
              
              <a 
                href="https://forms.google.com/" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-white text-[#8D4E3E] px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <Calendar size={20} />
                RSVP SEKARANG
              </a>
            </div>
        </div>

      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#8D4E3E] text-white/80 py-8 text-center text-sm">
        <p className="font-medium">Tax Laboratory © 2026</p>
        <p className="mt-1 opacity-60">Created with ♥ for Ramadan 1447 H</p>
      </footer>
    </div>
  );
}

export default App;