export const categories = [
  { id: 'phone', label: 'موبایل', emoji: '📱' },
  { id: 'bag', label: 'کیف', emoji: '👜' },
  { id: 'documents', label: 'مدارک', emoji: '🪪' },
  { id: 'laptop', label: 'لپ‌تاپ', emoji: '💻' },
  { id: 'keys', label: 'کلید', emoji: '🔑' },
  { id: 'pets', label: 'حیوانات', emoji: '🐾' },
  { id: 'other', label: 'سایر', emoji: '📦' }
];

export const cities = ['تهران', 'کرج', 'اصفهان', 'شیراز', 'مشهد', 'تبریز', 'رشت', 'اهواز', 'یزد', 'قم'];

const ago = (days) => new Date(Date.now() - days * 86400000).toISOString();
const dateAgo = (days) => new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);

export const sampleAds = [
  { id: 'sample-1', type: 'lost', category: 'phone', title: 'گوشی آیفون با قاب آبی', description: 'گوشی آیفون ۱۳ با قاب سیلیکونی آبی تیره. تصویر یک گربه روی صفحه قفل است. اگر پیدایش کرده‌اید ممنون می‌شوم خبر بدهید.', city: 'تهران', location: 'محدوده پارک آب‌وآتش', date: dateAgo(1), createdAt: ago(1), emoji: '📱', isMine: false },
  { id: 'sample-2', type: 'found', category: 'documents', title: 'کیف مدارک پیدا شده', description: 'یک کیف مدارک کوچک مشکی نزدیک ایستگاه مترو پیدا شده. برای اطمینان، مشخصات داخل کیف را اینجا منتشر نمی‌کنیم.', city: 'تهران', location: 'ایستگاه مترو تئاتر شهر', date: dateAgo(2), createdAt: ago(2), emoji: '🪪', isMine: false },
  { id: 'sample-3', type: 'lost', category: 'pets', title: 'گربه نارنجی به نام پیشی', description: 'گربه نارنجی‌رنگ با قلاده سبز، بسیار آرام و خانگی. آخرین بار اطراف محله گلسار دیده شده است.', city: 'رشت', location: 'محله گلسار', date: dateAgo(2), createdAt: ago(2), emoji: '🐾', isMine: false },
  { id: 'sample-4', type: 'found', category: 'keys', title: 'دسته‌کلید با جاکلیدی چوبی', description: 'یک دسته‌کلید با سه کلید و جاکلیدی چوبی پیدا شده. برای حفظ امنیت، جزئیات بیشتری نوشته نشده است.', city: 'اصفهان', location: 'نزدیک پل خواجو', date: dateAgo(3), createdAt: ago(3), emoji: '🔑', isMine: false },
  { id: 'sample-5', type: 'lost', category: 'bag', title: 'کوله‌پشتی خاکستری', description: 'کوله‌پشتی خاکستری با یک دفتر طراحی و قمقمه داخل آن. روی بند سمت راست یک وصله کوچک دارد.', city: 'شیراز', location: 'اطراف باغ ارم', date: dateAgo(4), createdAt: ago(4), emoji: '🎒', isMine: false },
  { id: 'sample-6', type: 'found', category: 'phone', title: 'گوشی اندرویدی پیدا شده', description: 'گوشی اندرویدی مشکی‌رنگ در تاکسی اینترنتی پیدا شده. مدل و تصویر پس‌زمینه را مالک می‌تواند برای تطبیق توصیف کند.', city: 'کرج', location: 'محدوده عظیمیه', date: dateAgo(5), createdAt: ago(5), emoji: '📱', isMine: false },
  { id: 'sample-7', type: 'lost', category: 'laptop', title: 'لپ‌تاپ نقره‌ای ۱۴ اینچ', description: 'لپ‌تاپ نقره‌ای با برچسب کوچکی در پشت دستگاه. احتمالاً در فضای کار اشتراکی جا مانده است.', city: 'مشهد', location: 'بلوار سجاد', date: dateAgo(6), createdAt: ago(6), emoji: '💻', isMine: false },
  { id: 'sample-8', type: 'found', category: 'bag', title: 'کیف دستی قهوه‌ای', description: 'کیف دستی قهوه‌ای پیدا شده. یک وسیله با نشانه خاص داخل آن است؛ لطفاً برای تحویل، نشانه را توضیح دهید.', city: 'تبریز', location: 'پارک ائل‌گلی', date: dateAgo(7), createdAt: ago(7), emoji: '👜', isMine: false },
  { id: 'sample-9', type: 'lost', category: 'documents', title: 'کارت دانشجویی گم شده', description: 'کارت دانشجویی با قاب شفاف در مسیر دانشگاه تا ایستگاه اتوبوس گم شده است. اطلاعات هویتی برای حفظ حریم خصوصی منتشر نشده.', city: 'اصفهان', location: 'اطراف دانشگاه اصفهان', date: dateAgo(8), createdAt: ago(8), emoji: '🪪', isMine: false }
];
