import type { Lang } from '../types';
import type { Module } from '../lib/perm';

/** Three short steps shown at the top of every page: "How this page works". */
export const HELP: Record<Lang, Record<Module, string[]>> = {
  en: {
    dashboard: [
      'The coloured cards at the top are the things waiting for you now. Tap a card to do that job.',
      'The buttons below them are your main jobs. Every role has its own buttons.',
      'In the menu, "My work" lists your pages in the order you work. The red numbers show what is waiting.',
    ],
    fabric: [
      'When fabric arrives, press "Receive" on that fabric and enter the rolls and quantity.',
      'Fabric for cutting is taken out automatically when a cut order is saved.',
      'Yellow means low stock, red means out of stock. Press "History" to see every entry.',
    ],
    accessories: [
      'Press "Receive" when zippers, buttons, elastic or thread arrive.',
      'Press "Issue" when you give items to production, and choose the style.',
      '"In stock" always shows what is left.',
    ],
    styles: [
      'Each style number is one design. Example: 1027 = Floral Frock.',
      'Press "New style" to add the number, photos, colours, sizes and fabric per piece.',
      'Press "Track pieces" to see where every piece of that style is now.',
    ],
    cutting: [
      'Press "New cut order", choose the style and enter the fabric issued.',
      'Enter marker length, pieces per marker and plies. The system works out the cut quantity and wastage.',
      'Open "Send to line" to send the cut pieces to the production line.',
    ],
    line: [
      'Under "Incoming", count the pieces from cutting and press "Confirm receipt".',
      'At the end of each day press "Send to Finishing" and enter the pieces finished that day.',
      '"Balance" shows how many pieces are still on the line.',
    ],
    finishing: [
      'Confirm the pieces received from the line.',
      'After checking and ironing, press "Send to Packing".',
      'Use "Record rejects" for damaged pieces.',
    ],
    packing: [
      'Confirm the pieces received from finishing.',
      'After packing, press "Send to Store".',
      '"Balance" shows pieces still waiting to be packed.',
    ],
    store: [
      'Confirm the packed pieces received from packing.',
      'The list shows how many finished garments of each style are in the store.',
      'To send garments to a shop, go to the Delivery page.',
    ],
    delivery: [
      'Press "New delivery", choose the style, the shop and the quantity.',
      'Press "Print" to print the delivery note for the driver.',
      'When the shop receives the goods, press "Mark delivered".',
    ],
    costing: [
      'Each card shows the cost of one piece of a style.',
      'Press "Edit" to change labour, overhead and profit %.',
      'Selling price = total cost + profit.',
    ],
    employees: [
      'Press "Add employee" to register a new worker.',
      'Choose daily paid or monthly paid and enter the rate.',
      'The fingerprint ID links the worker to the fingerprint machine.',
    ],
    attendance: [
      'Press "Fingerprint terminal". The first scan of the day is check in, the second is check out.',
      'The list shows hours worked, OT and wages earned for the day.',
      'Press "Edit" on a worker to correct a time by hand.',
    ],
    leave: [
      'Press "New leave" to enter a leave request for a worker.',
      'Press "Approve" or "Reject" on pending requests.',
      'Open "Holidays" to add Poya days and other holidays.',
    ],
    payroll: [
      'Choose the month. Salaries are calculated from attendance automatically.',
      'Press "Pay slip" to view and print a worker\'s pay slip.',
      'Press "Add advance" when a worker takes a salary advance.',
    ],
    reports: [
      '"Style tracker" shows where every piece of each style is.',
      '"Fabric consumption" shows fabric used and wasted for each style.',
      'Press "Export CSV" to open a report in Excel.',
    ],
    activity: [
      'Every entry is listed here with the name and role of the person who made it.',
      'Choose a person or a section at the top to see only those entries.',
      'Use this page to check who received stock, who sent pieces and who confirmed them.',
    ],
    suppliers: [
      'Press "Add supplier" and enter the name, type, contact person, phone and address.',
      'Choose the supplier when you receive fabric or accessories, so every purchase is linked to them.',
      'Press "Details" to see everything a supplier has supplied and any pieces still with them.',
    ],
    outwork: [
      'Press "Give work out", choose the supplier, the style number, the colour and the quantity.',
      'When pieces come back press "Receive back" and enter the completed and damaged quantities with a remark.',
      '"Still with supplier" shows what has not come back yet. Overdue orders are marked in red.',
    ],
    users: [
      'Press "Add user" to give a staff member a login.',
      'The role decides which pages that person can see.',
      'The table at the bottom shows what each role can see and change.',
    ],
    settings: [
      'Change the company name and the language here.',
      'Working hours, OT rate and EPF / ETF % are used for payroll.',
      'Press "Save" after any change.',
    ],
  },

  si: {
    dashboard: [
      'ඉහළ ඇති පාට කාඩ්පත් වලින් දැන් ඔබ කළ යුතු දේ පෙන්වයි. කාඩ්පතක් ඔබා එම වැඩය කරන්න.',
      'ඊට පහළ ඇති බොත්තම් ඔබගේ ප්‍රධාන වැඩ වේ. සෑම භූමිකාවකටම වෙනම බොත්තම් ඇත.',
      'මෙනුවේ "මගේ වැඩ" යටතේ ඔබගේ පිටු වැඩ කරන පිළිවෙළට ඇත. රතු අංක වලින් කිරීමට ඇති දේ පෙන්වයි.',
    ],
    fabric: [
      'රෙදි ආ විට එම රෙද්දේ "ලබාගන්න" ඔබා රෝල් ගණන සහ ප්‍රමාණය දමන්න.',
      'කැපීම් ඇණවුමක් සුරකින විට කැපීමට යන රෙදි ස්වයංක්‍රීයව අඩු වේ.',
      'කහ = තොග අඩුයි, රතු = තොග අවසන්. සෑම සටහනක්ම බැලීමට "ඉතිහාසය" ඔබන්න.',
    ],
    accessories: [
      'සිපර්, බොත්තම්, ඉලාස්ටික් හෝ නූල් ආ විට "ලබාගන්න" ඔබන්න.',
      'නිෂ්පාදනයට දෙන විට "නිකුත් කරන්න" ඔබා මෝස්තරය තෝරන්න.',
      '"තොගයේ ඇත" යටතේ සෑම විටම ඉතිරි ප්‍රමාණය පෙනේ.',
    ],
    styles: [
      'එක් මෝස්තර අංකයක් එක් නිර්මාණයකි. උදා: 1027 = මල් ගවුම.',
      '"නව මෝස්තරයක්" ඔබා අංකය, ඡායාරූප, වර්ණ, සයිස් සහ කෑල්ලකට යන රෙදි දමන්න.',
      'එම මෝස්තරයේ කෑලි දැන් කොහේද බැලීමට "කෑලි නිරීක්ෂණය" ඔබන්න.',
    ],
    cutting: [
      '"නව කැපීම් ඇණවුමක්" ඔබා මෝස්තරය තෝරා නිකුත් කළ රෙදි ප්‍රමාණය දමන්න.',
      'මාකර් දිග, මාකර් එකකට කෑලි සහ පොටවල් දමන්න. කැපූ ප්‍රමාණය සහ අපතේ යාම පද්ධතිය ගණනය කරයි.',
      'කැපූ කෑලි ලයින් එකට යැවීමට "ලයින් එකට යවන්න" විවෘත කරන්න.',
    ],
    line: [
      '"ලැබෙන දෑ" යටතේ කැපීමෙන් ආ කෑලි ගණන් කර "ලැබීම තහවුරු කරන්න" ඔබන්න.',
      'සෑම දිනකම අවසානයේ "ෆිනිෂින් වෙත යවන්න" ඔබා එදින නිම කළ කෑලි ගණන දමන්න.',
      '"ශේෂය" යනු ලයින් එකේ තවම ඉතිරි කෑලි ගණනයි.',
    ],
    finishing: [
      'ලයින් එකෙන් ලැබුණු කෑලි තහවුරු කරන්න.',
      'පරීක්ෂා කර අයන් කළ පසු "ඇසුරුම් වෙත යවන්න" ඔබන්න.',
      'හානි වූ කෑලි සඳහා "ප්‍රතික්ෂේප සටහන් කරන්න" භාවිත කරන්න.',
    ],
    packing: [
      'ෆිනිෂින් වලින් ලැබුණු කෑලි තහවුරු කරන්න.',
      'ඇසුරුම් කළ පසු "ගබඩාව වෙත යවන්න" ඔබන්න.',
      '"ශේෂය" යනු තවම ඇසුරුම් කිරීමට ඇති කෑලි ගණනයි.',
    ],
    store: [
      'ඇසුරුම් අංශයෙන් ලැබුණු කෑලි තහවුරු කරන්න.',
      'එක් එක් මෝස්තරයේ නිමි ඇඳුම් කීයක් ගබඩාවේ ඇත්දැයි ලැයිස්තුවේ පෙනේ.',
      'කඩයකට ඇඳුම් යැවීමට "බෙදාහැරීම" පිටුවට යන්න.',
    ],
    delivery: [
      '"නව බෙදාහැරීමක්" ඔබා මෝස්තරය, කඩය සහ ප්‍රමාණය තෝරන්න.',
      'රියදුරුට දීමට බෙදාහැරීම් පත්‍රිකාව "මුද්‍රණය" කරන්න.',
      'කඩයට භාණ්ඩ ලැබුණු පසු "බෙදාහැරි ලෙස සලකුණු කරන්න" ඔබන්න.',
    ],
    costing: [
      'සෑම කාඩ්පතකම මෝස්තරයක එක් කෑල්ලක පිරිවැය පෙනේ.',
      'ශ්‍රම පිරිවැය, පොදු වියදම් සහ ලාභ % වෙනස් කිරීමට "සංස්කරණය" ඔබන්න.',
      'විකුණුම් මිල = මුළු පිරිවැය + ලාභය.',
    ],
    employees: [
      'නව සේවකයෙකු ලියාපදිංචි කිරීමට "සේවකයෙකු එකතු කරන්න" ඔබන්න.',
      'දෛනික හෝ මාසික වැටුප් ක්‍රමය තෝරා අනුපාතය දමන්න.',
      'ඇඟිලි සලකුණු අංකයෙන් සේවකයා ඇඟිලි සලකුණු යන්ත්‍රයට සම්බන්ධ වේ.',
    ],
    attendance: [
      '"ඇඟිලි සලකුණු යන්ත්‍රය" ඔබන්න. දවසේ පළමු scan එක පැමිණීම, දෙවැන්න පිටවීම වේ.',
      'වැඩ කළ පැය, OT සහ එදින උපයා ඇති වැටුප ලැයිස්තුවේ පෙනේ.',
      'වේලාවක් අතින් නිවැරදි කිරීමට සේවකයාගේ "සංස්කරණය" ඔබන්න.',
    ],
    leave: [
      'සේවකයෙකුගේ නිවාඩු ඉල්ලීමක් දැමීමට "නව නිවාඩුවක්" ඔබන්න.',
      'බලාපොරොත්තුවෙන් ඇති ඉල්ලීම් "අනුමත කරන්න" හෝ "ප්‍රතික්ෂේප කරන්න".',
      'පෝය දින සහ වෙනත් නිවාඩු එකතු කිරීමට "නිවාඩු දින" විවෘත කරන්න.',
    ],
    payroll: [
      'මාසය තෝරන්න. පැමිණීම අනුව වැටුප් ස්වයංක්‍රීයව ගණනය වේ.',
      'සේවකයෙකුගේ වැටුප් පත්‍රිකාව බලා මුද්‍රණය කිරීමට "වැටුප් පත්‍රිකාව" ඔබන්න.',
      'සේවකයෙකු අත්තිකාරමක් ගත් විට "අත්තිකාරමක් එකතු කරන්න" ඔබන්න.',
    ],
    reports: [
      '"මෝස්තර නිරීක්ෂණය" මගින් එක් එක් මෝස්තරයේ කෑලි කොහේද යන්න පෙනේ.',
      '"රෙදි පරිභෝජනය" මගින් මෝස්තරයකට භාවිත වූ සහ අපතේ ගිය රෙදි පෙනේ.',
      'වාර්තාවක් Excel වල විවෘත කිරීමට "CSV බාගන්න" ඔබන්න.',
    ],
    activity: [
      'සෑම සටහනක්ම එය කළ පුද්ගලයාගේ නම සහ භූමිකාව සමඟ මෙහි ඇත.',
      'එක් පුද්ගලයෙකුගේ හෝ අංශයක සටහන් පමණක් බැලීමට ඉහළින් තෝරන්න.',
      'තොග ලබාගත්තේ කවුද, කෑලි යැව්වේ කවුද, තහවුරු කළේ කවුද යන්න මෙතැනින් පරීක්ෂා කරන්න.',
    ],
    suppliers: [
      '"සැපයුම්කරුවෙකු එකතු කරන්න" ඔබා නම, වර්ගය, සම්බන්ධ කරගත යුතු අය, දුරකථනය සහ ලිපිනය දමන්න.',
      'රෙදි හෝ උපාංග ලබාගන්නා විට සැපයුම්කරු තෝරන්න; එවිට සෑම මිලදී ගැනීමක්ම ඔවුන්ට සම්බන්ධ වේ.',
      'සැපයුම්කරුවෙකු සැපයූ සියල්ල සහ තවම ඔවුන් ළඟ ඇති කෑලි බැලීමට "විස්තර" ඔබන්න.',
    ],
    outwork: [
      '"පිටතට වැඩ දෙන්න" ඔබා සැපයුම්කරු, මෝස්තර අංකය, වර්ණය සහ ප්‍රමාණය තෝරන්න.',
      'කෑලි ආපසු ආ විට "ආපසු ලබාගන්න" ඔබා නිම කළ සහ හානි වූ ප්‍රමාණ සටහනක් සමඟ දමන්න.',
      '"තවම සැපයුම්කරු ළඟ" යටතේ තවම නොආ ප්‍රමාණය පෙනේ. ප්‍රමාද වූ ඇණවුම් රතු පාටින් පෙන්වයි.',
    ],
    users: [
      'කාර්ය මණ්ඩල සාමාජිකයෙකුට login එකක් දීමට "පරිශීලකයෙකු එකතු කරන්න" ඔබන්න.',
      'ඒ අයට පෙනෙන පිටු තීරණය වන්නේ භූමිකාව අනුවය.',
      'එක් එක් භූමිකාවට බැලිය හා වෙනස් කළ හැකි දේ පහළ වගුවේ ඇත.',
    ],
    settings: [
      'ආයතනයේ නම සහ භාෂාව මෙතැනින් වෙනස් කරන්න.',
      'වැඩ කරන පැය, OT අනුපාතය සහ EPF / ETF % වැටුප් ගණනයට යොදා ගැනේ.',
      'ඕනෑම වෙනසකට පසු "සුරකින්න" ඔබන්න.',
    ],
  },

  ta: {
    dashboard: [
      'மேலே உள்ள வண்ண அட்டைகள் இப்போது நீங்கள் செய்ய வேண்டியவற்றைக் காட்டுகின்றன. அட்டையை அழுத்தி அந்த வேலையைச் செய்யவும்.',
      'அதற்குக் கீழே உள்ள பொத்தான்கள் உங்கள் முக்கிய வேலைகள். ஒவ்வொரு பதவிக்கும் தனிப் பொத்தான்கள் உள்ளன.',
      'மெனுவில் "என் வேலைகள்" கீழ் உங்கள் பக்கங்கள் வேலை செய்யும் வரிசையில் உள்ளன. சிவப்பு எண்கள் காத்திருப்பவற்றைக் காட்டும்.',
    ],
    fabric: [
      'துணி வந்ததும் அந்தத் துணியில் "பெறு" அழுத்தி ரோல்கள் மற்றும் அளவை இடவும்.',
      'வெட்டுதல் ஆணையைச் சேமிக்கும்போது வெட்டுதலுக்கான துணி தானாகக் கழிக்கப்படும்.',
      'மஞ்சள் = இருப்பு குறைவு, சிவப்பு = இருப்பு இல்லை. எல்லாப் பதிவுகளையும் பார்க்க "வரலாறு" அழுத்தவும்.',
    ],
    accessories: [
      'ஜிப்பர், பொத்தான், எலாஸ்டிக் அல்லது நூல் வந்ததும் "பெறு" அழுத்தவும்.',
      'உற்பத்திக்குக் கொடுக்கும்போது "வழங்கு" அழுத்தி ஸ்டைலைத் தேர்ந்தெடுக்கவும்.',
      '"இருப்பில்" என்பது எப்போதும் மீதமுள்ள அளவைக் காட்டும்.',
    ],
    styles: [
      'ஒரு ஸ்டைல் எண் ஒரு வடிவமைப்பு. உதாரணம்: 1027 = பூ ஃபிராக்.',
      '"புதிய ஸ்டைல்" அழுத்தி எண், புகைப்படங்கள், நிறங்கள், சைஸ் மற்றும் ஒரு துண்டுக்கான துணியை இடவும்.',
      'அந்த ஸ்டைலின் துண்டுகள் இப்போது எங்கே உள்ளன என்று பார்க்க "துண்டுகளைக் கண்காணி" அழுத்தவும்.',
    ],
    cutting: [
      '"புதிய வெட்டுதல் ஆணை" அழுத்தி ஸ்டைலைத் தேர்ந்தெடுத்து வழங்கிய துணியை இடவும்.',
      'மார்க்கர் நீளம், ஒரு மார்க்கருக்கான துண்டுகள், அடுக்குகள் ஆகியவற்றை இடவும். வெட்டிய அளவையும் வீணானதையும் கணினி கணக்கிடும்.',
      'வெட்டிய துண்டுகளை லைனுக்கு அனுப்ப "லைனுக்கு அனுப்பு" திறக்கவும்.',
    ],
    line: [
      '"வருபவை" கீழ் வெட்டுதலிலிருந்து வந்த துண்டுகளை எண்ணி "பெற்றதை உறுதிப்படுத்து" அழுத்தவும்.',
      'ஒவ்வொரு நாள் முடிவிலும் "ஃபினிஷிங் க்கு அனுப்பு" அழுத்தி அன்று முடித்த துண்டுகளை இடவும்.',
      '"மீதி" என்பது லைனில் இன்னும் உள்ள துண்டுகளின் எண்ணிக்கை.',
    ],
    finishing: [
      'லைனிலிருந்து பெற்ற துண்டுகளை உறுதிப்படுத்தவும்.',
      'சரிபார்த்து இஸ்திரி செய்த பின் "பொதியிடல் க்கு அனுப்பு" அழுத்தவும்.',
      'சேதமடைந்த துண்டுகளுக்கு "நிராகரிப்புகளைப் பதிவு செய்" பயன்படுத்தவும்.',
    ],
    packing: [
      'ஃபினிஷிங்கிலிருந்து பெற்ற துண்டுகளை உறுதிப்படுத்தவும்.',
      'பொதியிட்ட பின் "களஞ்சியம் க்கு அனுப்பு" அழுத்தவும்.',
      '"மீதி" என்பது இன்னும் பொதியிட வேண்டிய துண்டுகள்.',
    ],
    store: [
      'பொதியிடலிலிருந்து பெற்ற துண்டுகளை உறுதிப்படுத்தவும்.',
      'ஒவ்வொரு ஸ்டைலிலும் எத்தனை தயாரான ஆடைகள் களஞ்சியத்தில் உள்ளன என்பதைப் பட்டியல் காட்டும்.',
      'கடைக்கு ஆடைகளை அனுப்ப "விநியோகம்" பக்கத்திற்குச் செல்லவும்.',
    ],
    delivery: [
      '"புதிய விநியோகம்" அழுத்தி ஸ்டைல், கடை மற்றும் அளவைத் தேர்ந்தெடுக்கவும்.',
      'சாரதிக்கான விநியோகக் குறிப்பை "அச்சிடு" அழுத்தி அச்சிடவும்.',
      'கடை பொருட்களைப் பெற்றதும் "விநியோகித்ததாகக் குறி" அழுத்தவும்.',
    ],
    costing: [
      'ஒவ்வொரு அட்டையும் ஒரு ஸ்டைலின் ஒரு துண்டுக்கான செலவைக் காட்டும்.',
      'உழைப்புச் செலவு, பொதுச் செலவு, இலாப % மாற்ற "திருத்து" அழுத்தவும்.',
      'விற்பனை விலை = மொத்த செலவு + இலாபம்.',
    ],
    employees: [
      'புதிய ஊழியரைப் பதிவு செய்ய "ஊழியரைச் சேர்" அழுத்தவும்.',
      'நாள் சம்பளம் அல்லது மாத சம்பளம் என்பதைத் தேர்ந்தெடுத்து விகிதத்தை இடவும்.',
      'கைரேகை எண் ஊழியரைக் கைரேகை இயந்திரத்துடன் இணைக்கும்.',
    ],
    attendance: [
      '"கைரேகை இயந்திரம்" அழுத்தவும். நாளின் முதல் ஸ்கேன் வருகை, இரண்டாவது வெளியேறல்.',
      'வேலை செய்த மணி, OT மற்றும் அன்று சம்பாதித்த சம்பளம் பட்டியலில் தெரியும்.',
      'நேரத்தைக் கைமுறையாகத் திருத்த ஊழியரின் "திருத்து" அழுத்தவும்.',
    ],
    leave: [
      'ஊழியரின் விடுப்புக் கோரிக்கையைப் பதிவு செய்ய "புதிய விடுப்பு" அழுத்தவும்.',
      'நிலுவையில் உள்ள கோரிக்கைகளில் "அனுமதி" அல்லது "நிராகரி" அழுத்தவும்.',
      'போயா மற்றும் பிற விடுமுறைகளைச் சேர்க்க "விடுமுறை நாட்கள்" திறக்கவும்.',
    ],
    payroll: [
      'மாதத்தைத் தேர்ந்தெடுக்கவும். வருகையின் அடிப்படையில் சம்பளம் தானாகக் கணக்கிடப்படும்.',
      'ஊழியரின் சம்பளச் சீட்டைப் பார்த்து அச்சிட "சம்பளச் சீட்டு" அழுத்தவும்.',
      'ஊழியர் முற்பணம் பெற்றால் "முற்பணம் சேர்" அழுத்தவும்.',
    ],
    reports: [
      '"ஸ்டைல் கண்காணிப்பு" ஒவ்வொரு ஸ்டைலின் துண்டுகள் எங்கே உள்ளன என்பதைக் காட்டும்.',
      '"துணி பயன்பாடு" ஒவ்வொரு ஸ்டைலுக்கும் பயன்படுத்திய மற்றும் வீணான துணியைக் காட்டும்.',
      'அறிக்கையை Excel இல் திறக்க "CSV பதிவிறக்கு" அழுத்தவும்.',
    ],
    activity: [
      'ஒவ்வொரு பதிவும் அதைச் செய்தவரின் பெயர் மற்றும் பதவியுடன் இங்கே உள்ளது.',
      'ஒருவரின் அல்லது ஒரு பிரிவின் பதிவுகளை மட்டும் பார்க்க மேலே தேர்ந்தெடுக்கவும்.',
      'இருப்பைப் பெற்றவர் யார், துண்டுகளை அனுப்பியவர் யார், உறுதிப்படுத்தியவர் யார் என்பதை இங்கே சரிபார்க்கவும்.',
    ],
    suppliers: [
      '"விநியோகஸ்தரைச் சேர்" அழுத்தி பெயர், வகை, தொடர்பு நபர், தொலைபேசி மற்றும் முகவரியை இடவும்.',
      'துணி அல்லது துணைப் பொருட்களைப் பெறும்போது விநியோகஸ்தரைத் தேர்ந்தெடுக்கவும்; ஒவ்வொரு கொள்வனவும் அவருடன் இணைக்கப்படும்.',
      'ஒரு விநியோகஸ்தர் வழங்கிய அனைத்தையும், இன்னும் அவரிடம் உள்ள துண்டுகளையும் பார்க்க "விவரங்கள்" அழுத்தவும்.',
    ],
    outwork: [
      '"வெளியே வேலை கொடு" அழுத்தி விநியோகஸ்தர், ஸ்டைல் எண், நிறம் மற்றும் அளவைத் தேர்ந்தெடுக்கவும்.',
      'துண்டுகள் திரும்பி வந்ததும் "திரும்பப் பெறு" அழுத்தி முடித்த மற்றும் சேதமடைந்த அளவுகளைக் குறிப்புடன் இடவும்.',
      '"இன்னும் விநியோகஸ்தரிடம்" என்பது இன்னும் திரும்பாத அளவைக் காட்டும். தாமதமான ஆணைகள் சிவப்பில் காட்டப்படும்.',
    ],
    users: [
      'ஊழியருக்கு உள்நுழைவு வழங்க "பயனரைச் சேர்" அழுத்தவும்.',
      'அவர் பார்க்கக்கூடிய பக்கங்களைப் பதவி தீர்மானிக்கும்.',
      'ஒவ்வொரு பதவியும் எதைப் பார்க்கலாம், மாற்றலாம் என்பது கீழே உள்ள அட்டவணையில் உள்ளது.',
    ],
    settings: [
      'நிறுவனத்தின் பெயரையும் மொழியையும் இங்கே மாற்றவும்.',
      'வேலை நேரம், OT விகிதம் மற்றும் EPF / ETF % சம்பளக் கணக்கிற்குப் பயன்படும்.',
      'எந்த மாற்றத்திற்குப் பிறகும் "சேமி" அழுத்தவும்.',
    ],
  },
};
