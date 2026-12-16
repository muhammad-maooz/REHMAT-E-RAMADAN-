/* REHMAT E-RAMADAN — privacy-first Ramadan companion
   Data services: AlAdhan (prayer/Hijri/Qibla) and AlQuran Cloud (Quran text/audio).
   Personal data is kept in this browser unless the user exports a backup. */
'use strict';

const STORE_KEY = 'rehmat-e-ramadan-v2';
const ALADHAN = 'https://api.aladhan.com/v1';
const QURAN = 'https://api.alquran.cloud/v1';
const DEFAULT_LOCATION = { city: 'Peshawar', country: 'Pakistan', lat: 34.0151, lon: 71.5249, source: 'default' };
const PRAYERS = [
  { key: 'Fajr', en: 'Fajr', ur: 'فجر' }, { key: 'Sunrise', en: 'Sunrise', ur: 'طلوعِ آفتاب' },
  { key: 'Dhuhr', en: 'Dhuhr', ur: 'ظہر' }, { key: 'Asr', en: 'Asr', ur: 'عصر' },
  { key: 'Maghrib', en: 'Maghrib', ur: 'مغرب' }, { key: 'Isha', en: 'Isha', ur: 'عشاء' }
];
const GOALS = [
  ['prayer', 'Pray the five daily salah', 'پانچ وقت کی نماز ادا کریں'],
  ['quran', 'Read or listen to the Quran', 'قرآن پڑھیں یا سنیں'],
  ['dhikr', 'Remember Allah and make istighfar', 'ذکر اور استغفار کریں'],
  ['dua', 'Make dua', 'دعا کریں'],
  ['charity', 'Give charity or help someone', 'صدقہ دیں یا کسی کی مدد کریں'],
  ['reflection', 'Reflect and improve one habit', 'غور و فکر کریں اور ایک عادت بہتر بنائیں']
];
const DHIKR = {
  subhan: { ar: 'سُبْحَانَ اللَّهِ', name: 'SubhanAllah', meaning: 'Glory be to Allah', ur: 'اللہ پاک ہے' },
  hamd: { ar: 'الْحَمْدُ لِلَّهِ', name: 'Alhamdulillah', meaning: 'All praise belongs to Allah', ur: 'تمام تعریف اللہ کے لیے ہے' },
  akbar: { ar: 'اللَّهُ أَكْبَرُ', name: 'Allahu Akbar', meaning: 'Allah is the Greatest', ur: 'اللہ سب سے بڑا ہے' },
  istighfar: { ar: 'أَسْتَغْفِرُ اللَّهَ', name: 'Astaghfirullah', meaning: 'I seek forgiveness from Allah', ur: 'میں اللہ سے معافی مانگتا ہوں' },
  tahlil: { ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', name: 'La ilaha illallah', meaning: 'There is no god worthy of worship except Allah', ur: 'اللہ کے سوا کوئی معبودِ برحق نہیں' },
  salawat: { ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ', name: 'Salawat', meaning: 'O Allah, send blessings upon Muhammad', ur: 'اے اللہ، محمد ﷺ پر رحمت نازل فرما' }
};

const EN = {
  heroEyebrow:'A LITTLE MORE MEANING IN EVERY DAY', heroTitle:'Make this Ramadan<br><em>your most meaningful.</em>', heroLead:'Prayer, Quran, remembrance and everyday planning — together in one simple place.', viewSchedule:"Your Ramadan Companion ", freeNote:'Free • No account • Saves on your device', heroFootLeft:'YOUR SPACE FOR SPIRITUAL GROWTH', heroFootRight:'ONE DAY AT A TIME',
  selectedDate:'SELECTED DATE', chooseDate:'Choose a date', today:'Today', dailyPrayer:'YOUR DAILY PRAYER TIMES', stayConnected:'Stay connected<br><em>through every prayer.</em>', managePrayer:'Manage prayer settings ↗', nextPrayer:'NEXT PRAYER', prayerCaution:'Calculated timings are estimates. Always confirm Sehri, Iftar and prayer times with your local mosque.', sehriCountdownTitle:'SEHRI ENDS IN', iftarCountdownTitle:'IFTAR IN',
  fastingProgress:'FASTING PROGRESS', fastsCompleted:'Fasts marked complete', quranProgress:'QURAN PROGRESS', pagesRead:'Pages recorded', dailyWorship:'DAILY WORSHIP', goalsDone:'Daily goals completed', ramadanCountdown:'RAMADAN COUNTDOWN', ramadanEstimate:'Estimated from the calculated Hijri calendar', setRamadanDate:'Set / correct Ramadan date →',
  navHome:'Home', navPrayer:'Prayer', navQuran:'Quran', navTasbeeh:'Tasbeeh', navWorship:'Worship', navDuas:'Duas', navTools:'Tools', dailySpace:'YOUR DAILY SPACE', todayAtGlance:'Today at a glance', dailyChecklist:'DAILY CHECKLIST', smallSteps:'Small steps, sincere intentions.', savedHere:'Saved on this device', yourIntention:'YOUR INTENTION', beginWithIntention:'Begin with a good intention.', openWorship:'Open worship tracker →', writeIntention:'Write an intention', quickAccess:'QUICK ACCESS', makeTimeForWhatMatters:'Make time for what matters', readQuran:'Read the Quran', quranQuickDesc:'Arabic and translation', openTasbeeh:'Open Tasbeeh', tasbeehQuickDesc:'Count your dhikr', dailyDuas:'Daily duas', duasQuickDesc:'Remember and reflect', findQibla:'Find the Qibla', qiblaQuickDesc:'Direction to Makkah', todayPrayerSchedule:"TODAY'S PRAYER SCHEDULE", fiveDailyPrayers:'Your five daily prayers', viewAll:'View all →', continueReading:'CONTINUE READING', quranJourney:'Your Quran journey', continueQuran:'Continue Quran',
  locationAndTimes:'LOCATION & DAILY TIMINGS', prayerTimes:'Prayer times', yourLocation:'Your location', locationHelp:'We use your location or chosen city to find local prayer times.', useMyLocation:'Use my location', city:'City', country:'Country', calculationMethod:'Calculation method', automaticMethod:'Automatic (recommended)', asrMethod:'Asr calculation', hanafi:'Hanafi', shafi:'Shafi / Standard', updatePrayerTimes:'Update prayer times', prayerScheduleFor:'PRAYER SCHEDULE FOR', localTime:'Local time', sehriEnds:'SEHRI ENDS (FAJR)', iftarTime:'IFTAR TIME (MAGHRIB)', enterMosqueTimes:'Enter your local mosque timings manually', manualTimeHelp:'Use this when your mosque timetable differs. Manual times are saved on this device and apply until you turn them off.', useManualTimes:'Use my manual prayer times', saveManualTimes:'Save manual timings', prayerNotice:'Prayer calculations can differ by method, local practice and mosque adjustments. Confirm Fajr, Maghrib, Sehri and Iftar with a trusted local timetable.',
  readListenReflect:'READ • LISTEN • REFLECT', holyQuran:'The Holy Quran', quranOfflineNote:'Text loads online; reading progress is saved', chooseSurah:'Choose surah', translation:'Translation', reciter:'Reciter', listenSurah:'Listen to this surah', myBookmarks:'My bookmarks', searchQuran:'Search Quran translation', search:'Search', loadingQuran:'Loading the Quran reader…', pagesLogged:'pages recorded', addPagesRead:'Add pages read', addPages:'Add pages', translationNotice:'Translations are interpretations of meaning, not the Arabic Quran itself or a substitute for tafsir. Quran text and translations are supplied by AlQuran Cloud.',
  remembrance:'REMEMBRANCE OF ALLAH', digitalTasbeeh:'Digital Tasbeeh', savedAutomatically:'Saved automatically', chooseDhikr:'Choose a dhikr', dailyTarget:'Target', yourDhikr:'Your dhikr', save:'Save', tapToCount:'TAP TO COUNT', todayDhikr:"TODAY'S REMEMBRANCE", yourProgress:'Your progress', repetitionsToday:'repetitions today', quickPresets:'QUICK PRESETS', reset:'Reset', finishSession:'Finish session', tasbeehNote:'The counter is a personal helper. It does not prescribe a required number for any dhikr.',
  steadyRoutine:'A STEADY ROUTINE', worshipAndFasting:'Worship & fasting', noPressure:'Your pace, no pressure', dailyGoals:'DAILY GOALS', buildGoodHabits:'Build good habits', clearToday:'Clear today', fastingTracker:'FASTING TRACKER', markYourFast:'Mark your fast', fastingHelp:'Choose a day below to mark a completed fast. You can change it later.', editRamadanDates:'Edit Ramadan dates', dailyReflection:'DAILY REFLECTION', yourDailyNotes:'Your daily notes & intention', saveNote:'Save note', rememberAndReflect:'REMEMBER & REFLECT', duasAndAdhkar:'Duas & adhkar', quranicAndReferenced:'Quranic and referenced supplications', helpfulExtras:'HELPFUL EXTRAS', toolsAndSettings:'Tools & settings', qiblaDirection:'Qibla direction', qiblaDesc:'Find the direction towards the Kaaba in Makkah.', qiblaHowTo:'Bearing is measured clockwise from true north. This is not a live magnetic compass.', findDirection:'Find direction', zakatCalculator:'Zakat calculator', zakatDesc:'An illustrative 2.5% calculation in Pakistani rupees.', cashAndBank:'Cash & bank balances (PKR)', goldSilver:'Gold & silver value (PKR)', businessAssets:'Business goods & eligible investments (PKR)', deductibleDebts:'Eligible immediate debts (PKR)', estimatedZakat:'ESTIMATED ZAKAT', zakatDisclaimer:'This tool does not determine nisab, the lunar-year requirement, asset eligibility or individual rulings. Ask a qualified scholar.', ramadanDateSettings:'Ramadan date settings', ramadanDateDesc:'Use the calculated date or enter the official local announcement.', firstRamadanDay:'First day of Ramadan', ramadanLength:'Ramadan length', saveDate:'Save date', useEstimatedDate:'Use calculated date', backupRestore:'Backup & restore', backupDesc:'Move your saved progress to another phone or browser.', downloadBackup:'Download backup', restoreBackup:'Restore backup', questionsSuggestions:'QUESTIONS OR SUGGESTIONS?', helpImprove:'Help improve REHMAT E-RAMADAN.', contactDescription:'Found an issue or have an idea? Send a message or explore the source project.', emailDeveloper:'Email the developer', footerText:'May your days be filled with peace, purpose and blessings.', privacyFooter:'No account is required. Your personal logs stay in this browser unless you export them.'
};
const UR = {
  heroEyebrow:'ہر دن کو مزید بامقصد بنائیں', heroTitle:'اس رمضان کو<br><em>اپنا بہترین رمضان بنائیں۔</em>', heroLead:'نماز، قرآن، ذکر اور روزمرہ کی منصوبہ بندی — سب ایک آسان جگہ پر۔', viewSchedule:'آج کا شیڈول دیکھیں', freeNote:'مفت • اکاؤنٹ کی ضرورت نہیں • ڈیٹا اسی ڈیوائس میں محفوظ', heroFootLeft:'روحانی بہتری کے لیے آپ کی جگہ', heroFootRight:'ایک وقت میں ایک دن',
  selectedDate:'منتخب تاریخ', chooseDate:'تاریخ منتخب کریں', today:'آج', dailyPrayer:'روزانہ نماز کے اوقات', stayConnected:'ہر نماز کے ساتھ<br><em>اپنا تعلق مضبوط رکھیں۔</em>', managePrayer:'نماز کے اوقات کی ترتیبات ↗', nextPrayer:'اگلی نماز', prayerCaution:'حساب سے حاصل کردہ اوقات اندازاً ہیں۔ سحری، افطار اور نماز کے اوقات اپنی مقامی مسجد سے ضرور ملائیں۔', sehriCountdownTitle:'سحری ختم ہونے میں', iftarCountdownTitle:'افطار میں باقی وقت',
  fastingProgress:'روزوں کی پیش رفت', fastsCompleted:'مکمل روزے درج کیے گئے', quranProgress:'قرآن کی پیش رفت', pagesRead:'صفحات پڑھے گئے', dailyWorship:'روزانہ عبادت', goalsDone:'روزانہ کے مکمل اہداف', ramadanCountdown:'رمضان کی الٹی گنتی', ramadanEstimate:'حسابی ہجری کیلنڈر کے مطابق اندازہ', setRamadanDate:'رمضان کی تاریخ مقرر / درست کریں ←',
  navHome:'ہوم', navPrayer:'نماز', navQuran:'قرآن', navTasbeeh:'تسبیح', navWorship:'عبادت', navDuas:'دعائیں', navTools:'اوزار', dailySpace:'آپ کی روزانہ کی جگہ', todayAtGlance:'آج کا مختصر جائزہ', dailyChecklist:'روزانہ کی فہرست', smallSteps:'چھوٹے قدم، خالص نیت۔', savedHere:'اسی ڈیوائس میں محفوظ', yourIntention:'آپ کی نیت', beginWithIntention:'اچھی نیت سے آغاز کریں۔', openWorship:'عبادت کا ریکارڈ کھولیں ←', writeIntention:'نیت لکھیں', quickAccess:'فوری رسائی', makeTimeForWhatMatters:'اہم کاموں کے لیے وقت نکالیں', readQuran:'قرآن پڑھیں', quranQuickDesc:'عربی متن اور ترجمہ', openTasbeeh:'تسبیح کھولیں', tasbeehQuickDesc:'ذکر کی گنتی کریں', dailyDuas:'روزانہ کی دعائیں', duasQuickDesc:'ذکر اور غور و فکر', findQibla:'قبلہ معلوم کریں', qiblaQuickDesc:'مکہ مکرمہ کی سمت', todayPrayerSchedule:'آج کی نمازوں کا شیڈول', fiveDailyPrayers:'پانچ وقت کی نمازیں', viewAll:'سب دیکھیں ←', continueReading:'پڑھنا جاری رکھیں', quranJourney:'آپ کا قرآنی سفر', continueQuran:'قرآن جاری رکھیں',
  locationAndTimes:'مقام اور روزانہ اوقات', prayerTimes:'نماز کے اوقات', yourLocation:'آپ کا مقام', locationHelp:'آپ کے مقام یا منتخب شہر کے مطابق نماز کے اوقات حاصل کیے جاتے ہیں۔', useMyLocation:'میرا مقام استعمال کریں', city:'شہر', country:'ملک', calculationMethod:'حساب کا طریقہ', automaticMethod:'خودکار (تجویز کردہ)', asrMethod:'عصر کا طریقہ', hanafi:'حنفی', shafi:'شافعی / عام', updatePrayerTimes:'نماز کے اوقات اپ ڈیٹ کریں', prayerScheduleFor:'نمازوں کا شیڈول', localTime:'مقامی وقت', sehriEnds:'سحری کا اختتام (فجر)', iftarTime:'افطار کا وقت (مغرب)', enterMosqueTimes:'اپنی مقامی مسجد کے اوقات خود درج کریں', manualTimeHelp:'جب مسجد کے اوقات مختلف ہوں تو یہ اختیار استعمال کریں۔ دستی اوقات اسی ڈیوائس میں محفوظ رہیں گے۔', useManualTimes:'میرے درج کردہ اوقات استعمال کریں', saveManualTimes:'دستی اوقات محفوظ کریں', prayerNotice:'حسابی اوقات طریقے اور مقامی مسجد کے مطابق مختلف ہو سکتے ہیں۔ فجر، مغرب، سحری اور افطار کی تصدیق معتبر مقامی شیڈول سے کریں۔',
  readListenReflect:'پڑھیں • سنیں • غور کریں', holyQuran:'قرآنِ کریم', quranOfflineNote:'متن انٹرنیٹ سے آتا ہے؛ مطالعے کی پیش رفت محفوظ رہتی ہے', chooseSurah:'سورت منتخب کریں', translation:'ترجمہ', reciter:'قاری', listenSurah:'اس سورت کی تلاوت سنیں', myBookmarks:'محفوظ آیات', searchQuran:'قرآن کے ترجمے میں تلاش کریں', search:'تلاش', loadingQuran:'قرآن لوڈ ہو رہا ہے…', pagesLogged:'صفحات درج کیے گئے', addPagesRead:'پڑھے گئے صفحات شامل کریں', addPages:'صفحات شامل کریں', translationNotice:'ترجمہ مفہوم کی وضاحت ہے، عربی قرآن کا متبادل یا تفسیر کا نعم البدل نہیں۔',
  remembrance:'اللہ کا ذکر', digitalTasbeeh:'ڈیجیٹل تسبیح', savedAutomatically:'خودکار طور پر محفوظ', chooseDhikr:'ذکر منتخب کریں', dailyTarget:'ہدف', yourDhikr:'اپنا ذکر', save:'محفوظ کریں', tapToCount:'گنتی کے لیے دبائیں', todayDhikr:'آج کا ذکر', yourProgress:'آپ کی پیش رفت', repetitionsToday:'آج کی تکرار', quickPresets:'فوری انتخاب', reset:'دوبارہ شروع', finishSession:'سیشن مکمل کریں', tasbeehNote:'یہ گنتی میں مدد دینے والا ذاتی ٹول ہے؛ یہ کسی ذکر کے لیے لازمی تعداد مقرر نہیں کرتا۔',
  steadyRoutine:'مسلسل معمول', worshipAndFasting:'عبادت اور روزہ', noPressure:'اپنی رفتار سے، کوئی دباؤ نہیں', dailyGoals:'روزانہ کے اہداف', buildGoodHabits:'اچھی عادتیں بنائیں', clearToday:'آج کی فہرست صاف کریں', fastingTracker:'روزوں کا ریکارڈ', markYourFast:'اپنے روزے کا اندراج کریں', fastingHelp:'مکمل روزے کے لیے نیچے دن منتخب کریں۔ بعد میں تبدیل بھی کر سکتے ہیں۔', editRamadanDates:'رمضان کی تاریخیں تبدیل کریں', dailyReflection:'روزانہ غور و فکر', yourDailyNotes:'روزانہ کے نوٹس اور نیت', saveNote:'نوٹ محفوظ کریں', rememberAndReflect:'یاد اور غور و فکر', duasAndAdhkar:'دعائیں اور اذکار', quranicAndReferenced:'قرآنی اور حوالہ شدہ دعائیں', helpfulExtras:'مددگار اضافی سہولیات', toolsAndSettings:'اوزار اور ترتیبات', qiblaDirection:'قبلہ کی سمت', qiblaDesc:'مکہ مکرمہ میں خانہ کعبہ کی سمت معلوم کریں۔', qiblaHowTo:'زاویہ شمال سے گھڑی کی سمت میں ناپا جاتا ہے۔ یہ لائیو مقناطیسی کمپاس نہیں ہے۔', findDirection:'سمت معلوم کریں', zakatCalculator:'زکوٰۃ کیلکولیٹر', zakatDesc:'پاکستانی روپے میں 2.5 فیصد کا ابتدائی حساب۔', cashAndBank:'نقد رقم اور بینک بیلنس (روپے)', goldSilver:'سونے اور چاندی کی مالیت (روپے)', businessAssets:'کاروباری مال اور اہل سرمایہ کاری (روپے)', deductibleDebts:'فوری واجب الادا قابلِ کٹوتی قرض (روپے)', estimatedZakat:'اندازاً زکوٰۃ', zakatDisclaimer:'یہ ٹول نصاب، قمری سال، اثاثوں کی شرائط یا شرعی حکم کا تعین نہیں کرتا۔ مستند عالم سے رہنمائی لیں۔', ramadanDateSettings:'رمضان کی تاریخ کی ترتیبات', ramadanDateDesc:'حسابی تاریخ استعمال کریں یا مقامی سرکاری اعلان درج کریں۔', firstRamadanDay:'رمضان کا پہلا دن', ramadanLength:'رمضان کے دن', saveDate:'تاریخ محفوظ کریں', useEstimatedDate:'حسابی تاریخ استعمال کریں', backupRestore:'بیک اپ اور بحالی', backupDesc:'اپنی محفوظ پیش رفت دوسرے فون یا براؤزر میں منتقل کریں۔', downloadBackup:'بیک اپ ڈاؤن لوڈ کریں', restoreBackup:'بیک اپ بحال کریں', questionsSuggestions:'سوال یا تجاویز؟', helpImprove:'REHMAT E-RAMADAN کو بہتر بنانے میں مدد دیں۔', contactDescription:'کوئی مسئلہ یا تجویز ہے؟ پیغام بھیجیں یا پروجیکٹ دیکھیں۔', emailDeveloper:'ڈویلپر کو ای میل کریں', footerText:'آپ کے دن امن، مقصد اور برکت سے بھرے رہیں۔', privacyFooter:'اکاؤنٹ ضروری نہیں۔ ذاتی ریکارڈ اسی براؤزر میں رہتا ہے، جب تک آپ اسے برآمد نہ کریں۔'
};

const fresh = () => ({
  language:'en', theme:'light', location:{...DEFAULT_LOCATION}, method:'auto', school:1,
  selectedDate:localISO(), ramadanStart:'', ramadanLength:30, ramadanStartSource:'estimated',
  manualTimesEnabled:false, manualTimes:{Fajr:'',Sunrise:'',Dhuhr:'',Asr:'',Maghrib:'',Isha:''},
  fasts:[], goals:{}, notes:{}, intention:'', pagesTotal:0, pagesByDate:{}, lastSurah:1,
  translation:'en.sahih', reciter:'ar.alafasy', bookmarks:[], dhikr:'subhan', tasbeehCount:0,
  tasbeehTarget:100, customDhikr:'', tasbeehDaily:{}, tasbeehHistory:[], quranLastRead:'', ramadanEstimatedStart:'', locationPrompted:false
});
function readStore(){try{return JSON.parse(localStorage.getItem(STORE_KEY)||'null')}catch{return null}}
const saved = readStore();
const state = Object.assign(fresh(), saved || {});
state.language = 'en';
state.location = Object.assign({}, DEFAULT_LOCATION, saved?.location || {});
state.manualTimes = Object.assign(fresh().manualTimes, saved?.manualTimes || {});
state.goals = state.goals || {}; state.notes = state.notes || {}; state.pagesByDate = state.pagesByDate || {};
state.tasbeehDaily = state.tasbeehDaily || {}; state.bookmarks = state.bookmarks || []; state.fasts = state.fasts || [];
const $ = id => document.getElementById(id);
const lang = () => state.language || 'en';
const tr = key => (lang()==='ur' ? UR[key] : EN[key]) || EN[key] || key;
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem(STORE_KEY, JSON.stringify(state));}catch(e){toast(lang()==='ur'?'ڈیوائس کی اسٹوریج بھر گئی ہے۔ بیک اپ ڈاؤن لوڈ کریں۔':'Device storage is full. Download a backup.');} renderStats();}
function localISO(date=new Date()){const d=new Date(date);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function parseISO(s){return new Date(`${s}T00:00:00`)}
function toDMY(iso){const [y,m,d]=iso.split('-');return `${d}-${m}-${y}`;}
function dateLabel(iso){return parseISO(iso).toLocaleDateString(lang()==='ur'?'ur-PK':'en-PK',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}
function time12(value){if(!value||!/^\d{1,2}:\d{2}/.test(value))return value||'--:--';const [h,m]=value.split(':').map(Number);const ap=h>=12?'PM':'AM';return `${String((h%12)||12).padStart(2,'0')}:${String(m).padStart(2,'0')} ${ap}`;}
function mins(value){const m=String(value||'').match(/(\d{1,2}):(\d{2})/);return m?Number(m[1])*60+Number(m[2]):null;}
function apiTime(v){return String(v||'').split(' ')[0].slice(0,5);}
async function getJSON(url){const response=await fetch(url,{headers:{'Accept':'application/json'}});if(!response.ok)throw new Error(`HTTP ${response.status}`);const body=await response.json();if(body.code && body.code!==200)throw new Error(body.status||'Service error');return Object.prototype.hasOwnProperty.call(body,'data')?body.data:body;}
function toast(message){const el=$('toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2700);}
function setText(id,value){const el=$(id);if(el)el.textContent=value;}
function setHTML(id,value){const el=$(id);if(el)el.innerHTML=value;}
function applyLanguage(){
  document.documentElement.lang=lang();document.documentElement.dir=lang()==='ur'?'rtl':'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if((lang()==='ur'?UR[key]:EN[key]))el.innerHTML=tr(key);});
  const b=$('languageBtn');if(b){b.textContent=lang()==='en'?'اردو':'English';b.setAttribute('aria-label',lang()==='en'?'Switch to Urdu':'Switch to English');}
  const dateLabelEl=$('datePicker');if(dateLabelEl)dateLabelEl.title=lang()==='ur'?'تاریخ منتخب کریں':'Choose a date';
  document.querySelectorAll('[data-placeholder-en]').forEach(el=>el.placeholder=lang()==='ur'?(el.dataset.placeholderUr||el.dataset.placeholderEn):el.dataset.placeholderEn);
  document.querySelectorAll('.nav-button').forEach(btn=>btn.classList.toggle('active',btn.dataset.page===currentPage));
  document.body.classList.toggle('night',state.theme==='dark');
  renderGoals(); renderDuas(); renderTasbeeh(); renderSelectedDate(); renderFastingCalendar(); renderManualFields();
  if($('quranSearchInput'))$('quranSearchInput').placeholder=lang()==='ur'?'کوئی لفظ یا جملہ تلاش کریں…':'Search a word or phrase…';
  if($('customDhikrInput'))$('customDhikrInput').placeholder=lang()==='ur'?'اپنا ذکر لکھیں':'Type your dhikr';
  if($('dailyNote'))$('dailyNote').placeholder=lang()==='ur'?'آج کی دعا، سوچ یا نیت یہاں لکھیں…':'Write a dua, reflection or intention for today…';
  const dhikrLabels=lang()==='ur'?['سبحان اللہ','الحمدللہ','اللہ اکبر','استغفراللہ','لا الٰہ الا اللہ','درود شریف','اپنا متن']:['SubhanAllah','Alhamdulillah','Allahu Akbar','Astaghfirullah','La ilaha illallah','Salawat','Custom text'];
  if($('dhikrSelect'))[...$('dhikrSelect').options].forEach((o,i)=>o.textContent=dhikrLabels[i]||o.textContent);
  const target=$('tasbeehTarget');if(target){target.options[2].textContent=lang()==='ur'?'لامحدود':'Unlimited';target.options[3].textContent=lang()==='ur'?'حسبِ ضرورت':'Custom target';}
  const methods=$('methodSelect');if(methods){methods.options[0].textContent=tr('automaticMethod');}
  if($('schoolSelect')){$('schoolSelect').options[0].textContent=tr('hanafi');$('schoolSelect').options[1].textContent=tr('shafi');}
}
let currentPage='dashboard';
function showPage(page){currentPage=page;document.querySelectorAll('.page').forEach(el=>el.classList.toggle('active',el.id===`page-${page}`));document.querySelectorAll('.nav-button').forEach(el=>el.classList.toggle('active',el.dataset.page===page));if(page==='quran'&&!quranReady)loadQuran();if(page==='duas')renderDuas();if(page==='worship')renderGoals();window.scrollTo({top:0,behavior:'smooth'});}
function bindNavigation(){document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));document.querySelectorAll('[data-nav]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.nav)));}
function renderSelectedDate(){const iso=state.selectedDate||localISO();if($('datePicker'))$('datePicker').value=iso;setText('selectedDateLabel',dateLabel(iso));setText('scheduleDateHeading',dateLabel(iso));}
async function loadHijri(iso=state.selectedDate){
  setText('hijriLabel',lang()==='ur'?'ہجری تاریخ حاصل کی جا رہی ہے…':'Getting Islamic date…');
  try{const data=await getJSON(`${ALADHAN}/gToH/${toDMY(iso)}?adjustment=0`);const h=data.hijri;const label=`${h.day} ${lang()==='ur'?(h.month.ar||h.month.en):h.month.en} ${h.year} AH`;
    setText('hijriLabel',lang()==='ur'?`${h.day} ${h.month.ar||h.month.en} ${h.year}ھ` : `${label} · calculated`);
    if(state.ramadanStartSource!=='manual' && iso===localISO()) await inferRamadanStart(h);
  }catch(e){try{const fmt=new Intl.DateTimeFormat('en-u-ca-islamic', {day:'numeric',month:'long',year:'numeric'});setText('hijriLabel',`${fmt.format(parseISO(iso))} · estimated`);}catch{setText('hijriLabel',lang()==='ur'?'ہجری تاریخ دستیاب نہیں':'Islamic date unavailable');}}
}
async function inferRamadanStart(hijri){
  try{
    const month=Number(hijri.month.number),year=Number(hijri.year);const targetYear=month<9?year:year+1;
    const h=await getJSON(`${ALADHAN}/hToG/01-09-${targetYear}?adjustment=0`);
    const g=h.gregorian.date.split('-');const iso=`${g[2]}-${g[1]}-${g[0]}`;
    state.ramadanEstimatedStart=iso;
    if(state.ramadanStartSource!=='manual')state.ramadanStart=iso;
    save();renderRamadanCountdown();
  }catch{renderRamadanCountdown();}
}
function renderRamadanCountdown(){
  const start=state.ramadanStart||state.ramadanEstimatedStart;
  if(!start){setText('ramadanCountdown','—');setText('ramadanStatus',tr('ramadanEstimate'));return;}
  const diff=Math.round((parseISO(start)-parseISO(localISO()))/86400000);
  if(diff>0){setText('ramadanCountdown',`${diff} ${lang()==='ur'?'دن باقی':'days left'}`);setText('ramadanStatus',state.ramadanStartSource==='manual'?(lang()==='ur'?'آپ کی مقرر کردہ تاریخ':'Using your selected date'):(lang()==='ur'?'حسابی، مقامی اعلان سے تصدیق کریں':'Calculated estimate; confirm local announcement'));}
  else {const day=Math.floor((parseISO(localISO())-parseISO(start))/86400000)+1;if(day<=state.ramadanLength){setText('ramadanCountdown',`${lang()==='ur'?'رمضان دن':'Day'} ${day}`);setText('ramadanStatus',lang()==='ur'?'مقامی رویتِ ہلال کے مطابق تاریخ کی تصدیق کریں':'Confirm the date with your local moon-sighting announcement');}else{setText('ramadanCountdown',lang()==='ur'?'رمضان مکمل':'Ramadan ended');setText('ramadanStatus',lang()==='ur'?'اگلے رمضان کی حسابی تاریخ':'Next Ramadan estimate');}}
}
function ramadanDateAt(day){if(!state.ramadanStart)return '';const d=parseISO(state.ramadanStart);d.setDate(d.getDate()+day-1);return localISO(d);}
function renderStats(){
  const fasts=state.ramadanStart?state.fasts.filter(d=>{const day=Math.floor((parseISO(d)-parseISO(state.ramadanStart))/86400000);return day>=0&&day<state.ramadanLength;}).length:state.fasts.length,pages=Number(state.pagesTotal)||0,goals=(state.goals[state.selectedDate]||[]).length;
  setHTML('fastStat',`${fasts} <small>/ ${state.ramadanLength}</small>`);setHTML('quranStat',`${pages} <small>/ 604</small>`);setHTML('goalStat',`${goals} <small>/ 6</small>`);
  if($('fastProgress'))$('fastProgress').style.width=`${Math.min(100,fasts/state.ramadanLength*100)}%`;
  if($('quranProgress'))$('quranProgress').style.width=`${Math.min(100,pages/604*100)}%`;
  if($('goalProgress'))$('goalProgress').style.width=`${Math.min(100,goals/6*100)}%`;
  setText('pagesTotal',String(pages));setText('quranResumeText',state.quranLastRead|| (lang()==='ur'?'اپنی آخری پڑھی ہوئی سورت سے جاری رکھیں۔':'Continue from your last-read surah.'));
  setText('intentionPreview',state.intention|| (lang()==='ur'?'آج کو کل سے بہتر بنائیں۔':'Make today a little better than yesterday.'));
  renderRamadanCountdown();
}
function renderGoals(){
  const done=state.goals[state.selectedDate]||[];
  const html=GOALS.map(([key,en,ur])=>`<label class="goal-row"><input type="checkbox" data-goal="${key}" ${done.includes(key)?'checked':''}><span class="goal-check"></span><span>${lang()==='ur'?ur:en}</span></label>`).join('');
  setHTML('dashboardGoals',html);setHTML('fullGoals',html);
  document.querySelectorAll('[data-goal]').forEach(input=>input.addEventListener('change',()=>{const list=state.goals[state.selectedDate]||[];const id=input.dataset.goal;state.goals[state.selectedDate]=input.checked?[...new Set([...list,id])]:list.filter(x=>x!==id);save();renderGoals();}));
  setText('dayStatus',`${done.length}/6 ${lang()==='ur'?'مکمل':'completed'}`);
}
function renderFastingCalendar(){
  const host=$('fastingCalendar');if(!host)return;
  if(!state.ramadanStart){host.innerHTML=`<p class="empty-state">${lang()==='ur'?'رمضان کا پہلا دن مقرر کریں تاکہ روزوں کا کیلنڈر بن سکے۔':'Set the first day of Ramadan to create your fasting calendar.'}</p>`;return;}
  host.innerHTML=Array.from({length:state.ramadanLength},(_,i)=>{const date=ramadanDateAt(i+1),done=state.fasts.includes(date);return `<button type="button" class="fast-day ${done?'done':''}" data-fast-date="${date}" aria-pressed="${done}"><b>${i+1}</b><small>${done?(lang()==='ur'?'مکمل':'DONE'):(lang()==='ur'?'دن':'DAY')}</small></button>`;}).join('');
  host.querySelectorAll('[data-fast-date]').forEach(btn=>btn.addEventListener('click',()=>{const d=btn.dataset.fastDate;state.fasts=state.fasts.includes(d)?state.fasts.filter(x=>x!==d):[...state.fasts,d];save();renderFastingCalendar();setText('fastCountLabel',`${state.fasts.length} ${lang()==='ur'?'روزے مکمل':'completed'}`);}));
  setText('fastCountLabel',`${state.fasts.length} ${lang()==='ur'?'روزے مکمل':'completed'}`);
}
function renderNotes(){const n=$('dailyNote');if(n)n.value=state.notes[state.selectedDate]||'';}
function renderManualFields(){
  const host=$('manualTimesFields');if(!host)return;
  host.innerHTML=PRAYERS.map(p=>`<label><span>${lang()==='ur'?p.ur:p.en}</span><input type="time" id="manual_${p.key}" value="${esc(state.manualTimes[p.key]||'')}"></label>`).join('');
  if($('manualTimesToggle'))$('manualTimesToggle').checked=state.manualTimesEnabled;
}
let prayerFetchSequence=0;
let activePrayerTimes=null;
async function loadPrayer(){
  const seq=++prayerFetchSequence;const loc=state.location||DEFAULT_LOCATION;activePrayerTimes=null;renderSelectedDate();
  const country=(loc.country||'').toLowerCase();
  const autoMethod=country.includes('pakistan')?1:country.includes('saudi')?4:country.includes('egypt')?5:(country.includes('united states')||country.includes('canada'))?2:country.includes('turkey')?13:3;
  const method=state.method==='auto'?autoMethod:Number(state.method||1),school=Number(state.school??1);
  setText('prayerLocation',`${loc.city||'Your location'}${loc.country?', '+loc.country:''}`);
  setText('scheduleDateHeading',dateLabel(state.selectedDate));
  let data;
  try{
    const url=`${ALADHAN}/timings/${toDMY(state.selectedDate)}?latitude=${encodeURIComponent(loc.lat)}&longitude=${encodeURIComponent(loc.lon)}&method=${method}&school=${school}`;
    data=await getJSON(url);if(seq!==prayerFetchSequence)return;
    state.lastPrayer={date:state.selectedDate,timings:data.timings,method:data.meta?.method?.name||'AlAdhan'};
    save();
    const methodLabel=data.meta?.method?.name||'Calculated';setText('methodBadge',`${methodLabel} · ${school===1?'Hanafi':'Standard'}`);
  }catch(e){
    if(seq!==prayerFetchSequence)return;
    if(state.lastPrayer?.date===state.selectedDate)data={timings:state.lastPrayer.timings,meta:{method:{name:'Saved timings'}}};
    else if(state.manualTimesEnabled && Object.values(state.manualTimes).some(Boolean))data={timings:{},meta:{method:{name:'Manual timings'}}};
    else {setText('nextPrayerTime','--:--');setText('nextPrayerName',lang()==='ur'?'دستیاب نہیں':'Unavailable');setText('prayerCountdown',lang()==='ur'?'اوقات دستیاب نہیں':'Timings unavailable');setHTML('fullPrayerList',`<div class="empty-state">${lang()==='ur'?'نماز کے اوقات حاصل نہیں ہو سکے۔ انٹرنیٹ چیک کریں یا دستی اوقات درج کریں۔':'Prayer times could not be loaded. Check your internet connection or enter manual mosque timings.'}</div>`);setHTML('dashboardPrayer',`<p class="muted">${lang()==='ur'?'اوقات دستیاب نہیں':'Timings unavailable'}</p>`);return;}
  }
  let times={};PRAYERS.forEach(p=>times[p.key]=apiTime(data.timings[p.key]));
  if(state.manualTimesEnabled){PRAYERS.forEach(p=>{if(state.manualTimes[p.key])times[p.key]=state.manualTimes[p.key];});}
  renderPrayerTimes(times,data.meta?.method?.name||'AlAdhan');
}
function renderPrayerTimes(times,methodName){
  activePrayerTimes=times;
  const selectedToday=state.selectedDate===localISO();const now=new Date(),nowMinutes=now.getHours()*60+now.getMinutes();
  const essentials=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
  const next=selectedToday?essentials.map(name=>({name,minute:mins(times[name])})).find(x=>x.minute!==null&&x.minute>nowMinutes):null;
  const nextPrayer=next|| (selectedToday?{name:'Fajr',minute:mins(times.Fajr),tomorrow:true}:null);
  const rows=PRAYERS.map(p=>{const isNext=nextPrayer?.name===p.key;return `<div class="prayer-row ${isNext?'is-next':''}"><span class="prayer-symbol">${({Fajr:'◔',Sunrise:'☼',Dhuhr:'☀',Asr:'◷',Maghrib:'◑',Isha:'☾'})[p.key]}</span><span class="prayer-name">${lang()==='ur'?p.ur:p.en}${isNext?` <small>${lang()==='ur'?'اگلی':'NEXT'}</small>`:''}</span><strong>${time12(times[p.key])}</strong></div>`;}).join('');
  setHTML('prayerSummary',essentials.map(name=>`<div class="prayer-chip"><span>${lang()==='ur'?PRAYERS.find(p=>p.key===name).ur:name}</span><b>${time12(times[name])}</b></div>`).join(''));
  setHTML('dashboardPrayer',essentials.map(name=>`<div class="mini-prayer-row"><span>${lang()==='ur'?PRAYERS.find(p=>p.key===name).ur:name}</span><b>${time12(times[name])}</b></div>`).join(''));
  setHTML('fullPrayerList',rows);setText('sehriTime',time12(times.Fajr));setText('iftarTimeValue',time12(times.Maghrib));
  setText('prayerLocation',`${state.location.city||'Your location'}${state.location.country?', '+state.location.country:''} · ${state.manualTimesEnabled?'manual adjustments':methodName}`);
  updatePrayerCountdown(times,nextPrayer);
  updateFastingCountdowns(times);
}
function updateFastingCountdowns(times){
  if(state.selectedDate!==localISO()){setText('sehriCountdown','—');setText('iftarCountdown','—');return;}
  const now=new Date(),current=now.getHours()*60+now.getMinutes();
  const fmt=(value)=>{const m=mins(value);if(m===null)return '—';let delta=m-current;if(delta<=0)delta+=1440;return `${Math.floor(delta/60)}h ${String(delta%60).padStart(2,'0')}m`;};
  setText('sehriCountdown',fmt(times.Fajr));setText('iftarCountdown',fmt(times.Maghrib));
}
function updatePrayerCountdown(times,next){
  if(!state.selectedDate||state.selectedDate!==localISO()){setText('nextPrayerTime','--:--');setText('nextPrayerName',lang()==='ur'?'منتخب تاریخ':'Selected date');setText('prayerCountdown',lang()==='ur'?'آج کی الٹی گنتی کے لیے آج منتخب کریں':'Choose Today to see the live countdown');return;}
  if(!next||next.minute==null){setText('nextPrayerTime','--:--');setText('nextPrayerName',lang()==='ur'?'اوقات درج کریں':'Enter prayer times');setText('prayerCountdown',lang()==='ur'?'اوقات دستیاب نہیں':'Timings unavailable');return;}
  const now=new Date(),cur=now.getHours()*60+now.getMinutes();let delta=next.minute-cur;if(next.tomorrow||delta<0)delta+=1440;
  setText('nextPrayerTime',time12(times[next.name]));setText('nextPrayerName',lang()==='ur'?PRAYERS.find(p=>p.key===next.name).ur:next.name);
  setText('prayerCountdown',`${Math.floor(delta/60)}h ${String(delta%60).padStart(2,'0')}m ${lang()==='ur'?'باقی':'remaining'}`);
}
async function geolocate(silent=false){
  const msg=$('locationMessage');if(!navigator.geolocation){if(msg)msg.textContent=lang()==='ur'?'یہ براؤزر مقام کی سہولت نہیں دیتا۔':'Location is not supported by this browser.';return;}
  if(msg)msg.textContent=lang()==='ur'?'مقام حاصل کیا جا رہا ہے…':'Getting your location…';
  navigator.geolocation.getCurrentPosition(async pos=>{
    const lat=pos.coords.latitude,lon=pos.coords.longitude;let city=lang()==='ur'?'آپ کا مقام':'Your location',country='';
    try{const r=await getJSON(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=${lang()}`);city=r.city||r.locality||city;country=r.countryName||'';}catch{}
    state.location={city,country,lat,lon,source:'device'};save();if($('cityInput'))$('cityInput').value=city;if($('countryInput'))$('countryInput').value=country;
    if(msg)msg.textContent=lang()==='ur'?'مقام اپ ڈیٹ ہو گیا۔':'Location updated.';loadPrayer();toast(lang()==='ur'?'مقام اپ ڈیٹ ہو گیا':'Location updated');
  },err=>{if(msg)msg.textContent=err.code===1?(lang()==='ur'?'مقام کی اجازت نہیں ملی۔ شہر دستی طور پر منتخب کریں۔':'Location permission was not granted. Enter your city instead.'):(lang()==='ur'?'مقام دستیاب نہیں۔ شہر درج کریں۔':'Could not get location. Enter your city instead.');if(!silent)toast(msg?.textContent||'Location unavailable.');},{enableHighAccuracy:false,timeout:12000,maximumAge:600000});
}
async function searchCity(){const city=$('cityInput')?.value.trim(),country=$('countryInput')?.value.trim();if(!city||!country){setText('locationMessage',lang()==='ur'?'شہر اور ملک دونوں درج کریں۔':'Enter both a city and country.');return;}
  setText('locationMessage',lang()==='ur'?'شہر تلاش کیا جا رہا ہے…':'Finding your city…');
  try{const query=encodeURIComponent(`${city}, ${country}`);const data=await getJSON(`https://photon.komoot.io/api/?q=${query}&limit=1`);const feature=data.features?.[0];if(!feature)throw new Error('No result');const [lon,lat]=feature.geometry.coordinates;state.location={city:feature.properties.city||feature.properties.name||city,country:feature.properties.country||country,lat,lon,source:'manual'};save();setText('locationMessage',lang()==='ur'?'شہر اپ ڈیٹ ہو گیا۔':'City updated.');loadPrayer();toast(lang()==='ur'?'مقام محفوظ ہو گیا':'Location saved');}
  catch{setText('locationMessage',lang()==='ur'?'شہر نہیں ملا۔ ہجے چیک کریں یا مقام استعمال کریں۔':'City not found. Check spelling or use device location.');}
}
function saveManualTimes(){PRAYERS.forEach(p=>{const v=$(`manual_${p.key}`)?.value||'';state.manualTimes[p.key]=v;});state.manualTimesEnabled=$('manualTimesToggle')?.checked||false;save();loadPrayer();toast(lang()==='ur'?'دستی اوقات محفوظ ہو گئے':'Manual timings saved');}
function setSelectedDate(iso){if(!iso)return;state.selectedDate=iso;save();renderSelectedDate();renderGoals();renderNotes();loadHijri(iso);loadPrayer();}
function saveRamadanDate(){const date=$('ramadanStartInput')?.value;if(!date){toast(lang()==='ur'?'رمضان کی پہلی تاریخ منتخب کریں':'Choose the first day of Ramadan');return;}state.ramadanStart=date;state.ramadanStartSource='manual';state.ramadanLength=Number($('ramadanLengthSelect')?.value||30);save();renderRamadanCountdown();renderFastingCalendar();toast(lang()==='ur'?'رمضان کی تاریخ محفوظ ہو گئی':'Ramadan dates saved');}
function useCalculatedRamadanDate(){if(!state.ramadanEstimatedStart){toast(lang()==='ur'?'حسابی تاریخ ابھی دستیاب نہیں':'Calculated date is not available yet');return;}state.ramadanStart=state.ramadanEstimatedStart;state.ramadanStartSource='estimated';save();if($('ramadanStartInput'))$('ramadanStartInput').value=state.ramadanStart;renderRamadanCountdown();renderFastingCalendar();}

let surahs=[];let quranReady=false;let quranBusy=false;
async function loadQuran(){if(quranBusy)return;quranBusy=true;setText('quranStatus',lang()==='ur'?'قرآن لوڈ ہو رہا ہے…':'Loading Quran…');try{
    if(!surahs.length)surahs=await getJSON(`${QURAN}/surah`);
    $('surahSelect').innerHTML=surahs.map(s=>`<option value="${s.number}">${s.number}. ${esc(s.englishName)} — ${esc(s.name)}</option>`).join('');
    $('surahSelect').value=String(state.lastSurah||1);$('translationSelect').value=state.translation||'en.sahih';$('reciterSelect').value=state.reciter||'ar.alafasy';
    $('surahSelect').onchange=()=>{state.lastSurah=Number($('surahSelect').value);save();loadSurah();};
    $('translationSelect').onchange=()=>{state.translation=$('translationSelect').value;save();loadSurah();};
    $('reciterSelect').onchange=()=>{state.reciter=$('reciterSelect').value;save();};
    $('playSurahBtn').onclick=playSurah;$('bookmarkListBtn').onclick=showBookmarks;$('quranSearchBtn').onclick=searchQuran;
    $('quranSearchInput').addEventListener('keydown',e=>{if(e.key==='Enter')searchQuran();});
    $('addPagesBtn').onclick=addPages;$('pagesAddInput').value='1';
    await loadSurah();quranReady=true;
  }catch(e){setHTML('quranReader',`<div class="empty-state">${lang()==='ur'?'قرآن سروس سے رابطہ نہیں ہو سکا۔ انٹرنیٹ چیک کرکے دوبارہ کوشش کریں۔':'Could not connect to the Quran service. Check your internet connection and try again.'}</div>`);setText('quranStatus','');}finally{quranBusy=false;}}
async function loadSurah(){const id=Number($('surahSelect')?.value||state.lastSurah||1),edition=$('translationSelect')?.value||state.translation||'en.sahih';setText('quranStatus',lang()==='ur'?'آیات لوڈ ہو رہی ہیں…':'Loading verses…');setHTML('quranReader',`<div class="loading-line">${lang()==='ur'?'براہ کرم انتظار کریں…':'Loading…'}</div>`);
  try{const pair=await getJSON(`${QURAN}/surah/${id}/editions/quran-uthmani,${edition}`);const ar=pair[0],trans=pair[1];const name=surahs.find(s=>s.number===id)?.englishName||`Surah ${id}`;state.lastSurah=id;state.quranLastRead=`${name} · ${ar.ayahs.length} ${lang()==='ur'?'آیات':'verses'}`;save();
    const verses=ar.ayahs.map((ayah,i)=>{const key=`${id}:${ayah.numberInSurah}`,saved=state.bookmarks.includes(key);return `<article class="ayah-card" id="ayah-${key.replace(':','-')}"><div class="ayah-top"><span class="ayah-number">${id}:${ayah.numberInSurah}</span><button class="bookmark-btn ${saved?'saved':''}" data-bookmark="${key}" aria-label="${saved?'Remove bookmark':'Bookmark verse'}">${saved?'★':'☆'}</button></div><p class="ayah-arabic" lang="ar" dir="rtl">${esc(ayah.text)}</p><p class="ayah-translation" dir="${edition.startsWith('ur')?'rtl':'auto'}">${esc(trans.ayahs[i]?.text||'')}</p></article>`;}).join('');
    setHTML('quranReader',`<div class="surah-intro"><span class="eyebrow">SURAH ${id} · ${String(ar.revelationType||'').toUpperCase()}</span><h3>${esc(name)}</h3><div class="surah-arabic" lang="ar" dir="rtl">${esc(ar.name)}</div><p>${esc(ar.englishNameTranslation||'')} · ${ar.ayahs.length} verses</p></div>${verses}`);
    $('quranReader').querySelectorAll('[data-bookmark]').forEach(btn=>btn.addEventListener('click',()=>toggleBookmark(btn.dataset.bookmark)));
    setText('quranStatus',lang()==='ur'?'آیات تیار ہیں':'Verses ready');
  }catch(e){setHTML('quranReader',`<div class="empty-state">${lang()==='ur'?'اس سورت کو لوڈ نہیں کیا جا سکا۔ دوبارہ کوشش کریں۔':'This surah could not be loaded. Please try again.'}</div>`);setText('quranStatus','');}}
function playSurah(){const id=Number($('surahSelect')?.value||1),edition=$('reciterSelect')?.value||'ar.alafasy';const audio=$('quranAudio');audio.src=`https://cdn.islamic.network/quran/audio-surah/128/${edition}/${id}.mp3`;audio.play().catch(()=>setText('quranStatus',lang()==='ur'?'آڈیو چلانے کے لیے پلے دبائیں۔':'Press play to start the audio.'));}
async function searchQuran(){const q=$('quranSearchInput')?.value.trim();if(!q)return;const edition=$('translationSelect')?.value||'en.sahih';setText('quranStatus',lang()==='ur'?'تلاش جاری ہے…':'Searching…');setHTML('quranSearchResults','');$('quranSearchResults').hidden=false;try{const r=await getJSON(`${QURAN}/search/${encodeURIComponent(q)}/all/${edition}`);if(!r.matches?.length){setHTML('quranSearchResults',`<p>${lang()==='ur'?'کوئی نتیجہ نہیں ملا۔':'No matching verses found.'}</p>`);}else{setHTML('quranSearchResults',`<h3>${r.count} ${lang()==='ur'?'نتائج':'results'}</h3>${r.matches.slice(0,30).map(v=>`<button class="search-result" data-open-ayah="${v.surah.number}:${v.numberInSurah}"><b>${esc(v.surah.englishName)} ${v.surah.number}:${v.numberInSurah}</b><span>${esc(v.text)}</span></button>`).join('')}`);$('quranSearchResults').querySelectorAll('[data-open-ayah]').forEach(btn=>btn.addEventListener('click',()=>{const [s,a]=btn.dataset.openAyah.split(':').map(Number);state.lastSurah=s;save();$('surahSelect').value=String(s);loadSurah().then(()=>document.getElementById(`ayah-${s}-${a}`)?.scrollIntoView({behavior:'smooth',block:'center'}));}));}setText('quranStatus','');}catch{setHTML('quranSearchResults',`<p>${lang()==='ur'?'تلاش مکمل نہیں ہو سکی۔':'Search failed. Please try again.'}</p>`);setText('quranStatus','');}}
function toggleBookmark(key){state.bookmarks=state.bookmarks.includes(key)?state.bookmarks.filter(x=>x!==key):[...state.bookmarks,key];save();const btn=document.querySelector(`[data-bookmark="${key}"]`);if(btn){const yes=state.bookmarks.includes(key);btn.classList.toggle('saved',yes);btn.textContent=yes?'★':'☆';}toast(lang()==='ur'?'محفوظ فہرست اپ ڈیٹ ہو گئی':'Bookmarks updated');}
function showBookmarks(){const host=$('quranSearchResults');host.hidden=false;if(!state.bookmarks.length){host.innerHTML=`<p>${lang()==='ur'?'ابھی کوئی آیت محفوظ نہیں۔':'You have not bookmarked any verses yet.'}</p>`;return;}host.innerHTML=`<h3>${lang()==='ur'?'آپ کی محفوظ آیات':'Your bookmarks'}</h3>${state.bookmarks.map(k=>`<button class="search-result" data-open-ayah="${k}">${k}</button>`).join('')}`;host.querySelectorAll('[data-open-ayah]').forEach(btn=>btn.addEventListener('click',()=>{const [s,a]=btn.dataset.openAyah.split(':').map(Number);$('surahSelect').value=String(s);state.lastSurah=s;loadSurah().then(()=>document.getElementById(`ayah-${s}-${a}`)?.scrollIntoView({behavior:'smooth'}));}));}
function addPages(){const num=Math.max(0,Math.min(604,Number($('pagesAddInput')?.value)||0));if(!num)return;state.pagesTotal=Math.min(604,(Number(state.pagesTotal)||0)+num);state.pagesByDate[state.selectedDate]=(state.pagesByDate[state.selectedDate]||0)+num;save();toast(lang()==='ur'?`${num} صفحات شامل ہوگئے`:`Added ${num} pages`);}

let targetValue=100;
function renderTasbeehName(){const d=state.dhikr==='custom'?{ar:state.customDhikr||'Your custom dhikr',name:state.customDhikr||'Custom dhikr',meaning:lang()==='ur'?'آپ کا ذکر':'Your custom dhikr',ur:state.customDhikr||'اپنا ذکر'}:DHIKR[state.dhikr]||DHIKR.subhan;setText('dhikrArabic',d.ar);setText('dhikrTranslit',d.name);setText('dhikrMeaning',lang()==='ur'?d.ur||d.meaning:d.meaning);}
function currentDhikrDaily(){return state.tasbeehDaily[localISO()]||0;}
function renderTasbeeh(){renderTasbeehName();renderTasbeehHistory();setText('tasbeehCount',state.tasbeehCount);targetValue=Number(state.tasbeehTarget)||0;setText('tasbeehTargetLabel',targetValue?`${state.tasbeehCount} / ${targetValue}`:`${state.tasbeehCount} / ∞`);setText('todayTasbeehTotal',currentDhikrDaily());if($('tasbeehProgress'))$('tasbeehProgress').style.width=`${targetValue?Math.min(100,state.tasbeehCount/targetValue*100):0}%`;if($('dhikrSelect'))$('dhikrSelect').value=state.dhikr;if($('tasbeehTarget')){const sel=$('tasbeehTarget'),key=String(state.tasbeehTarget||'unlimited');[...sel.options].filter(o=>o.dataset.customTarget==='1').forEach(o=>o.remove());if(![...sel.options].some(o=>o.value===key)&&key!=='custom'){const opt=new Option(`${lang()==='ur'?'حسبِ ضرورت':'Custom'}: ${key}`,key);opt.dataset.customTarget='1';sel.add(opt);}sel.value=key;}if($('customDhikrWrap'))$('customDhikrWrap').hidden=state.dhikr!=='custom';}
function renderTasbeehHistory(){const host=$('tasbeehHistoryList');if(!host)return;const recent=(state.tasbeehHistory||[]).slice(-5).reverse();host.innerHTML=recent.length?`<div class="eyebrow">${lang()==='ur'?'حالیہ سیشن':'RECENT SESSIONS'}</div>${recent.map(x=>`<div class="history-row"><span>${esc(x.date)} · ${esc(x.dhikr==='custom'?(state.customDhikr||'Custom'):((DHIKR[x.dhikr]||DHIKR.subhan).name))}</span><b>${Number(x.count)||0}</b></div>`).join('')}`:'';}
function countDhikr(delta=1){const before=state.tasbeehCount;state.tasbeehCount=Math.max(0,state.tasbeehCount+delta);if(delta>0){state.tasbeehDaily[localISO()]=(state.tasbeehDaily[localISO()]||0)+1;if(navigator.vibrate)navigator.vibrate(12);}else if(before>0){state.tasbeehDaily[localISO()]=Math.max(0,(state.tasbeehDaily[localISO()]||0)-1);}save();renderTasbeeh();if(targetValue&&state.tasbeehCount===targetValue)toast(lang()==='ur'?'آپ کا مقررہ ہدف مکمل ہو گیا':'You reached your target');}
function finishTasbeeh(){if(state.tasbeehCount>0){state.tasbeehHistory.push({date:localISO(),dhikr:state.dhikr,count:state.tasbeehCount});if(state.tasbeehHistory.length>500)state.tasbeehHistory=state.tasbeehHistory.slice(-500);state.tasbeehCount=0;save();renderTasbeeh();toast(lang()==='ur'?'سیشن محفوظ ہو گیا':'Session saved');}else toast(lang()==='ur'?'پہلے گنتی شروع کریں':'Count a few repetitions first');}
function renderDuas(){const list=[
  {id:'iftar',title:'When breaking the fast',urTitle:'روزہ افطار کرتے وقت',ar:'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',meaning:'The thirst has gone, the veins are moistened, and the reward is confirmed, if Allah wills.',urMeaning:'پیاس بجھ گئی، رگیں تر ہوگئیں اور ان شاء اللہ اجر ثابت ہوگیا۔',ref:'Sunan Abi Dawud 2357'},
  {id:'good',title:'Good in this life and the next',urTitle:'دنیا اور آخرت کی بھلائی',ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',meaning:'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',urMeaning:'اے ہمارے رب! ہمیں دنیا میں بھلائی دے اور آخرت میں بھی بھلائی دے اور ہمیں آگ کے عذاب سے بچا۔',ref:'Quran 2:201'},
  {id:'knowledge',title:'Asking for beneficial knowledge',urTitle:'علم میں اضافے کی دعا',ar:'رَبِّ زِدْنِي عِلْمًا',meaning:'My Lord, increase me in knowledge.',urMeaning:'اے میرے رب! میرے علم میں اضافہ فرما۔',ref:'Quran 20:114'},
  {id:'forgiveness',title:'Seeking forgiveness',urTitle:'استغفار',ar:'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',meaning:'I seek forgiveness from Allah and repent to Him.',urMeaning:'میں اللہ سے بخشش مانگتا ہوں اور اسی کی طرف توبہ کرتا ہوں۔',ref:'Sahih al-Bukhari 6307'},
  {id:'laylat',title:'Dua for Laylat al-Qadr',urTitle:'شبِ قدر کی دعا',ar:'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',meaning:'O Allah, You are Most Forgiving and love forgiveness, so forgive me.',urMeaning:'اے اللہ! بے شک تو بہت معاف فرمانے والا ہے، معافی کو پسند کرتا ہے، پس مجھے معاف فرما۔',ref:'Jami at-Tirmidhi 3513'},
  {id:'praise',title:'A phrase of remembrance',urTitle:'ذکر کا کلمہ',ar:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',meaning:'Glory be to Allah and praise belongs to Him.',urMeaning:'اللہ پاک ہے اور اسی کے لیے حمد ہے۔',ref:'Sahih al-Bukhari 6405'}
  ];
  const host=$('duaGrid');if(!host)return;host.innerHTML=list.map(d=>`<article class="dua-card"><div class="dua-card-top"><span class="eyebrow">${lang()==='ur'?d.urTitle:d.title}</span><button type="button" class="copy-dua" data-copy-dua="${d.id}" aria-label="Copy dua">⧉</button></div><p class="dua-arabic" lang="ar" dir="rtl">${d.ar}</p><p class="dua-meaning" dir="${lang()==='ur'?'rtl':'auto'}">${lang()==='ur'?d.urMeaning:d.meaning}</p><small>${d.ref}</small></article>`).join('');host.querySelectorAll('[data-copy-dua]').forEach(btn=>btn.addEventListener('click',()=>{const d=list.find(x=>x.id===btn.dataset.copyDua);navigator.clipboard?.writeText(`${d.ar}\n${d.meaning}\n${d.ref}`).then(()=>toast(lang()==='ur'?'دعا کا متن کاپی ہوگیا':'Dua copied')).catch(()=>toast('Copy is not available in this browser'));}));
}
function renderQibla(){const loc=state.location;if(loc?.lat==null||loc?.lon==null){setText('qiblaText',lang()==='ur'?'پہلے اپنا مقام مقرر کریں':'Set your location first');return;}const rad=x=>x*Math.PI/180;const lat1=rad(loc.lat),lon1=rad(loc.lon),lat2=rad(21.4225),lon2=rad(39.8262);const y=Math.sin(lon2-lon1),x=Math.cos(lat1)*Math.tan(lat2)-Math.sin(lat1)*Math.cos(lon2-lon1);const bearing=(Math.atan2(y,x)*180/Math.PI+360)%360;setText('qiblaDegrees',`${bearing.toFixed(1)}°`);setText('qiblaText',`${lang()==='ur'?'قبلہ کی سمت':'Qibla bearing'} · ${loc.city}, ${loc.country}`);const needle=$('qiblaNeedle');if(needle)needle.style.transform=`rotate(${bearing}deg)`;}
function calcZakat(){const ids=['zCash','zMetal','zTrade'];const assets=ids.reduce((n,id)=>n+Math.max(0,Number($(id)?.value)||0),0);const debt=Math.max(0,Number($('zDebt')?.value)||0);const zakat=Math.max(0,assets-debt)*.025;setText('zakatValue',`PKR ${Math.round(zakat).toLocaleString('en-PK')}`);}
function exportBackup(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`rehmat-e-ramadan-backup-${localISO()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setText('backupMessage',lang()==='ur'?'بیک اپ ڈاؤن لوڈ ہو گیا۔':'Backup downloaded.');}
function importBackup(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const incoming=JSON.parse(reader.result);if(!incoming||typeof incoming!=='object'||!incoming.location)throw new Error('Invalid backup');Object.assign(state,incoming);state.location=Object.assign({},DEFAULT_LOCATION,incoming.location);save();applyLanguage();renderStats();renderSelectedDate();renderManualFields();loadPrayer();loadHijri();renderFastingCalendar();renderTasbeeh();setText('backupMessage',lang()==='ur'?'بیک اپ بحال ہوگیا۔':'Backup restored.');toast(lang()==='ur'?'بیک اپ بحال ہوگیا':'Backup restored');}catch{setText('backupMessage',lang()==='ur'?'یہ بیک اپ درست نہیں۔':'This backup file is not valid.');}};reader.readAsText(file);}
function bindEvents(){
  $('languageBtn')?.addEventListener('click',()=>{state.language=lang()==='en'?'ur':'en';save();applyLanguage();loadPrayer();loadHijri();});
  $('themeBtn')?.addEventListener('click',()=>{state.theme=state.theme==='dark'?'light':'dark';document.body.classList.toggle('night',state.theme==='dark');save();});
  $('datePicker')?.addEventListener('change',e=>setSelectedDate(e.target.value));$('todayBtn')?.addEventListener('click',()=>setSelectedDate(localISO()));
  $('geoBtn')?.addEventListener('click',()=>geolocate(false));$('saveLocationBtn')?.addEventListener('click',searchCity);
  $('methodSelect')?.addEventListener('change',e=>{state.method=e.target.value;save();loadPrayer();});$('schoolSelect')?.addEventListener('change',e=>{state.school=Number(e.target.value);save();loadPrayer();});
  $('manualTimesToggle')?.addEventListener('change',e=>{state.manualTimesEnabled=e.target.checked;save();loadPrayer();});$('saveManualTimes')?.addEventListener('click',saveManualTimes);
  $('ramadanSettingsBtn')?.addEventListener('click',()=>{if($('ramadanStartInput'))$('ramadanStartInput').value=state.ramadanStart||state.ramadanEstimatedStart||'';if($('ramadanLengthSelect'))$('ramadanLengthSelect').value=String(state.ramadanLength);showPage('tools');$('ramadanStartInput')?.focus();});
  $('editRamadanDateFromCalendar')?.addEventListener('click',()=>{$('ramadanSettingsBtn').click();});$('saveRamadanSettings')?.addEventListener('click',saveRamadanDate);$('useEstimatedDate')?.addEventListener('click',useCalculatedRamadanDate);
  $('clearGoalsBtn')?.addEventListener('click',()=>{state.goals[state.selectedDate]=[];save();renderGoals();});
  $('saveDailyNote')?.addEventListener('click',()=>{state.notes[state.selectedDate]=$('dailyNote')?.value||'';state.intention=$('dailyNote')?.value||state.intention;save();setText('noteMessage',lang()==='ur'?'نوٹ محفوظ ہوگیا':'Note saved');});
  $('dhikrSelect')?.addEventListener('change',e=>{state.dhikr=e.target.value;if(state.dhikr==='custom')$('customDhikrWrap').hidden=false;else $('customDhikrWrap').hidden=true;save();renderTasbeeh();});
  $('tasbeehTarget')?.addEventListener('change',e=>{if(e.target.value==='custom'){const n=Number(prompt(lang()==='ur'?'اپنا ہدف درج کریں':'Enter your target','100'));state.tasbeehTarget=n>0?Math.floor(n):100;}else state.tasbeehTarget=e.target.value==='unlimited'?0:Number(e.target.value);save();renderTasbeeh();});
  $('saveCustomDhikr')?.addEventListener('click',()=>{state.customDhikr=$('customDhikrInput')?.value.trim()||'';if(state.customDhikr){state.dhikr='custom';save();renderTasbeeh();$('customDhikrWrap').hidden=false;}});
  $('tasbeehTap')?.addEventListener('click',()=>countDhikr(1));$('tasbeehMinus')?.addEventListener('click',()=>countDhikr(-1));$('tasbeehReset')?.addEventListener('click',()=>{state.tasbeehCount=0;save();renderTasbeeh();});$('tasbeehSave')?.addEventListener('click',finishTasbeeh);
  document.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>{state.dhikr=b.dataset.preset;state.tasbeehCount=0;save();renderTasbeeh();if($('dhikrSelect'))$('dhikrSelect').value=state.dhikr;}));
  $('loadQiblaBtn')?.addEventListener('click',renderQibla);
  ['zCash','zMetal','zTrade','zDebt'].forEach(id=>$(id)?.addEventListener('input',calcZakat));
  $('exportBackup')?.addEventListener('click',exportBackup);$('importBackup')?.addEventListener('change',e=>importBackup(e.target.files?.[0]));
}
function setOnline(){const online=navigator.onLine;const dot=$('connectionDot');if(dot)dot.style.background=online?'#7dbb8d':'#d1a55c';setText('connectionText',online?(lang()==='ur'?'آن لائن':'ONLINE'):(lang()==='ur'?'آف لائن':'OFFLINE'));}
async function init(){
  bindNavigation();bindEvents();applyLanguage();
  $('methodSelect').value=String(state.method??'auto');$('schoolSelect').value=String(state.school??1);
  if($('cityInput'))$('cityInput').value=state.location.city||DEFAULT_LOCATION.city;if($('countryInput'))$('countryInput').value=state.location.country||DEFAULT_LOCATION.country;
  if($('ramadanStartInput'))$('ramadanStartInput').value=state.ramadanStart||state.ramadanEstimatedStart||'';if($('ramadanLengthSelect'))$('ramadanLengthSelect').value=String(state.ramadanLength);
  renderSelectedDate();renderManualFields();renderNotes();renderStats();renderGoals();renderFastingCalendar();renderTasbeeh();renderDuas();calcZakat();setOnline();
  await Promise.allSettled([loadHijri(state.selectedDate),loadPrayer()]);
  const last=$('quranResumeText');if(last&&state.quranLastRead)last.textContent=state.quranLastRead;
  if(!state.locationPrompted && state.location.source==='default' && 'geolocation' in navigator){state.locationPrompted=true;save();/* Ask once; if declined, the default city remains usable. */geolocate(true);}
  window.addEventListener('online',()=>{setOnline();loadPrayer();if(currentPage==='quran')loadQuran();});window.addEventListener('offline',setOnline);
  setInterval(()=>{if(state.selectedDate===localISO())loadPrayerCountdownOnly();},60000);
  if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
function loadPrayerCountdownOnly(){if(!activePrayerTimes)return;const selectedToday=state.selectedDate===localISO();if(!selectedToday){updatePrayerCountdown(activePrayerTimes,null);return;}const now=new Date(),nowMinutes=now.getHours()*60+now.getMinutes();const essentials=['Fajr','Dhuhr','Asr','Maghrib','Isha'];let next=essentials.map(name=>({name,minute:mins(activePrayerTimes[name])})).find(x=>x.minute!==null&&x.minute>nowMinutes);if(!next)next={name:'Fajr',minute:mins(activePrayerTimes.Fajr),tomorrow:true};updatePrayerCountdown(activePrayerTimes,next);updateFastingCountdowns(activePrayerTimes);}
init();
