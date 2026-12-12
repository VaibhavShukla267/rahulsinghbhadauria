"use client"
import { useTranslation } from '@/contexts/TranslationContext';
import { PhoneCall, Mail, MapPin, Send } from 'lucide-react';
import React, { useState } from 'react';
import Container from '@/components/Container';
import siteConfig from '@/config/siteConfig';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function Page() {
  const { t, language } = useTranslation();
  const isEn = language === 'en';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const { name, email, phone, subject, message } = formData;
    if (!name || !email || !phone || !subject || !message) {
      setError(isEn ? 'All fields are required.' : 'सभी फ़ील्ड अनिवार्य हैं।');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(isEn ? 'Please enter a valid email address.' : 'कृपया सही ईमेल पता दर्ज करें।');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || (isEn ? 'Failed to send message.' : 'संदेश भेजने में विफलता।'));
        return;
      }

      setSuccess(
        isEn
          ? 'Your message has been received. We will contact you soon.'
          : 'आपका संदेश सफलतापूर्वक प्राप्त हो गया है। शीघ्र ही आपसे संपर्क किया जाएगा।'
      );
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setError(isEn ? 'An unexpected error occurred.' : 'एक अप्रत्याशित त्रुटि हुई।');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{isEn ? "Contact & Outreach" : "संपर्क एवं संवाद"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {t('contact.heading')}
          </h1>
          <p className="text-[#5E554A] text-sm mt-2 max-w-xl">
            {isEn
              ? "We are always available for your suggestions, questions, and support."
              : "आपके सुझाव, प्रश्न या समस्याओं के समाधान हेतु हम सदैव उपलब्ध हैं।"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FDFBF7] rounded-2xl p-3 shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10 h-[300px] overflow-hidden">
              <iframe
                className="w-full h-full rounded-xl border-0"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.4951539921597!2d80.93464607536766!3d26.846693076673464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be2a88b7fbd7b%3A0x5b0313d29ab377a2!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1710235768695!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location Map"
              ></iframe>
            </div>

            <div className="bg-[#FDFBF7] rounded-2xl p-6 shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10 space-y-4">
              <h2 className="text-xl text-[#641526] border-b border-[#1F1B16]/8 pb-2.5">
                {isEn ? "Office Contact" : "कार्यालय संपर्क"}
              </h2>
              <div className="space-y-3 text-sm text-[#5E554A]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C79A45] shrink-0 mt-1" strokeWidth={1.5} />
                  <span>{siteConfig.address || (isEn ? "Lucknow / Kanpur, Uttar Pradesh" : "लखनऊ / कानपुर, उत्तर प्रदेश")}</span>
                </div>
                <div className="flex items-center gap-3">
                  <PhoneCall className="w-4 h-4 text-[#C79A45] shrink-0" strokeWidth={1.5} />
                  <span>{siteConfig.contactPhone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C79A45] shrink-0" strokeWidth={1.5} />
                  <span className="break-all">{siteConfig.contactEmail}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FDFBF7] rounded-2xl p-6 sm:p-8 shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10">
            <h2 className="text-2xl text-[#641526] mb-6 border-b border-[#1F1B16]/8 pb-3">
              {isEn ? "Send a Message" : "संदेश भेजें"}
            </h2>

            {error && (
              <p className="mb-4 text-sm font-medium text-[#dc2626] bg-[#dc2626]/8 p-3 rounded-lg border border-[#dc2626]/20">
                {error}
              </p>
            )}
            {success && (
              <p className="mb-4 text-sm font-medium text-[#16a34a] bg-[#16a34a]/8 p-3 rounded-lg border border-[#16a34a]/20">
                {success}
              </p>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs font-medium text-[#5E554A]">{t('contact.name')} *</Label>
                  <Input
                    type="text"
                    name="name"
                    placeholder={isEn ? "Enter your name" : "अपना नाम दर्ज करें"}
                    className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs font-medium text-[#5E554A]">{t('contact.phone')} *</Label>
                  <Input
                    type="tel"
                    name="phone"
                    maxLength={10}
                    placeholder={isEn ? "10-digit mobile number" : "मोबाइल नंबर"}
                    className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-xs font-medium text-[#5E554A]">{t('contact.email')} *</Label>
                <Input
                  type="email"
                  name="email"
                  placeholder={isEn ? "Enter email address" : "ईमेल आईडी दर्ज करें"}
                  className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-[#5E554A]">{t('contact.subject')} *</Label>
                <Input
                  type="text"
                  name="subject"
                  placeholder={isEn ? "Enter subject" : "संदेश का विषय दर्ज करें"}
                  className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-[#5E554A]">{t('contact.message')} *</Label>
                <Textarea
                  name="message"
                  placeholder={isEn ? "Write your message here" : "अपना संदेश यहाँ विस्तार से लिखें"}
                  className="mt-1.5 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg h-28"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 bg-[#641526] hover:bg-[#3E0D18] text-[#FFFFFF] font-medium rounded-lg transition-colors duration-150 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#E4C77A]" strokeWidth={1.5} />
                <span>{isSubmitting ? (isEn ? 'Sending' : 'भेजा जा रहा है') : t('contact.submit')}</span>
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Page;
