import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useToast } from '../hooks/use-toast';

const QuoteForm = ({ isOpen, onClose }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    product: '',
    quantity: '',
    message: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock submission - will be replaced with actual API call
    console.log('Form submitted:', formData);
    
    // Show success message
    toast({
      title: "Talebiniz alındı!",
      description: "Zeytinleriniz için en kısa sürede fiyat teklifi sunacağız.",
    });

    // Send to WhatsApp
    const message = encodeURIComponent(
      `Zeytin Satış Talebi:\n\nAd Soyad: ${formData.name}\nTelefon: ${formData.phone}\nE-posta: ${formData.email}\nZeytin Türü: ${formData.product}\nTahmini Miktar: ${formData.quantity} kg\nMesaj: ${formData.message}`
    );
    window.open(`https://wa.me/905308602304?text=${message}`, '_blank');

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      product: '',
      quantity: '',
      message: ''
    });
    
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gradient-to-br from-gray-900 to-black border-amber-900/30 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-400">
            Zeytin Satış Formu
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Zeytinlerinizi satmak için bilgilerinizi paylaşın, size fiyat teklifi sunalım.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-amber-100">Ad Soyad *</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="bg-gray-950 border-amber-900/30 text-white focus:border-amber-700"
              placeholder="Adınız Soyadınız"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-amber-100">Telefon *</Label>
            <Input
              id="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="bg-gray-950 border-amber-900/30 text-white focus:border-amber-700"
              placeholder="0530 xxx xx xx"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-amber-100">E-posta</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="bg-gray-950 border-amber-900/30 text-white focus:border-amber-700"
              placeholder="ornek@email.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="product" className="text-amber-100">Zeytin Türü *</Label>
            <Select value={formData.product} onValueChange={(value) => handleChange('product', value)} required>
              <SelectTrigger className="bg-gray-950 border-amber-900/30 text-white focus:border-amber-700">
                <SelectValue placeholder="Zeytin türünü seçin" />
              </SelectTrigger>
              <SelectContent className="bg-gray-950 border-amber-900/30 text-white">
                <SelectItem value="gemlik">Gemlik Baskı (Salamura Sofralık, 26-42)</SelectItem>
                <SelectItem value="yaglık">Yağlık Zeytin</SelectItem>
                <SelectItem value="both">Her İkisi</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity" className="text-amber-100">Tahmini Miktar (kg)</Label>
            <Input
              id="quantity"
              type="number"
              value={formData.quantity}
              onChange={(e) => handleChange('quantity', e.target.value)}
              className="bg-gray-950 border-amber-900/30 text-white focus:border-amber-700"
              placeholder="Örn: 500, 1000, 5000"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-amber-100">Mesajınız</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              className="bg-gray-950 border-amber-900/30 text-white focus:border-amber-700 min-h-24"
              placeholder="Ek bilgiler, sorularınız..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-black font-semibold"
            >
              Gönder
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-amber-900/30 text-amber-400 hover:bg-amber-900/20"
            >
              İptal
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default QuoteForm;