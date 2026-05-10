
interface Translation {
  [key: string]: {
    [lang: string]: string;
  };
}

export const translations: Translation = {
  welcome: {
    English: "Welcome to Raithe-Raju",
    Telugu: "రైతు-రాజుకు స్వాగతం",
    Hindi: "रायते-राजू में आपका स्वागत है",
    Marathi: "रायते-राजू मध्ये आपले स्वागत आहे",
  },
  directFromRoots: {
    English: "Direct From The Roots.",
    Telugu: "నేరుగా పొలం నుండి.",
    Hindi: "सीधे जड़ों से।",
    Marathi: "थेट मुळांपासून.",
  },
  buyFresh: {
    English: "I Want to Buy Fresh",
    Telugu: "నేను తాజా వస్తువులను కొనాలనుకుంటున్నాను",
    Hindi: "मैं ताज़ा खरीदना चाहता हूँ",
    Marathi: "मला ताजे खरेदी करायचे आहे",
  },
  iamFarmer: {
    English: "I am a Farmer",
    Telugu: "నేను రైతును",
    Hindi: "मैं एक किसान हूँ",
    Marathi: "मी शेतकरी आहे",
  },
  nearbyFarmers: {
    English: "Nearby Farmers",
    Telugu: "దగ్గరి రైతులు",
    Hindi: "नजदीकी किसान",
    Marathi: "जवळचे शेतकरी",
  }
};

export type Language = 'English' | 'Telugu' | 'Hindi' | 'Marathi' | 'Tamil' | 'Kannada';

export function getTranslation(key: string, lang: Language): string {
  return translations[key]?.[lang] || translations[key]?.['English'] || key;
}
