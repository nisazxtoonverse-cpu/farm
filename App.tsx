import { useState, useEffect, useRef } from 'react';

// Navigation items in Sinhala
const navItems = [
  { id: 'home', label: 'මුල් පිටුව' },
  { id: 'smart-farming', label: 'ස්මාර්ට් ගොවිතැන' },
  { id: 'crop-guides', label: 'වගා මාර්ගෝපදේශ' },
  { id: 'weather', label: 'කාලගුණ තොරතුරු' },
  { id: 'market', label: 'වෙළෙඳපොළ මිල ගණන්' },
  { id: 'assistant', label: 'කෘෂි සහායක' },
  { id: 'community', label: 'ගොවි ප්‍රජාව' },
  { id: 'about', label: 'අප ගැන' },
  { id: 'contact', label: 'සම්බන්ධ වන්න' },
];

// Smart farming technologies data
const smartFarmingTech = [
  {
    icon: '💧',
    title: 'බිංදු මට්ටම් ජල සැපයුම',
    description: 'ජලය කාර්යක්ෂමව භාවිතා කරමින් ශාක මුල් ප්‍රදේශයට කෙලින්ම ජලය ලබා දෙන නවීන ජල සැපයුම් ක්‍රමයකි.',
    benefits: ['ජල ඉතිරිය 60%', 'වීර්ජන අවම', 'ශාක වර්ධනය වැඩි'],
  },
  {
    icon: '🏠',
    title: 'හරිතාගාර වගාව',
    description: 'පාලිත පරිසරයකში එළවළු හා මල් වගා කිරීමේ නවීන ක්‍රමවේදයකි. දේශගුණය පාලනය කරමින් වසර පුරා වගා කළ හැක.',
    benefits: ['වසර පුරා වගාව', 'පළිබෝධක නිවාරණය', 'අධික අස්වැන්න'],
  },
  {
    icon: '🌱',
    title: 'ජලජ වගාව (Hydroponics)',
    description: 'පසක් නොමැතිව ජලයේ ලුණු ද්‍රාවණ භාවිතයෙන් ශාක වගා කිරීමේ තාක්ෂණයකි. නගර ප්‍රදේශවලට සුදුසුයි.',
    benefits: ['පස අවශ්‍ය නැත', 'ඉක්මන් වර්ධනය', 'ස්ථාන ඉතිරිය'],
  },
  {
    icon: '🤖',
    title: 'ස්වයංක්‍රීය ජල සැපයුම',
    description: 'සංවේදක සහ IoT තාක්ෂණය භාවිතා කරමින් පසේ තෙතමනය අනුව ස්වයංක්‍රීයව ජලය සැපයුම් කිරීම.',
    benefits: ['කාල ඉතිරිය', 'නිවැරදි ජල සැපයුම', 'දුරස්ථ පාලනය'],
  },
  {
    icon: '🔬',
    title: 'පස් නිරීක්ෂණ තාක්ෂණය',
    description: 'පසේ pH අගය, පෝෂක මට්ටම, තෙතමනය යනාදිය තත්‍ය කාලීනව නිරීක්ෂණය කිරීමේ උපකරණ.',
    benefits: ['තත්‍ය තොරතුරු', 'නිවැරදි පොහොර යෙදීම', 'පස් සෞඛ්‍ය වැඩිදියුණු'],
  },
  {
    icon: '🚁',
    title: 'කෘෂිකර්ම ඩ්‍රෝන',
    description: 'ගුවන් යානා මගින් වගා බිම් නිරීක්ෂණය, පළිබෝධනාශක ඉසීම සහ සෞඛ්‍ය තක්සේරුව සිදු කිරීම.',
    benefits: ['වේගවත් ඉසීම', 'නිවැරදි ඉලක්කගත', 'ශ්‍රම ඉතිරිය'],
  },
  {
    icon: '⚙️',
    title: 'ස්මාර්ට් ගොවිපල උපකරණ',
    description: 'GPS, ස්වයංක්‍රීය පාලන පද්ධති සහ දත්ත විශ්ලේෂණය සහිත නවීන ගොවිපල යන්ත්‍රෝපකරණ.',
    benefits: ['කාර්යක්ෂමතාව වැඩි', 'ශ්‍රම අවශ්‍යතා අඩු', 'දත්ත පාදක තීරණ'],
  },
  {
    icon: '♻️',
    title: 'තිරසාර කෘෂිකර්මය',
    description: 'පරිසර හිතකාමී ගොවිතැන් ක්‍රමවේදයන් මගින් දීර්ඝකාලීන ඵලදායිතාව සහ පරිසර සංරක්ෂණය.',
    benefits: ['පරිසර ආරක්ෂාව', 'දීර්ඝකාලීන ඵලදායිතාව', 'ජෛව විවිධත්වය'],
  },
];

// Crop cultivation data
const cropData = [
  {
    name: 'වී වගාව',
    category: 'धान්‍ය',
    icon: '🌾',
    soil: 'මැටි මැටි පස, මෘදු පස',
    climate: 'උෂ්ණ කලාපීය, වර්ෂාපතනය 1000mm+',
    planting: 'බීජ සිටුවීම - මාර්තු/අප්‍රේල්',
    water: 'දිනපතා ජල සැපයුම අවශ්‍ය',
    fertilizer: 'යූරියා, TSP, MOP සංයෝජනය',
    pests: 'කඳ කෘමීන්, දිලීර රෝග',
    harvest: 'මාස 3-4',
    duration: 'දින 90-150',
  },
  {
    name: 'එළවළු වගාව',
    category: 'එළවළු',
    icon: '🥬',
    soil: 'සැහැල්ලු මැටි පස, හොඳ ජල වහනය',
    climate: 'සමශීතෝෂ්ණ, උෂ්ණත්වය 15-30°C',
    planting: 'බීජ සිටුවීම හෝ පැළ සිටුවීම',
    water: 'දිනපතා මෘදු ජල සැපයුම',
    fertilizer: 'කොම්පෝස්ට්, NPK පොහොර',
    pests: 'දිලීර, කෘමීන්, වෛරස',
    harvest: 'වර්ගය අනුව දින 45-90',
    duration: 'දින 45-120',
  },
  {
    name: 'තේ වගාව',
    category: 'මුදල් බෝග',
    icon: '🍵',
    soil: 'ඇසිඩික් පස, හොඳ ජල වහනය',
    climate: 'කඳුකර කලාප, උෂ්ණත්වය 15-25°C',
    planting: 'පැළ සිටුවීම - මාර්තු/අප්‍රේල්',
    water: 'වාර්ෂික වර්ෂාපතනය 1500mm+',
    fertilizer: 'TSP, MOP, සල්ෆේට් ඔෆ් ඇමෝනියා',
    pests: 'තේ කුරුල්ලන්, දිලීර රෝග',
    harvest: 'දින 7-14 අන්තර වලින්',
    duration: 'වසර 3-5 (පළමු අස්වැන්න)',
  },
  {
    name: 'පොල් වගාව',
    category: 'මුදල් බෝග',
    icon: '🥥',
    soil: 'වැලි මැටි පස, වෙරළබඩ ප්‍රදේශ',
    climate: 'උෂ්ණ කලාපීය, වර්ෂාපතනය 1500mm+',
    planting: 'පැළ සිටුවීම - මීටර් 7.5 x 7.5 පරතරය',
    water: 'නිතිපතා ජල සැපයුම',
    fertilizer: 'පොල් පොහොර මිශ්‍රණය, කොම්පෝස්ට්',
    pests: 'රයිනොසිරස්, කළු කුරුල්ලා',
    harvest: 'මාස 11-12 (පොල් ගෙඩිය)',
    duration: 'වසර 5-6 (පළමු අස්වැන්න)',
  },
  {
    name: 'පළතුරු වගාව',
    category: 'පළතුරු',
    icon: '🍎',
    soil: 'ගැඹුරු මැටි පස, හොඳ ජල වහනය',
    climate: 'උෂ්ණ කලාපීය, හිරු එළිය බහුල',
    planting: 'පැළ සිටුවීම - වර්ෂා කාලය',
    water: 'සතිපතා ගැඹුරු ජල සැපයුම',
    fertilizer: 'කොම්පෝස්ට්, NPK, කොළ පොහොර',
    pests: 'පළතුරු මැස්සන්, දිලීර',
    harvest: 'වර්ගය අනුව මාස 3-12',
    duration: 'වසර 1-3 (වර්ගය අනුව)',
  },
  {
    name: 'කුළු බෝග වගාව',
    category: 'කුළු බෝග',
    icon: '🌶️',
    soil: 'මැටි මැටි පස, හොඳ ජල වහනය',
    climate: 'උෂ්ණ, තෙතමනය සහිත',
    planting: 'බීජ/පැළ සිටුවීම',
    water: 'මධ්‍යම ජල සැපයුම',
    fertilizer: 'කොම්පෝස්ට්, NPK පොහොර',
    pests: 'කුරුල්ලන්, නමටෝඩ්, දිලීර',
    harvest: 'දින 60-120',
    duration: 'මාස 2-6',
  },
];

// Weather data for Sri Lankan districts (demonstration)
const districts = [
  'කොළඹ', 'මහනුවර', 'ගාල්ල', 'යාපනය', 'අනුරාධපුරය',
  'මාතලේ', 'රත්නපුර', 'බදුල්ල', 'කුරුණෑගල', 'ත්‍රිකුණාමලය',
  'හම්බන්තොට', 'නුවරඑළිය', 'කිලිනොච්චි', 'මුලතිව්', 'පොළොන්නරුව'
];

const generateWeatherData = (district: string) => {
  const baseTemp = 27 + Math.floor(Math.random() * 8);
  return {
    district,
    temp: baseTemp,
    condition: ['සුළං සහිත', 'වලාකුළු සහිත', 'හිරු එළිය', 'තැනින් තැන වැසි', 'වැසි සහිත'][Math.floor(Math.random() * 5)],
    humidity: 60 + Math.floor(Math.random() * 30),
    wind: 5 + Math.floor(Math.random() * 20),
    rainfall: Math.floor(Math.random() * 15),
    icon: ['☀️', '⛅', '🌤️', '🌦️', '🌧️'][Math.floor(Math.random() * 5)],
  };
};

// Market prices data (demonstration)
const marketPrices = [
  { name: 'ලොකු ලූණු', category: 'එළවළු', price: 450, unit: 'කිලෝ', change: 'up', changeValue: 5.2 },
  { name: 'සුදු ලූණු', category: 'එළවළු', price: 580, unit: 'කිලෝ', change: 'down', changeValue: 3.1 },
  { name: 'අල', category: 'එළවළු', price: 380, unit: 'කිලෝ', change: 'up', changeValue: 2.8 },
  { name: 'තක්කාලි', category: 'එළවළු', price: 320, unit: 'කිලෝ', change: 'stable', changeValue: 0 },
  { name: 'බටු', category: 'එළවළු', price: 280, unit: 'කිලෝ', change: 'up', changeValue: 4.5 },
  { name: 'බෝංචි', category: 'එළවළු', price: 520, unit: 'කිලෝ', change: 'down', changeValue: 1.5 },
  { name: 'කැරට්', category: 'එළවළු', price: 350, unit: 'කිලෝ', change: 'up', changeValue: 3.2 },
  { name: 'ගෝවා', category: 'එළවළු', price: 220, unit: 'කිලෝ', change: 'stable', changeValue: 0 },
  { name: 'කෙසෙල්', category: 'පළතුරු', price: 180, unit: 'කිලෝ', change: 'up', changeValue: 2.0 },
  { name: 'පැපොල්', category: 'පළතුරු', price: 250, unit: 'කිලෝ', change: 'down', changeValue: 4.0 },
  { name: 'අන්නාසි', category: 'පළතුරු', price: 300, unit: 'එකක්', change: 'up', changeValue: 1.5 },
  { name: 'අම්බ', category: 'පළතුරු', price: 400, unit: 'කිලෝ', change: 'up', changeValue: 6.0 },
  { name: 'සම්බා සහල්', category: 'සහල්', price: 280, unit: 'කිලෝ', change: 'stable', changeValue: 0 },
  { name: 'නාඩු සහල්', category: 'සහල්', price: 320, unit: 'කිලෝ', change: 'up', changeValue: 1.2 },
  { name: 'සුදු සහල්', category: 'සහල්', price: 250, unit: 'කිලෝ', change: 'down', changeValue: 0.8 },
  { name: 'කිරිමැටි', category: 'කුළු බෝග', price: 1200, unit: 'කිලෝ', change: 'up', changeValue: 8.5 },
  { name: 'කරාබු නැටි', category: 'කුළු බෝග', price: 3500, unit: 'කිලෝ', change: 'up', changeValue: 5.0 },
  { name: 'කුරුඳු', category: 'කුළු බෝග', price: 800, unit: 'කිලෝ', change: 'stable', changeValue: 0 },
];

// News data
const newsData = [
  {
    tag: 'නව තාක්ෂණය',
    title: 'ශ්‍රී ලංකාවේ ඩිජිටල් ගොවිතැන් ව්‍යාපෘතිය ආරම්භයි',
    description: 'කෘෂිකර්ම අමාත්‍යාංශය නවීන තාක්ෂණය ගොවීන් වෙත ගෙන ඒමේ නව වැඩසටහනක් ආරම්භ කර ඇත.',
    date: '2026 ජනවාරි 15',
    icon: '📡',
  },
  {
    tag: 'රජයේ නිවේදන',
    title: 'ගොවි සහනාධාර වැඩසටහන පුළුල් කෙරේ',
    description: 'කුඩා පරිමාණ ගොවීන් සඳහා මූල්‍ය සහනාධාර ලබා දීමේ වැඩසටහන වඩාත් පුළුල් කර ඇත.',
    date: '2026 ජනවාරි 12',
    icon: '🏛️',
  },
  {
    tag: 'පර්යේෂණ',
    title: 'නව වී ප්‍රභේද හඳුන්වා දෙයි',
    description: 'වියළි කලාපීය ප්‍රදේශ සඳහා ඔරොත්තු දෙන නව වී ප්‍රභේදයක් සාර්ථකව සංවර්ධනය කර ඇත.',
    date: '2026 ජනවාරි 10',
    icon: '🔬',
  },
  {
    tag: 'ගොවි සහාය',
    title: 'කාබනික පොහොර නිෂ්පාදන පුහුණු වැඩමුළු',
    description: 'ගොවීන් සඳහා කාබනික පොහොර නිෂ්පාදනය පිළිබඳ නොමිලේ පුහුණු වැඩමුළු මාලාවක්.',
    date: '2026 ජනවාරි 08',
    icon: '🌿',
  },
  {
    tag: 'වෙළෙඳපොළ',
    title: 'එළවළු මිල ගණන් ස්ථායීව පවතී',
    description: 'මේ මස එළවළු මිල ගණන් සාපේක්ෂව ස්ථායී මට්ටමක පවතින බව වෙළෙඳපොළ තොරතුරු පෙන්වයි.',
    date: '2026 ජනවාරි 05',
    icon: '📊',
  },
  {
    tag: 'නව තාක්ෂණය',
    title: 'IoT පාදක ජල සැපයුම් පද්ධති ගොවිපලවල',
    description: 'අන්තර්ජාල ඔස්සේ පාලනය කළ හැකි ජල සැපයුම් පද්ධති ගොවිපලවල ස්ථාපනය කිරීම ආරම්භ කර ඇත.',
    date: '2026 ජනවාරි 03',
    icon: '💡',
  },
];

// Community posts (initial data)
const initialPosts = [
  {
    id: 1,
    author: 'කමල් පෙරේරා',
    initials: 'කප',
    time: 'පැය 2කට පෙර',
    content: 'මම මේ සීසන් එකේ බෝංචි වගාව පටන් ගත්තා. ජල සැපයුම ගැන උපදෙස් ඕනෑ. බිංදු මට්ටම් ජල සැපයුම සාර්ථකද?',
    likes: 12,
    comments: 5,
  },
  {
    id: 2,
    author: 'නිමලී සිල්වා',
    initials: 'නිසි',
    time: 'පැය 5කට පෙර',
    content: 'කාබනික පොහොර භාවිතයෙන් එළවළු වගා කරන්න පුළුවන්ද? මගේ අත්දැකීම අනුව ඉතාම සාර්ථකයි. අස්වැන්න 30% වැඩි වුණා.',
    likes: 24,
    comments: 8,
  },
  {
    id: 3,
    author: 'සුනිල් බණ්ඩාර',
    initials: 'සුබ',
    time: 'පැය 8කට පෙර',
    content: 'හරිතාගාර වගාව ගැන අත්දැකීම් බෙදා ගන්න කැමතියි. මම කුඩා හරිතාගාරයක් ආරම්භ කළා. ආයෝජනය සාර්ථකයි!',
    likes: 18,
    comments: 11,
  },
];

// AI Assistant responses (demonstration)
const assistantResponses: Record<string, string> = {
  'වී': 'වී වගාව සඳහා: මැටි මැටි පස සුදුසුයි. වාර්ෂික වර්ෂාපතනය 1000mm ට වැඩි ප්‍රදේශ සුදුසුයි. බීජ සිටුවීමට පෙර පස හොඳින් සකසන්න. යූරියා, TSP, MOP පොහොර නියමිත ප්‍රමාණයට යොදන්න. කඳ කෘමීන් සහ දිලීර රෝග ගැන සැලකිලිමත් වන්න.',
  'පොහොර': 'පොහොර යෙදීමේ මාර්ගෝපදේශ: කාබනික පොහොර (කොම්පෝස්ට්) පසේ ගුණාත්මකභාවය වැඩි කරයි. NPK පොහොර බෝගය අනුව නියමිත ප්‍රමාණයට යොදන්න. පස පරීක්ෂා කර පොහොර අවශ්‍යතාවය තීරණය කරන්න. අධික පොහොර භාවිතය පසට හානිකර විය හැක.',
  'ජලය': 'ජල සැපයුම් උපදෙස්: බිංදු මට්ටම් ජල සැපයුම ජලය 60% දක්වා ඉතිරි කරයි. උදෑසන හෝ සවස ජලය සැපයුම සුදුසුයි. පසේ තෙතමනය නිතරම පරීක්ෂා කරන්න. වර්ෂා කාලයේ ජල සැපයුම අඩු කරන්න.',
  'රෝග': 'ශාක රෝග පාලනය: දිලීර නාශක භාවිතයෙන් දිලීර රෝග පාලනය කරන්න. ආසාදිත ශාක කොටස් ඉවත් කරන්න. බෝග භ්‍රමණය රෝග අවදානම අඩු කරයි. කාබනික ප්‍රතිකාර ද අත්හදා බලන්න.',
  'පළිබෝධ': 'පළිබෝධක පාලනය: ඒකාබද්ධ පළිබෝධක කළමනාකරණය (IPM) භාවිතා කරන්න. ස්වාභාවික සතුරන් ආරක්ෂා කරන්න. අවශ්‍ය විට පමණක් රසායනික පළිබෝධනාශක භාවිතා කරන්න. පළිබෝධක උගුල් භාවිතා කරන්න.',
  'default': 'මට ඔබට උදව් කළ හැකි මාතෘකා: වී වගාව, එළවළු වගාව, පොහොර යෙදීම, ජල සැපයුම, ශාක රෝග, පළිබෝධක පාලනය, හරිතාගාර වගාව, කාබනික ගොවිතැන. කරුණාකර ඔබේ ප්‍රශ්නය ඇසුවහොත් මම උපදෙස් ලබා දෙමි.',
};

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedDistrict, setSelectedDistrict] = useState('කොළඹ');
  const [weatherData, setWeatherData] = useState(generateWeatherData('කොළඹ'));
  const [marketCategory, setMarketCategory] = useState('සියල්ල');
  const [marketSearch, setMarketSearch] = useState('');
  const [assistantMessages, setAssistantMessages] = useState([
    { type: 'bot', content: 'ආයුබෝවන්! මම SMART FARMER කෘෂි සහායකයා. ඔබේ ගොවිතැන් ප්‍රශ්න මට අසන්න. මට වී වගාව, එළවළු, පොහොර, ජල සැපයුම, ශාක රෝග සහ පළිබෝධක පාලනය ගැන උපදෙස් ලබා දිය හැක.' },
  ]);
  const [assistantInput, setAssistantInput] = useState('');
  const [communityPosts, setCommunityPosts] = useState(initialPosts);
  const [newPostContent, setNewPostContent] = useState('');
  const [cropFilter, setCropFilter] = useState('සියල්ල');
  const [scrollY, setScrollY] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [formErrors, setFormErrors] = useState<Record<string, boolean>>({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Scroll handling
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowScrollTop(window.scrollY > 500);

      // Update active section
      const sections = navItems.map(item => document.getElementById(item.id));
      const current = sections.find(section => {
        if (section) {
          const rect = section.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) {
        setActiveSection(current.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animate on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleDistrictChange = (district: string) => {
    setSelectedDistrict(district);
    setWeatherData(generateWeatherData(district));
  };

  const filteredPrices = marketPrices.filter(item => {
    const matchesCategory = marketCategory === 'සියල්ල' || item.category === marketCategory;
    const matchesSearch = item.name.includes(marketSearch);
    return matchesCategory && matchesSearch;
  });

  const handleAssistantSend = () => {
    if (!assistantInput.trim()) return;

    const userMessage = assistantInput.trim();
    setAssistantMessages(prev => [...prev, { type: 'user', content: userMessage }]);
    setAssistantInput('');

    // Find relevant response
    setTimeout(() => {
      let response = assistantResponses['default'];
      for (const key of Object.keys(assistantResponses)) {
        if (key !== 'default' && userMessage.includes(key)) {
          response = assistantResponses[key];
          break;
        }
      }
      setAssistantMessages(prev => [...prev, { type: 'bot', content: response }]);
    }, 800);
  };

  const handleNewPost = () => {
    if (!newPostContent.trim()) return;

    const newPost = {
      id: Date.now(),
      author: 'නව ගොවියා',
      initials: 'නගො',
      time: 'දැන්',
      content: newPostContent,
      likes: 0,
      comments: 0,
    };
    setCommunityPosts(prev => [newPost, ...prev]);
    setNewPostContent('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, boolean> = {};

    if (!contactForm.name.trim()) errors.name = true;
    if (!contactForm.email.trim() || !contactForm.email.includes('@')) errors.email = true;
    if (!contactForm.subject.trim()) errors.subject = true;
    if (!contactForm.message.trim()) errors.message = true;

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setFormSubmitted(true);
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredCrops = cropFilter === 'සියල්ල'
    ? cropData
    : cropData.filter(crop => crop.category === cropFilter);

  const cropCategories = ['සියල්ල', ...new Set(cropData.map(c => c.category))];

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${scrollY > 50 ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#" className="nav-brand" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
            <div className="nav-brand-icon">🌾</div>
            <div className="nav-brand-text">SMART <span>FARMER</span></div>
          </a>

          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          {navItems.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              <span className="highlight">SMART FARMER</span><br/>
              නවීන තාක්ෂණයෙන්<br/>හෙට දවසේ ගොවිතැනට
            </h1>
            <p className="hero-slogan">ශ්‍රී ලංකාවේ කෘෂිකර්මාන්තයේ නව පෙරළියක්</p>
            <p className="hero-desc">
              සම්ප්‍රදායික ගොවිතැන නවීන තාක්ෂණය, කෘත්‍රිම බුද්ධිය සහ නවෝත්පාදන සමඟ සම්බන්ධ කරමින්
              ශ්‍රී ලංකාවේ ගොවීන් සවිබල ගැන්වීම අපගේ අරමුණයි.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => scrollToSection('smart-farming')}>
                🌱 ගොවිතැන ආරම්භ කරන්න
              </button>
              <button className="btn-secondary" onClick={() => scrollToSection('about')}>
                📖 තව දැනගන්න
              </button>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <span className="stat-number">50,000+</span>
              <span className="stat-label">ලියාපදිංචි ගොවීන්</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">25</span>
              <span className="stat-label">දිස්ත්‍රික්ක ආවරණය</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">100+</span>
              <span className="stat-label">වගා මාර්ගෝපදේශ</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">24/7</span>
              <span className="stat-label">කෘෂි සහාය</span>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Farming Technology */}
      <section id="smart-farming" className="section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">🔧 නවීන තාක්ෂණය</span>
            <h2>ස්මාර්ට් ගොවිතැන් තාක්ෂණය</h2>
            <p>නවීන තාක්ෂණය භාවිතා කරමින් ඔබේ ගොවිතැන වඩාත් කාර්යක්ෂම හා ලාභදායී කරගන්න</p>
          </div>
          <div className="tech-grid">
            {smartFarmingTech.map((tech, index) => (
              <div key={index} className="tech-card animate-on-scroll">
                <div className="tech-card-img">
                  <span>{tech.icon}</span>
                </div>
                <div className="tech-card-body">
                  <h3>{tech.title}</h3>
                  <p>{tech.description}</p>
                  <div className="tech-benefits">
                    {tech.benefits.map((benefit, i) => (
                      <span key={i} className="tech-benefit-tag">{benefit}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crop Cultivation Guides */}
      <section id="crop-guides" className="section section-alt">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">🌾 වගා මාර්ගෝපදේශ</span>
            <h2>බෝග වගා තොරතුරු</h2>
            <p>ඔබේ වගාව සාර්ථක කරගැනීමට අවශ්‍ය සියලුම තොරතුරු එක තැනකින්</p>
          </div>

          <div className="crop-filter animate-on-scroll">
            {cropCategories.map(cat => (
              <button
                key={cat}
                className={`crop-filter-btn ${cropFilter === cat ? 'active' : ''}`}
                onClick={() => setCropFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="crop-grid">
            {filteredCrops.map((crop, index) => (
              <div key={index} className="crop-card animate-on-scroll">
                <div className="crop-card-header">
                  <div className="crop-icon">{crop.icon}</div>
                  <div>
                    <h3>{crop.name}</h3>
                    <span className="crop-category">{crop.category}</span>
                  </div>
                </div>
                <div className="crop-details">
                  <div className="crop-detail-item">
                    <span className="label">🌍 පස:</span>
                    <span className="value">{crop.soil}</span>
                  </div>
                  <div className="crop-detail-item">
                    <span className="label">🌡️ දේශගුණය:</span>
                    <span className="value">{crop.climate}</span>
                  </div>
                  <div className="crop-detail-item">
                    <span className="label">🌱 සිටුවීම:</span>
                    <span className="value">{crop.planting}</span>
                  </div>
                  <div className="crop-detail-item">
                    <span className="label">💧 ජලය:</span>
                    <span className="value">{crop.water}</span>
                  </div>
                  <div className="crop-detail-item">
                    <span className="label">🧪 පොහොර:</span>
                    <span className="value">{crop.fertilizer}</span>
                  </div>
                  <div className="crop-detail-item">
                    <span className="label">🐛 පළිබෝධ:</span>
                    <span className="value">{crop.pests}</span>
                  </div>
                  <div className="crop-detail-item">
                    <span className="label">🌾 අස්වැන්න:</span>
                    <span className="value">{crop.harvest}</span>
                  </div>
                  <div className="crop-detail-item">
                    <span className="label">⏱️ කාලය:</span>
                    <span className="value">{crop.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weather Information */}
      <section id="weather" className="section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">🌤️ කාලගුණය</span>
            <h2>කෘෂිකර්ම කාලගුණ තොරතුරු</h2>
            <p>ඔබේ ප්‍රදේශයේ කාලගුණ තත්ත්වය දැනගෙන ගොවිතැන් සැලසුම් සකසන්න</p>
          </div>

          <div className="weather-dashboard animate-on-scroll">
            <div className="weather-header">
              <h3 style={{ color: 'var(--deep-green)', fontSize: '1.3rem' }}>
                📍 {weatherData.district} ප්‍රදේශයේ කාලගුණය
              </h3>
              <select
                className="weather-district-select"
                value={selectedDistrict}
                onChange={(e) => handleDistrictChange(e.target.value)}
              >
                {districts.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="weather-main">
              <div className="weather-current">
                <div className="weather-icon">{weatherData.icon}</div>
                <div className="weather-temp">{weatherData.temp}°C</div>
                <div className="weather-condition">{weatherData.condition}</div>
              </div>
              <div className="weather-details-grid">
                <div className="weather-detail-card">
                  <div className="icon">💧</div>
                  <div className="value">{weatherData.humidity}%</div>
                  <div className="label">ආර්ද්‍රතාවය</div>
                </div>
                <div className="weather-detail-card">
                  <div className="icon">💨</div>
                  <div className="value">{weatherData.wind} km/h</div>
                  <div className="label">සුළඟ වේගය</div>
                </div>
                <div className="weather-detail-card">
                  <div className="icon">🌧️</div>
                  <div className="value">{weatherData.rainfall} mm</div>
                  <div className="label">වර්ෂාපතනය</div>
                </div>
              </div>
            </div>

            <div className="weather-forecast">
              {['සඳු', 'අඟ', 'බදා', 'බ්‍රහ', 'සිකු', 'සෙන', 'ඉරි'].map((day, i) => (
                <div key={i} className="forecast-day">
                  <div className="day">{day}</div>
                  <div className="f-icon">{['☀️', '⛅', '🌤️', '🌦️', '🌧️', '⛅', '☀️'][i]}</div>
                  <div className="temp">{26 + Math.floor(Math.random() * 7)}°</div>
                </div>
              ))}
            </div>

            <div className="weather-recommendation">
              <h4>🌾 ගොවිතැන් නිර්දේශ</h4>
              <p>
                {weatherData.rainfall > 8
                  ? 'අද දිනයේ වැසි අපේක්ෂිතයි. බීජ සිටුවීම කල් දමන්න. ජල වහනය පරීක්ෂා කරන්න.'
                  : weatherData.humidity > 80
                  ? 'ඉහළ ආර්ද්‍රතාවයක් ඇත. දිලීර රෝග ගැන සැලකිලිමත් වන්න. පළිබෝධනාශක ඉසීම සුදුසුයි.'
                  : 'අද දිනය ගොවිතැන් කටයුතු සඳහා සුදුසුයි. සිටුවීම හා පොහොර යෙදීම සිදු කළ හැක.'}
              </p>
            </div>

            <div className="weather-disclaimer">
              ⚠️ මෙය ප්‍රදර්ශන දත්ත වේ. නිවැරදි කාලගුණ තොරතුරු සඳහා කාලගුණ දෙපාර්තමේන්තුව වෙත පිවිසෙන්න.
            </div>
          </div>
        </div>
      </section>

      {/* Market Prices */}
      <section id="market" className="section section-alt">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">💰 වෙළෙඳපොළ</span>
            <h2>කෘෂිකර්ම වෙළෙඳපොළ මිල ගණන්</h2>
            <p>එළවළු, පළතුරු, සහල් සහ කුළු බෝග වල වත්මන් මිල ගණන්</p>
          </div>

          <div className="animate-on-scroll">
            <div className="market-search">
              <input
                type="text"
                placeholder="🔍 භෝග සොයන්න..."
                value={marketSearch}
                onChange={(e) => setMarketSearch(e.target.value)}
              />
              <div className="market-categories">
                {['සියල්ල', 'එළවළු', 'පළතුරු', 'සහල්', 'කුළු බෝග'].map(cat => (
                  <button
                    key={cat}
                    className={`market-cat-btn ${marketCategory === cat ? 'active' : ''}`}
                    onClick={() => setMarketCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <table className="price-table">
              <thead>
                <tr>
                  <th>භෝගය</th>
                  <th>වර්ගය</th>
                  <th>මිල (රු.)</th>
                  <th>ඒකකය</th>
                  <th>වෙනස</th>
                </tr>
              </thead>
              <tbody>
                {filteredPrices.map((item, index) => (
                  <tr key={index}>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td>{item.category}</td>
                    <td style={{ fontWeight: 700, color: 'var(--deep-green)' }}>රු. {item.price}</td>
                    <td>{item.unit}</td>
                    <td>
                      <span className={`price-change price-${item.change}`}>
                        {item.change === 'up' ? '▲' : item.change === 'down' ? '▼' : '●'}
                        {item.changeValue > 0 ? `${item.changeValue}%` : 'ස්ථායී'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="price-chart-container">
              <h3>📊 එළවළු මිල සැසඳීම (රු. කිලෝවකට)</h3>
              <div className="chart-bar-container">
                {marketPrices.filter(p => p.category === 'එළවළු').slice(0, 6).map((item, i) => (
                  <div key={i} className="chart-bar-item">
                    <div className="chart-bar-value">රු.{item.price}</div>
                    <div className="chart-bar" style={{ height: `${(item.price / 600) * 200}px` }}></div>
                    <div className="chart-bar-label">{item.name}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="market-disclaimer">
              ⚠️ මෙම මිල ගණන් ප්‍රදර්ශන අරමුණු සඳහා පමණි. නිවැරදි වෙළෙඳපොළ මිල ගණන් සඳහා ප්‍රාදේශීය වෙළෙඳපොළ හෝ කෘෂිකර්ම දෙපාර්තමේන්තුව අමතන්න.
            </div>
          </div>
        </div>
      </section>

      {/* AI Agricultural Assistant */}
      <section id="assistant" className="section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">🤖 AI සහායක</span>
            <h2>කෘෂි සහායක</h2>
            <p>ඔබේ ගොවිතැන් ප්‍රශ්නවලට උපදෙස් ලබා ගන්න</p>
          </div>

          <div className="assistant-container animate-on-scroll">
            <div className="assistant-header">
              <h3>🌾 SMART FARMER කෘෂි සහායක</h3>
              <p>ඔබේ ගොවිතැන් ප්‍රශ්න අසන්න - උපදෙස් ලබා දෙමි</p>
            </div>

            <div className="assistant-demo-notice">
              ⚠️ මෙය ප්‍රදර්ශන ප්‍රකාරයකි. සැබෑ AI පිළිතුරු සඳහා AI API සම්බන්ධතාවයක් අවශ්‍ය වේ.
            </div>

            <div className="assistant-messages">
              {assistantMessages.map((msg, i) => (
                <div key={i} className={`message ${msg.type}`}>
                  <div className="message-avatar">
                    {msg.type === 'bot' ? '🌾' : '👤'}
                  </div>
                  <div className="message-content">
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            <div className="assistant-suggestions">
              <button className="suggestion-chip" onClick={() => setAssistantInput('වී වගාව ගැන කියන්න')}>
                වී වගාව
              </button>
              <button className="suggestion-chip" onClick={() => setAssistantInput('පොහොර යෙදීම ගැන')}>
                පොහොර යෙදීම
              </button>
              <button className="suggestion-chip" onClick={() => setAssistantInput('ජල සැපයුම')}>
                ජල සැපයුම
              </button>
              <button className="suggestion-chip" onClick={() => setAssistantInput('ශාක රෝග')}>
                ශාක රෝග
              </button>
              <button className="suggestion-chip" onClick={() => setAssistantInput('පළිබෝධක පාලනය')}>
                පළිබෝධක පාලනය
              </button>
            </div>

            <div className="assistant-input-area">
              <input
                type="text"
                placeholder="ඔබේ ප්‍රශ්නය මෙහි ලියන්න..."
                value={assistantInput}
                onChange={(e) => setAssistantInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAssistantSend()}
              />
              <button className="assistant-send-btn" onClick={handleAssistantSend}>
                ➤
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Plant Disease Information */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">🔍 රෝග හඳුනාගැනීම</span>
            <h2>ශාක රෝග තොරතුරු</h2>
            <p>ශාක රෝග ලක්ෂණ හඳුනාගෙන නිවැරදි ප්‍රතිකාර ලබා ගන්න</p>
          </div>

          <div className="disease-container animate-on-scroll">
            <div className="disease-upload-area">
              <h3 style={{ color: 'var(--deep-green)', marginBottom: '0.5rem' }}>📸 ශාක රූපය උඩුගත කරන්න</h3>
              <p style={{ color: 'var(--gray-text)', fontSize: '0.9rem' }}>
                ඔබේ ශාකයේ රෝග ලක්ෂණ පෙනෙන ඡායාරූපයක් උඩුගත කරන්න
              </p>
              <div className="upload-zone" onClick={() => fileInputRef.current?.click()}>
                <div className="upload-icon">📷</div>
                <p>රූපයක් තෝරන්න හෝ මෙහි ඇද දමන්න</p>
                <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>JPG, PNG - උපරිම 5MB</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
              {uploadedImage && (
                <img src={uploadedImage} alt="උඩුගත කළ ශාක රූපය" className="upload-preview" style={{ display: 'block' }} />
              )}
              <div className="disease-demo-notice">
                ⚠️ මෙය ප්‍රදර්ශන අංගයකි. රූප විශ්ලේෂණය සඳහා AI API සම්බන්ධතාවයක් අවශ්‍ය වේ.
              </div>
            </div>

            <div className="disease-info-panel">
              <h3>🦠 පොදු ශාක රෝග තොරතුරු</h3>
              <div className="disease-list-item">
                <h4>🍂 දිලීර රෝග (Leaf Blight)</h4>
                <p>කොළ මත දුඹුරු/කළු ලප. ආර්ද්‍රතාවය වැඩි විට බහුලව දක්නට ලැබේ. දිලීර නාශක භාවිතයෙන් පාලනය කළ හැක.</p>
              </div>
              <div className="disease-list-item">
                <h4>🦠 බැක්ටීරියා රෝග (Bacterial Wilt)</h4>
                <p>ශාකය හදිසියේ මැලවී යාම. පසේ ජල වහනය වැඩිදියුණු කිරීම සහ භ්‍රමණ වගාව මගින් වැළැක්විය හැක.</p>
              </div>
              <div className="disease-list-item">
                <h4>🦟 වෛරස් රෝග (Mosaic Virus)</h4>
                <p>කොළ මත කහ/කොළ මොසයික් රටා. කෘමීන් මගින් ප්‍රචාරණය වේ. ආසාදිත ශාක ඉවත් කරන්න.</p>
              </div>
              <div className="disease-list-item">
                <h4>🐛 කෘමි හානි (Pest Damage)</h4>
                <p>කොළ කෑම, සිදුරු වැටීම, යටිබිම් හානි. IPM ක්‍රමවේදය භාවිතා කරන්න. ස්වාභාවික සතුරන් ආරක්ෂා කරන්න.</p>
              </div>
              <div className="disease-list-item">
                <h4>🌿 පෝෂක ඌනතා (Nutrient Deficiency)</h4>
                <p>කොළ කහ වීම, වර්ධනය මන්දගාමී වීම. පස පරීක්ෂා කර අවශ්‍ය පෝෂක යොදන්න.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Farmer Community */}
      <section id="community" className="section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">👨‍🌾 ගොවි ප්‍රජාව</span>
            <h2>ගොවි ප්‍රජාව</h2>
            <p>ශ්‍රී ලංකාවේ ගොවීන් එකට එකතු වී අත්දැකීම් බෙදා ගන්න</p>
          </div>

          <div className="community-grid animate-on-scroll">
            <div>
              <div className="community-new-post">
                <textarea
                  placeholder="ඔබේ ගොවිතැන් අත්දැකීම්, ප්‍රශ්න හෝ උපදෙස් බෙදා ගන්න..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                />
                <button onClick={handleNewPost}>📝 ප්‍රකාශනය පළ කරන්න</button>
              </div>

              <div className="community-posts">
                {communityPosts.map(post => (
                  <div key={post.id} className="community-post">
                    <div className="post-header">
                      <div className="post-avatar">{post.initials}</div>
                      <div className="post-meta">
                        <div className="post-author">{post.author}</div>
                        <div className="post-time">{post.time}</div>
                      </div>
                    </div>
                    <div className="post-content">{post.content}</div>
                    <div className="post-actions">
                      <button className="post-action-btn">❤️ {post.likes} කැමතියි</button>
                      <button className="post-action-btn">💬 {post.comments} අදහස්</button>
                      <button className="post-action-btn">📤 බෙදාගන්න</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="community-sidebar">
              <div className="sidebar-card">
                <h4>🔥 ජනප්‍රිය මාතෘකා</h4>
                <ul>
                  <li>🌾 කාබනික වී වගාව</li>
                  <li>💧 බිංදු මට්ටම් ජල සැපයුම</li>
                  <li>🏠 හරිතාගාර වගාව ආරම්භ කිරීම</li>
                  <li>🐛 පළිබෝධක පාලන ක්‍රම</li>
                  <li>💰 වෙළෙඳපොළ මිල ගණන්</li>
                </ul>
              </div>
              <div className="sidebar-card">
                <h4>📊 ප්‍රජා සංඛ්‍යාලේඛන</h4>
                <ul>
                  <li>👨‍🌾 සක්‍රීය ගොවීන්: 5,234</li>
                  <li>📝 මුළු ප්‍රකාශන: 12,567</li>
                  <li>💬 අදහස්: 45,890</li>
                  <li>📍 දිස්ත්‍රික්ක: 25</li>
                </ul>
              </div>
              <div className="sidebar-card">
                <h4>💡 ගොවිතැන් ඉඟි</h4>
                <ul>
                  <li>උදෑසන කාලය පොහොර යෙදීමට සුදුසුයි</li>
                  <li>කොම්පෝස්ට් පසේ ගුණාත්මකභාවය වැඩි කරයි</li>
                  <li>බෝග භ්‍රමණය පස ආරක්ෂා කරයි</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agricultural News */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">📰 පුවත්</span>
            <h2>කෘෂිකර්ම පුවත් හා යාවත්කාලීන</h2>
            <p>නවතම කෘෂිකර්ම පුවත්, තාක්ෂණික දියුණුවන් සහ රජයේ නිවේදන</p>
          </div>

          <div className="news-grid">
            {newsData.map((news, index) => (
              <div key={index} className="news-card animate-on-scroll">
                <div className="news-card-img">
                  <span>{news.icon}</span>
                  <span className="news-tag">{news.tag}</span>
                </div>
                <div className="news-card-body">
                  <h3>{news.title}</h3>
                  <p>{news.description}</p>
                  <div className="news-card-footer">
                    <span>📅 {news.date}</span>
                    <span style={{ color: 'var(--golden-yellow)', fontWeight: 600, cursor: 'pointer' }}>
                      තවදුරටත් කියවන්න →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">🏢 අප ගැන</span>
            <h2>SMART FARMER ගැන</h2>
            <p>ශ්‍රී ලංකාවේ ගොවීන් සවිබල ගැන්වීමට අපි කැපවී සිටිමු</p>
          </div>

          <div className="about-grid animate-on-scroll">
            <div className="about-content">
              <h3>අපගේ මෙහෙවර</h3>
              <p>
                තාක්ෂණය, දැනුම, නවෝත්පාදන සහ තිරසාර කෘෂිකර්ම භාවිතයන් මගින්
                ශ්‍රී ලංකාවේ ගොවීන් සවිබල ගැන්වීම අපගේ මෙහෙවරයි. සම්ප්‍රදායික ගොවිතැන
                නවීන තාක්ෂණය සමඟ සම්බන්ධ කරමින් වඩාත් ඵලදායී හා ලාභදායී ගොවිතැනක්
                ගොඩනැගීමට අපි කටයුතු කරමු.
              </p>
              <h3 style={{ marginTop: '2rem' }}>අපගේ දැක්ම</h3>
              <p>
                ශ්‍රී ලංකාවේ වඩාත් බුද්ධිමත්, ඵලදායී හා තාක්ෂණිකව මෙහෙයවන
                කෘෂිකර්ම අනාගතයක් ගොඩනැගීම අපගේ දැක්මයි. සෑම ගොවියෙකුටම
                නවීන තාක්ෂණයේ ප්‍රතිලාභ ලබා ගැනීමට හැකි වන පරිසරයක් නිර්මාණය කිරීම
                අපගේ අරමුණයි.
              </p>

              <div className="about-features">
                <div className="about-feature">
                  <div className="about-feature-icon">🎯</div>
                  <div>
                    <h4>නිවැරදි තොරතුරු</h4>
                    <p>විශ්වාසනීය කෘෂි තොරතුරු</p>
                  </div>
                </div>
                <div className="about-feature">
                  <div className="about-feature-icon">🔬</div>
                  <div>
                    <h4>නවීන තාක්ෂණය</h4>
                    <p>ස්මාර්ට් ගොවිතැන් විසඳුම්</p>
                  </div>
                </div>
                <div className="about-feature">
                  <div className="about-feature-icon">🤝</div>
                  <div>
                    <h4>ප්‍රජා සහයෝගය</h4>
                    <p>ගොවි ප්‍රජාව එකට</p>
                  </div>
                </div>
                <div className="about-feature">
                  <div className="about-feature-icon">🌱</div>
                  <div>
                    <h4>තිරසාරත්වය</h4>
                    <p>පරිසර හිතකාමී ගොවිතැන</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80"
                alt="ශ්‍රී ලංකාවේ ගොවිතැන් දර්ශනය"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section section-alt">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-badge">📞 සම්බන්ධතා</span>
            <h2>අප හා සම්බන්ධ වන්න</h2>
            <p>ඔබේ ප්‍රශ්න, යෝජනා හෝ අදහස් අපට ලියන්න</p>
          </div>

          <div className="contact-grid animate-on-scroll">
            <div className="contact-form">
              <form onSubmit={handleContactSubmit}>
                <div className={`form-group ${formErrors.name ? 'error' : ''}`}>
                  <label>සම්පූර්ණ නම</label>
                  <input
                    type="text"
                    placeholder="ඔබේ නම ඇතුළත් කරන්න"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  />
                  <span className="form-error">කරුණාකර ඔබේ නම ඇතුළත් කරන්න</span>
                </div>
                <div className={`form-group ${formErrors.email ? 'error' : ''}`}>
                  <label>ඊමේල් ලිපිනය</label>
                  <input
                    type="email"
                    placeholder="ඔබේ ඊමේල් ලිපිනය ඇතුළත් කරන්න"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  />
                  <span className="form-error">කරුණාකර නිවැරදි ඊමේල් ලිපිනයක් ඇතුළත් කරන්න</span>
                </div>
                <div className={`form-group ${formErrors.subject ? 'error' : ''}`}>
                  <label>මාතෘකාව</label>
                  <input
                    type="text"
                    placeholder="පණිවිඩයේ මාතෘකාව"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  />
                  <span className="form-error">කරුණාකර මාතෘකාව ඇතුළත් කරන්න</span>
                </div>
                <div className={`form-group ${formErrors.message ? 'error' : ''}`}>
                  <label>පණිවිඩය</label>
                  <textarea
                    placeholder="ඔබේ පණිවිඩය මෙහි ලියන්න..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  />
                  <span className="form-error">කරුණාකර පණිවිඩය ඇතුළත් කරන්න</span>
                </div>
                <button type="submit" className="form-submit-btn">
                  📤 පණිවිඩය යවන්න
                </button>
                <div className={`form-success ${formSubmitted ? 'show' : ''}`}>
                  ✅ ඔබේ පණිවිඩය සාර්ථකව ලැබුණි! අපි ඉක්මනින් ඔබ හා සම්බන්ධ වන්නෙමු.
                </div>
              </form>
            </div>

            <div className="contact-info">
              <div className="contact-info-card">
                <div className="contact-info-icon">📍</div>
                <div>
                  <h4>ලිපිනය</h4>
                  <p>SMART FARMER, කෘෂිකර්ම තාක්ෂණ මධ්‍යස්ථානය, කොළඹ, ශ්‍රී ලංකාව</p>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-icon">📞</div>
                <div>
                  <h4>දුරකථන</h4>
                  <p>+94 11 234 5678</p>
                  <p>+94 77 123 4567</p>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-icon">📧</div>
                <div>
                  <h4>ඊමේල්</h4>
                  <p>info@smartfarmer.lk</p>
                  <p>support@smartfarmer.lk</p>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-icon">🕐</div>
                <div>
                  <h4>ක්‍රියාකාරී වේලාව</h4>
                  <p>සඳුදා - සිකුරාදා: පෙ.ව. 8.00 - ප.ව. 5.00</p>
                  <p>සෙනසුරාදා: පෙ.ව. 8.00 - ප.ව. 1.00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>SMART <span>FARMER</span></h3>
            <p>
              නවීන තාක්ෂණයෙන් හෙට දවසේ ගොවිතැනට. ශ්‍රී ලංකාවේ කෘෂිකර්මාන්තයේ
              නව පෙරළියක් ඇති කරමින් ගොවීන් සවිබල ගන්වමු.
            </p>
          </div>
          <div className="footer-section">
            <h4>ඉක්මන් සබැඳි</h4>
            <ul>
              <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>මුල් පිටුව</a></li>
              <li><a href="#smart-farming" onClick={(e) => { e.preventDefault(); scrollToSection('smart-farming'); }}>ස්මාර්ට් ගොවිතැන</a></li>
              <li><a href="#crop-guides" onClick={(e) => { e.preventDefault(); scrollToSection('crop-guides'); }}>වගා මාර්ගෝපදේශ</a></li>
              <li><a href="#weather" onClick={(e) => { e.preventDefault(); scrollToSection('weather'); }}>කාලගුණ තොරතුරු</a></li>
              <li><a href="#market" onClick={(e) => { e.preventDefault(); scrollToSection('market'); }}>වෙළෙඳපොළ මිල ගණන්</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>සේවා</h4>
            <ul>
              <li><a href="#assistant" onClick={(e) => { e.preventDefault(); scrollToSection('assistant'); }}>කෘෂි සහායක</a></li>
              <li><a href="#community" onClick={(e) => { e.preventDefault(); scrollToSection('community'); }}>ගොවි ප්‍රජාව</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>අප ගැන</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>සම්බන්ධ වන්න</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>සම්බන්ධතා</h4>
            <ul>
              <li><a href="#">📍 කොළඹ, ශ්‍රී ලංකාව</a></li>
              <li><a href="#">📞 +94 11 234 5678</a></li>
              <li><a href="#">📧 info@smartfarmer.lk</a></li>
              <li><a href="#">🕐 සඳු-සිකු: 8:00-17:00</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 SMART FARMER. සියලුම හිමිකම් ඇවිරිණි. ශ්‍රී ලංකාවේ ගොවීන් සඳහා නිර්මාණය කරන ලදී.</p>
          <div className="footer-social">
            <a href="#" title="Facebook">📘</a>
            <a href="#" title="YouTube">📺</a>
            <a href="#" title="WhatsApp">💬</a>
            <a href="#" title="Instagram">📷</a>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <button
        className={`scroll-top ${showScrollTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </div>
  );
}

export default App;
