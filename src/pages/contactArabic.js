// Arabic for text that only the contact page uses.
// Everything else on the page comes from src/i18n/arabicText.js.
export const contactArabic = {
  'Premium flowers, fresh fruits, and elegant decorations for your home, hotel, business, or special occasion in Doha and across Qatar.': 'زهور فاخرة وفواكه طازجة وتنسيقات أنيقة لمنزلكم أو فندقكم أو أعمالكم أو مناسباتكم الخاصة في الدوحة وجميع أنحاء قطر.',
  'Bouquet of red, pink and white roses with a view of the Doha skyline': 'باقة ورد حمراء ووردية وبيضاء مع إطلالة على أفق الدوحة',
  'Start an Enquiry': 'ابدأوا استفساركم',
  'Flower Delivery in Doha': 'توصيل الزهور في الدوحة',
  'Fresh & Premium Quality': 'جودة فاخرة وطازجة',
  'For Homes, Hotels & Businesses': 'للمنازل والفنادق والشركات',
  'Wholesale Flowers & Fruits': 'الزهور والفواكه بالجملة',
  'Custom Bouquets & Arrangements': 'باقات وتنسيقات مخصصة',
  'For Homes, Hotels, Companies & Events': 'للمنازل والفنادق والشركات والفعاليات',
  'Flexible Packages': 'باقات خدمات مرنة',
  'Get a Quick Quote': 'اطلبوا عرض سعر',
  'Fresh flowers in glass vases on a florist counter': 'زهور طازجة في مزهريات زجاجية على طاولة محل الزهور',
  'Call Us:': 'اتصلوا بنا:',
  'Premium Selection': 'تشكيلة فاخرة',
  'Handpicked fresh flowers & fruits': 'زهور وفواكه طازجة منتقاة بعناية',
  'Delivery Enquiries': 'استفسارات التوصيل',
  'Doha and nearby areas': 'الدوحة والمناطق القريبة',
  'B2B & B2C Services': 'خدمات للشركات والأفراد',
  'For individuals and businesses': 'للأفراد وقطاع الأعمال',
  'Flexible Options': 'خيارات مرنة',
  'Packages for every need': 'باقات تناسب كل احتياج',
  'Request an Enquiry': 'أرسلوا استفساركم',
  "Let us know your requirements and we'll get in touch shortly.": 'أخبرونا بمتطلباتكم وسنتواصل معكم قريباً.',
  'Your name': 'اسمكم',
  'What do you need?': 'ماذا تحتاجون؟',
  '(Select all that apply)': '(اختاروا كل ما ينطبق)',
  'Bouquet': 'باقة زهور',
  'Decoration': 'تنسيق وديكور',
  'Wholesale': 'جملة',
  'Event': 'فعالية',
  'Opens in WhatsApp, ready for you to send.': 'يُفتح في واتساب جاهزاً للإرسال.',
  'Your enquiry is ready in WhatsApp. Press send there to reach our team. If WhatsApp did not open, use this link.': 'استفساركم جاهز في واتساب. اضغطوا إرسال هناك ليصل إلى فريقنا. إذا لم يُفتح واتساب، استخدموا هذا الرابط.',
  'Fruit basket and a bouquet of pink and white roses on a marble table': 'سلة فواكه وباقة ورد وردية وبيضاء على طاولة رخامية',
  'Quick Links': 'روابط سريعة',
  'Our Services': 'خدماتنا',
  'Follow Us': 'تابعونا',
}

/** Contact page text first, then the site's shared text. */
export function createContactText(language, translate) {
  return (text, values) => (language === 'ar' && contactArabic[text]) || translate(text, values)
}
