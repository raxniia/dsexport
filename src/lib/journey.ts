import type { Lang } from "./i18n";

type L = Record<Lang, string>;
export type Step = { title: L; what: L; org: L; docs: L; tips: L; source?: { label: L; url: string } };

const JO58 = "https://www.joradp.dz/FTP/jo-francais/2026/F2026058.pdf";
const JO58_AR = "https://www.joradp.dz/FTP/jo-arabe/2026/A2026058.pdf";
const JO60 = "https://www.joradp.dz/FTP/jo-francais/2025/F2025060.pdf";

export const JOURNEY_PAGE = {
  kicker: { fr: "Parcours exportateur", ar: "مسار المصدّر", en: "Exporter journey" },
  title: { fr: "Exporter pas à pas", ar: "التصدير خطوة بخطوة", en: "Export step by step" },
  sub: {
    fr: "Exporter depuis l’Algérie se fait en 12 étapes, de la création de la société au rapatriement des devises. Ouvrez une étape pour voir l’organisme concerné, les documents à préparer et les erreurs à éviter.",
    ar: "يتم التصدير من الجزائر في 12 خطوة، من إنشاء الشركة إلى توطين العملة الصعبة. افتح كل خطوة لتعرف الهيئة المعنية والوثائق المطلوبة والأخطاء التي يجب تجنّبها.",
    en: "Exporting from Algeria takes 12 steps, from setting up the company to bringing the export proceeds home. Open a step to see the body in charge, the documents to prepare and the mistakes to avoid.",
  },
  org: { fr: "Qui s’en occupe", ar: "الجهة المعنية", en: "Who handles it" },
  docs: { fr: "Documents à préparer", ar: "الوثائق المطلوبة", en: "Documents to prepare" },
  tips: { fr: "À éviter", ar: "أخطاء يجب تجنّبها", en: "Avoid" },
  text: { fr: "Texte officiel", ar: "النص الرسمي", en: "Official text" },
  help: { fr: "Besoin d’aide pour cette étape ?", ar: "تحتاج مساعدة في هذه الخطوة؟", en: "Need help with this step?" },
  helpCta: { fr: "Parler à un conseiller", ar: "تحدّث مع مستشار", en: "Talk to an adviser" },
  disclaimer: {
    fr: "Information à titre indicatif : les pièces demandées peuvent varier selon l’organisme et le produit. Vérifiez toujours auprès de l’organisme concerné et dans le texte officiel avant d’agir.",
    ar: "معلومات على سبيل الإرشاد: قد تختلف الوثائق المطلوبة حسب الهيئة والمنتوج. تحقّق دائمًا لدى الهيئة المعنية وفي النص الرسمي قبل أي إجراء.",
    en: "For guidance only: the documents required may vary by body and product. Always check with the body concerned and in the official text before acting.",
  },
  updated: { fr: "Mis à jour le 12 décembre 2026", ar: "آخر تحديث: 12 ديسمبر 2026", en: "Updated 12 December 2026" },
};

export const STEPS: Step[] = [
  {
    title: { fr: "Créer la société et le registre du commerce", ar: "إنشاء الشركة والسجل التجاري", en: "Set up the company and trade register" },
    what: { fr: "Votre registre du commerce doit comporter un code d’activité qui couvre l’exportation de votre produit.", ar: "يجب أن يتضمّن سجلك التجاري رمز نشاط يغطي تصدير منتوجك.", en: "Your trade register entry must include an activity code that covers exporting your product." },
    org: { fr: "CNRC (Centre national du registre du commerce)", ar: "المركز الوطني للسجل التجاري", en: "CNRC (National Trade Register Centre)" },
    docs: { fr: "Extrait du registre du commerce avec le code d’activité export adapté au produit (à confirmer auprès du CNRC).", ar: "مستخرج السجل التجاري برمز نشاط التصدير المناسب للمنتوج (يُؤكَّد لدى المركز).", en: "Trade register extract with the export activity code that fits the product (confirm with the CNRC)." },
    tips: { fr: "Un code d’activité qui ne couvre pas le produit bloque la domiciliation bancaire et la douane.", ar: "رمز نشاط لا يغطي المنتوج يعطّل التوطين البنكي والجمركة.", en: "An activity code that does not cover the product blocks bank domiciliation and customs." },
  },
  {
    title: { fr: "Numéros fiscaux et attestations", ar: "الأرقام الجبائية والشهادات", en: "Tax numbers and certificates" },
    what: { fr: "Obtenez vos identifiants et gardez vos attestations à jour : banque et douane les demandent.", ar: "احصل على أرقامك وحافظ على شهاداتك سارية: يطلبها البنك والجمارك.", en: "Get your identifiers and keep your certificates current: the bank and customs ask for them." },
    org: { fr: "Impôts (DGI), ONS, sécurité sociale", ar: "الضرائب، الديوان الوطني للإحصائيات، الضمان الاجتماعي", en: "Tax administration (DGI), ONS, social security" },
    docs: { fr: "NIF, NIS, attestations fiscales et sociales à jour.", ar: "رقم التعريف الجبائي، رقم التعريف الإحصائي، شهادات جبائية واجتماعية سارية.", en: "NIF, NIS, up-to-date tax and social security certificates." },
    tips: { fr: "Une attestation expirée retarde l’opération : notez les dates d’expiration.", ar: "شهادة منتهية الصلاحية تؤخّر العملية: سجّل تواريخ انتهائها.", en: "An expired certificate delays the operation: keep track of expiry dates." },
  },
  {
    title: { fr: "Compte bancaire professionnel", ar: "الحساب البنكي المهني", en: "Business bank account" },
    what: { fr: "Votre banque sera votre partenaire pour domicilier chaque opération et recevoir les devises.", ar: "بنكك هو شريكك لتوطين كل عملية واستقبال العملة الصعبة.", en: "Your bank will domiciliate each operation and receive the foreign currency." },
    org: { fr: "Banque agréée de votre choix", ar: "بنك معتمد من اختيارك", en: "An approved bank of your choice" },
    docs: { fr: "Compte courant professionnel, puis compte devises.", ar: "حساب جارٍ مهني، ثم حساب بالعملة الصعبة.", en: "Business current account, then a foreign currency account." },
    tips: { fr: "Demandez à la banque la liste écrite des pièces pour une domiciliation export.", ar: "اطلب من البنك القائمة المكتوبة لوثائق توطين التصدير.", en: "Ask the bank for the written list of documents for export domiciliation." },
  },
  {
    title: { fr: "Vérifier que le produit peut sortir", ar: "التحقق من إمكانية تصدير المنتوج", en: "Check the product can be exported" },
    what: { fr: "Trouvez le code douanier (SH) de votre produit et vérifiez qu’il n’est ni interdit ni soumis à autorisation.", ar: "حدّد الرمز الجمركي (SH) لمنتوجك وتأكّد أنه غير ممنوع وغير خاضع لترخيص.", en: "Find your product’s customs (HS) code and check it is neither banned nor subject to authorisation." },
    org: { fr: "Douanes algériennes", ar: "الجمارك الجزائرية", en: "Algerian Customs" },
    docs: { fr: "Code SH, vérification des listes de produits interdits ou suspendus à l’export.", ar: "الرمز الجمركي، والتحقق من قوائم المنتجات الممنوعة أو المعلّقة عند التصدير.", en: "HS code, check of the lists of products banned or suspended for export." },
    tips: { fr: "Vérifiez aussi les droits et les normes du pays de destination.", ar: "تحقّق أيضًا من الرسوم والمعايير في بلد الوجهة.", en: "Also check duties and standards in the destination country." },
  },
  {
    title: { fr: "Normes et certifications", ar: "المطابقة والشهادات", en: "Standards and certifications" },
    what: { fr: "L’acheteur et le pays de destination imposent souvent des analyses et des certificats.", ar: "غالبًا ما يفرض المشتري وبلد الوجهة تحاليل وشهادات.", en: "The buyer and the destination country often require tests and certificates." },
    org: { fr: "CACQE, ALGERAC, laboratoires accrédités", ar: "المركز الجزائري لمراقبة النوعية والرزم، ALGERAC، مخابر معتمدة", en: "CACQE, ALGERAC, accredited laboratories" },
    docs: { fr: "Certificat de conformité, analyses ; halal, bio, IFS ou BRCGS selon l’acheteur.", ar: "شهادة المطابقة، تحاليل؛ حلال، بيولوجي، IFS أو BRCGS حسب المشتري.", en: "Certificate of conformity, tests; halal, organic, IFS or BRCGS depending on the buyer." },
    tips: { fr: "Demandez à l’acheteur la liste exacte des certificats avant de fixer le prix.", ar: "اطلب من المشتري القائمة الدقيقة للشهادات قبل تحديد السعر.", en: "Ask the buyer for the exact list of certificates before setting the price." },
  },
  {
    title: { fr: "Prix export et Incoterm", ar: "سعر التصدير والإنكوترمز", en: "Export price and Incoterm" },
    what: { fr: "Calculez tous vos coûts jusqu’au point de livraison et choisissez qui paie le transport et l’assurance.", ar: "احسب كل تكاليفك حتى نقطة التسليم واختر من يدفع النقل والتأمين.", en: "Work out all costs up to the delivery point and choose who pays for transport and insurance." },
    org: { fr: "Vous, avec votre transitaire", ar: "أنت، مع وكيل العبور", en: "You, with your freight forwarder" },
    docs: { fr: "Fiche de coûts, choix de l’Incoterm 2020 (FOB, CIF, etc.).", ar: "بطاقة التكاليف، اختيار الإنكوترم 2020 (FOB، CIF…).", en: "Cost sheet, Incoterm 2020 choice (FOB, CIF, etc.)." },
    tips: { fr: "Oublier l’emballage export, les frais bancaires ou l’assurance réduit la marge.", ar: "نسيان تغليف التصدير أو المصاريف البنكية أو التأمين يقلّص الهامش.", en: "Forgetting export packaging, bank fees or insurance eats into the margin." },
  },
  {
    title: { fr: "Trouver des acheteurs", ar: "إيجاد المشترين", en: "Find buyers" },
    what: { fr: "Salons, rencontres B2B, missions commerciales et réseaux professionnels.", ar: "المعارض، اللقاءات B2B، البعثات التجارية والشبكات المهنية.", en: "Trade fairs, B2B meetings, trade missions and professional networks." },
    org: { fr: "Organisme algérien des exportations, salons, réseau DS EXPORT", ar: "الهيئة الجزائرية للصادرات، المعارض، شبكة DS EXPORT", en: "Algerian Export Agency, trade fairs, DS EXPORT network" },
    docs: { fr: "Fiche produit en français et en anglais, offre commerciale, capacités et prix indicatifs.", ar: "بطاقة المنتوج بالفرنسية والإنجليزية، عرض تجاري، القدرات والأسعار الإرشادية.", en: "Product sheet in French and English, commercial offer, capacity and indicative prices." },
    tips: { fr: "Vérifiez chaque acheteur (existence légale, références) et commencez par une commande test.", ar: "تحقّق من كل مشترٍ (الوجود القانوني، المراجع) وابدأ بطلبية تجريبية.", en: "Check every buyer (legal existence, references) and start with a trial order." },
    source: { label: { fr: "Décret exécutif n° 25-234 (JO n° 60 de 2025)", ar: "المرسوم التنفيذي رقم 25-234 (ج.ر رقم 60 لسنة 2025)", en: "Executive Decree 25-234 (Official Journal no. 60, 2025)" }, url: JO60 },
  },
  {
    title: { fr: "Contrat et mode de paiement", ar: "العقد وطريقة الدفع", en: "Contract and payment terms" },
    what: { fr: "Écrivez le délai de paiement dans le contrat. Au-delà de 120 jours, une assurance-crédit à l’exportation prise avant l’opération est obligatoire, et 180 jours est le maximum.", ar: "اكتب أجل الدفع في العقد. إذا تجاوز 120 يومًا، يجب اكتتاب تأمين على قرض التصدير قبل العملية، و180 يومًا هو الحد الأقصى.", en: "Write the payment term into the contract. Beyond 120 days, export credit insurance taken out before the operation is mandatory, and 180 days is the maximum." },
    org: { fr: "Vous, votre banque, CAGEX (assurance-crédit)", ar: "أنت، بنكك، CAGEX (تأمين القرض)", en: "You, your bank, CAGEX (credit insurance)" },
    docs: { fr: "Contrat ou commande signée, moyen de paiement (virement, remise documentaire, crédit documentaire).", ar: "عقد أو طلبية موقّعة، وسيلة الدفع (تحويل، تحصيل مستندي، اعتماد مستندي).", en: "Signed contract or order, payment method (transfer, documentary collection, letter of credit)." },
    tips: { fr: "Accorder 150 jours sans assurance-crédit vous met hors règle.", ar: "منح 150 يومًا دون تأمين على القرض مخالف للتنظيم.", en: "Granting 150 days without credit insurance breaks the rules." },
    source: { label: { fr: "Règlement n° 26-02 de la Banque d’Algérie (JO n° 58 de 2026)", ar: "النظام رقم 26-02 لبنك الجزائر (ج.ر رقم 58 لسنة 2026)", en: "Bank of Algeria Regulation 26-02 (Official Journal no. 58, 2026)" }, url: JO58 },
  },
  {
    title: { fr: "Domiciliation bancaire", ar: "التوطين البنكي", en: "Bank domiciliation" },
    what: { fr: "Chaque opération d’export est domiciliée auprès de votre banque avant l’expédition.", ar: "توطَّن كل عملية تصدير لدى بنكك قبل الشحن.", en: "Each export operation is domiciliated with your bank before shipment." },
    org: { fr: "Votre banque domiciliataire", ar: "بنكك الموطِّن", en: "Your domiciliation bank" },
    docs: { fr: "Contrat, commande ou facture proforma.", ar: "العقد أو الطلبية أو الفاتورة الشكلية.", en: "Contract, order or proforma invoice." },
    tips: { fr: "Le numéro de domiciliation doit figurer sur la déclaration en douane.", ar: "يجب أن يظهر رقم التوطين في التصريح الجمركي.", en: "The domiciliation number must appear on the customs declaration." },
  },
  {
    title: { fr: "Certificats du produit", ar: "شهادات المنتوج", en: "Product certificates" },
    what: { fr: "Selon le produit : certificat phytosanitaire, sanitaire ou vétérinaire, et certificat d’origine.", ar: "حسب المنتوج: شهادة الصحة النباتية أو الصحية أو البيطرية، وشهادة المنشأ.", en: "Depending on the product: phytosanitary, health or veterinary certificate, and certificate of origin." },
    org: { fr: "Inspection phytosanitaire (DSA), services vétérinaires, Douane ou CACI pour l’origine", ar: "المفتشية النباتية (مديرية المصالح الفلاحية)، المصالح البيطرية، الجمارك أو الغرفة الجزائرية للتجارة والصناعة للمنشأ", en: "Plant inspection (DSA), veterinary services, Customs or CACI for origin" },
    docs: { fr: "Certificat phytosanitaire ou sanitaire, certificat d’origine (EUR.1, ZLECAf, GZALE selon la destination).", ar: "شهادة صحة نباتية أو صحية، شهادة منشأ (EUR.1، ZLECAf، GZALE حسب الوجهة).", en: "Phytosanitary or health certificate, certificate of origin (EUR.1, AfCFTA, GAFTA depending on destination)." },
    tips: { fr: "Prévenez l’inspection à temps : le prélèvement se fait avant le chargement.", ar: "أخطِر المفتشية في الوقت المناسب: أخذ العيّنات يكون قبل الشحن.", en: "Notify the inspection in time: sampling happens before loading." },
  },
  {
    title: { fr: "Transport et dédouanement", ar: "النقل والجمركة", en: "Transport and customs clearance" },
    what: { fr: "Réservez le transport, puis déposez la déclaration d’exportation avec un commissionnaire en douane.", ar: "احجز النقل، ثم قدّم تصريح التصدير عبر وكيل جمركي معتمد.", en: "Book transport, then file the export declaration through a customs broker." },
    org: { fr: "Transitaire, commissionnaire en douane agréé, Douanes algériennes", ar: "وكيل العبور، الوكيل الجمركي المعتمد، الجمارك الجزائرية", en: "Freight forwarder, licensed customs broker, Algerian Customs" },
    docs: { fr: "Réservation, liste de colisage, facture domiciliée, déclaration d’exportation, connaissement ou LTA.", ar: "الحجز، قائمة التعبئة، الفاتورة الموطّنة، تصريح التصدير، سند الشحن أو رسالة النقل الجوي.", en: "Booking, packing list, domiciliated invoice, export declaration, bill of lading or air waybill." },
    tips: { fr: "Facture, contrat, déclaration et certificats doivent indiquer les mêmes quantités et valeurs.", ar: "يجب أن تتطابق الكميات والقيم في الفاتورة والعقد والتصريح والشهادات.", en: "Invoice, contract, declaration and certificates must show the same quantities and values." },
  },
  {
    title: { fr: "Rapatrier les devises et demander les aides", ar: "توطين العملة الصعبة وطلب الدعم", en: "Repatriate the proceeds and claim support" },
    what: { fr: "Les recettes doivent revenir en Algérie dans un délai de 120 jours au maximum à compter de l’expédition (180 jours avec assurance-crédit), et le jour même où le client paie. Vous pouvez ensuite demander le remboursement d’une partie de vos frais au FSPE.", ar: "يجب أن تعود العائدات إلى الجزائر في أجل أقصاه 120 يومًا من تاريخ الشحن (180 يومًا مع تأمين القرض)، وفي نفس يوم دفع الزبون. يمكنك بعدها طلب تعويض جزء من مصاريفك من الصندوق الخاص بترقية الصادرات.", en: "Proceeds must return to Algeria within 120 days of shipment at most (180 days with credit insurance), and on the day the client pays. You can then claim part of your costs back from the FSPE export support fund." },
    org: { fr: "Votre banque ; ministère du Commerce extérieur pour le FSPE", ar: "بنكك؛ وزارة التجارة الخارجية بالنسبة للصندوق", en: "Your bank; Ministry of Foreign Trade for the FSPE" },
    docs: { fr: "Preuve du rapatriement, déclaration en douane pour l’apurement, justificatifs de transport et de salons pour le FSPE.", ar: "إثبات التوطين، التصريح الجمركي للتصفية، مبررات النقل والمعارض بالنسبة للصندوق.", en: "Proof of repatriation, customs declaration for settlement, transport and trade fair receipts for the FSPE." },
    tips: { fr: "Garder l’argent à l’étranger après le paiement du client est interdit.", ar: "إبقاء الأموال في الخارج بعد دفع الزبون ممنوع.", en: "Keeping the money abroad after the client has paid is not allowed." },
    source: { label: { fr: "Règlement n° 26-02 de la Banque d’Algérie (JO n° 58 de 2026)", ar: "النظام رقم 26-02 لبنك الجزائر (ج.ر رقم 58 لسنة 2026)", en: "Bank of Algeria Regulation 26-02 (Official Journal no. 58, 2026)" }, url: JO58 },
  },
];

export type LawText = { title: L; theme: L; summary: L; jo: L; url: string; urlAr?: string };

export const LAWS_PAGE = {
  kicker: { fr: "Bibliothèque", ar: "المكتبة", en: "Library" },
  title: { fr: "Lois et textes de l’export", ar: "قوانين ونصوص التصدير", en: "Export laws and texts" },
  sub: {
    fr: "Les textes qui comptent pour un exportateur, résumés en langage simple, avec le lien vers le Journal officiel. Le texte officiel fait foi.",
    ar: "النصوص المهمة للمصدّر، ملخّصة بلغة بسيطة، مع رابط الجريدة الرسمية. النص الرسمي هو المرجع.",
    en: "The texts that matter to an exporter, summarised in plain language, with a link to the Official Journal. The official text prevails.",
  },
  read: { fr: "Lire au Journal officiel", ar: "اقرأ في الجريدة الرسمية", en: "Read in the Official Journal" },
  readAr: { fr: "Version arabe", ar: "النسخة العربية", en: "Arabic version" },
  sources: { fr: "Sources officielles", ar: "المصادر الرسمية", en: "Official sources" },
  soon: {
    fr: "D’autres textes seront ajoutés au fur et à mesure de leur vérification : FSPE, douane, registre du commerce, normes.",
    ar: "ستُضاف نصوص أخرى بعد التحقق منها: صندوق ترقية الصادرات، الجمارك، السجل التجاري، المعايير.",
    en: "More texts will be added once checked: FSPE, customs, trade register, standards.",
  },
};

export const LAWS: LawText[] = [
  {
    title: { fr: "Règlement n° 26-02 du 23 juillet 2026 de la Banque d’Algérie", ar: "النظام رقم 26-02 المؤرخ في 23 يوليو 2026 لبنك الجزائر", en: "Bank of Algeria Regulation 26-02 of 23 July 2026" },
    theme: { fr: "Banque et change", ar: "البنك والصرف", en: "Banking and exchange" },
    summary: {
      fr: "Modifie le règlement 07-01. Les recettes d’exportation sont rapatriées dans un délai de 120 jours au maximum, à compter de l’expédition pour une marchandise. Un délai de paiement plus long, jusqu’à 180 jours, exige une assurance-crédit à l’exportation prise avant l’opération et écrite au contrat. Le rapatriement se fait le jour où le client paie.",
      ar: "يعدّل النظام 07-01. تُوطَّن عائدات التصدير في أجل أقصاه 120 يومًا من تاريخ شحن البضاعة. أجل دفع أطول، حتى 180 يومًا، يتطلّب تأمينًا على قرض التصدير قبل العملية ومذكورًا في العقد. يتم التوطين يوم دفع الزبون.",
      en: "Amends Regulation 07-01. Export proceeds must be repatriated within 120 days at most, counted from shipment for goods. A longer payment term, up to 180 days, requires export credit insurance taken out beforehand and written into the contract. Repatriation happens on the day the client pays.",
    },
    jo: { fr: "Journal officiel n° 58 du 12 août 2026", ar: "الجريدة الرسمية رقم 58 بتاريخ 12 أوت 2026", en: "Official Journal no. 58 of 12 August 2026" },
    url: JO58,
    urlAr: JO58_AR,
  },
  {
    title: { fr: "Décret exécutif n° 25-234 du 3 septembre 2025", ar: "المرسوم التنفيذي رقم 25-234 المؤرخ في 3 سبتمبر 2025", en: "Executive Decree 25-234 of 3 September 2025" },
    theme: { fr: "Organismes de l’État", ar: "هيئات الدولة", en: "State bodies" },
    summary: {
      fr: "Crée l’Organisme algérien des exportations. Il prévoit un guichet unique de l’exportation qui réunit notamment la douane, les impôts, le CNRC, le CACQE, la CAGEX, la Banque d’Algérie et plusieurs ministères, et une plateforme numérique de l’exportateur (suivi des demandes en ligne, opportunités d’affaires, guide des procédures).",
      ar: "ينشئ الهيئة الجزائرية للصادرات. ينصّ على شباك وحيد للتصدير يضم خاصة الجمارك والضرائب والمركز الوطني للسجل التجاري ومركز مراقبة النوعية والرزم والشركة الجزائرية لتأمين وضمان الصادرات وبنك الجزائر وعدة وزارات، وعلى منصة رقمية للمصدّر (متابعة الطلبات عن بعد، فرص الأعمال، دليل الإجراءات).",
      en: "Creates the Algerian Export Agency. It provides for a single export window bringing together customs, tax, the trade register centre, CACQE, CAGEX, the Bank of Algeria and several ministries, and a digital exporter platform (online request tracking, business opportunities, procedures guide).",
    },
    jo: { fr: "Journal officiel n° 60 de 2025", ar: "الجريدة الرسمية رقم 60 لسنة 2025", en: "Official Journal no. 60, 2025" },
    url: JO60,
  },
];

export const OFFICIAL_SOURCES: { name: string; url: string }[] = [
  { name: "Journal officiel (JORADP)", url: "https://www.joradp.dz" },
  { name: "Ministère du Commerce", url: "https://www.commerce.gov.dz" },
  { name: "Douanes algériennes", url: "https://www.douane.gov.dz" },
  { name: "Banque d’Algérie", url: "https://www.bank-of-algeria.dz" },
  { name: "CAGEX", url: "https://www.cagex.dz" },
  { name: "CACI", url: "https://www.caci.dz" },
  { name: "SAFEX", url: "https://www.safex.dz" },
  { name: "APS", url: "https://www.aps.dz" },
];
