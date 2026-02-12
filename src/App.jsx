import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Shirt, ArrowUpRight, X } from 'lucide-react';

// --- BAGIAN 1: ISI KONTEN LENGKAP (TIDAK BERUBAH) ---
const FullInvitationContent = ({ isVisible }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);
  
  // Target: 07 Maret 2026, 16:00
  const targetDate = new Date(2026, 2, 7, 16, 0, 0).getTime();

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
  }, [targetDate]);

  return (
    <div className={`w-full transition-opacity duration-1000 delay-500 ${isVisible ? 'opacity-100 visible' : 'opacity-0 invisible h-0 overflow-hidden'}`}>
      
      {/* HERO SECTION */}
      <div className="relative flex flex-col items-center text-center pb-16 pt-8">
         <div className="absolute top-0 left-[5%] w-12 sm:w-16 animate-bounce opacity-80 duration-[3000ms]">
            <img src="/Assets/Bulan.png" alt="Bulan" className="w-full" onError={(e) => e.target.style.display='none'} />
         </div>
         <div className="absolute top-[-10px] right-[5%] w-12 sm:w-16 animate-bounce opacity-80 duration-[3000ms] delay-1000">
            <img src="/Assets/Bulan.png" alt="Bulan" className="w-full" onError={(e) => e.target.style.display='none'} />
         </div>

         <p className="text-[#8D4E3E] tracking-[0.15em] font-semibold text-xs sm:text-sm mb-4 uppercase">
            Undangan Resmi
         </p>
         
         <h1 className="text-4xl sm:text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#8D4E3E] to-[#C06C53] mb-8 drop-shadow-sm leading-tight">
            Buka Puasa <br /> Bersama
         </h1>

         {/* COUNTDOWN */}
         {!isExpired ? (
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-10">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="bg-white/80 border border-[#8D4E3E]/20 p-3 sm:p-5 rounded-xl shadow-md min-w-[75px] sm:min-w-[100px] flex flex-col items-center">
                  <span className="text-2xl sm:text-4xl font-bold text-[#8D4E3E] font-serif">
                    {value < 10 ? `0${value}` : value}
                  </span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-500 mt-1 font-semibold">{unit}</span>
                </div>
              ))}
            </div>
         ) : (
            <div className="mb-10 text-xl font-bold text-[#8D4E3E]">Acara Telah Dimulai!</div>
         )}

         <p className="max-w-lg mx-auto text-gray-700 italic text-sm sm:text-base leading-relaxed px-4">
            "Barangsiapa memberi makan orang yang berpuasa, maka baginya pahala seperti orang yang berpuasa tersebut..."
         </p>
      </div>

      {/* CARDS SECTION */}
      <div className="space-y-12 sm:space-y-16 px-2 sm:px-6 pb-20">
        
        {/* RUNDOWN */}
        {/* 
        <div className="bg-white/60 backdrop-blur-md border border-[#8D4E3E]/20 rounded-2xl sm:rounded-3xl p-6 md:p-10 shadow-md">
          <h2 className="text-2xl md:text-3xl font-serif text-center text-[#8D4E3E] mb-10 relative">
            <span className="relative z-10">Rundown Acara</span>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[#D4AF37] text-2xl">♦</span>
          </h2>

          <div className="space-y-6">
             {[
                { no: '1', time: '16.00 - 17.30', title: 'Kedatangan & Registrasi', desc: 'Registrasi ulang tamu undangan' },
                { no: '2', time: '17.30 - 18.00', title: 'Sambutan & Tausiyah', desc: 'Ceramah singkat menjelang berbuka' },
                { no: '3', time: '18.00 - 19.00', title: 'Buka Puasa Bersama', desc: 'Sholat Maghrib berjamaah & Makan' },
                { no: '4', time: '19.00 - Selesai', title: 'Ramah Tamah', desc: 'Sesi foto & networking' }
             ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-5 p-2 hover:bg-white/40 rounded-lg transition-colors">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#8D4E3E]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-[#8D4E3E] font-bold text-sm sm:text-lg">{item.no}</span>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#2D2420] mb-1">{item.time}</h3>
                    <p className="font-semibold text-[#8D4E3E] mb-1">{item.title}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
             ))}
          </div>
        </div>*/}

        {/* LOKASI */}
        <div className="bg-white/60 backdrop-blur-md border border-[#8D4E3E]/20 rounded-2xl sm:rounded-3xl p-6 md:p-10 shadow-md">
          <h2 className="text-2xl md:text-3xl font-serif text-center text-[#8D4E3E] mb-10 relative">
            <span className="relative z-10">Lokasi Acara</span>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[#D4AF37] text-2xl">♦</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-10">
            <div className="flex flex-col items-center text-center justify-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-6 text-[#C06C53]">
                <MapPin size={32} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#2D2420] mb-3">Pondok Laras</h3>
              <p className="text-gray-600 text-sm sm:text-base mb-8 px-4">
                Jl. Akses UI No.2, Tugu, Kec. Cimanggis, Depok
              </p>
              
              <a 
                href="https://goo.gl/maps/placeholder" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#8D4E3E] text-[#8D4E3E] rounded-full text-sm font-bold hover:bg-[#8D4E3E] hover:text-white transition-all shadow-sm hover:shadow-md"
              >
                <ArrowUpRight size={18} />
                Buka di Google Maps
              </a>
            </div>
            <div className="rounded-xl overflow-hidden shadow-md border border-gray-200 h-72 w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.443134382325!2d106.8451244747397!3d-6.369256893620757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3bcf7a0d0a1%3A0x1a1a1a1a1a1a1a1a!2sPondok%20Laras!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
                title="Pondok Laras Map"
              ></iframe>
            </div>
          </div>
        </div>

        {/* DRESSCODE */}
        <div className="bg-white/60 backdrop-blur-md border border-[#8D4E3E]/20 rounded-2xl sm:rounded-3xl p-6 md:p-10 shadow-md text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mx-auto mb-6 text-[#C06C53]">
            <Shirt size={32} />
          </div>
          <h2 className="text-2xl md:text-3xl font-serif text-[#8D4E3E] mb-3">Dresscode</h2>
          <div className='bg-white/80 border border-[#8D4E3E]/20 rounded-xl p-4 max-w-xs mx-auto mb-6'><img src='Assets\Baju.png' className='w-50 h-50 object-contain mx-auto' alt="Dresscode"/></div>
            <p className="text-gray-600 text-sm sm:text-base mb-8">
          <span className="inline-block px-4 py-2 bg-[#8D4E3E]/10 border border-[#8D4E3E]/20 rounded-xl 
                font-semibold text-base tracking-wider whitespace-nowrap">
  Wanita: Gamis
</span>
<span className="inline-block px-4 py-2 bg-[#C06C53]/10 border border-[#C06C53]/20 rounded-xl 
                font-semibold text-base tracking-wider whitespace-nowrap ml-2">
  Laki-laki: Baju Koko (Warna Bebas)
</span>
        </p>
        </div>

        {/* RSVP */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#8D4E3E] to-[#C06C53] p-10 md:p-16 text-center text-white shadow-xl">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Konfirmasi Kehadiran</h2>
            <p className="opacity-90 mb-10 max-w-lg mx-auto text-base sm:text-lg leading-relaxed">
              Kehadiran Anda sangat berarti bagi kami. Mohon isi data diri untuk pendataan konsumsi.
            </p>
            <button className="inline-flex items-center gap-3 bg-white text-[#8D4E3E] px-10 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all">
              <Calendar size={20} />
              RSVP SEKARANG
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="text-center text-xs text-gray-400 pt-10 pb-4">
           <p className="font-medium tracking-wider">TAX LABORATORY © 2026</p>
           <p className="mt-2 opacity-60">Created with ♥ for Ramadan 1447 H</p>
        </footer>

      </div>
    </div>
  );
};


// --- BAGIAN 2: APP UTAMA (FIXED TEXT & CENTERING) ---
const App = () => {
  const [isFlapOpen, setIsFlapOpen] = useState(false);
  const [isLetterVisible, setIsLetterVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleOpenEnvelope = () => {
    if (!isFlapOpen) {
      setIsFlapOpen(true);
      setTimeout(() => {
        setIsLetterVisible(true);
      }, 300);
    }
  };

  const handleExpandLetter = () => {
    setIsExpanded(true);
  };

  const handleClose = (e) => {
    e.stopPropagation();
    setIsExpanded(false);
  };

  return (
    // CONTAINER UTAMA: justify-center + min-h-[100dvh]
    // pb-12 ditambahkan untuk mengangkat "Optical Center" sedikit ke atas
    <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-[#EADBC8] font-sans px-4 overflow-hidden relative pb-12">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>

      {/* --- FIX TEKS KETUK AMPLOP --- */}
      {/* SEKARANG JADI ITEM FLEX DI ATAS AMPLOP (BUKAN ABSOLUTE). */}
      {/* margin-bottom (mb-6) memastikan ada jarak antara teks dan amplop */}
      <p className={`
          text-[#8D4E3E] font-serif tracking-[0.2em] text-[10px] sm:text-xs uppercase
          z-40 transition-all duration-500
          mb-6 sm:mb-8
          ${isFlapOpen ? 'opacity-0 -translate-y-4' : 'opacity-100 animate-pulse'}
      `}>
        Ketuk amplop untuk membuka
      </p>

      {/* --- WRAPPER AMPLOP SCALING --- */}
      <div className={`
        relative 
        transform transition-transform duration-500 ease-out
        scale-[0.65] sm:scale-[0.8] md:scale-100 2xl:scale-110
        ${isExpanded ? 'z-50' : ''}
      `}>

        {/* --- BODY AMPLOP --- */}
        <div 
          className={`relative w-[320px] h-[220px] transition-all duration-700 ease-in-out ${isExpanded ? '' : 'cursor-pointer hover:scale-105'}`}
          onClick={handleOpenEnvelope}
        >
          <div className="absolute inset-0 bg-[#7A3E2E] rounded-md shadow-2xl"></div>

          {/* ============================================================ */}
          {/* KERTAS SURAT                                                 */}
          {/* ============================================================ */}
          <div className={`
            bg-[#FFFBF7] shadow-2xl text-[#2D2420] flex flex-col items-center
            transition-all duration-[1000ms] cubic-bezier(0.25, 0.8, 0.25, 1)
            
            ${isExpanded ? 
              /* EXPANDED MODE */
              'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] h-[90vh] z-[999] rounded-2xl overflow-hidden cursor-default border border-white/50 scale-100' : 
              
              /* ENVELOPE MODE */
              `absolute left-1/2 -translate-x-1/2 w-[90%] h-[88%] rounded-sm p-4 cursor-default
               ${isLetterVisible ? '-translate-y-[130px] sm:-translate-y-[150px] z-50' : 'bottom-2 translate-y-0 z-10'}
              `
            }
          `}>
            
            {/* Tombol Close */}
            <button 
               onClick={handleClose}
               className={`absolute top-4 right-4 z-[110] text-[#8D4E3E] bg-white/50 hover:bg-[#8D4E3E] hover:text-white p-2 rounded-full transition-all duration-500 shadow-sm ${isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            >
              <X size={24} />
            </button>

            {/* AREA SCROLLING */}
            <div className={`w-full h-full overflow-y-auto scrollbar-hide ${isExpanded ? 'p-0' : 'p-2 flex flex-col justify-between overflow-hidden'}`}>
               
               {/* BORDER FRAME */}
               <div className={`border-[3px] border-double border-[#8D4E3E]/30 pointer-events-none transition-all duration-1000 ${isExpanded ? 'w-full min-h-full rounded-none p-4 sm:p-8 pointer-events-auto' : 'absolute inset-2 border-[2px]'}`}>
                  
                  {/* Header Kecil */}
                  <div className={`flex flex-col items-center text-center transition-all duration-500 ${isExpanded ? 'hidden' : 'block mt-2'}`}>
                      <p className="text-[10px] sm:text-xs text-[#8D4E3E] tracking-[0.3em] uppercase font-serif mb-2">Undangan Resmi</p>
                      <h1 className="font-serif font-bold text-[#6D3428] leading-none text-xl sm:text-3xl">Buka Puasa</h1>
                      <p className="text-[#8D4E3E] font-serif text-[10px] sm:text-sm italic">Ramadan 1447 H</p>
                  </div>

                  {/* Tombol Buka */}
                  <div className={`text-center space-y-2 mt-auto mb-4 transition-all duration-300 pointer-events-auto ${isExpanded ? 'hidden' : 'block'}`}>
                      <div className="bg-[#8D4E3E]/5 px-4 py-1 inline-block rounded-sm mb-2">
                         <p className="font-bold text-[#2D2420] text-[10px] sm:text-sm">Teman & Sahabat</p>
                      </div>
                      <button 
                        onClick={(e) => {
                           e.stopPropagation();
                           handleExpandLetter();
                        }}
                        className={`relative z-[60] bg-[#8D4E3E] text-white text-[10px] font-bold py-2 px-6 rounded-full shadow-md hover:bg-[#C06C53] cursor-pointer transition-all active:scale-95
                          ${isLetterVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
                        `}
                      >
                        BUKA DETAIL
                      </button>
                  </div>

                  {/* KONTEN UTAMA */}
                  <FullInvitationContent isVisible={isExpanded} />

               </div>
            </div>
          </div>

          {/* ELEMEN AMPLOP VISUAL */}
          <div className="absolute top-0 left-0 w-0 h-0 border-l-[160px] border-l-[#9E5A4A] border-t-[110px] border-t-transparent border-b-[110px] border-b-transparent rounded-l-md z-20 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-0 h-0 border-r-[160px] border-r-[#9E5A4A] border-t-[110px] border-t-transparent border-b-[110px] border-b-transparent rounded-r-md z-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-full h-0 border-b-[120px] border-b-[#8D4E3E] border-l-[160px] border-l-transparent border-r-[160px] border-r-transparent rounded-b-md z-30 pointer-events-none shadow-md"></div>
          <div className={`absolute top-0 left-0 w-full h-0 border-t-[130px] border-t-[#A05242] border-l-[160px] border-l-transparent border-r-[160px] border-r-transparent origin-top transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${isFlapOpen ? 'rotate-x-180 z-0' : 'z-40'}`}>
             {!isFlapOpen && <div className="absolute -top-[130px] -left-[160px] w-full h-full bg-black/10 clip-path-triangle pointer-events-none"></div>}
          </div>
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#D4AF37] rounded-full shadow-lg border-[3px] border-[#B8860B]/40 flex items-center justify-center z-50 transition-all duration-500 ${isFlapOpen ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}>
             <div className="text-[#8D4E3E] font-serif font-bold text-lg italic">R</div>
          </div>
        </div>
      </div>

      <style>{`
        .rotate-x-180 { transform: rotateX(180deg); }
        .clip-path-triangle { clip-path: polygon(50% 100%, 0 0, 100% 0); }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;