import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const branches = [
    { name: 'BAHRAIN', image: 'https://flagcdn.com/w160/bh.png' },
    { name: 'UAE', image: 'https://flagcdn.com/w160/ae.png' },
    { name: 'QATAR', image: 'https://flagcdn.com/w160/qa.png' },
    { name: 'SAUDI ARABIA', image: 'https://flagcdn.com/w160/sa.png' },
    { name: 'OMAN', image: 'https://flagcdn.com/w160/om.png' },
  ];

  return (
    <footer className="bg-black border-t border-gold/10 pt-10 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Logo" className="h-12 w-12 object-contain rounded-full border border-gold/50" />
              <div>
                <h3 className="text-gold font-serif text-lg font-bold">GUANGZHOU QIANGSHI</h3>
                <p className="text-gold-light/60 text-[10px] tracking-widest uppercase">WHOLESALE EXPORT COMPANY</p>
              </div>
            </div>
            <div className="w-full h-[1px] bg-gradient-to-r from-gold/30 to-transparent" />
          </div>

          {/* CEO Details */}
          <div className="space-y-4">
            <div>
              <h4 className="text-gold-light font-bold text-base mb-0.5 uppercase tracking-wide">Mohammed SHABEER</h4>
              <div className="bg-gold text-black text-[8px] font-black px-2 py-0.5 inline-block rounded-sm tracking-[0.2em]">CEO</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 group">
                <div className="p-1.5 rounded-full border border-gold/10 group-hover:bg-gold/5 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-gold/80" />
                </div>
                <span className="text-gray-400 text-xs">+8618022457971</span>
              </div>
              <div className="flex items-center gap-2 group">
                <div className="p-1.5 rounded-full border border-gold/10 group-hover:bg-gold/5 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-gold/80" />
                </div>
                <span className="text-gray-400 text-xs">guangzhouchina053@gmail.com</span>
              </div>
              <div className="flex items-start gap-2 group">
                <div className="p-1.5 mt-0.5 rounded-full border border-gold/10 group-hover:bg-gold/5 transition-colors">
                  <MapPin className="w-3.5 h-3.5 text-gold/80" />
                </div>
                <span className="text-gray-400 text-xs leading-relaxed">
                  Store 112, No 29, Ziwei Road, Huadu<br />District, Guangzhou, China
                </span>
              </div>
            </div>
          </div>

          {/* Branches Section */}
          <div className="space-y-6">
            <div className="relative">
              <h4 className="text-gold font-serif text-2xl font-bold text-center italic tracking-widest">OUR BRANCHES</h4>
              <div className="mt-2 flex items-center justify-center gap-2">
                <div className="h-[1px] w-8 bg-gold/30 rounded-full" />
                <div className="w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_5px_#D4AF37]" />
                <div className="h-[1px] w-8 bg-gold/30 rounded-full" />
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              {branches.map((branch) => (
                <div key={branch.name} className="flex flex-col items-center gap-2 group">
                  <div className="relative w-12 h-12 rounded-full p-0.5 border border-gold/30 group-hover:border-gold/60 transition-all duration-500 overflow-hidden shadow-[0_0_10px_rgba(212,175,55,0.05)]">
                    <img 
                      src={branch.image} 
                      alt={branch.name} 
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <span className="text-[8px] text-gold/80 font-bold tracking-tight text-center leading-none">
                    {branch.name.split(' ').map((word, i) => (
                      <React.Fragment key={i}>{word}<br /></React.Fragment>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center">
          <p className="text-gray-600 text-xs tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Guangzhou Qiangshi Trading Co..Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
