import type { Lang } from "./i18n";

export type LegalSection = { h: string; p: string[] };
export type LegalPage = { kicker: string; title: string; sub: string; sections: LegalSection[]; updated: string };

const UPDATED: Record<Lang, string> = {
  fr: "Dernière mise à jour : 12 décembre 2026",
  ar: "آخر تحديث: 12 ديسمبر 2026",
  en: "Last updated: 12 December 2026",
};

export const TERMS: Record<Lang, LegalPage> = {
  fr: {
    kicker: "Conditions d’utilisation",
    title: "Conditions générales d’utilisation",
    sub: "Les règles d’utilisation de la plateforme DS EXPORT et de son contenu. En utilisant le site, vous les acceptez.",
    updated: UPDATED.fr,
    sections: [
      { h: "1. Objet", p: ["La plateforme DS EXPORT est éditée par DS EXPORT (Said Dellioua). Elle propose des guides sur l’exportation, une bibliothèque de textes, un bulletin d’actualités, des outils, un assistant IA et un réseau d’entreprises."] },
      { h: "2. Propriété du contenu", p: [
        "Les textes, guides, résumés, bulletins, outils, logos, images, la présentation du site et l’annuaire des membres sont la propriété de DS EXPORT ou utilisés avec autorisation. Ils sont protégés notamment par l’ordonnance n° 03-05 du 19 juillet 2003 relative aux droits d’auteur et aux droits voisins.",
        "Les textes officiels publiés au Journal officiel restent publics ; seuls nos résumés, notre classement et notre présentation sont protégés.",
      ] },
      { h: "3. Ce qui est interdit sans autorisation écrite", p: [
        "Copier, reproduire ou republier tout ou partie du contenu ou de l’annuaire sur un autre site, une application ou un document.",
        "Utiliser des robots, scripts ou programmes automatiques pour collecter des données sur la plateforme (scraping, extraction en masse).",
        "Utiliser les coordonnées des membres pour de la prospection, de la publicité ou pour les revendre.",
        "Exploiter commercialement les services ou le contenu de la plateforme.",
        "Tenter d’accéder aux parties réservées du site, à la base de données ou à l’espace d’administration.",
      ] },
      { h: "4. Sanctions", p: [
        "Tout accès frauduleux au système, toute introduction, modification ou suppression de données, et toute utilisation de données obtenues de cette façon sont punis par les articles 394 bis et suivants du Code pénal algérien.",
        "DS EXPORT peut bloquer l’accès, supprimer un compte ou une inscription et engager des poursuites en cas de violation de ces conditions.",
      ] },
      { h: "5. Membres et annuaire", p: [
        "Une entreprise n’apparaît dans l’annuaire qu’après son inscription volontaire et la validation de DS EXPORT. Seuls le nom de l’entreprise, le secteur, le pays et les produits sont affichés publiquement ; le téléphone et l’e-mail ne sont jamais publiés.",
        "Chaque membre s’engage à fournir des informations exactes et peut demander à tout moment la modification ou la suppression de sa fiche.",
      ] },
      { h: "6. Information à titre indicatif", p: ["Les guides, résumés, outils et réponses de l’assistant IA sont fournis à titre indicatif. Ils ne remplacent ni le texte officiel, ni l’avis d’un avocat, d’un commissionnaire en douane ou de votre banque. DS EXPORT ne reçoit jamais l’argent de vos marchandises."] },
      { h: "7. Demander une autorisation", p: ["Pour réutiliser un contenu ou proposer un partenariat, contactez DS EXPORT par la page Contact ou sur WhatsApp. Aucune réutilisation n’est autorisée sans accord écrit."] },
      { h: "8. Droit applicable", p: ["Ces conditions sont régies par le droit algérien. En cas de litige, les tribunaux algériens compétents sont saisis. DS EXPORT peut modifier ces conditions ; la date de mise à jour est indiquée en bas de page."] },
    ],
  },
  ar: {
    kicker: "شروط الاستعمال",
    title: "الشروط العامة للاستعمال",
    sub: "قواعد استعمال منصة DS EXPORT ومحتواها. باستعمالك للموقع فأنت توافق عليها.",
    updated: UPDATED.ar,
    sections: [
      { h: "1. الموضوع", p: ["منصة DS EXPORT تصدرها مؤسسة DS EXPORT (دليوة السعيد). تقدّم أدلة حول التصدير، ومكتبة للنصوص، ونشرة أخبار، وأدوات، ومساعدًا ذكيًا، وشبكة مؤسسات."] },
      { h: "2. ملكية المحتوى", p: [
        "النصوص والأدلة والملخّصات والنشرات والأدوات والشعارات والصور وتصميم الموقع ودليل الأعضاء ملك لـ DS EXPORT أو مستعملة بإذن. وهي محمية خاصة بالأمر رقم 03-05 المؤرخ في 19 يوليو 2003 المتعلق بحقوق المؤلف والحقوق المجاورة.",
        "النصوص الرسمية المنشورة في الجريدة الرسمية تبقى عامة؛ المحمي هو ملخّصاتنا وتصنيفنا وطريقة عرضنا.",
      ] },
      { h: "3. ما هو ممنوع بدون إذن كتابي", p: [
        "نسخ أو إعادة نشر المحتوى أو الدليل كليًا أو جزئيًا في موقع أو تطبيق أو وثيقة أخرى.",
        "استعمال الروبوتات أو البرامج الآلية لجمع البيانات من المنصة (الاستخراج الآلي).",
        "استعمال معلومات الاتصال الخاصة بالأعضاء للإشهار أو التسويق أو بيعها.",
        "الاستغلال التجاري لخدمات المنصة أو محتواها.",
        "محاولة الدخول إلى الأجزاء المحجوزة من الموقع أو قاعدة البيانات أو فضاء الإدارة.",
      ] },
      { h: "4. العقوبات", p: [
        "كل دخول بطريق الغش إلى المنظومة، وكل إدخال أو تعديل أو حذف للمعطيات، وكل استعمال لمعطيات متحصّل عليها بهذه الطريقة، يعاقب عليه بالمواد 394 مكرر وما يليها من قانون العقوبات الجزائري.",
        "يمكن لـ DS EXPORT حجب الدخول وحذف الحساب أو التسجيل ومتابعة المخالف قضائيًا.",
      ] },
      { h: "5. الأعضاء والدليل", p: [
        "لا تظهر أي مؤسسة في الدليل إلا بعد تسجيلها الطوعي وموافقة DS EXPORT. يُعرض للعموم فقط اسم المؤسسة والقطاع والبلد والمنتجات؛ رقم الهاتف والبريد الإلكتروني لا يُنشران أبدًا.",
        "يلتزم كل عضو بتقديم معلومات صحيحة، ويمكنه في أي وقت طلب تعديل بطاقته أو حذفها.",
      ] },
      { h: "6. معلومات على سبيل الإرشاد", p: ["الأدلة والملخّصات والأدوات وأجوبة المساعد الذكي مقدّمة على سبيل الإرشاد، ولا تعوّض النص الرسمي ولا رأي المحامي أو الوكيل الجمركي أو البنك. لا تستلم DS EXPORT أبدًا أموال بضائعكم."] },
      { h: "7. طلب الإذن", p: ["لإعادة استعمال أي محتوى أو اقتراح شراكة، اتصلوا بـ DS EXPORT عبر صفحة الاتصال أو واتساب. لا يُسمح بأي استعمال دون موافقة كتابية."] },
      { h: "8. القانون المطبّق", p: ["تخضع هذه الشروط للقانون الجزائري، وفي حالة النزاع تختص المحاكم الجزائرية. يمكن لـ DS EXPORT تعديل هذه الشروط، وتاريخ التحديث مذكور أسفل الصفحة."] },
    ],
  },
  en: {
    kicker: "Terms of use",
    title: "Terms of use",
    sub: "The rules for using the DS EXPORT platform and its content. By using the site, you accept them.",
    updated: UPDATED.en,
    sections: [
      { h: "1. Purpose", p: ["The DS EXPORT platform is published by DS EXPORT (Said Dellioua). It offers export guides, a library of legal texts, a news bulletin, tools, an AI assistant and a business network."] },
      { h: "2. Ownership of content", p: [
        "Texts, guides, summaries, bulletins, tools, logos, images, the site design and the member directory belong to DS EXPORT or are used with permission. They are protected in particular by Ordinance 03-05 of 19 July 2003 on copyright and related rights.",
        "Official texts published in the Official Journal remain public; only our summaries, classification and presentation are protected.",
      ] },
      { h: "3. Not allowed without written permission", p: [
        "Copying, reproducing or republishing all or part of the content or the directory on another site, app or document.",
        "Using bots, scripts or automated programs to collect data from the platform (scraping, bulk extraction).",
        "Using members’ contact details for prospecting, advertising or resale.",
        "Commercially exploiting the platform’s services or content.",
        "Attempting to access restricted parts of the site, the database or the admin area.",
      ] },
      { h: "4. Penalties", p: [
        "Fraudulent access to the system, inserting, altering or deleting data, and using data obtained in this way are punishable under Articles 394 bis and following of the Algerian Penal Code.",
        "DS EXPORT may block access, remove an account or registration and take legal action if these terms are breached.",
      ] },
      { h: "5. Members and directory", p: [
        "A company appears in the directory only after registering voluntarily and being approved by DS EXPORT. Only the company name, sector, country and products are shown publicly; phone numbers and emails are never published.",
        "Each member agrees to provide accurate information and may ask at any time for their listing to be changed or removed.",
      ] },
      { h: "6. For guidance only", p: ["Guides, summaries, tools and AI assistant answers are for guidance only. They do not replace the official text or advice from a lawyer, customs broker or your bank. DS EXPORT never receives payment for your goods."] },
      { h: "7. Asking for permission", p: ["To reuse content or propose a partnership, contact DS EXPORT through the Contact page or WhatsApp. No reuse is allowed without written agreement."] },
      { h: "8. Governing law", p: ["These terms are governed by Algerian law. Any dispute falls under the competent Algerian courts. DS EXPORT may update these terms; the update date is shown at the bottom of the page."] },
    ],
  },
};

export const PRIVACY: Record<Lang, LegalPage> = {
  fr: {
    kicker: "Données personnelles",
    title: "Politique de confidentialité",
    sub: "Quelles données nous recueillons, pourquoi, et comment vous gardez le contrôle, conformément à la loi n° 18-07 du 10 juin 2018.",
    updated: UPDATED.fr,
    sections: [
      { h: "1. Responsable du traitement", p: ["DS EXPORT (Said Dellioua). Contact : page Contact ou WhatsApp du site."] },
      { h: "2. Données recueillies", p: [
        "Uniquement ce que vous saisissez dans nos formulaires : nom, entreprise, téléphone, e-mail, pays, secteur, produits, projet d’investissement, demande de rendez-vous, réponses au test d’export et questions posées à l’assistant IA.",
        "Le site garde votre choix de langue dans votre navigateur. Il n’utilise pas de cookies publicitaires.",
      ] },
      { h: "3. Votre consentement", p: ["Vos données ne sont traitées qu’avec votre consentement exprès, donné en cochant la case prévue avant l’envoi d’un formulaire (article 7 de la loi n° 18-07)."] },
      { h: "4. Pourquoi nous les utilisons", p: ["Répondre à votre demande, organiser un rendez-vous, vous mettre en relation avec des acheteurs ou partenaires si vous l’avez demandé, et vous informer des opportunités export."] },
      { h: "5. Qui peut les voir", p: [
        "Seule l’équipe DS EXPORT. Vos données ne sont jamais vendues ni louées.",
        "Dans l’annuaire public, seuls le nom de l’entreprise, le secteur, le pays et les produits apparaissent, après votre accord. Votre téléphone et votre e-mail ne sont jamais publiés.",
      ] },
      { h: "6. Hébergement", p: ["Le site est hébergé par Vercel et les données sont stockées chez Supabase, des prestataires techniques dont les serveurs peuvent se trouver hors d’Algérie."] },
      { h: "7. Vos droits", p: [
        "Vous pouvez à tout moment demander : l’information sur le traitement (article 32), l’accès à vos données (article 34), leur rectification ou mise à jour gratuite (article 35), et vous opposer à leur traitement pour des motifs légitimes (article 36) de la loi n° 18-07.",
        "Pour exercer ces droits, contactez-nous par la page Contact ou sur WhatsApp. Vous pouvez aussi saisir l’Autorité nationale de protection des données à caractère personnel (ANPDP).",
      ] },
      { h: "8. Sécurité", p: ["L’accès à la base de données est limité : le public peut seulement envoyer un formulaire, et seuls les administrateurs de DS EXPORT peuvent consulter les demandes."] },
    ],
  },
  ar: {
    kicker: "المعطيات الشخصية",
    title: "سياسة الخصوصية",
    sub: "ما هي المعطيات التي نجمعها، ولماذا، وكيف تبقى متحكّمًا فيها، طبقًا للقانون رقم 18-07 المؤرخ في 10 يونيو 2018.",
    updated: UPDATED.ar,
    sections: [
      { h: "1. المسؤول عن المعالجة", p: ["DS EXPORT (دليوة السعيد). الاتصال: صفحة الاتصال أو واتساب الموقع."] },
      { h: "2. المعطيات المجمّعة", p: [
        "فقط ما تكتبه في استماراتنا: الاسم، المؤسسة، الهاتف، البريد الإلكتروني، البلد، القطاع، المنتجات، مشروع الاستثمار، طلب الموعد، أجوبة اختبار الجاهزية للتصدير، والأسئلة الموجّهة للمساعد الذكي.",
        "يحتفظ الموقع باختيار اللغة في متصفحك فقط، ولا يستعمل ملفات تعريف إشهارية.",
      ] },
      { h: "3. موافقتك", p: ["لا تُعالج معطياتك إلا بموافقتك الصريحة، التي تعطيها بوضع علامة في الخانة المخصّصة قبل إرسال الاستمارة (المادة 7 من القانون رقم 18-07)."] },
      { h: "4. لماذا نستعملها", p: ["للرد على طلبك، وتنظيم موعد، وربطك بمشترين أو شركاء إذا طلبت ذلك، وإعلامك بفرص التصدير."] },
      { h: "5. من يمكنه الاطلاع عليها", p: [
        "فريق DS EXPORT فقط. لا تُباع معطياتك ولا تؤجَّر أبدًا.",
        "في الدليل العام، يظهر فقط اسم المؤسسة والقطاع والبلد والمنتجات بعد موافقتك. لا يُنشر هاتفك ولا بريدك الإلكتروني أبدًا.",
      ] },
      { h: "6. الاستضافة", p: ["الموقع مستضاف لدى Vercel والمعطيات مخزّنة لدى Supabase، وهما مزوّدان تقنيان قد تكون خوادمهما خارج الجزائر."] },
      { h: "7. حقوقك", p: [
        "يمكنك في أي وقت طلب: الإعلام بالمعالجة (المادة 32)، والاطلاع على معطياتك (المادة 34)، وتصحيحها أو تحيينها مجانًا (المادة 35)، والاعتراض على معالجتها لأسباب مشروعة (المادة 36) من القانون رقم 18-07.",
        "لممارسة هذه الحقوق، اتصل بنا عبر صفحة الاتصال أو واتساب. ويمكنك أيضًا اللجوء إلى السلطة الوطنية لحماية المعطيات ذات الطابع الشخصي.",
      ] },
      { h: "8. الأمان", p: ["الدخول إلى قاعدة البيانات محدود: الجمهور يمكنه فقط إرسال استمارة، والاطلاع على الطلبات محصور في مسيّري DS EXPORT."] },
    ],
  },
  en: {
    kicker: "Personal data",
    title: "Privacy policy",
    sub: "What data we collect, why, and how you stay in control, in line with Law 18-07 of 10 June 2018.",
    updated: UPDATED.en,
    sections: [
      { h: "1. Data controller", p: ["DS EXPORT (Said Dellioua). Contact: the site’s Contact page or WhatsApp."] },
      { h: "2. Data collected", p: [
        "Only what you enter in our forms: name, company, phone, email, country, sector, products, investment project, appointment request, export readiness answers and questions asked to the AI assistant.",
        "The site stores your language choice in your browser. It uses no advertising cookies.",
      ] },
      { h: "3. Your consent", p: ["Your data is processed only with your express consent, given by ticking the box before sending a form (Article 7 of Law 18-07)."] },
      { h: "4. Why we use it", p: ["To answer your request, arrange an appointment, introduce you to buyers or partners if you asked for it, and keep you informed of export opportunities."] },
      { h: "5. Who can see it", p: [
        "Only the DS EXPORT team. Your data is never sold or rented.",
        "In the public directory, only the company name, sector, country and products appear, with your agreement. Your phone number and email are never published.",
      ] },
      { h: "6. Hosting", p: ["The site is hosted by Vercel and data is stored with Supabase, technical providers whose servers may be outside Algeria."] },
      { h: "7. Your rights", p: [
        "You may at any time ask for: information about the processing (Article 32), access to your data (Article 34), free correction or update (Article 35), and object to processing on legitimate grounds (Article 36) of Law 18-07.",
        "To use these rights, contact us through the Contact page or WhatsApp. You may also refer the matter to Algeria’s national personal data protection authority (ANPDP).",
      ] },
      { h: "8. Security", p: ["Database access is restricted: the public can only send a form, and only DS EXPORT administrators can view requests."] },
    ],
  },
};

export const LEGAL_NOTICE: Record<Lang, LegalPage> = {
  fr: {
    kicker: "Informations légales",
    title: "Mentions légales",
    sub: "Qui publie ce site et qui l’héberge.",
    updated: UPDATED.fr,
    sections: [
      { h: "Éditeur", p: ["DS EXPORT — Said Dellioua, exportateur. Responsable de la publication : Said Dellioua."] },
      { h: "Contact", p: ["Par la page Contact, par WhatsApp ou par téléphone (numéro affiché sur le site)."] },
      { h: "Hébergement", p: ["Site hébergé par Vercel Inc. (États-Unis). Base de données hébergée par Supabase."] },
      { h: "Textes de référence", p: ["Ordonnance n° 03-05 du 19 juillet 2003 relative aux droits d’auteur et aux droits voisins ; loi n° 18-07 du 10 juin 2018 relative à la protection des personnes physiques dans le traitement des données à caractère personnel ; Code pénal, articles 394 bis et suivants ; loi n° 09-04 du 5 août 2009 relative à la prévention et à la lutte contre les infractions liées aux technologies de l’information et de la communication."] },
    ],
  },
  ar: {
    kicker: "معلومات قانونية",
    title: "الإشعارات القانونية",
    sub: "من ينشر هذا الموقع ومن يستضيفه.",
    updated: UPDATED.ar,
    sections: [
      { h: "الناشر", p: ["DS EXPORT — دليوة السعيد، مصدّر. المسؤول عن النشر: دليوة السعيد."] },
      { h: "الاتصال", p: ["عبر صفحة الاتصال أو واتساب أو الهاتف (الرقم مذكور في الموقع)."] },
      { h: "الاستضافة", p: ["الموقع مستضاف لدى Vercel Inc. (الولايات المتحدة). قاعدة البيانات مستضافة لدى Supabase."] },
      { h: "النصوص المرجعية", p: ["الأمر رقم 03-05 المؤرخ في 19 يوليو 2003 المتعلق بحقوق المؤلف والحقوق المجاورة؛ القانون رقم 18-07 المؤرخ في 10 يونيو 2018 المتعلق بحماية الأشخاص الطبيعيين في مجال معالجة المعطيات ذات الطابع الشخصي؛ قانون العقوبات، المواد 394 مكرر وما يليها؛ القانون رقم 09-04 المؤرخ في 5 غشت 2009 المتضمن القواعد الخاصة للوقاية من الجرائم المتصلة بتكنولوجيات الإعلام والاتصال ومكافحتها."] },
    ],
  },
  en: {
    kicker: "Legal information",
    title: "Legal notice",
    sub: "Who publishes this site and who hosts it.",
    updated: UPDATED.en,
    sections: [
      { h: "Publisher", p: ["DS EXPORT — Said Dellioua, exporter. Publication director: Said Dellioua."] },
      { h: "Contact", p: ["Through the Contact page, WhatsApp or phone (number shown on the site)."] },
      { h: "Hosting", p: ["Site hosted by Vercel Inc. (United States). Database hosted by Supabase."] },
      { h: "Reference texts", p: ["Ordinance 03-05 of 19 July 2003 on copyright and related rights; Law 18-07 of 10 June 2018 on the protection of individuals in the processing of personal data; Penal Code, Articles 394 bis and following; Law 09-04 of 5 August 2009 on preventing and combating offences related to information and communication technologies."] },
    ],
  },
};

export const CONSENT: Record<Lang, { text: string; link: string }> = {
  fr: { text: "J’accepte que DS EXPORT traite mes données pour répondre à ma demande, selon la", link: "politique de confidentialité" },
  ar: { text: "أوافق على أن تعالج DS EXPORT معطياتي للرد على طلبي، حسب", link: "سياسة الخصوصية" },
  en: { text: "I agree that DS EXPORT may process my data to answer my request, under the", link: "privacy policy" },
};

export const FOOTER_LEGAL: Record<Lang, { terms: string; privacy: string; notice: string }> = {
  fr: { terms: "Conditions d’utilisation", privacy: "Confidentialité", notice: "Mentions légales" },
  ar: { terms: "شروط الاستعمال", privacy: "الخصوصية", notice: "الإشعارات القانونية" },
  en: { terms: "Terms of use", privacy: "Privacy", notice: "Legal notice" },
};
