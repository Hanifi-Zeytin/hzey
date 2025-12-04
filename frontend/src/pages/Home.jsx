import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Award, Leaf, ShieldCheck, Sprout, Star, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { purchaseTypes, features, testimonials, contactInfo, companyInfo } from '../mock';
import QuoteForm from '../components/QuoteForm';
import Footer from '../components/Footer';

const iconMap = {
  award: Award,
  leaf: Leaf,
  'shield-check': ShieldCheck,
  sprout: Sprout
};

const Home = () => {
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false);

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Merhaba, Olivano ürünleri hakkında bilgi almak istiyorum.');
    window.open(`https://wa.me/905308602304?text=${message}`, '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+905308602304';
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-amber-900/30">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://customer-assets.emergentagent.com/job_fb7ca77f-15aa-4810-83e6-7c5d42cc2af7/artifacts/78wzd61k_WhatsApp%20Image%202025-10-06%20at%2022.26.04.jpeg" 
              alt="Olivano Logo" 
              className="h-16 w-auto"
            />
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#products" className="text-amber-100 hover:text-amber-400 transition-colors text-sm font-medium">Alım Detayları</a>
            <a href="#about" className="text-amber-100 hover:text-amber-400 transition-colors text-sm font-medium">Hakkımızda</a>
            <a href="#contact" className="text-amber-100 hover:text-amber-400 transition-colors text-sm font-medium">İletişim</a>
            <Button 
              onClick={() => setIsQuoteFormOpen(true)}
              className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-black font-semibold shadow-lg shadow-amber-900/30"
            >
              Teklif Al
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/20 to-black"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M30 20c5 0 8 3 8 8s-3 8-8 8-8-3-8-8 3-8 8-8z" fill="%23234d20" fill-opacity="0.1"/%3E%3C/svg%3E')`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-900/30 text-amber-400 border-amber-700 hover:bg-amber-900/40 px-4 py-1.5">
              Toplu Zeytin Alımı - Bursa
            </Badge>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
              {companyInfo.name}
            </h1>
            <p className="text-2xl text-amber-100/90 mb-6 font-light">
              {companyInfo.tagline}
            </p>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-3xl mx-auto">
              {companyInfo.description}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                onClick={() => setIsQuoteFormOpen(true)}
                size="lg"
                className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-black font-semibold text-lg px-10 py-6 shadow-lg shadow-amber-900/40"
              >
                Ön Teklif Al
              </Button>
              <Button 
                onClick={handleWhatsApp}
                size="lg"
                variant="outline"
                className="border-2 border-amber-700 text-amber-400 hover:bg-amber-900/20 px-10 py-6"
              >
                WhatsApp ile İletişim
              </Button>
              <Button 
                onClick={handleCall}
                size="lg"
                variant="outline"
                className="border-2 border-emerald-700 text-emerald-400 hover:bg-emerald-900/20 px-10 py-6"
              >
                Hemen Ara
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(feature => {
              const Icon = iconMap[feature.icon];
              return (
                <Card key={feature.id} className="bg-gradient-to-br from-gray-900 to-gray-950 border-amber-900/30 hover:border-amber-700/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-900/20">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-emerald-600/20 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-amber-400" />
                    </div>
                    <CardTitle className="text-amber-100">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Purchase Info */}
      <section id="products" className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400">
              Alım Detayları
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              26-42 kalibre aralığında Gemlik baskı zeytinlerinizi toplu olarak alıyoruz
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {purchaseTypes.map(purchaseType => (
              <Card key={purchaseType.id} className="bg-gradient-to-br from-gray-900 to-black border-amber-900/30 hover:border-amber-700/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-900/20">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-3xl text-amber-100 mb-2">{purchaseType.name}</CardTitle>
                      <CardDescription className="text-amber-400/70 text-lg">{purchaseType.subtitle}</CardDescription>
                    </div>
                    {purchaseType.caliber && (
                      <Badge className="bg-emerald-900/40 text-emerald-400 border-emerald-700 text-base px-4 py-1">
                        Kalibre {purchaseType.caliber}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-8 leading-relaxed text-lg">{purchaseType.description}</p>
                  <div className="space-y-3 mb-8">
                    {purchaseType.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-base text-gray-300">
                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button 
                      onClick={() => setIsQuoteFormOpen(true)}
                      className="flex-1 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-black font-semibold text-lg py-6"
                    >
                      Ön Teklif Al
                    </Button>
                    <Button 
                      onClick={handleWhatsApp}
                      variant="outline"
                      className="flex-1 border-2 border-amber-700 text-amber-400 hover:bg-amber-900/20 text-lg py-6"
                    >
                      WhatsApp
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400">
                Hakkımızda
              </h2>
              <p className="text-gray-400 mb-6 leading-relaxed text-lg">
                2015 yılından bu yana Bursa ve çevre bölgelerde güvenilir zeytin alımı yapıyoruz. Zeytinlerinizi yerinde değerlendiriyor, adil fiyatla ve nakit ödemeyle alıyoruz.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                26-42 kalibre aralığında Gemlik baskı zeytinlerinizi toplu olarak satın alıyoruz. Yerinde kalite kontrolü, tartım ve nakliye organizasyonu ile üreticinin yanındayız.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-gradient-to-br from-amber-900/20 to-emerald-900/20 p-6 rounded-lg border border-amber-900/30 text-center">
                <div className="text-4xl font-bold text-amber-400 mb-2">{companyInfo.since}</div>
                <div className="text-gray-400">Kuruluş Yılı</div>
              </div>
              <div className="bg-gradient-to-br from-amber-900/20 to-emerald-900/20 p-6 rounded-lg border border-amber-900/30 text-center">
                <div className="text-4xl font-bold text-amber-400 mb-2">26-42</div>
                <div className="text-gray-400">Kalibre Aralığı</div>
              </div>
              <div className="bg-gradient-to-br from-amber-900/20 to-emerald-900/20 p-6 rounded-lg border border-amber-900/30 text-center">
                <div className="text-4xl font-bold text-amber-400 mb-2">Bursa</div>
                <div className="text-gray-400">Hizmet Bölgesi</div>
              </div>
            </div>
            <div className="text-center">
              <Button 
                onClick={() => setIsQuoteFormOpen(true)}
                size="lg"
                className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-black font-semibold px-12 py-6 text-lg"
              >
                Zeytinlerinizi Değerlendirelim
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400">
              Müşterilerimiz Ne Diyor?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map(testimonial => (
              <Card key={testimonial.id} className="bg-gradient-to-br from-gray-900 to-black border-amber-900/30">
                <CardHeader>
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <CardTitle className="text-lg text-amber-100">{testimonial.name}</CardTitle>
                  <CardDescription className="text-amber-400/70">{testimonial.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400">
              Bizimle İletişime Geçin
            </h2>
            <p className="text-gray-400 text-lg">Sorularınız için bize ulaşın, size yardımcı olmaktan mutluluk duyarız</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="bg-gradient-to-br from-gray-900 to-black border-amber-900/30 hover:border-amber-700/50 transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-emerald-600/20 flex items-center justify-center mb-3">
                  <Phone className="w-6 h-6 text-amber-400" />
                </div>
                <CardTitle className="text-amber-100">Telefon</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">{contactInfo.phone}</p>
                <Button 
                  onClick={handleCall}
                  variant="link" 
                  className="text-amber-400 hover:text-amber-300 p-0 h-auto mt-2"
                >
                  Hemen Ara
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-900 to-black border-amber-900/30 hover:border-amber-700/50 transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-emerald-600/20 flex items-center justify-center mb-3">
                  <Mail className="w-6 h-6 text-amber-400" />
                </div>
                <CardTitle className="text-amber-100">E-posta</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 break-all">{contactInfo.email}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-900 to-black border-amber-900/30 hover:border-amber-700/50 transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-emerald-600/20 flex items-center justify-center mb-3">
                  <MapPin className="w-6 h-6 text-amber-400" />
                </div>
                <CardTitle className="text-amber-100">Adres</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">{contactInfo.address}</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-900 to-black border-amber-900/30 hover:border-amber-700/50 transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-emerald-600/20 flex items-center justify-center mb-3">
                  <Clock className="w-6 h-6 text-amber-400" />
                </div>
                <CardTitle className="text-amber-100">Çalışma Saatleri</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 text-sm">{contactInfo.workingHours}</p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Button 
              onClick={handleWhatsApp}
              size="lg"
              className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-semibold text-lg px-8"
            >
              WhatsApp ile İletişime Geç
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/20 via-emerald-900/20 to-amber-900/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400">
              Zeytinlerinizi Değerlendirin
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Gemlik baskı zeytinleriniz için en iyi fiyat teklifini almak ve yerinde değerlendirme için hemen bizimle iletişime geçin.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button 
                onClick={() => setIsQuoteFormOpen(true)}
                size="lg"
                className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-black font-semibold text-lg px-12"
              >
                Ön Teklif Alın
              </Button>
              <Button 
                onClick={handleCall}
                size="lg"
                variant="outline"
                className="border-2 border-emerald-700 text-emerald-400 hover:bg-emerald-900/20 text-lg px-12"
              >
                0530 860 23 04
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Quote Form Modal */}
      <QuoteForm 
        isOpen={isQuoteFormOpen} 
        onClose={() => setIsQuoteFormOpen(false)} 
      />
    </div>
  );
};

export default Home;