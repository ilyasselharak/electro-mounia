/**
 * Departments of the shop and their texts, read by convex/catalogImport.ts (first import only:
 * afterwards everything is edited in Admin). `cover` is the SKU whose photo represents the category.
 */
export type CategorySeed = {
  slug: string;
  parent?: string;
  icon?: string;
  cover: string;
  fr: string;
  ar: string;
  introFr: string;
  introAr: string;
  guideFr: string;
  guideAr: string;
};

export const CATEGORIES: CategorySeed[] = [
  {
    slug: "refrigerateurs", icon: "refrigerator", cover: "MN-BH8ARRMP", fr: "Réfrigérateurs", ar: "ثلاجات",
    introFr: "Du mini-bar de 44 litres au deux-portes familial : choisissez d'abord le volume, puis le type de froid.",
    introAr: "من الميني بار بسعة 44 لتراً إلى الثلاجة العائلية ببابين: اختر السعة أولاً ثم نوع التبريد.",
    guideFr: "### Combien de litres ?\nComptez environ 100 litres pour une personne, puis 50 litres de plus par personne. Une famille de cinq est à l'aise autour de 300 litres, davantage si vous faites les courses une fois par semaine.\n\n### Statique ou No Frost\nLe froid statique coûte moins cher et garde bien l'humidité des légumes, mais il faut dégivrer. Le No Frost fait circuler l'air : pas de givre, et un froid égal sur toutes les étagères.\n\n### Avant de commander\nMesurez la place, l'ouverture de la porte et le passage dans l'escalier. Laissez quelques centimètres derrière l'appareil pour qu'il respire.",
    guideAr: "### كم لتراً تحتاج؟\nاحسب حوالي 100 لتر لشخص واحد، ثم 50 لتراً لكل شخص إضافي. أسرة من خمسة أفراد ترتاح مع حوالي 300 لتر، وأكثر إذا كنت تتسوق مرة في الأسبوع.\n\n### تبريد عادي أم No Frost\nالتبريد العادي أرخص ويحافظ على رطوبة الخضر، لكنه يحتاج إلى إزالة الثلج. أما No Frost فيحرك الهواء: لا ثلج متراكم وبرودة متساوية في كل الرفوف.\n\n### قبل الطلب\nقس المكان وفتحة الباب والممر في الدرج، واترك بضعة سنتيمترات خلف الجهاز.",
  },
  {
    slug: "congelateurs", parent: "refrigerateurs", cover: "MN-BS89F1NS", fr: "Congélateurs", ar: "مجمدات",
    introFr: "Pour garder la viande de l'Aïd, les légumes de saison et le pain d'avance.",
    introAr: "لحفظ لحم العيد وخضر الموسم والخبز لأيام قادمة.",
    guideFr: "### Coffre ou armoire\nUn congélateur coffre perd peu de froid quand on l'ouvre et accepte les gros morceaux. Prévoyez de la place au-dessus pour lever le couvercle.\n\n### Bien l'utiliser\nÉtiquetez les sachets avec la date et évitez de mettre un plat encore chaud : il réchauffe tout ce qui l'entoure.",
    guideAr: "### صندوق أم خزانة\nالمجمد الصندوقي يفقد القليل من البرودة عند فتحه ويتسع للقطع الكبيرة. اترك مساحة فوقه لرفع الغطاء.\n\n### طريقة الاستعمال\nاكتب التاريخ على الأكياس ولا تضع طبقاً ساخناً لأنه يرفع حرارة ما حوله.",
  },
  {
    slug: "lavage", icon: "washing-machine", cover: "MN-CN8AWZR0", fr: "Lavage", ar: "الغسيل",
    introFr: "Lave-linge automatiques, machines semi-automatiques à double bac et lave-vaisselle.",
    introAr: "غسالات أوتوماتيكية، وغسالات نصف أوتوماتيكية بحوضين، وغسالات الأواني.",
    guideFr: "### Trois façons de laver\nLe hublot essore fort et consomme peu d'eau. Le chargement par le haut évite de se baisser et accepte un vêtement oublié. La semi-automatique fonctionne même sans arrivée d'eau fixe, mais le linge passe d'un bac à l'autre à la main.\n\n### Quelle capacité\n7 kg suffisent à un couple, 8 à 9 kg à une famille, 10 kg et plus pour les couvertures.",
    guideAr: "### ثلاث طرق للغسيل\nالغسالة الأمامية تعصر بقوة وتستهلك ماء أقل. التعبئة من الأعلى تريح الظهر وتسمح بإضافة قطعة منسية. أما نصف الأوتوماتيكية فتعمل حتى دون توصيل دائم بالماء، لكن الملابس تُنقل باليد من حوض إلى آخر.\n\n### أي سعة\n7 كيلوغرامات تكفي شخصين، و8 إلى 9 لأسرة، و10 فما فوق للأغطية.",
  },
  {
    slug: "machines-a-laver", parent: "lavage", cover: "MN-CN8AWZR0", fr: "Machines à laver", ar: "غسالات الملابس",
    introFr: "De la mini-machine de 2,5 kg au lave-linge de 13 kg, à hublot, par le haut ou à double bac.",
    introAr: "من الغسالة الصغيرة 2.5 كيلوغرام إلى 13 كيلوغراماً: أمامية، أو من الأعلى، أو بحوضين.",
    guideFr: "### Lire la fiche\nLes kilos indiquent le linge sec de la plus grosse charge. Les tours par minute disent à quel point le linge sort essoré : à 1400 tr/min, il sèche nettement plus vite qu'à 1000.\n\n### Moteur inverter\nIl ajuste sa vitesse au lieu de tourner à fond. Vous l'entendez moins, surtout la nuit.\n\n### À vérifier chez vous\nUne prise avec terre, un robinet à moins d'un mètre et un sol plat. Retirez les vis de transport avant le premier lavage.",
    guideAr: "### كيف تقرأ المواصفات\nالكيلوغرامات تعني الملابس الجافة في أكبر حمولة. وعدد الدورات في الدقيقة يحدد درجة العصر: عند 1400 دورة تجف الملابس أسرع بكثير من 1000.\n\n### محرك إنفرتر\nيضبط سرعته بدل الدوران بأقصى قوة، فيكون صوته أقل خاصة في الليل.\n\n### تحقق في بيتك\nمقبس مؤرض، وصنبور على أقل من متر، وأرضية مستوية. أزل براغي النقل قبل أول غسلة.",
  },
  {
    slug: "lave-vaisselle", parent: "lavage", cover: "MN-WX8AW0V2", fr: "Lave-vaisselle", ar: "غسالات الأواني",
    introFr: "La vaisselle du repas de famille, lavée pendant que vous prenez le thé.",
    introAr: "أواني وجبة العائلة تُغسل بينما تشربون الشاي.",
    guideFr: "### Compter en couverts\nUn couvert, c'est une assiette plate, une creuse, une petite, un verre et ses couverts. 13 couverts conviennent à une famille qui lave une fois par jour.\n\n### Installation\nIl faut une arrivée d'eau froide, une évacuation et une prise avec terre. Pensez au sel régénérant si votre eau est calcaire.",
    guideAr: "### الحساب بعدد الأطقم\nالطقم الواحد صحن مسطح وآخر عميق وصحن صغير وكأس مع الملاعق. سعة 13 طقماً تناسب أسرة تغسل مرة في اليوم.\n\n### التركيب\nتحتاج إلى ماء بارد وتصريف ومقبس مؤرض. استعمل الملح المخصص إذا كان ماؤك غنياً بالكلس.",
  },
  {
    slug: "cuisson", icon: "cooking-pot", cover: "MN-8S89FV4T", fr: "Cuisson", ar: "الطهي",
    introFr: "Fours, plaques, micro-ondes, friteuses sans huile, paninis et cocottes.",
    introAr: "أفران، وطباخات، وميكروويف، وقلايات بدون زيت، وأجهزة بانيني، وطناجر ضغط.",
    guideFr: "### Partez de ce que vous cuisinez\nLe pain et les gâteaux demandent un four à chaleur tournante. Pour des sandwichs et des brochettes, un panini ou une plancha suffit et chauffe en quelques minutes. La friteuse sans huile remplace souvent le four pour deux à quatre personnes.\n\n### La puissance électrique\nUn four et une friteuse ensemble peuvent dépasser 3500 W : branchez-les sur deux circuits différents.",
    guideAr: "### ابدأ بما تطبخه\nالخبز والحلويات تحتاج إلى فرن بهواء دوار. للسندويتشات والمشاوي يكفي جهاز بانيني أو بلانشا يسخن في دقائق. والقلاية بدون زيت تعوض الفرن غالباً لشخصين إلى أربعة.\n\n### القدرة الكهربائية\nتشغيل الفرن والقلاية معاً قد يتجاوز 3500 واط: وصلهما بدارتين مختلفتين.",
  },
  {
    slug: "fours", parent: "cuisson", cover: "MN-8S89FV4T", fr: "Fours", ar: "أفران",
    introFr: "Fours électriques à poser de 45 à 70 litres et modèle encastrable.",
    introAr: "أفران كهربائية توضع على الطاولة من 45 إلى 70 لتراً ونموذج مدمج.",
    guideFr: "### Le bon volume\n45 litres acceptent un poulet et une plaque de biscuits. À 60 ou 70 litres, vous passez un grand tajine ou deux niveaux de cuisson.\n\n### À poser ou encastrable\nLe four à poser se branche et se déplace. L'encastrable entre dans un meuble de 60 cm : mesurez la niche avant d'acheter.\n\n### Double vitrage\nIl garde la chaleur à l'intérieur et la porte brûle moins les doigts.",
    guideAr: "### السعة المناسبة\n45 لتراً تتسع لدجاجة وصينية حلوى. ومع 60 أو 70 لتراً يمكنك طهي طاجين كبير أو مستويين معاً.\n\n### على الطاولة أم مدمج\nالأول يوصل بالكهرباء ويُنقل بسهولة. أما المدمج فيدخل في أثاث بعرض 60 سنتيمتراً: قس المكان قبل الشراء.\n\n### الزجاج المزدوج\nيحفظ الحرارة في الداخل ويجعل الباب أقل سخونة.",
  },
  {
    slug: "plaques-de-cuisson", parent: "cuisson", cover: "MN-AN89ENKV", fr: "Plaques de cuisson", ar: "مواقد الطبخ",
    introFr: "Plaques à gaz encastrables de 4 et 5 feux, et réchauds électriques d'appoint.",
    introAr: "مواقد غاز مدمجة بـ4 و5 عيون، ومواقد كهربائية إضافية.",
    guideFr: "### 60 ou 90 cm\nUne plaque de 60 cm porte quatre feux. À 90 cm, le cinquième feu au centre accueille une grande marmite sans gêner les autres.\n\n### Gaz butane\nVérifiez que les injecteurs correspondent à votre gaz et faites contrôler le raccord par un technicien. Aérez toujours la cuisine.",
    guideAr: "### 60 أم 90 سنتيمتراً\nموقد 60 سنتيمتراً يحمل أربع عيون. ومع 90 سنتيمتراً تستقبل العين الخامسة في الوسط طنجرة كبيرة دون مضايقة الأخرى.\n\n### غاز البوتان\nتأكد أن الفوهات تناسب نوع الغاز لديك، واطلب من تقني فحص التوصيل، وهوِّ المطبخ دائماً.",
  },
  {
    slug: "micro-ondes", parent: "cuisson", icon: "microwave", cover: "MN-MX8A2QGX", fr: "Micro-ondes", ar: "ميكروويف",
    introFr: "Réchauffer, décongeler et gratiner en quelques minutes.",
    introAr: "للتسخين وإذابة التجميد والتحمير في دقائق.",
    guideFr: "### Solo ou gril\nLe modèle simple réchauffe et décongèle. Avec un gril, vous dorez aussi le dessus d'un gratin.\n\n### 20 litres\nC'est assez pour une assiette de 25 cm. Utilisez du verre ou de la céramique, jamais de métal.",
    guideAr: "### عادي أم مع شواية\nالنموذج العادي يسخن ويذيب التجميد. ومع الشواية تحمر وجه الغراتان أيضاً.\n\n### 20 لتراً\nتكفي لصحن قطره 25 سنتيمتراً. استعمل الزجاج أو السيراميك ولا تستعمل المعدن أبداً.",
  },
  {
    slug: "friteuses-grills", parent: "cuisson", cover: "MN-EN89EKVK", fr: "Friteuses, paninis et planchas", ar: "قلايات وبانيني وبلانشا",
    introFr: "Pour un dîner rapide : friteuse sans huile, presse à panini ou plancha de table.",
    introAr: "لعشاء سريع: قلاية بدون زيت، أو جهاز بانيني، أو بلانشا للطاولة.",
    guideFr: "### Friteuse sans huile\nUn courant d'air très chaud dore les aliments avec une cuillère d'huile. Prenez 6 litres pour trois ou quatre personnes, 9 litres au-delà, et secouez le panier à mi-cuisson.\n\n### Panini\nUne ouverture à 180° donne deux plaques à plat, pratiques pour les grillades. Nettoyez le revêtement granit avec une éponge douce.",
    guideAr: "### القلاية بدون زيت\nهواء ساخن جداً يحمر الطعام بملعقة زيت واحدة. اختر 6 لترات لثلاثة أو أربعة أشخاص، و9 لترات لأكثر من ذلك، وحرك السلة في منتصف الطهي.\n\n### البانيني\nالفتح بزاوية 180 درجة يعطي صفيحتين مسطحتين للشواء. نظف طبقة الغرانيت بإسفنجة ناعمة.",
  },
  {
    slug: "cocottes-poeles", parent: "cuisson", cover: "MN-9X8AAMG6", fr: "Cocottes et poêles", ar: "طناجر ومقالي",
    introFr: "Cocottes-minute et poêles à revêtement granit.",
    introAr: "طناجر الضغط ومقالٍ بطبقة غرانيت.",
    guideFr: "### Cocotte-minute\n6 litres conviennent à quatre ou cinq personnes. Ne la remplissez pas au-delà des deux tiers et gardez la soupape propre.\n\n### Poêle\nChauffez à feu moyen et utilisez une spatule en bois : le revêtement dure plus longtemps.",
    guideAr: "### طنجرة الضغط\n6 لترات تناسب أربعة أو خمسة أشخاص. لا تملأها أكثر من الثلثين وحافظ على نظافة الصمام.\n\n### المقلاة\nسخنها على نار متوسطة واستعمل ملعقة خشبية لتدوم الطبقة مدة أطول.",
  },
  {
    slug: "climatisation", icon: "air-vent", cover: "MN-WS8AS441", fr: "Climatisation", ar: "التكييف والتهوية",
    introFr: "Climatiseurs, rafraîchisseurs d'air et ventilateurs : trois réponses à la chaleur, trois budgets.",
    introAr: "مكيفات ومبردات هواء ومراوح: ثلاثة حلول للحرارة وثلاث ميزانيات.",
    guideFr: "### Ce que fait chaque appareil\nLe climatiseur refroidit vraiment la pièce et sèche l'air. Le rafraîchisseur souffle un air humidifié, utile quand il fait chaud et sec, moins sur la côte. Le ventilateur déplace l'air sans baisser la température, pour quelques dizaines de watts.\n\n### Penser à l'hiver\nUn climatiseur réversible chauffe aussi.",
    guideAr: "### ماذا يفعل كل جهاز\nالمكيف يبرد الغرفة فعلاً ويجفف الهواء. مبرد الهواء ينفث هواء رطباً، وهو مفيد في الحر الجاف وأقل فائدة على الساحل. أما المروحة فتحرك الهواء دون خفض الحرارة وباستهلاك ضعيف.\n\n### فكر في الشتاء\nالمكيف العكسي يدفئ أيضاً.",
  },
  {
    slug: "climatiseurs", parent: "climatisation", cover: "MN-GD89ANRX", fr: "Climatiseurs", ar: "مكيفات",
    introFr: "Splits inverter de 9 000 à 24 000 BTU et climatiseurs mobiles sans unité extérieure.",
    introAr: "مكيفات إنفرتر من 9000 إلى 24000 BTU ومكيفات متنقلة بدون وحدة خارجية.",
    guideFr: "### Choisir les BTU\nComptez à peu près 500 BTU par mètre carré.\n\n- 9 000 BTU : chambre jusqu'à 18 m²\n- 12 000 BTU : salon jusqu'à 24 m²\n- 18 000 BTU : grande pièce jusqu'à 36 m²\n- 24 000 BTU : double salon jusqu'à 48 m²\n\nPrenez la taille au-dessus sous une terrasse ou face à une baie vitrée plein sud.\n\n### Split ou mobile\nLe split est plus silencieux mais demande un installateur. Le mobile se branche seul et évacue l'air chaud par la fenêtre.",
    guideAr: "### اختيار قوة BTU\nاحسب تقريباً 500 BTU لكل متر مربع.\n\n- 9000 BTU: غرفة نوم حتى 18 متراً مربعاً\n- 12000 BTU: صالون حتى 24 متراً مربعاً\n- 18000 BTU: غرفة كبيرة حتى 36 متراً مربعاً\n- 24000 BTU: صالون مزدوج حتى 48 متراً مربعاً\n\nاختر القوة الأعلى إذا كانت الغرفة تحت السطح أو أمام نافذة كبيرة جهة الجنوب.\n\n### سبليت أم متنقل\nالسبليت أهدأ لكنه يحتاج إلى تقني. والمتنقل يوصل مباشرة ويخرج الهواء الساخن من النافذة.",
  },
  {
    slug: "ventilateurs-rafraichisseurs", parent: "climatisation", icon: "fan", cover: "MN-S189E133", fr: "Ventilateurs et rafraîchisseurs", ar: "مراوح ومبردات هواء",
    introFr: "De l'air en mouvement pour quelques dizaines de watts, sans installation.",
    introAr: "هواء متحرك باستهلاك قليل وبدون تركيب.",
    guideFr: "### Sur pied, mural ou au sol\nLe modèle sur pied se règle en hauteur. Le mural libère le passage et se commande à distance. Celui de sol souffle fort, pour un garage ou une grande pièce.\n\n### Rafraîchisseur\nRemplissez le réservoir d'eau froide et ouvrez un peu la fenêtre : l'air humide doit sortir. Videz et séchez le bac entre deux utilisations.",
    guideAr: "### بحامل أم جدارية أم أرضية\nالمروحة بحامل يُضبط ارتفاعها. والجدارية تترك الممر حراً ويُتحكم فيها عن بعد. والأرضية تنفث بقوة لمرأب أو غرفة كبيرة.\n\n### مبرد الهواء\nاملأ الخزان بماء بارد وافتح النافذة قليلاً ليخرج الهواء الرطب. أفرغ الخزان وجففه بين كل استعمالين.",
  },
  {
    slug: "chauffage-eau-chaude", icon: "heater", cover: "MN-SD8JQYEE", fr: "Chauffage et eau chaude", ar: "التدفئة والماء الساخن",
    introFr: "Chauffe-eau à gaz ou électriques et chauffages d'appoint pour l'hiver.",
    introAr: "سخانات ماء بالغاز أو الكهرباء ومدافئ إضافية للشتاء.",
    guideFr: "### Gaz ou électrique\nLe chauffe-eau à gaz donne de l'eau chaude tout de suite et sans limite, mais il exige un conduit d'évacuation. L'électrique garde une réserve : il se pose partout où il y a une prise avec terre.\n\n### La sécurité d'abord\nUn appareil à gaz ne s'installe jamais dans une salle de bains fermée. Faites poser et vérifier le conduit par un professionnel.",
    guideAr: "### غاز أم كهرباء\nسخان الغاز يعطي ماء ساخناً فوراً وبلا حد، لكنه يحتاج إلى قناة لتصريف الغازات. أما الكهربائي فيحتفظ بكمية من الماء ويُركب أينما وُجد مقبس مؤرض.\n\n### السلامة أولاً\nلا يُركب جهاز الغاز أبداً في حمام مغلق. اطلب من مختص تركيب القناة وفحصها.",
  },
  {
    slug: "chauffe-eau", parent: "chauffage-eau-chaude", icon: "flame", cover: "MN-SD8JQYEE", fr: "Chauffe-eau", ar: "سخانات الماء",
    introFr: "Chauffe-eau à gaz de 6 litres par minute et ballons électriques de 30 à 50 litres.",
    introAr: "سخانات غاز بصبيب 6 لترات وخزانات كهربائية من 30 إلى 50 لتراً.",
    guideFr: "### 6 litres à gaz\nCe débit alimente une douche ou un évier, pas les deux en même temps.\n\n### 30, 35 ou 50 litres électriques\n30 à 35 litres couvrent une à deux douches courtes. À 50 litres, deux personnes se douchent à la suite. Le ballon chauffe ensuite pendant une à deux heures.\n\n### Entretien\nSi votre eau est calcaire, faites contrôler la résistance et l'anode une fois par an.",
    guideAr: "### 6 لترات بالغاز\nهذا الصبيب يكفي لدش أو لحوض المطبخ، وليس للاثنين معاً.\n\n### 30 أو 35 أو 50 لتراً بالكهرباء\n30 إلى 35 لتراً تكفي لدش أو دشين قصيرين. ومع 50 لتراً يستحم شخصان بالتتابع، ثم يعيد الخزان التسخين خلال ساعة إلى ساعتين.\n\n### الصيانة\nإذا كان الماء غنياً بالكلس، افحص المقاومة والأنود مرة في السنة.",
  },
  {
    slug: "chauffage", parent: "chauffage-eau-chaude", icon: "heater", cover: "MN-YH8J8NQ5", fr: "Chauffages d'appoint", ar: "مدافئ كهربائية",
    introFr: "Chauffages à quartz de 800 à 1200 W, fixes ou rotatifs.",
    introAr: "مدافئ كوارتز من 800 إلى 1200 واط، ثابتة أو دوارة.",
    guideFr: "### Une chaleur directe\nLe quartz chauffe les personnes placées devant, en quelques secondes. Il convient à un coin de salon ou à un bureau, moins à une grande pièce entière.\n\n### Précautions\nGardez un mètre entre l'appareil et les rideaux, ne couvrez jamais la grille et éteignez-le avant de dormir.",
    guideAr: "### حرارة مباشرة\nالكوارتز يدفئ من يجلس أمامه في ثوانٍ. يناسب ركناً في الصالون أو مكتباً أكثر من غرفة كبيرة كاملة.\n\n### احتياطات\nاترك متراً بين الجهاز والستائر، ولا تغطِّ الشبكة أبداً، وأطفئه قبل النوم.",
  },
  {
    slug: "televiseurs", icon: "tv", cover: "MN-598DEXW2", fr: "Téléviseurs", ar: "تلفزيونات",
    introFr: "Smart TV et Google TV de 32 à 50 pouces, du HD au QLED 4K.",
    introAr: "تلفزيونات ذكية من 32 إلى 50 بوصة، من HD إلى QLED بدقة 4K.",
    guideFr: "### La taille selon le recul\nAsseyez-vous à 1,5 mètre d'un 32 pouces, autour de 2 mètres d'un 43 et à partir de 2,20 mètres d'un 50.\n\n### HD, Full HD ou 4K\nSur 32 pouces, la HD suffit à la plupart des gens. À partir de 43 pouces, le Full HD ou la 4K se voit nettement sur le sport et les films.\n\n### Google TV\nYouTube et les applications de films sont déjà là : il suffit du Wi-Fi.",
    guideAr: "### الحجم حسب المسافة\nاجلس على بعد 1.5 متر من شاشة 32 بوصة، وحوالي مترين من 43 بوصة، وابتداءً من 2.20 متر من 50 بوصة.\n\n### HD أم Full HD أم 4K\nفي 32 بوصة تكفي HD لأغلب الناس. وابتداءً من 43 بوصة يظهر الفرق بوضوح في الرياضة والأفلام.\n\n### Google TV\nيوتيوب وتطبيقات الأفلام جاهزة، يكفي الاتصال بالواي فاي.",
  },
  {
    slug: "preparation-culinaire", icon: "blend", cover: "MN-XX89EXNT", fr: "Robots et préparation", ar: "أجهزة تحضير الطعام",
    introFr: "Pétrir, mixer, moudre et hacher : les appareils qui font le travail long à votre place.",
    introAr: "العجن والخلط والطحن والفرم: أجهزة تنجز العمل الطويل بدلاً منك.",
    guideFr: "### Par quoi commencer\nSi vous faites le pain à la maison, le pétrin change la semaine. Pour les soupes et les jus, un blender suffit. Le moulin est fait pour les épices, le café et les grains secs, jamais pour des aliments humides.\n\n### Lire les watts\nUne puissance élevée aide sur une pâte ferme ou des glaçons. Pour une soupe, 350 W font l'affaire.",
    guideAr: "### بماذا تبدأ\nإذا كنت تحضر الخبز في البيت، فالعجانة تغير أسبوعك. للحساء والعصير يكفي الخلاط. والمطحنة للتوابل والقهوة والحبوب الجافة فقط، وليس للمواد الرطبة.\n\n### معنى الواط\nالقدرة العالية تفيد مع العجين القاسي أو الثلج. أما الحساء فتكفيه 350 واط.",
  },
  {
    slug: "robots-petrins", parent: "preparation-culinaire", cover: "MN-XX89EXNT", fr: "Pétrins et machines à pâtes", ar: "عجانات وآلات المعجنات",
    introFr: "Robots pétrins de 5 à 10 litres et machines à pâtes en inox.",
    introAr: "عجانات من 5 إلى 10 لترات وآلات معجنات من الإينوكس.",
    guideFr: "### Quel bol\nUn bol de 5 litres convient aux gâteaux et à une petite pâte. À 7 litres, vous préparez le pain de la journée pour une famille. À 10 litres, vous pensez aux grandes tablées.\n\n### Bien pétrir\nNe remplissez pas le bol à plus de la moitié, commencez à petite vitesse et laissez reposer le moteur après une dizaine de minutes.",
    guideAr: "### أي وعاء\nوعاء 5 لترات يناسب الحلويات وكمية صغيرة من العجين. و7 لترات تكفي خبز اليوم لأسرة. و10 لترات للمناسبات الكبيرة.\n\n### للعجن الجيد\nلا تملأ الوعاء أكثر من النصف، وابدأ بسرعة منخفضة، ودع المحرك يرتاح بعد حوالي عشر دقائق.",
  },
  {
    slug: "blenders-mixeurs", parent: "preparation-culinaire", cover: "MN-1N8A8DJC", fr: "Blenders et mixeurs", ar: "خلاطات",
    introFr: "Blenders en verre ou en plastique, mixeurs plongeants et batteur.",
    introAr: "خلاطات بوعاء زجاجي أو بلاستيكي، وخلاطات يدوية، ومضرب كهربائي.",
    guideFr: "### Bol en verre ou en plastique\nLe verre ne garde ni odeur ni rayure, mais il pèse et craint les chutes. Le plastique est léger et pratique avec des enfants.\n\n### Mixeur plongeant\nIl travaille directement dans la casserole et se range dans un tiroir. C'est le choix des petites cuisines.",
    guideAr: "### وعاء زجاجي أم بلاستيكي\nالزجاج لا يحتفظ بالرائحة ولا يخدش، لكنه ثقيل ويخشى السقوط. والبلاستيك خفيف وعملي مع الأطفال.\n\n### الخلاط اليدوي\nيعمل مباشرة في الطنجرة ويوضع في درج. وهو اختيار المطابخ الصغيرة.",
  },
  {
    slug: "moulins-hachoirs", parent: "preparation-culinaire", cover: "MN-D58ASHAK", fr: "Moulins et hachoirs", ar: "مطاحن ومفارم",
    introFr: "Moulins à grains et à épices de 100 g à 2,5 kg, hachoirs et moulinettes.",
    introAr: "مطاحن حبوب وتوابل من 100 غرام إلى 2.5 كيلوغرام، ومفارم.",
    guideFr: "### La capacité\n100 g suffisent au café et aux épices du jour. 350 à 500 g servent une famille. Les modèles de plusieurs kilos visent les petits commerces.\n\n### Moudre fin\nUtilisez des grains bien secs, travaillez par à-coups de quelques secondes et laissez refroidir le moteur entre deux tournées.",
    guideAr: "### السعة\n100 غرام تكفي قهوة وتوابل اليوم. و350 إلى 500 غرام لأسرة. أما السعات بالكيلوغرام فللمحلات الصغيرة.\n\n### للحصول على طحن ناعم\nاستعمل حبوباً جافة تماماً، واطحن على دفعات من بضع ثوانٍ، ودع المحرك يبرد بين دفعتين.",
  },
  {
    slug: "cafe-boissons", icon: "coffee", cover: "MN-7H89K6BE", fr: "Café, jus et eau fraîche", ar: "قهوة وعصير وماء بارد",
    introFr: "Cafetières, presse-agrumes, fontaines à eau et glacière.",
    introAr: "آلات القهوة، وعصارات الحمضيات، وموزعات الماء، وصندوق تبريد.",
    guideFr: "### Café\nLa cafetière à filtre prépare plusieurs tasses d'un coup. La machine à capsules fait un expresso à la fois, sans mesurer ni nettoyer.\n\n### Fontaine à eau\nElle garde l'eau froide, chaude ou ambiante prête à toute heure. Vérifiez le type de bonbonne et laissez de l'air derrière l'appareil.",
    guideAr: "### القهوة\nآلة الترشيح تحضر عدة فناجين دفعة واحدة. وآلة الكبسولات تحضر إسبريسو واحداً في كل مرة دون قياس أو تنظيف.\n\n### موزع الماء\nيوفر ماء بارداً وساخناً وعادياً في كل وقت. تأكد من نوع القنينة واترك مساحة للتهوية خلف الجهاز.",
  },
  {
    slug: "entretien-maison", icon: "wind", cover: "MN-WS89FNYQ", fr: "Ménage et maison", ar: "التنظيف والبيت",
    introFr: "Aspirateurs balais, fer à repasser et appareils contre les insectes.",
    introAr: "مكانس كهربائية عمودية، ومكواة، وأجهزة ضد الحشرات.",
    guideFr: "### Avec ou sans fil\nLe sans-fil est toujours prêt pour les miettes. Le filaire garde toute sa puissance pour un grand ménage et les tapis.\n\n### Moustiques\nLa lampe UV attire et détruit les insectes volants dans une pièce sombre. Placez-la loin de vous, en hauteur, et allumez-la avant la nuit.",
    guideAr: "### بسلك أم بدونه\nاللاسلكية جاهزة دائماً للفتات. والسلكية تحافظ على قوتها للتنظيف الكبير والزرابي.\n\n### البعوض\nمصباح الأشعة فوق البنفسجية يجذب الحشرات الطائرة في غرفة مظلمة. ضعه بعيداً عنك وفي مكان مرتفع وشغله قبل الليل.",
  },
];
