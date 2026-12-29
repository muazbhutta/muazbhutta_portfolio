// Pictures inside each project page. p: phone screens, w: computer screens. [picture, title, one line], English then Arabic.
export const shots={
it:[{t:['Tools I wrote for this work','أدوات كتبتها لهذا العمل'],s:['Running a VPN and a Linux server is easier when you can see what is happening.','إدارة VPN وخادم لينكس أسهل عندما ترى ما يحدث.'],w:[
 ['sw-it-vpn',['VPN dashboard','لوحة VPN'],['Who is connected, how much data they use and how the server is doing, live.','من المتصل، وكم يستهلك من البيانات، وحالة الخادم، مباشرة.']],
 ['sw-it-setup',['Server setup tool','أداة تجهيز الخوادم'],['Choose one of ten services. The tool installs it and gives you the address.','اختر واحدة من عشر خدمات، فتثبّتها الأداة وتعطيك الرابط.']]]}],
ops:[{t:['The management system','نظام الإدارة'],s:['One app for bookings, trips, drivers, money and invoices. It runs on phone and computer, and keeps working without signal.','تطبيق واحد للحجوزات والرحلات والسائقين والمال والفواتير. يعمل على الهاتف والحاسب، ويستمر دون إشارة.'],p:[
 ['sa-dash',['Today and tomorrow','اليوم وغدًا'],['Every pickup at a glance. A booking with no driver is marked, and alerts arrive 1 day and 2 hours before.','كل رحلات اليوم أمامك. الحجز بلا سائق يظهر بلون مختلف، ويصل تنبيه قبل يوم وقبل ساعتين.']],
 ['sa-book',['Bookings','الحجوزات'],['Total fare, advance received and what remains to collect.','الأجرة الكاملة والعربون المستلم والمتبقي للتحصيل.']],
 ['sa-new',['New booking','حجز جديد'],['Type the fare and the advance. The remaining amount is worked out for you.','اكتب الأجرة والعربون، ويُحسب المتبقي تلقائيًا.']],
 ['sa-trips',['Trips','الرحلات'],['Route, car, driver, amount charged, cost and profit.','المسار والسيارة والسائق والمبلغ والتكلفة والربح.']],
 ['sa-collect',['Money with drivers','المال لدى السائقين'],['What each driver still has to hand over, trip by trip.','ما على كل سائق تسليمه، رحلة برحلة.']],
 ['sa-inv',['Invoices','الفواتير'],['Paid, partly paid and balance due.','مدفوعة أو مدفوعة جزئيًا والرصيد المتبقي.']],
 ['sa-pdf',['Invoice as PDF','الفاتورة بصيغة PDF'],['Payments in SAR, USD or PKR, with the balance due.','دفعات بالريال أو الدولار أو الروبية، مع الرصيد المتبقي.']],
 ['sa-report',['Monthly report','التقرير الشهري'],['Revenue, profit and passengers, ready to download.','الإيرادات والأرباح والركاب، جاهز للتنزيل.']]]}],
als:[{t:['The website','الموقع'],s:['What the traveller sees, in 11 languages.','ما يراه المسافر، بـ11 لغة.'],w:[
 ['sw-als-ur',['In Urdu','بالأردية'],['Right to left, with the same booking button.','من اليمين إلى اليسار، وبزر الحجز نفسه.']],
 ['sw-als-ziyarat',['Ziyarat guide','دليل الزيارات'],['57 places, ready to download as a PDF.','57 مكانًا، وجاهز للتنزيل بصيغة PDF.']],
 ['sw-als-airport',['A page for each service','صفحة لكل خدمة'],['Airport transfer, with the cars and what is included.','التوصيل من المطار، مع السيارات وما تشمله الخدمة.']]]}],
kbh:[{t:['Inside the app','داخل التطبيق'],s:['Six of the screens the office uses.','ست شاشات يستخدمها المكتب.'],p:[
 ['sk-home',['Home','الرئيسية'],['Cash given, spent and still in hand.','النقد المسلّم والمصروف والمتبقي.']],
 ['sk-cash',['Cash with people','النقد لدى الموظفين'],['Who is holding company cash, and how much.','من لديه نقد الشركة، وكم المبلغ.']],
 ['sk-att',['Attendance','الحضور'],['Who came today, and what the day costs.','من حضر اليوم، وكم تكلفة اليوم.']],
 ['sk-sal',['Salaries','الرواتب'],['What is owed, advances taken and salary slips.','المستحق والسلف وقسائم الرواتب.']],
 ['sk-proj',['Projects','المشاريع'],['What each site has spent.','ما أنفقه كل موقع.']],
 ['sk-rep',['Reports','التقارير'],['Petty cash and invoices by person, site and month.','المصروفات النثرية والفواتير حسب الشخص والموقع والشهر.']]]}],
kas:[{t:['The driver’s app','تطبيق السائق'],s:['What the driver uses on the road, in English, Arabic or Urdu.','ما يستخدمه السائق على الطريق، بالعربية أو الإنجليزية أو الأردية.'],p:[
 ['sf-dh',['Home','الرئيسية'],['Days left on the subscription, and recent papers.','الأيام المتبقية في الاشتراك، وآخر الأوراق.']],
 ['sf-trip',['The trip','الرحلة'],['Car, date, from and to.','السيارة والتاريخ ومن وإلى.']],
 ['sf-pax',['Passengers','الركاب'],['By camera, photo, PDF, a pasted list or typing.','بالكاميرا أو صورة أو PDF أو قائمة أو كتابة.']],
 ['sf-rev',['Review','المراجعة'],['The driver checks everything before the papers are made.','يراجع السائق كل شيء قبل إنشاء الأوراق.']]]},
 {t:['The admin panel','لوحة الإدارة'],s:['Where the office runs drivers, cars, companies and subscriptions.','من هنا يدير المكتب السائقين والسيارات والشركات والاشتراكات.'],w:[
 ['sf-home',['Dashboard','لوحة المتابعة'],['Papers made today, and who needs attention.','أوراق اليوم، ومن يحتاج إلى متابعة.']],
 ['sf-drivers',['Drivers','السائقون'],['Active, expiring, expired or locked accounts.','حسابات فعّالة أو قاربت على الانتهاء أو منتهية أو مقفلة.']],
 ['sf-tpl',['Company paper editor','محرر أوراق الشركة'],['Each field is placed on the company’s own paper.','يوضع كل حقل على ورق الشركة نفسه.']],
 ['sf-co',['Companies','الشركات'],['Each one prints on its own paper.','كل شركة تطبع على ورقها.']],
 ['sf-codes',['Subscription codes','رموز الاشتراك'],['One code for one driver and one phone.','رمز واحد لسائق واحد وهاتف واحد.']],
 ['sf-veh',['Vehicles','المركبات'],['The cars drivers can put on their papers.','السيارات التي يمكن إدراجها في الأوراق.']]]}],
mw:[{t:['Inside the website','داخل الموقع'],s:['Each kind of client lands on a page written for them.','لكل نوع من العملاء صفحة مكتوبة له.'],w:[
 ['sw-mw-services',['Services','الخدمات'],['Audit, tax, advisory and accounting on one page.','المراجعة والضرائب والاستشارات والمحاسبة في صفحة واحدة.']],
 ['sw-mw-audit',['A page for each service','صفحة لكل خدمة'],['Who it is for, how it works and what you get.','لمن الخدمة، وكيف تتم، وماذا تستلم.']],
 ['sw-mw-second',['For Gulf firms','لمكاتب الخليج'],['Finance professionals on secondment.','كفاءات مالية بنظام الإعارة.']],
 ['sw-mw-insights',['Articles','المقالات'],['Practical updates for finance teams.','مستجدات عملية لفرق المالية.']]]}],
mo:[{t:['Inside the website','داخل الموقع'],s:['Built around the photos, because customers choose with their eyes.','بُني حول الصور، لأن العميل يختار بعينه.'],w:[
 ['sw-mo-gallery',['Our work','أعمالنا'],['A gallery of ceilings and rooms.','معرض للأسقف والغرف.']],
 ['sw-mo-services',['Services','الخدمات'],['Each kind of work with its own picture.','لكل نوع من الأعمال صورته.']],
 ['sw-mo-blog',['Articles','المقالات'],['Ideas that people search for.','أفكار يبحث عنها الناس.']]]}],
ugc:[{t:['Inside the website','داخل الموقع'],s:['Everything a brand checks before it sends a package.','كل ما تتحقق منه العلامة قبل إرسال طرد.'],w:[
 ['sw-ugc-work',['Videos','الفيديوهات'],['Real views on each video, most watched first.','المشاهدات الحقيقية لكل فيديو، والأكثر مشاهدة أولًا.']],
 ['sw-ugc-brands',['Brands','العلامات'],['Tap a logo to see the work.','اضغط على الشعار لمشاهدة العمل.']],
 ['sw-ugc-services',['Services','الخدمات'],['What a brand can order.','ما يمكن للعلامة طلبه.']],
 ['sw-ugc-codes',['Discount codes','رموز الخصم'],['One tap copies the code.','ضغطة واحدة تنسخ الرمز.']]]}]};
export const madeUp=['The names, numbers and amounts on these screens are invented.','الأسماء والأرقام والمبالغ في هذه الشاشات غير حقيقية.'];
