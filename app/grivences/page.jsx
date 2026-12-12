"use client";
import React, { useState } from "react";
import { useTranslation } from "@/contexts/TranslationContext";
import Container from "@/components/Container";
import siteConfig from "@/config/siteConfig";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle2 } from "lucide-react";
import districts from "@/utils/data";

export default function SupportForm() {
  const { t, language } = useTranslation();
  const isEn = language === "en";
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedLoksabha, setSelectedLoksabha] = useState("");
  const [selectedVidansabha, setSelectedVidansabha] = useState("");
  const [areaType, setAreaType] = useState("");
  const [selectedBlock, setSelectedBlock] = useState("");
  const [selectedGramPanchayat, setSelectedGramPanchayat] = useState("");
  const [selectedWard, setSelectedWard] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [problem, setProblem] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateForm = () => {
    let newErrors = {};
    if (!name) newErrors.name = "नाम दर्ज करना अनिवार्य है";
    if (!phone) newErrors.phone = "फोन नंबर दर्ज करना अनिवार्य है";
    else if (!/^[0-9]{10}$/.test(phone))
      newErrors.phone = "वैध 10-अंकीय फोन नंबर दर्ज करें";
    if (!email) newErrors.email = "ईमेल दर्ज करना अनिवार्य है";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "वैध ईमेल पता दर्ज करें";
    if (!selectedDistrict) newErrors.district = "जिला चुनना अनिवार्य है";
    if (!selectedLoksabha) newErrors.loksabha = "लोकसभा चुनना अनिवार्य है";
    if (!selectedVidansabha) newErrors.vidansabha = "विधानसभा चुनना अनिवार्य है";
    if (!areaType) newErrors.areaType = "क्षेत्र का प्रकार चुनना अनिवार्य है";
    if (areaType === "rural") {
      if (!selectedBlock) newErrors.block = "ब्लॉक अनिवार्य है";
      if (!selectedGramPanchayat)
        newErrors.gramPanchayat = "ग्राम पंचायत अनिवार्य है";
    } else if (areaType === "urban") {
      if (!selectedWard) newErrors.ward = "वार्ड अनिवार्य है";
    }
    if (!problem) newErrors.problem = "समस्या का विवरण अनिवार्य है";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDistrictChange = (district) => {
    setSelectedDistrict(district);
    setSelectedLoksabha("");
    setSelectedVidansabha("");
    setAreaType("");
    setSelectedBlock("");
    setSelectedGramPanchayat("");
    setSelectedWard("");
  };

  const handleAreaTypeChange = (type) => {
    setAreaType(type);
    setSelectedBlock("");
    setSelectedGramPanchayat("");
    setSelectedWard("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedVidansabha === siteConfig.specialConstituency) {
      setAreaType("urban");
    }
    if (!validateForm()) return;
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const formattedProblem = `सेवा में,\nमाननीय अध्यक्ष जी,\nराहुल सिंह भदौरिया\n\nविषय: ${problem}`;
      const formData = {
        name,
        phone,
        email,
        district: selectedDistrict,
        loksabha: selectedLoksabha,
        vidansabha: selectedVidansabha,
        areaType: selectedVidansabha === siteConfig.specialConstituency ? "urban" : areaType,
        ...(areaType === "rural"
          ? {
              block: selectedBlock,
              gramPanchayat: selectedGramPanchayat,
            }
          : {
              ward: selectedWard,
            }),
        problem: formattedProblem,
        submittedAt: new Date().toISOString(),
      };

      const response = await fetch("/api/submit/supportForm", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      await response.json();
      setSubmitStatus("success");

      setName("");
      setPhone("");
      setEmail("");
      setSelectedDistrict("");
      setSelectedLoksabha("");
      setSelectedVidansabha("");
      setAreaType("");
      setSelectedBlock("");
      setSelectedGramPanchayat("");
      setSelectedWard("");
      setProblem("");
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const showUrbanOption =
    selectedDistrict &&
    districts[selectedDistrict]?.nagar_nikay?.ward?.length > 0;

  return (
    <div className="py-12 sm:py-16">
      <Container>
        {/* Page Header */}
        <div className="max-w-4xl mx-auto mb-8 border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{t("support.Heading2") || "सहायता एवं शिकायत"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl text-[#1F1B16] leading-tight">
            {t("support.Heading")}
          </h1>
          <p className="text-sm text-[#5E554A] mt-2">
            {isEn
              ? "Submit your grievance, complaint, or support request directly."
              : "जनसमस्या, शिकायत या सहयोग हेतु अपना पत्र सीधे दर्ज करें।"}
          </p>
        </div>

        {/* Form Container */}
        <div className="w-full max-w-4xl mx-auto bg-[#FDFBF7] rounded-2xl shadow-[0_1px_2px_rgba(31,27,22,0.05)] border border-[#1F1B16]/10 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-8">

            {/* Section 1: Contact Details */}
            <div className="space-y-4">
              <h2 className="text-xl text-[#641526] border-b border-[#1F1B16]/8 pb-2.5">
                {isEn ? "Applicant Contact Details" : "आवेदक का संपर्क विवरण"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-xs font-medium text-[#5E554A]">{t("support.name")} *</Label>
                  <Input
                    placeholder={isEn ? "Enter your name" : "अपना नाम दर्ज करें"}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
                  />
                  {errors.name && <p className="text-xs text-[#dc2626] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <Label className="text-xs font-medium text-[#5E554A]">{t("support.phoneNumber")} *</Label>
                  <Input
                    placeholder={isEn ? "10-digit phone number" : "10-अंकीय फोन नंबर"}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
                    type="tel"
                    maxLength={10}
                  />
                  {errors.phone && <p className="text-xs text-[#dc2626] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <Label className="text-xs font-medium text-[#5E554A]">{t("support.email")} *</Label>
                  <Input
                    placeholder={isEn ? "Enter email address" : "ईमेल आईडी दर्ज करें"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg"
                    type="email"
                  />
                  {errors.email && <p className="text-xs text-[#dc2626] mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Section 2: Location Hierarchy */}
            <div className="space-y-4">
              <h2 className="text-xl text-[#641526] border-b border-[#1F1B16]/8 pb-2.5">
                {isEn ? "Regional Details" : "क्षेत्रीय विवरण"}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-xs font-medium text-[#5E554A]">{t("support.District")} *</Label>
                  <Select onValueChange={handleDistrictChange} value={selectedDistrict}>
                    <SelectTrigger className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 rounded-lg">
                      <SelectValue placeholder="जिला चुनें" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(districts).map((d) => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.district && <p className="text-xs text-[#dc2626] mt-1">{errors.district}</p>}
                </div>

                {selectedDistrict && (
                  <div>
                    <Label className="text-xs font-medium text-[#5E554A]">{t("support.SLS")} *</Label>
                    <Select onValueChange={setSelectedLoksabha} value={selectedLoksabha}>
                      <SelectTrigger className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 rounded-lg">
                        <SelectValue placeholder="लोकसभा चुनें" />
                      </SelectTrigger>
                      <SelectContent>
                        {districts[selectedDistrict]?.loksabha?.map((ls) => (
                          <SelectItem key={ls} value={ls}>{ls}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.loksabha && <p className="text-xs text-[#dc2626] mt-1">{errors.loksabha}</p>}
                  </div>
                )}

                {selectedLoksabha && districts[selectedDistrict]?.vidansabha?.[selectedLoksabha] && (
                  <div>
                    <Label className="text-xs font-medium text-[#5E554A]">{t("support.SVS")} *</Label>
                    <Select onValueChange={setSelectedVidansabha} value={selectedVidansabha}>
                      <SelectTrigger className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 rounded-lg">
                        <SelectValue placeholder="विधानसभा चुनें" />
                      </SelectTrigger>
                      <SelectContent>
                        {districts[selectedDistrict]?.vidansabha?.[selectedLoksabha]?.map((vs) => (
                          <SelectItem key={vs} value={vs}>{vs}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.vidansabha && <p className="text-xs text-[#dc2626] mt-1">{errors.vidansabha}</p>}
                  </div>
                )}
              </div>

              {selectedDistrict && selectedVidansabha !== siteConfig.specialConstituency && (
                <div>
                  <Label className="text-xs font-medium text-[#5E554A] mb-2 block">क्षेत्र प्रकार चुनें *</Label>
                  <RadioGroup value={areaType} onValueChange={handleAreaTypeChange} className="flex gap-4 mt-1">
                    <div className="flex items-center space-x-2 bg-[#EFE9DF]/60 px-3.5 py-2 rounded-lg border border-[#1F1B16]/10">
                      <RadioGroupItem value="rural" id="r_griv" />
                      <Label htmlFor="r_griv" className="text-sm font-normal cursor-pointer">ग्रामीण</Label>
                    </div>
                    {showUrbanOption && (
                      <div className="flex items-center space-x-2 bg-[#EFE9DF]/60 px-3.5 py-2 rounded-lg border border-[#1F1B16]/10">
                        <RadioGroupItem value="urban" id="u_griv" />
                        <Label htmlFor="u_griv" className="text-sm font-normal cursor-pointer">शहरी</Label>
                      </div>
                    )}
                  </RadioGroup>
                  {errors.areaType && <p className="text-xs text-[#dc2626] mt-1">{errors.areaType}</p>}
                </div>
              )}

              {areaType === "rural" && selectedDistrict && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs font-medium text-[#5E554A]">ब्लॉक चुनें *</Label>
                    <Select onValueChange={setSelectedBlock} value={selectedBlock}>
                      <SelectTrigger className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 rounded-lg">
                        <SelectValue placeholder="ब्लॉक चुनें" />
                      </SelectTrigger>
                      <SelectContent>
                        {districts[selectedDistrict]?.blocks?.map((b) => (
                          <SelectItem key={b} value={b}>{b}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.block && <p className="text-xs text-[#dc2626] mt-1">{errors.block}</p>}
                  </div>

                  {selectedBlock && (
                    <div>
                      <Label className="text-xs font-medium text-[#5E554A]">ग्राम पंचायत चुनें *</Label>
                      <Select onValueChange={setSelectedGramPanchayat} value={selectedGramPanchayat}>
                        <SelectTrigger className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 rounded-lg">
                          <SelectValue placeholder="ग्राम पंचायत चुनें" />
                        </SelectTrigger>
                        <SelectContent>
                          {districts[selectedDistrict]?.grampanchayat?.[selectedBlock]?.map((gp) => (
                            <SelectItem key={gp} value={gp}>{gp}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.gramPanchayat && <p className="text-xs text-[#dc2626] mt-1">{errors.gramPanchayat}</p>}
                    </div>
                  )}
                </div>
              )}

              {selectedVidansabha === siteConfig.specialConstituency && (
                <div>
                  <Label className="text-xs font-medium text-[#5E554A]">वार्ड चुनें *</Label>
                  <Select onValueChange={setSelectedWard} value={selectedWard}>
                    <SelectTrigger className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 rounded-lg">
                      <SelectValue placeholder="वार्ड चुनें" />
                    </SelectTrigger>
                    <SelectContent>
                      {siteConfig.specialWards.map((w) => (
                        <SelectItem key={w} value={w}>{w}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.ward && <p className="text-xs text-[#dc2626] mt-1">{errors.ward}</p>}
                </div>
              )}

              {areaType === "urban" && selectedDistrict && selectedVidansabha !== siteConfig.specialConstituency && (
                <div>
                  <Label className="text-xs font-medium text-[#5E554A]">वार्ड चुनें *</Label>
                  <Select onValueChange={setSelectedWard} value={selectedWard}>
                    <SelectTrigger className="mt-1.5 h-10 bg-[#FFFFFF] border-[#1F1B16]/15 rounded-lg">
                      <SelectValue placeholder="वार्ड चुनें" />
                    </SelectTrigger>
                    <SelectContent>
                      {districts[selectedDistrict]?.nagar_nikay?.ward?.map((w) => (
                        <SelectItem key={w} value={w}>{w}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.ward && <p className="text-xs text-[#dc2626] mt-1">{errors.ward}</p>}
                </div>
              )}
            </div>

            {/* Section 3: Grievance Problem Details */}
            <div className="space-y-4">
              <h2 className="text-xl text-[#641526] border-b border-[#1F1B16]/8 pb-2.5">
                {isEn ? "Grievance Details" : "समस्या या शिकायत का विवरण"}
              </h2>
              <div>
                <Label className="text-xs font-medium text-[#5E554A]">{t("support.WP")} *</Label>
                <Textarea
                  placeholder={isEn ? "Describe your issue clearly" : "अपनी समस्या का पूरा विवरण स्पष्ट शब्दों में लिखें"}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  className="mt-1.5 bg-[#FFFFFF] border-[#1F1B16]/15 focus-visible:border-[#641526] rounded-lg h-32"
                />
                {errors.problem && <p className="text-xs text-[#dc2626] mt-1">{errors.problem}</p>}
              </div>
            </div>

            {submitStatus === "success" && (
              <div className="p-4 bg-[#16a34a]/8 border border-[#16a34a]/20 text-[#16a34a] rounded-lg text-sm font-medium flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                <span>
                  {isEn
                    ? "Your grievance has been submitted successfully. Action will be taken soon."
                    : "आपकी समस्या सफलतापूर्वक दर्ज कर ली गई है। शीघ्र कार्यवाही की जाएगी।"}
                </span>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="p-4 bg-[#dc2626]/8 border border-[#dc2626]/20 text-[#dc2626] rounded-lg text-sm font-medium">
                {isEn ? "Something went wrong. Please try again." : "कुछ गलत हो गया। कृपया पुनः प्रयास करें।"}
              </div>
            )}

            <div className="pt-4 flex justify-end border-t border-[#1F1B16]/8">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto h-11 bg-[#641526] hover:bg-[#3E0D18] text-[#FFFFFF] px-8 text-sm font-medium rounded-lg transition-colors duration-150 active:scale-[0.98] cursor-pointer"
              >
                {isSubmitting ? t("supportForm.submitting") : t("supportForm.submit")}
              </Button>
            </div>

          </form>
        </div>
      </Container>
    </div>
  );
}
