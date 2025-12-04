import React from 'react';
import { Separator } from './ui/separator';
import { companyInfo } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-amber-900/30 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_fb7ca77f-15aa-4810-83e6-7c5d42cc2af7/artifacts/78wzd61k_WhatsApp%20Image%202025-10-06%20at%2022.26.04.jpeg" 
                alt="Olivano Logo" 
                className="h-10 w-auto"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Bursa'dan Ege'nin en kaliteli zeytinleri ve patentli formülümüzle ürettiğimiz zeytin yağı.
            </p>
          </div>

          <div>
            <h3 className="text-amber-100 font-semibold mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#products" className="hover:text-amber-400 transition-colors">Ürünler</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">Hakkımızda</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-400 transition-colors">İletişim</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-amber-100 font-semibold mb-4">Ürünlerimiz</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Gemlik Baskı Zeytin (26-42 Kalibre)</li>
              <li>Natürel Sızma Zeytin Yağı</li>
              <li>Olivano Patentli Formül</li>
              <li>Premium Kalite</li>
            </ul>
          </div>
        </div>

        <Separator className="bg-amber-900/30 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>
            © {currentYear} {companyInfo.name}. Tüm hakları saklıdır.
          </p>
          <p className="text-xs">
            {companyInfo.since} yılından beri premium zeytin ve zeytin yağı - Bursa
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;