// Language configuration for Google Translate integration
export const LANGUAGES = {
  'en': { name: 'English', nativeName: 'English', flag: '🇺🇸' },
  'es': { name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  'fr': { name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  'de': { name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  'it': { name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  'pt': { name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
  'ru': { name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  'ja': { name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  'ko': { name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  'zh-CN': { name: 'Chinese (Simplified)', nativeName: '中文 (简体)', flag: '🇨🇳' },
  'zh-TW': { name: 'Chinese (Traditional)', nativeName: '中文 (繁體)', flag: '🇹🇼' },
  'ar': { name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  'hi': { name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  'bn': { name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
  'ta': { name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  'te': { name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  'ur': { name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰' },
  'fa': { name: 'Persian', nativeName: 'فارسی', flag: '🇮🇷' },
  'he': { name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱' },
  'tr': { name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
  'th': { name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
  'vi': { name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
  'sw': { name: 'Swahili', nativeName: 'Kiswahili', flag: '🇰🇪' },
  'am': { name: 'Amharic', nativeName: 'አማርኛ', flag: '🇪🇹' },
  'or': { name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  'ne': { name: 'Nepali', nativeName: 'नेपाली', flag: '🇳🇵' },
  'si': { name: 'Sinhala', nativeName: 'සිංහල', flag: '🇱🇰' },
  'km': { name: 'Khmer', nativeName: 'ភាសាខ្មែរ', flag: '🇰🇭' },
  'my': { name: 'Burmese', nativeName: 'မြန်မာဘာသာ', flag: '🇲🇲' },
  'mn': { name: 'Mongolian', nativeName: 'Монгол', flag: '🇲🇳' },
  'lo': { name: 'Lao', nativeName: 'ພາສາລາວ', flag: '🇱🇦' },
  'dv': { name: 'Dhivehi', nativeName: 'ދިވެހި', flag: '🇲🇻' },
  'dz': { name: 'Dzongkha', nativeName: 'རྫོང་ཁ', flag: '🇧🇹' }
};

// Default language
export const DEFAULT_LANGUAGE = 'en';

// Helper function to get language info
export const getLanguageInfo = (code) => {
  return LANGUAGES[code] || LANGUAGES[DEFAULT_LANGUAGE];
};

// Helper function to get all supported languages
export const getSupportedLanguages = () => {
  return Object.entries(LANGUAGES).map(([code, info]) => ({
    code,
    ...info
  }));
};
