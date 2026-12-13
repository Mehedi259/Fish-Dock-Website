import { Language, useLanguageStore } from '@/store/languageStore';
import { useIsMounted } from '@/lib/useIsMounted';
import { Banner, Category, FAQ, Product, Testimonial } from '@/types';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function formatDigits(value: string | number, lang: Language): string {
  const str = String(value);
  if (lang !== 'bn') return str;
  return str.replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

export function formatPrice(amount: number, lang: Language): string {
  const formatted = Math.round(amount).toLocaleString('en-US');
  return formatDigits(formatted, lang);
}

/**
 * Formats single price or range (e.g. "900 – 950" when price_notice_label specifies a range).
 */
export function formatProductPriceDisplay(product: Product, lang: Language): {
  priceText: string;
  isRange: boolean;
} {
  const notice = product.price_notice_label || '';
  const rangeMatch = notice.match(/(\d[\d,]*)\s*[–\-/]\s*(\d[\d,]*)/);
  if (rangeMatch) {
    const low = Number(rangeMatch[1].replace(/,/g, ''));
    const high = Number(rangeMatch[2].replace(/,/g, ''));
    if (!Number.isNaN(low) && !Number.isNaN(high) && high > low) {
      return {
        priceText: `${formatPrice(low, lang)}–${formatPrice(high, lang)}`,
        isRange: true,
      };
    }
  }
  const priceNum =
    typeof product.base_price === 'string'
      ? parseFloat(product.base_price)
      : product.base_price;
  return {
    priceText: priceNum ? formatPrice(priceNum, lang) : 'N/A',
    isRange: false,
  };
}

const UNIT_BN: Record<string, string> = {
  kg: 'কেজি',
  gm: 'গ্রাম',
  piece: 'পিস',
  bundle: 'বান্ডিল',
};

export function localizeUnit(unit: string, lang: Language): string {
  if (lang !== 'bn') return unit;
  return UNIT_BN[unit.toLowerCase()] || unit;
}

const CUTTING_BN: Record<string, string> = {
  'Whole Fish (Gutted & Cleaned)': 'আস্ত মাছ (আঁশ ও পেট পরিষ্কার করা)',
  'Curry Cut (Pieces with head cleaned)': 'কারি কাট (মাথা পরিষ্কার ও রান্নার টুকরা)',
  'Fry Cut (Thin clean slices)': 'ভাজি কাট (পাতলা ও পরিষ্কার পিস)',
  'Steak Cut (Center bone slices)': 'স্টেক কাট (মাঝের কাঁটাসহ পিস)',
  'Head Split & Cleaned for Muri Ghonto': 'মুড়িঘণ্টের জন্য মাথা ফালি ও পরিষ্কার',
  'No Cutting (Deliver Whole as Caught)': 'কাটা ছাড়া (যেমন ধরা হয়েছে সম্পূর্ণ আস্ত)',
};

export function localizeCuttingOption(option: string, lang: Language): string {
  if (lang !== 'bn') return option;
  return CUTTING_BN[option] || option;
}

const AREA_BN: Record<string, string> = {
  'Mirpur, Dhaka': 'মিরপুর, ঢাকা',
  'Uttara, Dhaka': 'উত্তরা, ঢাকা',
  'Gulshan & Banani, Dhaka': 'গুলশান ও বনানী, ঢাকা',
  'Dhanmondi, Dhaka': 'ধানমন্ডি, ঢাকা',
  'Mohammadpur, Dhaka': 'মোহাম্মদপুর, ঢাকা',
  'Badda & Rampura, Dhaka': 'বাড্ডা ও রামপুরা, ঢাকা',
  'Bashundhara R/A, Dhaka': 'বসুন্ধরা আবাসিক এলাকা, ঢাকা',
  'Motijheel & Old Dhaka': 'মতিঝিল ও পুরান ঢাকা',
  'Khilgaon & Malibagh, Dhaka': 'খিলগাঁও ও মালিবাগ, ঢাকা',
};

export function localizeArea(area: string, lang: Language): string {
  if (lang !== 'bn') return area;
  return AREA_BN[area] || area;
}

const SLOT_BN: Record<string, string> = {
  'Morning (8:00 AM – 12:00 PM)': 'সকাল (৮:০০ – ১২:০০)',
  'Afternoon (12:00 PM – 4:00 PM)': 'দুপুর (১২:০০ – বিকাল ৪:০০)',
  'Evening (4:00 PM – 8:00 PM)': 'সন্ধ্যা (বিকাল ৪:০০ – রাত ৮:০০)',
  'Express Catch (Earliest Available)': 'এক্সপ্রেস ডেলিভারি (সর্বোচ্চ দ্রুত)',
};

export function localizeSlot(slot: string, lang: Language): string {
  if (lang !== 'bn') return slot;
  return SLOT_BN[slot] || slot;
}

const CATEGORY_BN_BY_SLUG: Record<string, string> = {
  'river-fish': 'নদীর তাজা মাছ',
  'sea-fish': 'সামুদ্রিক মাছ',
  prawn: 'চিংড়ি মাছ',
  crab: 'জীবন্ত কাঁকড়া',
  'live-fish': 'দেশি ও জ্যান্ত মাছ',
  'premium-fish': 'স্পেশাল প্রিমিয়াম মাছ',
};

export function localizeCategoryBySlug(slug: string | undefined, fallbackName: string, lang: Language): string {
  if (lang !== 'bn') return fallbackName;
  if (slug && CATEGORY_BN_BY_SLUG[slug]) return CATEGORY_BN_BY_SLUG[slug];
  return fallbackName;
}

const BANNER_BN: Record<string, { title: string; subtitle: string; badge_text: string; button_text: string }> = {
  'Fresh River & Sea Fish': {
    title: 'নদী ও সাগরের তাজা মাছ',
    subtitle: 'সরাসরি বিশ্বস্ত জেলে ও ফিশারিজ ট্রলার থেকে আপনার ঘরে। ১০০% ফরমালিনমুক্ত সকালের সতেজ সংগ্রহ।',
    badge_text: 'প্রতিদিনের তাজা মাছ',
    button_text: 'মাছ কিনুন →',
  },
  'Padma River Hilsa Festival': {
    title: 'পদ্মা নদীর রূপালী ইলিশ উৎসব',
    subtitle: 'চাঁদপুরের আসল পদ্মার ইলিশ—সঠিক ওজন নিশ্চিত করে আপনার ঠিকানায় পৌঁছে দেওয়া হয়।',
    badge_text: 'মৌসুমি বিশেষ আকর্ষণ',
    button_text: 'ইলিশ অর্ডার করুন',
  },
  'Padma River Silver Hilsa': {
    title: 'পদ্মার রুপালী ইলিশ',
    subtitle: 'ভোরে চাঁদপুর ঘাট থেকে আনা ফরমালিনমুক্ত আসল ইলিশ। হোয়াটসঅ্যাপে ওজন ও ছবি নিশ্চিত করে অর্ডার করুন।',
    badge_text: 'মৌসুমি বিশেষ',
    button_text: 'ইলিশ অর্ডার করুন →',
  },
  'Bay of Bengal Deep-Sea Fleet': {
    title: 'বঙ্গোপসাগরের গভীর সমুদ্রের মাছ',
    subtitle: 'চট্টগ্রাম ও কক্সবাজারের ফিশারিজ ট্রলার থেকে সরাসরি বরফজাত রূপচাঁদা, কোরাল ও বাগদা চিংড়ি।',
    badge_text: 'সামুদ্রিক ট্রলার সংগ্রহ',
    button_text: 'সামুদ্রিক মাছ দেখুন →',
  },
  'Padma & Meghna Dawn Fleet': {
    title: 'পদ্মা-মেঘনার ভোরের জেলে নৌকা বহর',
    subtitle: 'চাঁদপুর ও বরিশালের জেলে নৌকা থেকে প্রতি ভোরে সংগৃহীত ফরমালিনমুক্ত ইলিশ, রুই ও পাবদা।',
    badge_text: 'ভোরের ঘাট সংগ্রহ',
    button_text: 'নদীর মাছ কিনুন →',
  },
};

export function localizeBanner(banner: Banner, lang: Language): Banner {
  if (lang !== 'bn') return banner;
  const match = BANNER_BN[banner.title];
  if (!match) return banner;
  return {
    ...banner,
    title: match.title,
    subtitle: match.subtitle,
    badge_text: match.badge_text,
    button_text: match.button_text,
  };
}

export function localizeCategoryName(cat: Category, lang: Language): string {
  if (lang === 'bn') {
    return cat.bangla_name || CATEGORY_BN_BY_SLUG[cat.slug] || cat.name;
  }
  return cat.name;
}

export function localizeProductName(product: Product, lang: Language): string {
  if (lang === 'bn') {
    return product.bangla_name || PRODUCT_NAME_BN[product.name] || product.name;
  }
  return product.name;
}

const PRODUCT_NAME_BN: Record<string, string> = {
  'Hilsa (Padma Ilish)': 'চাঁদপুরের পদ্মার রুপালী ইলিশ',
  'Giant River Prawn (Golda Chingri)': 'বড় গলদা চিংড়ি',
  'Chital Fish (Chitol)': 'নদীর চিতল মাছের পেটি ও মুইঠ্যা',
  'White Pomfret (Rupchanda)': 'সাদা রূপচাঁদা মাছ',
  'Coral Fish / Bhetki': 'কোরাল / সামুদ্রিক ভেটকি',
  'Tiger Prawn (Bagda Chingri)': 'সুন্দরবনের বাগদা চিংড়ি',
  'Ayre Fish (River Ayre)': 'নদীর আইড় মাছ',
  'Baghair Fish (River Baghair)': 'নদীর বাঘাইর মাছ',
  'Live Mud Crab (Sundarbans Kankra)': 'সুন্দরবনের জীবন্ত কাদা কাঁকড়া',
  'Boal Fish (River Boal)': 'নদীর বড় বোয়াল মাছ',
  'Live Shing Fish (Deshi Shing)': 'দেশি জ্যান্ত শিং মাছ',
  'Live Shing Fish (Deshi Big Size)': 'দেশি বড় সাইজের শিং মাছ',
  'Shol Fish (Snakehead)': 'জ্যান্ত শোল মাছ',
  'Pabda Fish (Deshi Pabda)': 'দেশি নদীর পাবদা মাছ',
  'Magur Fish (Deshi Magur)': 'দেশি মাগুর মাছ',
  'Magur Fish (Deshi Big Size)': 'দেশি বড় সাইজের মাগুর মাছ',
  'Tengra Fish (Deshi Tengra)': 'দেশি টেংরা মাছ',
  'Koi Fish (Climbing Perch)': 'জ্যান্ত কই মাছ',
  'Katla Fish (River Katol)': 'বড় নদীর কাতলা মাছ',
  'Kalibaus Fish (Black Rohu)': 'কালিবাউশ মাছ',
  'Rohu (Rui)': 'নদীর তাজা রুই মাছ',
  'Mrigal Fish (Mrigel)': 'মৃগেল মাছ',
  'Sarpunti Fish (Silver Barb)': 'সরপুঁটি মাছ',
  'Silver Carp': 'সিলভার কার্প মাছ',
  'Tilapia Fish': 'তেলাপিয়া মাছ',
  'Pangas Fish': 'পাঙ্গাস মাছ',
};

export function localizeOrderItemName(nameSnapshot: string, lang: Language): string {
  if (lang !== 'bn') return nameSnapshot;
  return PRODUCT_NAME_BN[nameSnapshot] || nameSnapshot;
}

const ORIGIN_BN: Record<string, string> = {
  'Padma River, Chandpur': 'পদ্মা নদী, চাঁদপুর',
  'Padma River Basin': 'পদ্মা নদী অববাহিকা',
  'Padma & Jamuna River': 'পদ্মা ও যমুনা নদী',
  'Meghna River, Munshiganj': 'মেঘনা নদী, মুন্সিগঞ্জ',
  'Meghna River, Bhola': 'মেঘনা নদী, ভোলা',
  'Jamuna River, Sirajganj': 'যমুনা নদী, সিরাজগঞ্জ',
  'Chalan Beel & Padma Tributaries': 'চলন বিল ও পদ্মা শাখা নদী',
  'Sundarbans Coast, Satkhira': 'সুন্দরবন উপকূল, সাতক্ষীরা',
  'Meghna Estuary, Barisal': 'মেঘনা মোহনা, বরিশাল',
  'Deep Sea, Bay of Bengal': 'গভীর সমুদ্র, বঙ্গোপসাগর',
  'Bay of Bengal, Cox’s Bazar': 'বঙ্গোপসাগর, কক্সবাজার',
  "Bay of Bengal, Cox's Bazar": 'বঙ্গোপসাগর, কক্সবাজার',
  'Sundarbans Delta': 'সুন্দরবন ব-দ্বীপ',
  'Haor Basin, Netrokona': 'হাওর অঞ্চল, নেত্রকোনা',
};

export function localizeOrigin(origin: string | undefined, lang: Language): string {
  if (!origin) return lang === 'bn' ? 'পদ্মা ও উপকূলীয় বাংলা' : 'Padma & Coastal Bengal';
  if (lang !== 'bn') return origin;
  return ORIGIN_BN[origin] || origin;
}

const FRESHNESS_GRADE_BN: Record<string, string> = {
  'Grade A+ – Dawn Landing': 'গ্রেড এ+ – ভোরের সংগ্রহ',
  'Grade A – Morning River Catch': 'গ্রেড এ – সকালের নদীর মাছ',
  'Grade A – Fresh River Catch': 'গ্রেড এ – তাজা নদীর মাছ',
  'Grade A – Morning Landing': 'গ্রেড এ – ভোরের সংগ্রহ',
  'Grade A – Morning Catch': 'গ্রেড এ – সকালের সংগ্রহ',
  'Chilled Sea Catch': 'বরফজাত সামুদ্রিক মাছ',
  'Live Morning Landing': 'ভোরের জীবন্ত সংগ্রহ',
  '100% Live Guaranteed': '১০০% জীবন্ত গ্যারান্টি',
  'Grade A+ – Sea Iced': 'গ্রেড এ+ – সাগরে বরফজাত',
  'Grade A – Deep Sea Catch': 'গ্রেড এ – গভীর সমুদ্রের মাছ',
  'Trophy Grade A+': 'স্পেশাল ট্রফি গ্রেড এ+',
  'Fresh Morning River Catch': 'ভোরের তাজা নদীর মাছ',
  '100% Live Swimming': '১০০% জ্যান্ত ও সতেজ',
};

export function localizeFreshnessGrade(grade: string | undefined, lang: Language): string | undefined {
  if (!grade) return undefined;
  if (lang !== 'bn') return grade;
  return FRESHNESS_GRADE_BN[grade] || grade;
}

export function localizeWeightRange(range: string | undefined, unit: string, lang: Language): string {
  if (!range) {
    return lang === 'bn' ? `প্রতি ${localizeUnit(unit, lang)} হিসেবে বিক্রি` : `Sold per ${unit}`;
  }
  if (lang !== 'bn') return range;
  const res = range
    .replace(/Large Size\s*\(Deshi\)/gi, 'বড় সাইজ (দেশি)')
    .replace(/Large Size/gi, 'বড় সাইজ')
    .replace(/\(per piece\)/gi, '(প্রতি পিস)')
    .replace(/pieces per kg/gi, 'পিস প্রতি কেজি')
    .replace(/\(bundle of\s*([^)]+?)\s*pcs\)/gi, '($1 পিসের বান্ডিল)')
    .replace(/(\d+)\s*kg/gi, '$1 কেজি')
    .replace(/(\d+)\s*g\b/gi, '$1 গ্রাম');
  return formatDigits(res, 'bn');
}

const PRODUCT_DESC_BN: Record<string, string> = {
  'hilsa-ilish-padma': 'বাংলার নদ-নদীর গর্ব চাঁদপুরের পদ্মার আসল রুপালী ইলিশ। ভোরে ঘাট থেকেই কোনো কেমিক্যাল ছাড়া প্রাকৃতিক বরফে সংরক্ষিত। সর্ষে ইলিশ, ইলিশ ভাজা ও ভাপা ইলিশের জন্য অতুলনীয়।',
  'giant-river-prawn-golda': 'মেঘনা মোহনার বড় আকারের তাজা গলদা চিংড়ি। সুস্বাদু মাথার ঘি ও মিষ্টি মাংসের জন্য মালাইকারি বা গ্রিলের জন্য সেরা।',
  'chital-fish-river': 'পদ্মার গভীর স্রোতের চর্বিযুক্ত রাজকীয় চিতল মাছ। চিতলের মুইঠ্যা ও ভাজা পেটির জন্য অসাধারণ স্বাদের।',
  'white-pomfret-rupchanda': 'বঙ্গোপসাগরের গভীর সমুদ্র থেকে ধরা টাটকা সাদা রূপচাঁদা। কম কাঁটা ও নরম মাখনের মতো স্বাদ, ফ্রাই বা গ্রিলের জন্য পারফেক্ট।',
  'coral-bhetki-bay-of-bengal': 'কক্সবাজার ও সেন্টমার্টিন উপকূলের তাজা সামুদ্রিক ভেটকি বা কোরাল মাছ। ফিশ ফ্রাই, স্টেক বা ফিলে বানানোর জন্য আদর্শ।',
  'tiger-prawn-bagda': 'সাতক্ষীরা ও সুন্দরবনের উপকূল থেকে সংগৃহীত বড় ও সতেজ বাগদা চিংড়ি। মালাইকারি ও ফ্রাইয়ের জন্য দুর্দান্ত।',
  'ayre-fish-river': '৬–৭ কেজি ওজনের বড় নদীর আইড় মাছ—কম কাঁটা ও সুস্বাদু মাংসের জন্য ভুনা ও দোপেঁয়াজায় অতুলনীয়।',
  'baghair-fish-river': 'পদ্মা ও যমুনার ৭–৮ কেজি সাইজের বড় নদীর বাঘাইর মাছ। মজবুত ও কম কাঁটাযুক্ত সুস্বাদু মাছ, ঐতিহ্যবাহী ভুনা ও ঝোলের জন্য সেরা।',
  'live-mud-crab-sundarbans': 'সুন্দরবন অঞ্চল থেকে ধরা ১০০% জীবন্ত কাদা কাঁকড়া। মাংসল পা ও ভরা খোলস—মসলাদার কারি বা গার্লিক রোস্টের জন্য সেরা।',
  'boal-fish-river': 'ভোলা ও মেঘনার ৬–৭ কেজি ওজনের বড় নদীর বোয়াল মাছ। কোলাজেন সমৃদ্ধ নরম মাংস ও ঝাল বোয়াল ভুনার জন্য অনন্য।',
  'live-shing-fish-deshi': 'বড় সাইজের খাঁটি দেশি শিং মাছ। পুষ্টিগুণ ও স্বাস্থ্যকর ঝোল রান্নার জন্য অতুলনীয়।',
  'shol-fish-snakehead': 'দেশি জ্যান্ত শোল মাছ, কম কাঁটা ও দৃঢ় মাংস—শোল ভুনা বা টমেটো ঝোলের জন্য চমৎকার।',
  'pabda-fish-deshi': 'চলন বিল ও পদ্মার শাখা নদীর নরম, মোলায়েম ও আঁশহীন দেশি পাবদা মাছ। সর্ষে পাবদা ও টমেটো ঝোলের জন্য সেরা।',
  'magur-fish-deshi': 'বড় সাইজের খাঁটি দেশি মাগুর মাছ—নরম ও পুষ্টিসমৃদ্ধ ঝোল রান্নার জন্য পরিচিত।',
  'tengra-fish-deshi': 'দেশি নদীর ছোট ডোরাকাটা টেংরা মাছ, বেগুন বা টমেটো দিয়ে ঝোল রান্নার জন্য অসাধারণ।',
  'koi-fish-climbing-perch': '১২ পিসে ১ কেজি বড় সাইজের খাঁটি দেশি জ্যান্ত কই মাছ—তেল কই ও কই ভুনার জন্য সেরা পছন্দ।',
  'katla-fish-river': 'যমুনার গভীর স্রোতের ৭–৮ কেজি ওজনের বড় নদীর কাতলা মাছ। কাতলা কালিয়া ও মুড়িঘণ্টের জন্য আদর্শ।',
  'kalibaus-fish-black-rohu': 'নদীর মিষ্টি ও নরম স্বাদের কালিবাউশ মাছ, ভুনা ও সাধারণ তরকারির জন্য দারুণ।',
  'rohu-rui-river': 'মুন্সিগঞ্জের মেঘনার ৬–৭ কেজি সাইজের বড় নদীর রুই মাছ। উজ্জ্বল আঁশ ও মিষ্টি স্বাদ—কালিয়া ও মাছের ঝোলের জন্য সেরা।',
  'mrigal-fish-mrigel': 'নদীর তাজা মৃগেল মাছ, হালকা ও মিষ্টি স্বাদের প্রতিদিনের রান্নার উপযোগী।',
  'sarpunti-fish-silver-barb': 'মিষ্টি স্বাদের সরপুঁটি মাছ, মচমচে ভাজা ও সর্ষে রান্নার জন্য দারুণ।',
  'silver-carp': 'বড় আকারের তাজা সিলভার কার্প, সাশ্রয়ী দামে পরিবারের প্রতিদিনের কারির জন্য উপযুক্ত।',
  'tilapia-fish': 'তাজা ও পরিষ্কার তেলাপিয়া মাছ, ভাজা ও ঝোলের জন্য চমৎকার।',
  'pangas-fish': 'নরম মাংসের তাজা পাঙ্গাস মাছ, সাশ্রয়ী দামে প্রতিদিনের ভুনা ও কারির জন্য সেরা।',
};

export function localizeProductDesc(product: Product, lang: Language): string | undefined {
  if (lang === 'bn') {
    return PRODUCT_DESC_BN[product.slug] || product.full_description || product.short_description;
  }
  return product.full_description || product.short_description;
}

const FAQ_BN: Record<string, { q: string; a: string }> = {
  'Why are fish prices listed as indicative rather than fixed checkout?': {
    q: 'কেন মাছের দাম ফিক্সড না হয়ে আনুমানিক হিসেবে দেখানো হয়?',
    a: 'নদী ও সাগরের মাছের বাজারদর প্রতিদিন সকালে ঘাটে মাছ নামার পরিমাণ, জোয়ার-ভাটা ও মৌসুমি প্রাপ্যতার ওপর নির্ভর করে পরিবর্তিত হয়। ডেলিভারির আগে হোয়াটসঅ্যাপে ডিজিটাল স্কেলের আসল ওজন ও ওই দিনের সঠিক বাজারদর যাচাই করে নেওয়ায় আপনি সবসময় ন্যায্য দামে আসল ওজনের মাছ পান।',
  },
  'How does the WhatsApp order workflow work?': {
    q: 'হোয়াটসঅ্যাপে অর্ডার করার প্রক্রিয়াটি কীভাবে কাজ করে?',
    a: '১. ওয়েবসাইট থেকে পছন্দের মাছ, পরিমাণ ও কাটার ধরন নির্বাচন করুন।\n২. আপনার ডেলিভারি ঠিকানা ও সময় দিয়ে অর্ডার রিকোয়েস্ট সাবমিট করুন (কোনো একাউন্টের প্রয়োজন নেই)।\n৩. সাবমিট করার পর আপনার সম্পূর্ণ অর্ডার বিবরণসহ আমাদের হোয়াটসঅ্যাপ বিজনেস নম্বরে চলে যাবেন।\n৪. আমাদের টিম তাজা মাছ ওজন করে ছবি ও চূড়ান্ত মূল্য জানিয়ে অর্ডার পাঠিয়ে দেবে।',
  },
  'Can I request specific cutting styles (e.g., Curry Cut, Fry Cut, Cleaned)?': {
    q: 'আমি কি আমার পছন্দমতো মাছ কাটার স্টাইল (যেমন: কারি কাট, ভাজি কাট, পরিষ্কার) বেছে নিতে পারব?',
    a: 'হ্যাঁ! অর্ডার করার সময় আপনি আস্ত পরিষ্কার মাছ, কারি কাট, ভাজি কাট, স্টেক কাট বা মুড়িঘণ্টের জন্য কাটার অপশন বেছে নিতে পারবেন এবং হোয়াটসঅ্যাপেও বিশেষ নির্দেশনা দিতে পারবেন।',
  },
  'How do you guarantee freshness and chemical-free fish?': {
    q: 'আপনারা কীভাবে মাছের সতেজতা ও ফরমালিনমুক্ত থাকার নিশ্চয়তা দেন?',
    a: 'আমাদের মাছগুলো রাতভর ধরে ভোরবেলায় চাঁদপুর, বরিশাল ও কক্সবাজারের ঘাটে নামে। কোনো রকম ফরমালিন বা কেমিক্যাল ছাড়াই সরাসরি ফুড-গ্রেড ইনসুলেটেড আইস বক্সে বরফ দিয়ে ঢাকায় আনা হয়।',
  },
};

export function localizeFaq(faq: FAQ, lang: Language): { question: string; answer: string } {
  if (lang !== 'bn') return { question: faq.question, answer: faq.answer };
  const match = FAQ_BN[faq.question];
  if (match) return { question: match.q, answer: match.a };
  return { question: faq.question, answer: faq.answer };
}

const TESTIMONIAL_BN: Record<string, { name: string; area: string; comment: string }> = {
  'Tanvir Ahmed': {
    name: 'তানভীর আহমেদ',
    area: 'মিরপুর ডিওএইচএস, ঢাকা',
    comment: 'পদ্মার ইলিশটা অসাধারণ তাজা ছিল এবং একদম আসল নদীর স্বাদ পেয়েছি! হোয়াটসঅ্যাপে ওজন ও কাটার নির্দেশনা নিশ্চিত করায় পুরো বিষয়টি খুবই স্বচ্ছ লেগেছে।',
  },
  'Dr. Farhana Yasmin': {
    name: 'ডা. ফারহানা ইয়াসমিন',
    area: 'গুলশান-২, ঢাকা',
    comment: 'আমি এখন আর অপরিচিত বাজার থেকে মাছ কিনি না। ফিশ ডক সকালের সঠিক দাম জানিয়ে দেয়, ডেলিভারির আগে হোয়াটসঅ্যাপে ছবি পাঠায় এবং মাছ খুব সুন্দরভাবে পরিষ্কার করে দেয়।',
  },
  'Mahbubur Rahman': {
    name: 'মাহবুবুর রহমান',
    area: 'উত্তরা সেক্টর ৭',
    comment: 'বাগদা চিংড়ি আর রুই মাছ অর্ডার করেছিলাম। দুটিই সুন্দরভাবে বরফ দেওয়া ছিল, ৩ ঘণ্টার মধ্যেই পৌঁছেছে এবং দামও একদম ন্যায্য ছিল। সবার জন্য রেকমেন্ডেড।',
  },
};

export function localizeTestimonial(t: Testimonial, lang: Language) {
  if (lang !== 'bn') return t;
  const match = TESTIMONIAL_BN[t.customer_name];
  if (!match) return t;
  return {
    ...t,
    customer_name: match.name,
    customer_area: match.area,
    comment: match.comment,
  };
}

export const TRANSLATIONS = {
  en: {
    brandName: 'FISH DOCK',
    brandSubtitle: 'Fresh Seafood Market',
    dailyMorningCatch: 'Daily Morning Catch:',
    chemicalFreeTopNotice: '100% Chemical-Free Fresh River & Sea Fish',
    freeDeliveryOver: 'Free Delivery over ৳2,000',
    whatsappDirect: 'WhatsApp Direct',
    deliverTo: 'Deliver to:',
    searchPlaceholder: 'Search fish, e.g. Hilsa, Rui, Pabda, Prawn...',
    searchPlaceholderShort: 'Search Hilsa, Rui, Pabda...',
    trackOrder: 'Track Order',
    saved: 'Saved',
    allFishCatalog: 'All Fresh Fish Catalog',
    trackMyOrder: 'Track My Order',
    shoppingCart: 'Shopping Cart',
    selectDeliveryArea: 'Select Delivery Area',
    deliveryAreaDesc: 'We dispatch fresh morning catches right from our Sadarghat & Mirpur hubs to every location in Dhaka.',
    whatsappOrder: 'WhatsApp Order',
    orderOnWhatsapp: 'Order on WhatsApp',
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    trust1Title: '100% Chemical Free',
    trust1Desc: 'Zero formalin guarantee',
    trust2Title: 'Dawn Landing',
    trust2Desc: 'Iced immediately at ghat',
    trust3Title: 'WhatsApp Weighing',
    trust3Desc: 'Live scale photo & price',
    trust4Title: 'Custom Cutting',
    trust4Desc: 'Curry, whole, or fillets',
    allFish: 'All Fish',
    loadingCategory: 'Loading fresh catch...',
    popularFish: 'Premium & Popular Fish',
    popularFishSub: 'Most prized river & deep-sea catches sorted by premium quality',
    seeAll: 'See All',
    riverFishHeading: 'Padma & Meghna River Fish',
    riverFishSub: 'Pure freshwater delicacy landed at morning ghats',
    viewAllRiverFish: 'View All River Fish',
    morningLandings: 'Morning Landings',
    todaysFreshArrivals: "Today's Fresh Arrivals",
    browseAll: 'Browse All',
    transparentReliable: 'Transparent & Reliable',
    howItWorksTitle: 'How WhatsApp Ordering Works',
    howItWorksSub: 'Because daily fish catches vary in size and market prices, we keep everything honest with live WhatsApp confirmation.',
    step1Title: 'Select Fish & Weight',
    step1Desc: 'Choose your favorite freshwater or marine fish, piece size, and cutting preferences.',
    step2Title: 'Submit Order Request',
    step2Desc: 'Enter your delivery address and slot (no account needed). Your request is saved in our database.',
    step3Title: 'WhatsApp Live Weighing',
    step3Desc: 'Our agent sends real scale photos, confirms exact piece weight, and verifies the morning rate.',
    step4Title: 'Chilled Ice Delivery',
    step4Desc: 'Your fish is cut hygienically, packed in crushed ice, and dispatched promptly to your door.',
    trustedHeading: 'Trusted by 5,000+ Seafood Lovers in Dhaka',
    trustedSub: 'Real feedback from our regular household customers',
    faqHeading: 'Frequently Asked Questions',
    freshCatch: 'Fresh Catch',
    indicativePrice: 'Indicative Price',
    indicativePriceRange: 'Indicative Price Range',
    subjectToDailyCatch: 'Subject to daily catch',
    inquireWhatsapp: 'Inquire directly on WhatsApp',
    addToCart: 'Add to Cart',
    addedToCart: 'Added to Cart!',
    saveToWishlist: 'Save to Wishlist',
    removeFromWishlist: 'Remove from Wishlist',
    availableCatchesCount: 'available fresh catches directly from fishermen',
    searchResultsFor: 'Search:',
    savedWishlistTitle: 'Saved Favorite Fish',
    popularCatalogTitle: 'Popular Fresh Fish',
    freshArrivalsTitle: "Today's Fresh Arrivals",
    featuredCatalogTitle: 'Featured Offers & Highlights',
    filterAll: 'All',
    filterPopular: 'Popular',
    filterFreshArrivals: 'Fresh Arrivals',
    filterFeatured: 'Featured',
    filterSaved: 'Saved',
    sortPriceDesc: 'Price: High to Low',
    sortPriceAsc: 'Price: Low to High',
    sortPopular: 'Most Popular',
    sortNewest: 'Newest Landings',
    noFishFound: 'No Fish Found',
    noFishFoundDesc: "We couldn't find any fresh catch matching your current selection. Please try another term or browse all fish.",
    noSavedFishDesc: 'You have not saved any fish yet. Tap the heart icon on any fish card to bookmark your favorites.',
    resetFilters: 'Reset Filters',
    home: 'Home',
    categories: 'Categories',
    offers: 'Offers',
    orders: 'Orders',
    cart: 'Cart',
    clickToEnlarge: 'Click to enlarge',
    closeImage: 'Close image',
    catchOrigin: 'Catch Origin',
    chemicalTest: 'Chemical Test',
    formalinFree: '100% Formalin-Free',
    pieceSpec: 'Piece specification:',
    indicativeRateLabel: 'Indicative Listed Rate:',
    indicativeRateNote: 'Seafood market prices change daily based on morning landings. Final price and exact scale weight are verified directly on WhatsApp before dispatch.',
    selectWeightQty: 'Select Weight / Quantity',
    cuttingPref: 'Cutting & Cleaning Preference:',
    indicativeEstimate: 'Indicative Estimate:',
    orderViaWhatsapp: 'Order via WhatsApp',
    fishQualityDesc: 'Fish Quality & Description',
    similarCatches: 'Similar Freshwater & Sea Catches',
    reviewCart: 'Review Your Fresh Fish Cart',
    uniqueItemsSelected: 'unique fish items selected',
    clearCart: 'Clear Cart',
    indicativeItemTotal: 'Indicative item total',
    removeItem: 'Remove item',
    estimatedSummary: 'Estimated Summary',
    indicativeFishSubtotal: 'Indicative Fish Subtotal',
    estimatedDeliveryFee: 'Estimated Delivery Fee',
    free: 'FREE',
    addMoreFreeDelivery: 'more for Free Delivery!',
    addPrefix: 'Add',
    indicativeTotal: 'Indicative Total',
    notPayingNowNote: 'You are not paying now. Our team will verify the fresh morning catch weight on digital scale and confirm final exact pricing via WhatsApp before packing.',
    proceedCheckout: 'Proceed to Delivery & Confirmation',
    freshnessWeightAssurance: 'Freshness & Weight Assurance',
    freshnessWeightAssuranceDesc: 'Receive digital scale photos on WhatsApp. Only pay for genuine verified weight.',
    cartEmpty: 'Your Cart is Empty',
    cartEmptyDesc: 'Browse our fresh river and sea fish catch directly landed from trusted fishermen.',
    browseFreshFish: 'Browse Fresh Fish',
    loadingCart: 'Loading cart...',
    backToCart: 'Back to Cart',
    deliveryWhatsappConfirm: 'Delivery & WhatsApp Confirmation',
    orderSavedBackend: 'Order Saved in Backend',
    orderRequestSubmitted: 'Order Request Submitted!',
    orderRefIntro: 'Your order reference is',
    orderRefSuffix: "Now please continue to WhatsApp so our team can verify today's morning catch weight and confirm your final amount.",
    confirmFinalPriceWa: 'Confirm Final Price on WhatsApp',
    openWaDesc: 'Click below to open our pre-filled WhatsApp conversation with your complete order breakdown and address.',
    openWaNow: 'Open WhatsApp Now',
    copiedClipboard: 'Copied to Clipboard!',
    copyWaMessage: 'Copy WhatsApp Message',
    customerLabel: 'Customer',
    deliverySlotLabel: 'Delivery Slot',
    requestedFishItems: 'Requested Fish Items:',
    indicativeSubDelivery: 'Indicative Subtotal + Delivery',
    trackThisOrder: 'Track this Order',
    continueShopping: 'Continue Shopping',
    deliveryContactDetails: 'Delivery & Contact Details',
    noAccountReq: 'No account required. Please provide accurate details for morning catch dispatch.',
    fullNameReq: 'Full Name *',
    fullNamePlaceholder: 'e.g. Shakil Hasan',
    phoneReq: 'Phone Number (WhatsApp Active) *',
    phonePlaceholder: 'e.g. 01712345678',
    emailOpt: 'Email Address (Optional)',
    deliveryAreaReq: 'Delivery Area (Dhaka) *',
    completeAddressReq: 'Complete Delivery Address *',
    addressPlaceholder: 'House #, Road #, Sector/Block, Apartment name & floor',
    preferredSlotReq: 'Preferred Delivery Window *',
    specialNotesLabel: 'Special Fish Cleaning & Cutting Notes',
    specialNotesPlaceholder: 'e.g. Please leave Ilish eggs intact, cut Rui into large pieces, split head into two...',
    submittingReq: 'Submitting Request...',
    submitOrderContinueWa: 'Submit Order & Continue to WhatsApp',
    cartItemsCount: 'Cart Items',
    noAdvancePayment: 'No Advance Payment Required',
    noAdvancePaymentDesc: 'You will confirm the morning market rate on WhatsApp once we weigh the exact fish.',
    emptyCartSubmitError: 'Your cart is empty. Please add fish products before placing an order.',
    incompleteFormError: 'Please complete your name, phone number, and delivery address.',
    submitFailedError: 'Failed to submit order request. Please check your details and try again.',
    trackSeafoodOrder: 'Track Your Seafood Order',
    trackHeroTitle: 'Track Your Fresh Catch Order',
    trackHeroSub: 'Enter your Order ID (e.g. FD-2026-1001) or registered phone number',
    trackInputPlaceholder: 'FD-2026-XXXX or 017XXXXXXXX',
    searching: 'Searching...',
    orderIdLabel: 'Order ID',
    placedOn: 'Placed on',
    statusLabel: 'Status:',
    waConfirmedBadge: 'WhatsApp Confirmed',
    orderProgress: 'Order Progress:',
    indicativeRequestedTotal: 'Indicative Requested Total:',
    finalWaConfirmedAmount: 'Final WhatsApp Confirmed Amount:',
    pendingScaleConfirm: 'Pending Scale Weight Confirmation',
    chatOnWhatsapp: 'Chat on WhatsApp',
    orderedCatchItems: 'Ordered Catch Items:',
    requestedQty: 'Requested:',
    exactScaleWeight: 'Exact Scale Weight:',
    cutPrefix: 'Cut:',
    notePrefix: 'Note:',
    deliveryAddressLabel: 'Delivery Address:',
    slotLabel: 'Slot:',
    loadingOrderTracker: 'Loading order tracker...',
    orderNotFoundPrefix: 'No matching order found for',
    orderNotFoundSuffix: 'Please double-check your Order ID (e.g. FD-2026-1001) or Phone Number.',
    statusSteps: {
      pending_confirmation: 'Pending Confirmation',
      price_confirmed: 'Price Confirmed on WhatsApp',
      confirmed: 'Confirmed & Scheduled',
      processing: 'Hygienic Cutting & Ice Packing',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered Fresh',
      cancelled: 'Cancelled',
      rejected: 'Rejected',
    },
    footerAbout: "Fish Dock is Bangladesh's premier chemical-free fish e-commerce platform. Sourced at dawn from trusted fishermen along the Padma, Meghna, and Bay of Bengal, weighed and confirmed live on WhatsApp, and delivered fresh to your door in insulated ice packing.",
    waHelpline: 'WhatsApp Helpline',
    callUs: 'Call Us',
    fishVarieties: 'Fish Varieties',
    catRiver: 'Padma & Meghna River Fish',
    catSea: 'Bay of Bengal Sea Fish',
    catPrawn: 'Golda & Bagda Prawns',
    catCrab: 'Sundarbans Live Mud Crab',
    catLive: 'Live Indigenous Catch',
    catPremium: 'Premium & Trophy Fish',
    customerSupport: 'Customer Support',
    trackYourOrder: 'Track Your Order',
    howWaOrderingWorks: 'How WhatsApp Ordering Works',
    faqsFreshness: 'FAQs & Freshness Guarantee',
    dhakaDeliveries: 'Dhaka Deliveries: 7:00 AM – 8:00 PM',
    contactHubs: 'Contact & Hubs',
    hubAddress: 'Ghat #4, Sadarghat & Mirpur-1 Fish Market Hub, Dhaka-1216',
    priceIntegrityTitle: 'Price Integrity Guarantee:',
    priceIntegrityDesc: 'Because seafood market prices vary each morning depending on river landing catches and tides, our website displays indicative listed rates. Our team verifies the fresh catch on calibrated digital scales and confirms the final price and piece size with you on WhatsApp prior to dispatch.',
    copyright: 'Fish Dock Bangladesh. All rights reserved.',
    engineeredWith: 'Engineered with',
    forSeafoodLovers: 'for genuine fresh seafood lovers.',
  },
  bn: {
    brandName: 'ফিশ ডক',
    brandSubtitle: 'তাজা নদী ও সাগরের মাছ',
    dailyMorningCatch: 'প্রতিদিনের ভোরের সংগ্রহ:',
    chemicalFreeTopNotice: '১০০% ফরমালিনমুক্ত তাজা নদী ও সামুদ্রিক মাছ',
    freeDeliveryOver: '৳২,০০০+ অর্ডারে ফ্রি ডেলিভারি',
    whatsappDirect: 'সরাসরি হোয়াটসঅ্যাপ',
    deliverTo: 'ডেলিভারি এলাকা:',
    searchPlaceholder: 'মাছ খুঁজুন, যেমন: ইলিশ, রুই, পাবদা, চিংড়ি...',
    searchPlaceholderShort: 'ইলিশ, রুই, পাবদা খুঁজুন...',
    trackOrder: 'অর্ডার ট্র্যাক',
    saved: 'সংরক্ষিত',
    allFishCatalog: 'সকল মাছের তালিকা',
    trackMyOrder: 'অর্ডার ট্র্যাক করুন',
    shoppingCart: 'শপিং কার্ট',
    selectDeliveryArea: 'ডেলিভারি এলাকা নির্বাচন করুন',
    deliveryAreaDesc: 'আমরা সদরঘাট ও মিরপুর হাব থেকে সরাসরি ঢাকার প্রতিটি এলাকায় সকালের তাজা মাছ পৌঁছে দিই।',
    whatsappOrder: 'হোয়াটসঅ্যাপ অর্ডার',
    orderOnWhatsapp: 'হোয়াটসঅ্যাপে অর্ডার করুন',
    previousSlide: 'আগের স্লাইড',
    nextSlide: 'পরের স্লাইড',
    trust1Title: '১০০% কেমিক্যালমুক্ত',
    trust1Desc: 'শূন্য ফরমালিনের নিশ্চয়তা',
    trust2Title: 'ভোরের ঘাট সংগ্রহ',
    trust2Desc: 'ঘাটেই তাৎক্ষণিক বরফজাত',
    trust3Title: 'হোয়াটসঅ্যাপে ওজন যাচাই',
    trust3Desc: 'লাইভ ডিজিটাল স্কেলের ছবি ও দাম',
    trust4Title: 'পছন্দমতো কাটিং',
    trust4Desc: 'কারি, আস্ত বা ফালি কাট',
    allFish: 'সকল মাছ',
    loadingCategory: 'তাজা মাছ লোড হচ্ছে...',
    popularFish: 'সেরা ও জনপ্রিয় মাছ',
    popularFishSub: 'চাহিদাসম্পন্ন প্রিমিয়াম নদী ও সাগরের মাছ অগ্রাধিকার ভিত্তিতে সাজানো',
    seeAll: 'সব দেখুন',
    riverFishHeading: 'পদ্মা ও মেঘনার নদীর মাছ',
    riverFishSub: 'ভোরের ঘাট থেকে সংগৃহীত খাঁটি মিঠাপানির মাছ',
    viewAllRiverFish: 'সব নদীর মাছ দেখুন',
    morningLandings: 'ভোরের সংগ্রহ',
    todaysFreshArrivals: 'আজকের নতুন তাজা মাছ',
    browseAll: 'সব দেখুন',
    transparentReliable: 'স্বচ্ছ ও বিশ্বস্ত প্রক্রিয়া',
    howItWorksTitle: 'হোয়াটসঅ্যাপে অর্ডার কীভাবে কাজ করে',
    howItWorksSub: 'প্রতিদিনের মাছের আকার ও বাজারদর ওঠানামা করায় আমরা হোয়াটসঅ্যাপে লাইভ ওজন ও দাম নিশ্চিত করে সম্পূর্ণ স্বচ্ছতা বজায় রাখি।',
    step1Title: 'মাছ ও ওজন বাছাই করুন',
    step1Desc: 'আপনার পছন্দের নদী বা সাগরের মাছ, আকার এবং কাটার ধরন নির্বাচন করুন।',
    step2Title: 'অর্ডার রিকোয়েস্ট পাঠান',
    step2Desc: 'ডেলিভারির ঠিকানা ও সময় দিয়ে সাবমিট করুন (একাউন্ট ছাড়াই অর্ডার করা যায়)।',
    step3Title: 'হোয়াটসঅ্যাপে লাইভ ওজন',
    step3Desc: 'আমাদের প্রতিনিধি ডিজিটাল স্কেলের আসল ছবি পাঠিয়ে সঠিক ওজন ও সকালের বাজারদর নিশ্চিত করবেন।',
    step4Title: 'বরফজাত সতেজ ডেলিভারি',
    step4Desc: 'স্বাস্থ্যসম্মতভাবে কেটে ও পরিষ্কার করে বরফ দিয়ে আপনার বাসায় দ্রুত পৌঁছে দেওয়া হবে।',
    trustedHeading: 'ঢাকার ৫,০০০+ পরিবারের বিশ্বস্ত পছন্দ',
    trustedSub: 'আমাদের নিয়মিত ক্রেতাদের বাস্তব অভিজ্ঞতা ও মতামত',
    faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর',
    freshCatch: 'তাজা সংগ্রহ',
    indicativePrice: 'আনুমানিক বাজারদর',
    indicativePriceRange: 'আনুমানিক দর সীমা',
    subjectToDailyCatch: 'দৈনিক বাজারদর সাপেক্ষে',
    inquireWhatsapp: 'হোয়াটসঅ্যাপে সরাসরি জানতে চান',
    addToCart: 'কার্টে যোগ করুন',
    addedToCart: 'কার্টে যোগ হয়েছে!',
    saveToWishlist: 'পছন্দের তালিকায় রাখুন',
    removeFromWishlist: 'পছন্দের তালিকা থেকে সরান',
    availableCatchesCount: 'টি তাজা মাছ সরাসরি জেলেদের কাছ থেকে পাওয়া যাচ্ছে',
    searchResultsFor: 'খোঁজার ফলাফল:',
    savedWishlistTitle: 'পছন্দের সংরক্ষিত মাছ',
    popularCatalogTitle: 'জনপ্রিয় তাজা মাছ',
    freshArrivalsTitle: 'আজকের নতুন সংগ্রহ',
    featuredCatalogTitle: 'বিশেষ বাছাইকৃত মাছ',
    filterAll: 'সকল',
    filterPopular: 'জনপ্রিয়',
    filterFreshArrivals: 'নতুন সংগ্রহ',
    filterFeatured: 'বিশেষ বাছাই',
    filterSaved: 'পছন্দের',
    sortPriceDesc: 'দাম: বেশি থেকে কম',
    sortPriceAsc: 'দাম: কম থেকে বেশি',
    sortPopular: 'সর্বাধিক জনপ্রিয়',
    sortNewest: 'সর্বশেষ সংগ্রহ',
    noFishFound: 'কোনো মাছ পাওয়া যায়নি',
    noFishFoundDesc: 'আপনার বর্তমান ফিল্টার বা অনুসন্ধানের সাথে মিল রয়েছে এমন কোনো মাছ পাওয়া যায়নি। অন্য কিছু লিখে খুঁজুন বা সব মাছ দেখুন।',
    noSavedFishDesc: 'আপনি এখনো কোনো মাছ পছন্দের তালিকায় সংরক্ষণ করেননি। যেকোনো মাছের কার্ডের হার্ট আইকনে ক্লিক করে সংরক্ষণ করুন।',
    resetFilters: 'ফিল্টার রিসেট করুন',
    home: 'হোম',
    categories: 'ক্যাটাগরি',
    offers: 'বিশেষ মাছ',
    orders: 'অর্ডার',
    cart: 'কার্ট',
    clickToEnlarge: 'বড় করে দেখুন',
    closeImage: 'ছবি বন্ধ করুন',
    catchOrigin: 'উৎস / নদী',
    chemicalTest: 'কেমিক্যাল পরীক্ষা',
    formalinFree: '১০০% ফরমালিনমুক্ত',
    pieceSpec: 'মাছের আকার ও ওজন:',
    indicativeRateLabel: 'আনুমানিক বাজারদর:',
    indicativeRateNote: 'ভোরের ঘাটে মাছ নামার ওপর ভিত্তি করে বাজারদর প্রতিদিন পরিবর্তিত হয়। ডেলিভারির আগে হোয়াটসঅ্যাপে স্কেলে আসল ওজন ও চূড়ান্ত মূল্য যাচাই করে নেওয়া হবে।',
    selectWeightQty: 'ওজন / পরিমাণ নির্বাচন করুন',
    cuttingPref: 'মাছ কাটা ও পরিষ্কারের ধরন:',
    indicativeEstimate: 'আনুমানিক মোট হিসাব:',
    orderViaWhatsapp: 'হোয়াটসঅ্যাপে অর্ডার',
    fishQualityDesc: 'মাছের গুণগত মান ও বিবরণ',
    similarCatches: 'একই ধরনের আরও তাজা মাছ',
    reviewCart: 'আপনার মাছের কার্ট পর্যালোচনা করুন',
    uniqueItemsSelected: 'টি মাছ কার্টে যোগ করা হয়েছে',
    clearCart: 'কার্ট খালি করুন',
    indicativeItemTotal: 'আইটেমের আনুমানিক মূল্য',
    removeItem: 'বাদ দিন',
    estimatedSummary: 'আনুমানিক খরচের হিসাব',
    indicativeFishSubtotal: 'মাছের আনুমানিক মূল্য',
    estimatedDeliveryFee: 'সম্ভাব্য ডেলিভারি চার্জ',
    free: 'ফ্রি',
    addMoreFreeDelivery: 'আরও যোগ করলে ফ্রি ডেলিভারি পাবেন!',
    addPrefix: 'আরও',
    indicativeTotal: 'আনুমানিক সর্বমোট',
    notPayingNowNote: 'আপনাকে এখন কোনো টাকা দিতে হচ্ছে না। আমাদের টিম ডিজিটাল স্কেলে আসল ওজন যাচাই করে হোয়াটসঅ্যাপে চূড়ান্ত মূল্য নিশ্চিত করবে।',
    proceedCheckout: 'ডেলিভারি ও কনফার্মেশনে এগিয়ে যান',
    freshnessWeightAssurance: 'সতেজতা ও সঠিক ওজনের নিশ্চয়তা',
    freshnessWeightAssuranceDesc: 'হোয়াটসঅ্যাপে স্কেলের আসল ছবি দেখুন এবং শুধুমাত্র নিশ্চিতকৃত ওজনের দাম পরিশোধ করুন।',
    cartEmpty: 'আপনার কার্টটি খালি',
    cartEmptyDesc: 'সরাসরি জেলেদের কাছ থেকে সংগৃহীত নদী ও সাগরের তাজা মাছ দেখতে ক্যাটালগ ঘুরে দেখুন।',
    browseFreshFish: 'তাজা মাছ দেখুন',
    loadingCart: 'কার্ট লোড হচ্ছে...',
    backToCart: 'কার্টে ফিরে যান',
    deliveryWhatsappConfirm: 'ডেলিভারি ও হোয়াটসঅ্যাপ কনফার্মেশন',
    orderSavedBackend: 'অর্ডার সফলভাবে সংরক্ষিত হয়েছে',
    orderRequestSubmitted: 'অর্ডার রিকোয়েস্ট জমা হয়েছে!',
    orderRefIntro: 'আপনার অর্ডার রেফারেন্স নম্বর হলো',
    orderRefSuffix: 'আজকের তাজা মাছের আসল ওজন যাচাই ও চূড়ান্ত মূল্য নিশ্চিত করতে নিচের বাটনে ক্লিক করে হোয়াটসঅ্যাপে এগিয়ে যান।',
    confirmFinalPriceWa: 'হোয়াটসঅ্যাপে চূড়ান্ত মূল্য নিশ্চিত করুন',
    openWaDesc: 'আপনার সম্পূর্ণ অর্ডার তালিকা ও ঠিকানাসহ আমাদের হোয়াটসঅ্যাপে সরাসরি চ্যাট শুরু করতে নিচে ক্লিক করুন।',
    openWaNow: 'এখনই হোয়াটসঅ্যাপ খুলুন',
    copiedClipboard: 'মেসেজ কপি হয়েছে!',
    copyWaMessage: 'হোয়াটসঅ্যাপ মেসেজ কপি করুন',
    customerLabel: 'ক্রেতা',
    deliverySlotLabel: 'ডেলিভারি সময়',
    requestedFishItems: 'অর্ডারকৃত মাছের তালিকা:',
    indicativeSubDelivery: 'আনুমানিক মূল্য + ডেলিভারি চার্জ',
    trackThisOrder: 'এই অর্ডারটি ট্র্যাক করুন',
    continueShopping: 'আরও মাছ দেখুন',
    deliveryContactDetails: 'ডেলিভারি ও যোগাযোগের তথ্য',
    noAccountReq: 'অর্ডার করতে কোনো একাউন্ট লাগবে না। সকালের মাছ ডেলিভারির জন্য সঠিক তথ্য দিন।',
    fullNameReq: 'পূর্ণ নাম *',
    fullNamePlaceholder: 'যেমন: শাকিল হাসান',
    phoneReq: 'মোবাইল নম্বর (হোয়াটসঅ্যাপ সচল) *',
    phonePlaceholder: 'যেমন: 01712345678',
    emailOpt: 'ইমেইল ঠিকানা (ঐচ্ছিক)',
    deliveryAreaReq: 'ডেলিভারি এলাকা (ঢাকা) *',
    completeAddressReq: 'সম্পূর্ণ ডেলিভারি ঠিকানা *',
    addressPlaceholder: 'বাসা নং, রোড নং, সেক্টর/ব্লক, ফ্ল্যাট ও তলা',
    preferredSlotReq: 'পছন্দের ডেলিভারি সময় *',
    specialNotesLabel: 'মাছ কাটা ও পরিষ্কার সংক্রান্ত বিশেষ নির্দেশনা',
    specialNotesPlaceholder: 'যেমন: ইলিশের ডিম অক্ষত রাখবেন, রুই মাছ বড় পিস করবেন...',
    submittingReq: 'অর্ডার জমা হচ্ছে...',
    submitOrderContinueWa: 'অর্ডার জমা দিন ও হোয়াটসঅ্যাপে যান',
    cartItemsCount: 'কার্টের মাছ',
    noAdvancePayment: 'কোনো অগ্রিম পেমেন্ট লাগবে না',
    noAdvancePaymentDesc: 'মাছ ওজন করার পর হোয়াটসঅ্যাপে সকালের বাজারদর নিশ্চিত করা হবে।',
    emptyCartSubmitError: 'আপনার কার্ট খালি। অর্ডার দেওয়ার আগে অনুগ্রহ করে মাছ কার্টে যোগ করুন।',
    incompleteFormError: 'অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর এবং ডেলিভারির সম্পূর্ণ ঠিকানা দিন।',
    submitFailedError: 'অর্ডার জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে তথ্য যাচাই করে আবার চেষ্টা করুন।',
    trackSeafoodOrder: 'আপনার মাছের অর্ডার ট্র্যাক করুন',
    trackHeroTitle: 'আপনার তাজা মাছের অর্ডার ট্র্যাক করুন',
    trackHeroSub: 'আপনার অর্ডার আইডি (যেমন: FD-2026-1001) অথবা মোবাইল নম্বর লিখুন',
    trackInputPlaceholder: 'FD-2026-XXXX অথবা 017XXXXXXXX',
    searching: 'খোঁজা হচ্ছে...',
    orderIdLabel: 'অর্ডার আইডি',
    placedOn: 'অর্ডার সময়:',
    statusLabel: 'অবস্থা:',
    waConfirmedBadge: 'হোয়াটসঅ্যাপে নিশ্চিতকৃত',
    orderProgress: 'অর্ডারের অগ্রগতি:',
    indicativeRequestedTotal: 'আনুমানিক সম্ভাব্য মোট:',
    finalWaConfirmedAmount: 'হোয়াটসঅ্যাপে চূড়ান্ত মূল্য:',
    pendingScaleConfirm: 'ডিজিটাল স্কেলে ওজন যাচাই চলছে',
    chatOnWhatsapp: 'হোয়াটসঅ্যাপে কথা বলুন',
    orderedCatchItems: 'অর্ডারকৃত মাছসমূহ:',
    requestedQty: 'চাহিদাকৃত পরিমাণ:',
    exactScaleWeight: 'নিশ্চিতকৃত ওজন:',
    cutPrefix: 'কাটিং:',
    notePrefix: 'নোট:',
    deliveryAddressLabel: 'ডেলিভারি ঠিকানা:',
    slotLabel: 'সময়:',
    loadingOrderTracker: 'অর্ডার ট্র্যাকার লোড হচ্ছে...',
    orderNotFoundPrefix: 'এই তথ্য দিয়ে কোনো অর্ডার পাওয়া যায়নি:',
    orderNotFoundSuffix: 'অনুগ্রহ করে আপনার অর্ডার আইডি (যেমন: FD-2026-1001) বা মোবাইল নম্বরটি আবার যাচাই করুন।',
    statusSteps: {
      pending_confirmation: 'যাচাইয়ের অপেক্ষায়',
      price_confirmed: 'হোয়াটসঅ্যাপে দাম নিশ্চিত',
      confirmed: 'অর্ডার নিশ্চিত ও নির্ধারিত',
      processing: 'হাইজেনিক কাটিং ও আইস প্যাকিং',
      out_for_delivery: 'ডেলিভারির পথে',
      delivered: 'সতেজভাবে ডেলিভারি সম্পন্ন',
      cancelled: 'বাতিল',
      rejected: 'প্রত্যাখ্যাত',
    },
    footerAbout: 'ফিশ ডক বাংলাদেশের অন্যতম বিশ্বস্ত ফরমালিনমুক্ত তাজা মাছের ই-কমার্স প্ল্যাটফর্ম। পদ্মা, মেঘনা ও বঙ্গোপসাগরের বিশ্বস্ত জেলেদের কাছ থেকে ভোরে সংগৃহীত মাছ হোয়াটসঅ্যাপে ওজন নিশ্চিত করে বরফজাত প্যাকিংয়ে সরাসরি আপনার বাসায় পৌঁছে দেওয়া হয়।',
    waHelpline: 'হোয়াটসঅ্যাপ হেল্পলাইন',
    callUs: 'কল করুন',
    fishVarieties: 'মাছের ধরনসমূহ',
    catRiver: 'পদ্মা ও মেঘনার নদীর মাছ',
    catSea: 'বঙ্গোপসাগরের সামুদ্রিক মাছ',
    catPrawn: 'গলদা ও বাগদা চিংড়ি',
    catCrab: 'সুন্দরবনের জীবন্ত কাদা কাঁকড়া',
    catLive: 'দেশি জ্যান্ত মাছ',
    catPremium: 'স্পেশাল ও বড় সাইজের মাছ',
    customerSupport: 'গ্রাহক সেবা',
    trackYourOrder: 'অর্ডার ট্র্যাক করুন',
    howWaOrderingWorks: 'হোয়াটসঅ্যাপ অর্ডার প্রক্রিয়া',
    faqsFreshness: 'প্রশ্নোত্তর ও সতেজতার নিশ্চয়তা',
    dhakaDeliveries: 'ঢাকায় ডেলিভারি: সকাল ৭:০০ – রাত ৮:০০',
    contactHubs: 'যোগাযোগ ও হাব',
    hubAddress: 'ঘাট নং ৪, সদরঘাট ও মিরপুর-১ মৎস্য আড়ত হাব, ঢাকা-১২১৬',
    priceIntegrityTitle: 'মূল্য স্বচ্ছতার নিশ্চয়তা:',
    priceIntegrityDesc: 'প্রতিদিন ঘাটে মাছের সরবরাহ ও জোয়ার-ভাটার ওপর নির্ভর করে মাছের দাম পরিবর্তিত হওয়ায় ওয়েবসাইটে আনুমানিক বাজারদর দেখানো হয়। ডেলিভারির আগে আমাদের টিম ডিজিটাল স্কেলে আসল ওজন যাচাই করে হোয়াটসঅ্যাপে চূড়ান্ত দাম ও সাইজ নিশ্চিত করে।',
    copyright: 'ফিশ ডক বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত।',
    engineeredWith: 'যত্ন ও বিশ্বস্ততার সাথে নির্মিত',
    forSeafoodLovers: 'খাঁটি তাজা মাছপ্রেমীদের জন্য।',
  },
} as const;

export function useTranslation() {
  const storeLang = useLanguageStore((s) => s.lang);
  const setLang = useLanguageStore((s) => s.setLang);
  const toggleLang = useLanguageStore((s) => s.toggleLang);
  const mounted = useIsMounted();

  const lang: Language = mounted ? storeLang : 'en';
  const t = TRANSLATIONS[lang];

  return { lang, setLang, toggleLang, t, mounted };
}
