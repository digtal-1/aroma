// Row: Arabic|English|price|Arabic description|English description
// Price: 50 = fixed, 80-150 = range, 250+ = starting from, 10n = per nail
const F={all:'كل الخدمات|All Services',wax:'الواكس والتشقير|Waxing & Bleaching',thread:'الخيط|Threading',nails:'المنيكير والبديكير|Manicure & Pedicure',face:'الفيشيال|Facial Treatments',hair:'خدمات الشعر|Hair Services',treat:'علاجات الشعر|Hair Treatments',massage:'المساج|Massage',bath:'الحمامات المغربية|Moroccan Baths',lash:'الرموش والحواجب|Eyelashes & Eyebrows',makeup:'المكياج والحناء|Makeup & Henna'};
// [filter, title, note, rows, keywords, premium]
const C=[
['wax','الواكس|Waxing','متوفر لجميع انواع البشرة بما فيها البشرة الحساسة.|Available for all skin types, including sensitive skin.',`نصف اليد|Half Arm|50
اليد كاملة|Full Arm|100
نصف الساق|Half Leg|70
الساق كاملة|Full Leg|140
واكس الوجه|Face Waxing|80
واكس الظهر كامل|Full Back Waxing|100
واكس البطن كامل|Full Abdomen Waxing|100
واكس الابط|Underarm Waxing|50
واكس الجسم كامل|Full Body Waxing|400|لا يشمل الوجه|Face not included`,'شمع ازالة الشعر hair removal'],
['wax','التشقير|Bleaching','',`تشقير الحواجب|Eyebrow Bleaching|50
صبغ الحواجب|Eyebrow Tinting|50
تشقير الوجه والحواجب|Face & Eyebrow Bleaching|100
تشقير الجسم كامل (بدون الوجه)|Full Body Bleaching (excluding face)|400`],
['thread','الخيط|Threading','',`خيط الشنب|Upper Lip Threading|39
خيط الوجه كامل|Full Face Threading|80`],
['nails','البديكير والمنيكير|Manicure & Pedicure','خدمات المنيكير والبديكير للرجال متوفرة.|Men’s manicure and pedicure services are available.',`باكج منيكير وبديكير عادي|Regular Manicure & Pedicure Package|250
بديكير عادي (القدمين)|Regular Pedicure (both feet)|150
منيكير عادي (اليدين)|Regular Manicure (both hands)|100
طلاء اظافر عادي لليدين|Regular Nail Polish (hands)|20
طلاء اظافر عادي للقدمين|Regular Nail Polish (feet)|20
طلاء جليش لليدين|Gelish Nail Polish (hands)|100
طلاء جليش للقدمين|Gelish Nail Polish (feet)|100
فرنش منيكير (اليدين)|French Manicure (hands)|45
فرنش بديكير (القدمين)|French Pedicure (feet)|45
هارد جل وسوفت جل مع اللون|Hard Gel & Soft Gel with Color|300
تركيب اظافر عادي|Regular Nail Extensions|120
رسم على الاظافر (Nail Polish)|Nail Polish|15
علاج البارافين باللافندر (اليدين)|Lavender Paraffin Treatment (hands)|60
علاج البارافين باللافندر (القدمين)|Lavender Paraffin Treatment (feet)|80
علاج الكولاجين (اليدين والقدمين)|Collagen Treatment (hands and feet)|80`,'اظافر مناكير nails'],
['nails','الباقات الفاخرة|Special Luxury Manicure & Pedicure','',
[['جو مالون','Jo Malone',400,250,150],['لوكسيتان',"L'Occitane",350,200,150],['ذا بودي شوب','The Body Shop',300,180,120],['شانيل','Chanel',400,250,150],['ديور','Dior',400,250,150]].map(([a,e,x,y,z])=>`منيكير وبديكير ${a}|${e} Manicure & Pedicure\vert{}${x}\nبديكير ${a}\vert{}${e} Pedicure|${y}\nمنيكير ${a}|${e} Manicure\vert{}${z}`).join('\n')+`
بديكير فوتلوجيكس العلاجي|Footlogix Therapeutic Pedicure|200
منيكير وبديكير للرجال|Men's Manicure & Pedicure|300|متوفر للرجال|Available for men`,'اظافر مناكير nails luxury',1],
['face','الفيشيال|Facial Treatments','متوفر للنساء والرجال.|Available for both women and men.',`فيشيال كامل|Full Facial|500|تنظيف عميق وازالة الرؤوس البيضاء والسوداء|Deep cleansing and removal of whiteheads and blackheads
ميني فيشيال سريع|Mini Express Facial|350
فيشيال الظهر|Back Facial|350`,'بشرة وجه skin'],
['hair','خدمات الشعر|Hair Services','',`تسريحات الشعر|Hairstyles|250-350+
حشوة لتكثيف الشعر|Hair Padding / Volume Filling|50
قصات ستايل|Style Haircuts|80-150
قص شعر الاطفال|Children's Haircuts|40-100
تشذيب اطراف الشعر|Hair Trimming|50
قص الغرة|Bangs Haircut|49
سشوار|Blow Dry|80-300+
صبغ جذور الشعر|Root Hair Coloring|250+
هايلايت|Highlights|250+
سحب لون الشعر|Hair Color Removal / Bleaching|350+
رنساج (تونر)|Hair Rinsage / Color Toner|150-350|وهو توحيد لون الشعر.|Used to unify and balance hair color.
حمام زيت علاجي|Therapeutic Oil Bath|150
علاجات طبيعية عضوية للشعر|Natural Organic Hair Treatments|150
حناء علاجية للشعر|Therapeutic Hair Henna|150-350|حسب طول الشعر|Depending on hair length`,'قص صبغة haircut color'],
['treat','علاجات الشعر|Hair Treatments','المورمو هو الاكثر طلباً لعلاجات الشعر.|Mormo is our most requested hair treatment.',`علاج فروة الراس المعرضة للقشرة|Treatment for dandruff-prone scalp|250-500|سعر الجلسة|Price per session
علاج فروة الراس الدهنية|Treatment for oily scalp|250-500|سعر الجلسة|Price per session
علاج تساقط الشعر|Treatment for hair loss|250-500|سعر الجلسة|Price per session
علاج الشعر التالف والمتقصف والضعيف جداً|Treatment for damaged, split and severely weakened hair|250-500|سعر الجلسة|Price per session
علاج شوارزكوف|Schwarzkopf Treatment|300
علاج لوريال|L'Oréal Treatment|250
غسيل شعر عادي|Regular Hair Wash|100
غسيل شعر خاص|Special Hair Wash|150
سكراب الشعر|Hair Scrub|200
ديتوكس الشعر|Hair Detox|350
بروتين الشعر|Hair Protein Treatment|700+|المنتج المتوفر لدينا قوي جداً، خالي من اي روائح، ويوجد بروتين خاص للاطفال.|Our available protein treatment is fragrance-free. A special protein treatment for children is also available.`,'مورمو Mormo'],
['massage','انواع المساج|Massage','مدة المساج الاساسية: 60 دقيقة (مساج الفنتوزا: ساعة ونصف).\nلا يوجد مساج للجسم كامل مدته 30 دقيقة.|Standard massage duration: 60 minutes (Ventosa: 90 minutes).\nThere is no 30-minute full-body massage.',`مساج ريلاكس عادي|Regular Relax Massage|280
مساج الاحجار البركانية الساخنة|Hot Volcanic Stone Massage|330
المساج الليمفاوي|Lymph
