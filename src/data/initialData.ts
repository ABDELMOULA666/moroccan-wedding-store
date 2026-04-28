import { StoreData } from '../types';

export const initialData: StoreData = {
  storeName: 'Bilal Style',
  hero: {
    title: 'BILAL STYLE',
    subtitle: 'أناقة الأعراس المغربية',
    description: 'نقدم لكم أرقى تشكيلة من ملابس الأعراس المغربية التقليدية والحديثة - تكشيطة، قفطان، وكستيمات رجالية بأعلى جودة وأفضل الأسعار للبيع والكراء',
  },
  products: [
    { id: '1', name: 'تكشيطة ملكية ذهبية', category: 'takchita', price: 4500, rentalPrice: 800, description: 'تكشيطة ملكية فاخرة باللون الذهبي، مطرزة يدوياً بخيوط الذهب والفضة، تأتي مع حزام مميز وقطعتين. تصميم راقي يناسب العرائس.', image: '/images/takchita-1.jpg', available: true, forSale: true, forRent: true, sizes: ['S', 'M', 'L', 'XL'], colors: ['ذهبي', 'عاجي'], featured: true },
    { id: '2', name: 'تكشيطة زفاف حمراء', category: 'takchita', price: 3800, rentalPrice: 700, description: 'تكشيطة زفاف باللون الأحمر الملكي، مزينة بتطريز فاخر بالخيوط الذهبية. تصميم عصري يحافظ على الطابع المغربي الأصيل.', image: '/images/takchita-2.jpg', available: true, forSale: true, forRent: true, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['أحمر', 'عنابي'], featured: true },
    { id: '3', name: 'تكشيطة أزرق ملكي', category: 'takchita', price: 4200, rentalPrice: 750, description: 'تكشيطة فاخرة بالأزرق الملكي، مطرزة بتصاميم هندسية مغربية تقليدية مع لمسات عصرية. القماش من الحرير الفاخر.', image: '/images/takchita-3.jpg', available: true, forSale: true, forRent: true, sizes: ['M', 'L', 'XL'], colors: ['أزرق ملكي'], featured: false },
    { id: '4', name: 'قفطان حرير أخضر', category: 'caftan', price: 2800, rentalPrice: 500, description: 'قفطان أخضر زمردي من الحرير الطبيعي الفاخر، مزين بتطريز يدوي دقيق بالخيوط الذهبية.', image: '/images/caftan-1.jpg', available: true, forSale: true, forRent: true, sizes: ['S', 'M', 'L', 'XL'], colors: ['أخضر زمردي'], featured: true },
    { id: '5', name: 'قفطان ملكي ذهبي', category: 'caftan', price: 3200, rentalPrice: 600, description: 'قفطان ملكي ذهبي فاخر، مصنوع من أجود أنواع الأقمشة ومطرز يدوياً بتصاميم مغربية أصيلة.', image: '/images/caftan-2.jpg', available: true, forSale: true, forRent: true, sizes: ['S', 'M', 'L'], colors: ['ذهبي', 'أسود'], featured: true },
    { id: '6', name: 'قفطان وردي فاخر', category: 'caftan', price: 2600, rentalPrice: 450, description: 'قفطان وردي فاخر بتصميم عصري أنيق، مزين بأحجار كريستالية وتطريز فضي دقيق.', image: '/images/caftan-3.jpg', available: true, forSale: true, forRent: true, sizes: ['S', 'M', 'L', 'XL'], colors: ['وردي', 'فوشيا'], featured: false },
    { id: '7', name: 'جلابة وقفطان رجالي', category: 'men-suits', price: 3500, rentalPrice: 600, description: 'طقم رجالي فاخر يتكون من جلابة بيضاء وقفطان مزين بتطريز ذهبي. يناسب العريس في ليلة الزفاف.', image: '/images/suit-1.jpg', available: true, forSale: true, forRent: true, sizes: ['M', 'L', 'XL', 'XXL'], colors: ['أبيض', 'أبيض وذهبي'], featured: true },
    { id: '8', name: 'كستيم رجالي كلاسيكي', category: 'men-suits', price: 2800, rentalPrice: 500, description: 'كستيم رجالي كلاسيكي بألوان داكنة أنيقة، مصنوع من قماش فاخر مع لمسات مغربية تقليدية.', image: '/images/suit-2.jpg', available: true, forSale: true, forRent: true, sizes: ['M', 'L', 'XL', 'XXL', 'XXXL'], colors: ['كحلي', 'أسود'], featured: false },
    { id: '9', name: 'طقم رجالي فاخر', category: 'men-suits', price: 4000, rentalPrice: 700, description: 'طقم رجالي فاخر من الدرجة الأولى، يتكون من جلباب وقفطان وسلهام بتصميم موحد.', image: '/images/suit-3.jpg', available: true, forSale: true, forRent: true, sizes: ['M', 'L', 'XL', 'XXL'], colors: ['كريمي', 'أبيض'], featured: true },
  ],
  about: {
    title: 'من نحن',
    description: 'Bilal Style هو متجر متخصص في ملابس الأعراس المغربية التقليدية والحديثة. نحرص على تقديم أرقى التشكيلات من التكشيطة والقفطان والكستيمات الرجالية، كلها مصنوعة بعناية فائقة من أفضل الخامات.',
    features: ['تطريز يدوي أصيل', 'أجود الخامات والأقمشة', 'خدمة البيع والكراء', 'تعديل وتفصيل حسب الطلب', 'توصيل لجميع المدن', 'ضمان الجودة'],
  },
  contact: {
    phone: '+212 600 000 000',
    email: 'contact@bilalstyle.ma',
    address: 'شارع محمد الخامس، الدار البيضاء، المغرب',
    whatsapp: '212600000000',
  },
  settings: {
    storeName: 'Bilal Style',
    currency: 'درهم',
    whatsappMessage: 'مرحبا، أريد الاستفسار عن منتجاتكم',
    socialMedia: {
      facebookUrl: 'https://facebook.com/bilalstyle',
      instagramUrl: 'https://instagram.com/bilalstyle',
      tiktokUrl: 'https://tiktok.com/@bilalstyle',
      whatsappCatalogUrl: '',
    },
    marketing: {
      facebookPixelId: '',
      tiktokPixelId: '',
      googleAnalyticsId: '',
    },
    delivery: [
      { id: 'casablanca', name: 'الدار البيضاء', fee: 30, freeAbove: 3000, enabled: true },
      { id: 'rabat', name: 'الرباط', fee: 50, freeAbove: 4000, enabled: true },
      { id: 'marrakech', name: 'مراكش', fee: 60, freeAbove: 5000, enabled: true },
      { id: 'fes', name: 'فاس', fee: 55, freeAbove: 4500, enabled: true },
      { id: 'tanger', name: 'طنجة', fee: 70, freeAbove: 5000, enabled: true },
      { id: 'agadir', name: 'أكادير', fee: 70, freeAbove: 5000, enabled: true },
      { id: 'other', name: 'مدن أخرى', fee: 80, freeAbove: 6000, enabled: true },
    ],
    defaultDeliveryFee: 50,
    freeDeliveryAbove: 5000,
  },
};
