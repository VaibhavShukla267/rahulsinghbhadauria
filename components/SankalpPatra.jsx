"use client"
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';

export default function SankalpPatra() {
  const { language } = useTranslation();
  const isEn = language === 'en';

  const sections = isEn
    ? [
        {
          title: "1. Protection of Constitution & Civil Rights",
          points: [
            "Remain committed to protecting the rights and duties enshrined in the Indian Constitution.",
            "Continuously work to strengthen democracy, social justice, and equal opportunity.",
            "Raise awareness among citizens regarding their constitutional rights and welfare schemes.",
            "Speak up against corruption, caste-based division, and any form of injustice."
          ]
        },
        {
          title: "2. Women's Rights & Safety",
          points: [
            "Advocate for stronger systems ensuring the safety, dignity, and rights of women.",
            "Work at the grassroots level against dowry, domestic violence, and social evils.",
            "Support quality education and financial self-reliance initiatives for girls.",
            "Provide guidance and encouragement for women entrepreneurship and self-employment."
          ]
        },
        {
          title: "3. Respect & Care for Senior Citizens",
          points: [
            "Ensure senior citizens receive full benefits of pensions, healthcare, and government welfare schemes.",
            "Work toward improving elder-care facilities and accessible medical services.",
            "Promote respect for elders and draw on their experience in community building."
          ]
        },
        {
          title: "4. Youth Rights & Empowerment",
          points: [
            "Push for transparent policies that create meaningful employment opportunities for youth.",
            "Increase youth participation in education, sports, digital literacy, and technical skills.",
            "Lead awareness drives against substance abuse and guide youth toward constructive paths.",
            "Support young founders in startups, innovation, and self-employment."
          ]
        },
        {
          title: "5. Social Justice & Equality",
          points: [
            "Connect economically weaker and underprivileged families with public welfare programs.",
            "Work toward a harmonious society free from caste and class discrimination.",
            "Stand available to assist every citizen in need without discrimination."
          ]
        },
        {
          title: "6. Employment & Skill Development",
          points: [
            "Strive to expand local employment opportunities across public and private sectors.",
            "Promote local vocational training centers for youth and women.",
            "Advocate for fair wages and rights for workers and laborers.",
            "Demand fairness and timely recruitment in competitive examinations."
          ]
        },
        {
          title: "7. Infrastructure & Civic Amenities",
          points: [
            "Work toward well-built, pothole-free roads in both urban and rural areas.",
            "Push for improved road safety, street lighting, and traffic management.",
            "Strengthen regional bridges, drainage, and public transport services."
          ]
        },
        {
          title: "8. Clean Drinking Water & Environment",
          points: [
            "Work to ensure clean and safe drinking water reaches every household.",
            "Lead community drives to restore local ponds, lakes, and water bodies.",
            "Promote rainwater harvesting and large-scale tree plantation."
          ]
        },
        {
          title: "9. Quality Education & Healthcare",
          points: [
            "Work to equip government schools and primary health centers with modern resources.",
            "Support scholarships and aid for deserving students from modest backgrounds.",
            "Continuously address irregularities in education and public healthcare."
          ]
        }
      ]
    : [
        {
          title: "1. संविधान एवं नागरिक अधिकारों की रक्षा",
          points: [
            "भारतीय संविधान द्वारा प्रदत्त अधिकारों और कर्तव्यों की रक्षा हेतु सदैव संघर्षरत रहूँगा।",
            "लोकतंत्र, सामाजिक न्याय और निष्पक्ष समानता को सुदृढ़ करने का निरंतर प्रयास करूँगा।",
            "संवैधानिक अधिकारों एवं कल्याणकारी नीतियों के प्रति प्रत्येक नागरिक को जागरूक करूँगा।",
            "भ्रष्टाचार, जातिवादी वैमनस्य और किसी भी प्रकार के अन्याय के विरुद्ध अपनी आवाज बुलंद रखूँगा।"
          ]
        },
        {
          title: "2. महिलाओं के अधिकार एवं सुरक्षा",
          points: [
            "महिलाओं की सुरक्षा, सम्मान और अधिकारों की सुरक्षा हेतु प्रभावी तंत्र बनाने की मांग उठाऊँगा।",
            "दहेज प्रथा, घरेलू हिंसा और सामाजिक कुरीतियों के उन्मूलन हेतु जमीनी स्तर पर कार्य करूँगा।",
            "बालिकाओं की गुणवत्तापूर्ण शिक्षा और वित्तीय आत्मनिर्भरता की योजनाओं के लिए कार्य करूँगा।",
            "महिला उद्यमिता एवं स्वरोजगार को बढ़ावा देने के लिए मार्गदर्शन और सहयोग प्रदान करूँगा।"
          ]
        },
        {
          title: "3. बुजुर्गों के लिए सम्मान और सुविधाएं",
          points: [
            "वरिष्ठ नागरिकों को पेंशन, स्वास्थ्य देखभाल एवं सरकारी योजनाओं का शत-प्रतिशत लाभ दिलाऊँगा।",
            "वृद्धाश्रमों की व्यवस्था सुधारने तथा बुजुर्गों के लिए बेहतर चिकित्सा सेवाएं सुनिश्चित करवाऊँगा।",
            "समाज में वरिष्ठजनों के अनुभवों का सम्मान करने और मार्गदर्शन लेने हेतु निरंतर प्रयास करूँगा।"
          ]
        },
        {
          title: "4. युवाओं के अधिकार एवं सशक्तिकरण",
          points: [
            "युवाओं के लिए रोजगार के नए अवसर सृजित करने हेतु पारदर्शी नीतियों को लागू करने की मांग करूँगा।",
            "शिक्षा, खेलकूद, डिजिटल साक्षरता और तकनीकी कौशल में युवाओं की भागीदारी बढ़ाऊँगा।",
            "नशा मुक्ति अभियानों का संचालन कर युवाओं को सकारात्मक दिशा में प्रेरित करूँगा।",
            "स्टार्टअप, इनोवेशन एवं स्वरोजगार स्थापित करने वाले युवाओं को पूर्ण मार्गदर्शन प्रदान करूँगा।"
          ]
        },
        {
          title: "5. सामाजिक न्याय एवं समानता",
          points: [
            "आर्थिक रूप से कमजोर एवं वंचित परिवारों को सरकारी जनकल्याणकारी योजनाओं से जोड़ूँगा।",
            "जातिवादी और वर्गगत भेदभाव से मुक्त सौहार्दपूर्ण समाज के निर्माण हेतु कार्य करूँगा।",
            "बिना किसी भेदभाव के समाज के हर जरूरतमंद व्यक्ति की मदद हेतु सदैव उपलब्ध रहूँगा।"
          ]
        },
        {
          title: "6. रोजगार और कौशल विकास",
          points: [
            "क्षेत्र में सरकारी एवं निजी क्षेत्रों के माध्यम से नए रोजगार के अवसर बनाने हेतु प्रयासरत रहूँगा।",
            "युवाओं और महिलाओं के कौशल विकास हेतु स्थानीय स्तर पर वोकेशनल ट्रेनिंग सेंटर शुरू करवाऊँगा।",
            "मजदूरों एवं श्रमिकों को उनके अधिकारों एवं न्यायसंगत मानदेय दिलाने हेतु संघर्ष करूँगा।",
            "प्रतियोगी परीक्षाओं की निष्पक्षता एवं समयबद्ध भर्ती प्रक्रिया हेतु शासन से मांग उठाऊँगा।"
          ]
        },
        {
          title: "7. इंफ्रास्ट्रक्चर एवं जनसुविधाएं",
          points: [
            "शहरी एवं ग्रामीण क्षेत्रों में गुणवत्तापूर्ण, गड्ढा मुक्त सड़कों के निर्माण हेतु कार्य करूँगा।",
            "सड़क सुरक्षा, स्ट्रीट लाइट एवं यातायात व्यवस्था के सुधार हेतु कड़े कदम उठवाऊँगा।",
            "क्षेत्रीय पुलों, जल निकासी और सार्वजनिक परिवहन सेवाओं को सुदृढ़ बनाने हेतु प्रयासरत रहूँगा।"
          ]
        },
        {
          title: "8. स्वच्छ पेयजल एवं पर्यावरण संरक्षण",
          points: [
            "प्रत्येक घर तक स्वच्छ एवं शुद्ध पेयजल की पहुंच सुनिश्चित करने हेतु कार्य करूँगा।",
            "तालाबों, पोखरों एवं स्थानीय जल स्रोतों के पुनरुद्धार हेतु जन-अभियान चलाऊँगा।",
            "वर्षा जल संचयन (Rainwater Harvesting) एवं सघन वृक्षारोपण को बढ़ावा दूंगा।"
          ]
        },
        {
          title: "9. गुणवत्तापूर्ण शिक्षा एवं स्वास्थ्य",
          points: [
            "सरकारी विद्यालयों एवं प्राथमिक स्वास्थ्य केंद्रों में आधुनिक संसाधनों की उपलब्धता सुनिश्चित करवाऊँगा।",
            "गरीब एवं मेधावी छात्रों को उच्च शिक्षा हेतु छात्रवृत्ति एवं सहायता दिलाने का प्रयास करूँगा।",
            "शिक्षा एवं स्वास्थ्य के क्षेत्र में व्याप्त अनियमितताओं को दूर करने हेतु निरंतर संघर्षरत रहूँगा।"
          ]
        }
      ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-10">

      {/* Main Pledge Card */}
      <div className="bg-[#3E0D18] rounded-2xl p-6 sm:p-10 text-[#F7F3EA] border border-[#C79A45]/30">
        <div className="flex items-center gap-2 text-xs font-medium text-[#E4C77A] mb-4">
          <span className="w-2 h-2 bg-[#C79A45] rounded-[1px] shrink-0" aria-hidden="true" />
          <span>{isEn ? "Personal Pledge" : "व्यक्तिगत संकल्प पत्र"}</span>
        </div>
        <p className="text-[#F7F3EA]/95 text-base sm:text-lg leading-relaxed text-left">
          {isEn ? (
            <>
              "I, <strong className="text-[#E4C77A] font-medium">Rahul Singh Bhadauriya</strong>, take this personal pledge to stand ever ready to protect the rights of every section of society and strive continuously for justice, equality, and all-round development. My aim is to build an aware and prosperous society where every citizen receives their constitutional rights, women are safe, elders are respected, youth receive employment and encouragement, and education, healthcare, and civic infrastructure expand for all."
            </>
          ) : (
            <>
              "मैं, <strong className="text-[#E4C77A] font-medium">राहुल सिंह भदौरिया</strong>, यह व्यक्तिगत संकल्प लेता हूँ कि समाज के प्रत्येक वर्ग के अधिकारों की रक्षा के लिए सदैव तत्पर रहूँगा और न्याय, समानता तथा सर्वांगीण विकास के लिए निरंतर संघर्ष करूँगा। मेरा ध्येय एक ऐसे जागरूक एवं समृद्ध समाज का निर्माण करना है जहां हर नागरिक को उसके संवैधानिक अधिकार मिलें, हमारी बहनें एवं महिलाएं सुरक्षित हों, बुजुर्गों को सम्मान प्राप्त हो, युवाओं को रोजगार एवं प्रोत्साहन मिले तथा शिक्षा, स्वास्थ्य और बुनियादी सुविधाओं का अभूतपूर्व विस्तार हो।"
            </>
          )}
        </p>
      </div>

      {/* Sankalp Points Section */}
      <div className="space-y-6">
        <div className="border-b border-[#C79A45]/40 pb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#7B7266] mb-1.5">
            <span className="w-2 h-2 bg-[#641526] rounded-[1px] shrink-0" aria-hidden="true" />
            <span>{isEn ? "Commitment to Public Service & Development" : "जनसेवा एवं विकास की प्रतिबद्धता"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl text-[#1F1B16]">
            {isEn ? "My Pledge" : "मेरा संकल्प"}
          </h2>
        </div>

        {/* Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-[#FDFBF7] rounded-xl shadow-[0_1px_2px_rgba(31,27,22,0.05)] p-6 border border-[#1F1B16]/10"
            >
              <h3 className="text-lg text-[#641526] mb-4 border-b border-[#1F1B16]/8 pb-3">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.points.map((point, pointIndex) => (
                  <li key={pointIndex} className="flex items-start gap-2.5 text-[#5E554A] text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#C79A45] mt-0.5 shrink-0" strokeWidth={1.5} />
                    <span className="leading-relaxed text-left">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Final Personal Pledge Banner */}
      <div className="bg-[#FDFBF7] rounded-2xl p-6 sm:p-8 border border-[#C79A45]/40 text-left space-y-3">
        <h2 className="text-xl sm:text-2xl text-[#641526]">
          {isEn ? "My Promise, My Pledge" : "मेरा वादा, मेरा संकल्प"}
        </h2>
        <p className="text-[#5E554A] text-sm sm:text-base leading-relaxed">
          {isEn
            ? "I, Rahul Singh Bhadauriya, will remain dedicated to the well-being and rights of every citizen. My voice against injustice and inequality will never fall silent."
            : "मैं, राहुल सिंह भदौरिया, समाज के प्रत्येक नागरिक की खुशहाली एवं अधिकारों की सुरक्षा हेतु सदैव समर्पित रहूँगा। अन्याय और असमानता के विरुद्ध मेरी आवाज़ कभी शांत नहीं होगी।"}
        </p>
        <p className="text-base font-medium text-[#641526] pt-2 border-t border-[#1F1B16]/8">
          {isEn
            ? "Public service is my duty, struggle is my identity"
            : "जनसेवा ही मेरा धर्म, संघर्ष ही मेरी पहचान"}
        </p>
      </div>

    </div>
  );
}
