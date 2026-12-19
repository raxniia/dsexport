import type { Lang } from "./i18n";

type L = Record<Lang, string>;

export const BUREAU = {
  kicker: { fr: "Bureau d’affaires", ar: "مكتب أعمال", en: "Business office" } as L,
  title: { fr: "Votre intermédiaire pour acheter et vendre, en Algérie et à l’étranger", ar: "وسيطكم في البيع والشراء، في الجزائر وفي الخارج", en: "Your intermediary to buy and sell, in Algeria and abroad" } as L,
  sub: {
    fr: "DS EXPORT met en relation vendeurs et acheteurs : nous trouvons le bon fournisseur ou le bon client, vérifions le sérieux de chaque partie et suivons l’affaire jusqu’à la livraison.",
    ar: "تربط DS EXPORT بين البائعين والمشترين: نجد لكم المورّد أو الزبون المناسب، نتحقق من جدية كل طرف، ونتابع الصفقة حتى التسليم.",
    en: "DS EXPORT connects sellers and buyers: we find the right supplier or customer, check that each party is serious, and follow the deal through to delivery.",
  } as L,
  servicesTitle: { fr: "Ce que nous faisons pour vous", ar: "ماذا نقدّم لكم", en: "What we do for you" } as L,
  services: [
    { t: { fr: "Vendre vos produits à l’étranger", ar: "بيع منتجاتكم في الخارج", en: "Sell your products abroad" }, d: { fr: "Pour les producteurs et exportateurs algériens : recherche d’acheteurs étrangers, présentation de votre offre, négociation.", ar: "للمنتجين والمصدّرين الجزائريين: البحث عن مشترين أجانب، تقديم عرضكم، التفاوض.", en: "For Algerian producers and exporters: finding foreign buyers, presenting your offer, negotiating." } },
    { t: { fr: "Acheter des produits algériens", ar: "شراء المنتجات الجزائرية", en: "Buy Algerian products" }, d: { fr: "Pour les importateurs étrangers : sélection de fournisseurs algériens fiables, échantillons, devis comparés.", ar: "للمستوردين الأجانب: اختيار موردين جزائريين موثوقين، عيّنات، عروض أسعار مقارنة.", en: "For foreign importers: selecting reliable Algerian suppliers, samples, compared quotes." } },
    { t: { fr: "Acheter et vendre en Algérie", ar: "البيع والشراء داخل الجزائر", en: "Buy and sell within Algeria" }, d: { fr: "Mise en relation entre entreprises algériennes : matières premières, équipements, produits finis, services.", ar: "ربط المؤسسات الجزائرية فيما بينها: مواد أولية، تجهيزات، منتجات نهائية، خدمات.", en: "Connecting Algerian companies: raw materials, equipment, finished goods, services." } },
    { t: { fr: "Trouver un fournisseur à l’étranger", ar: "إيجاد مورّد في الخارج", en: "Find a supplier abroad" }, d: { fr: "Pour les entreprises algériennes qui cherchent une machine, une matière ou un partenaire hors d’Algérie.", ar: "للمؤسسات الجزائرية التي تبحث عن آلة أو مادة أو شريك خارج الجزائر.", en: "For Algerian companies looking for a machine, a material or a partner outside Algeria." } },
  ],
  stepsTitle: { fr: "Comment ça marche", ar: "كيف نعمل", en: "How it works" } as L,
  steps: [
    { fr: "Vous nous envoyez votre besoin : produit, quantité, pays, délai.", ar: "ترسلون لنا طلبكم: المنتوج، الكمية، البلد، الأجل.", en: "You send us your need: product, quantity, country, timing." },
    { fr: "Nous signons ensemble un accord de confidentialité et de commission.", ar: "نوقّع معًا اتفاق سرية وعمولة.", en: "We sign a confidentiality and commission agreement together." },
    { fr: "Nous cherchons et vérifions les partenaires, puis vous présentons les meilleures offres.", ar: "نبحث عن الشركاء ونتحقق منهم، ثم نقدّم لكم أفضل العروض.", en: "We search for and check partners, then present the best offers to you." },
    { fr: "Nous suivons la négociation, le contrat et la livraison jusqu’à la fin de l’affaire.", ar: "نتابع التفاوض والعقد والتسليم حتى نهاية الصفقة.", en: "We follow the negotiation, contract and delivery until the deal is closed." },
  ] as L[],
  sectorsTitle: { fr: "Secteurs", ar: "القطاعات", en: "Sectors" } as L,
  sectors: [
    { fr: "Agroalimentaire", ar: "الصناعات الغذائية", en: "Food" },
    { fr: "Dattes et fruits", ar: "التمور والفواكه", en: "Dates and fruit" },
    { fr: "Matériaux de construction", ar: "مواد البناء", en: "Building materials" },
    { fr: "Industrie et équipements", ar: "الصناعة والتجهيزات", en: "Industry and equipment" },
    { fr: "Chimie et engrais", ar: "الكيمياء والأسمدة", en: "Chemicals and fertilizers" },
    { fr: "Textile et artisanat", ar: "النسيج والصناعة التقليدية", en: "Textile and crafts" },
    { fr: "Électroménager", ar: "الأجهزة الكهرومنزلية", en: "Home appliances" },
    { fr: "Services aux entreprises", ar: "خدمات المؤسسات", en: "Business services" },
  ] as L[],
  rulesTitle: { fr: "Nos engagements", ar: "التزاماتنا", en: "Our commitments" } as L,
  rules: [
    { fr: "Commission fixée par écrit avant tout travail, payée seulement si l’affaire se conclut.", ar: "عمولة محدّدة كتابيًا قبل أي عمل، ولا تُدفع إلا إذا تمّت الصفقة.", en: "Commission agreed in writing before any work, paid only if the deal closes." },
    { fr: "DS EXPORT ne reçoit jamais l’argent de la marchandise : le paiement se fait entre l’acheteur et le vendeur, par la banque.", ar: "لا تستلم DS EXPORT أبدًا ثمن البضاعة: الدفع يتم بين المشتري والبائع عبر البنك.", en: "DS EXPORT never receives payment for the goods: payment goes between buyer and seller, through the bank." },
    { fr: "Vos informations restent confidentielles.", ar: "معلوماتكم تبقى سرية.", en: "Your information stays confidential." },
    { fr: "Pas de produits interdits ; les produits soumis à autorisation sont traités seulement avec les autorisations requises.", ar: "لا منتجات ممنوعة؛ والمنتجات الخاضعة لترخيص لا تُعالج إلا بالتراخيص المطلوبة.", en: "No prohibited goods; goods subject to authorisation are handled only with the required permits." },
  ] as L[],
  ctaTitle: { fr: "Vous avez un produit à vendre ou à acheter ?", ar: "عندكم منتوج للبيع أو للشراء؟", en: "Do you have a product to sell or buy?" } as L,
  ctaWa: { fr: "Envoyer ma demande sur WhatsApp", ar: "أرسل طلبي عبر واتساب", en: "Send my request on WhatsApp" } as L,
  ctaBook: { fr: "Prendre rendez-vous", ar: "احجز موعدًا", en: "Book an appointment" } as L,
  waMsg: { fr: "Bonjour DS EXPORT, j’ai une demande pour le bureau d’affaires.\nJe veux : acheter / vendre\nProduit :\nQuantité :\nPays :\nDélai :", ar: "السلام عليكم DS EXPORT، عندي طلب لمكتب الأعمال.\nأريد: الشراء / البيع\nالمنتوج:\nالكمية:\nالبلد:\nالأجل:", en: "Hello DS EXPORT, I have a request for the business office.\nI want to: buy / sell\nProduct:\nQuantity:\nCountry:\nTiming:" } as L,
};
