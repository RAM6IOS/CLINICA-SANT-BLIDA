import { Language } from '../types';

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  fr: {
    top_emergency:
      'Urgences médicales 24h/24 (selon annuaires publics) — Contact téléphonique direct uniquement :',
    top_emergency_booking:
      "Urgences médicales 24h/24 — Ne pas utiliser ce formulaire en cas d'urgence. Appelez directement :",
    top_emergency_link: 'Voir les accès & numéros',
    top_emergency_contacts: "Contacts d'urgence",
    brand_sub: 'Centre de diagnostic médical',
    nav_home: 'Accueil',
    nav_about: 'À propos',
    nav_specialties: 'Spécialités',
    nav_team: 'Équipe médicale',
    nav_contact: 'Contact',
    nav_cta: 'Prendre rendez-vous',
    nav_back: 'Retour',

    hero_badge: 'Bab Dzair, Blida — Algérie',
    hero_title: 'Votre santé mérite une prise en charge attentive.',
    hero_subtitle: 'Un centre de diagnostic et de soins pluridisciplinaires à Blida.',
    hero_cta_primary: 'Prendre rendez-vous',
    hero_cta_secondary: 'Découvrir nos spécialités',
    hero_note:
      'Les demandes de rendez-vous en ligne sont soumises à la validation du secrétariat médical.',

    spec_heading: 'Accès rapide aux spécialités vérifiées',
    spec_sub:
      "Consultations médicales, imagerie diagnostique et biologie médicale réunies au sein d'un même établissement.",
    spec_all: 'Voir toutes les fiches',

    diag_heading: 'Pôles diagnostiques principaux',
    diag_sub:
      'Des examens réalisés sur orientation médicale. Les descriptions détaillées et modalités pratiques sont en cours de validation par la clinique.',
    diag_card_1_cat: 'Imagerie médicale',
    diag_card_1_title: 'Scanner (TDM), Radiologie & Médecine nucléaire',
    diag_card_1_desc:
      'Regroupe le Scanner (TDM), la radiologie conventionnelle, la scintigraphie et la médecine nucléaire. [Description à valider par la clinique]',
    diag_card_2_cat: 'Explorations',
    diag_card_2_title: 'Échographie et Doppler',
    diag_card_2_desc:
      'Examens échographiques et explorations Doppler vasculaires sur rendez-vous. [Protocole et créneaux à confirmer par la clinique]',
    diag_card_3_cat: 'Biologie',
    diag_card_3_title: 'Analyses médicales',
    diag_card_3_desc:
      'Prélèvements et analyses biologiques au sein du centre. [Horaires de prélèvement à jeun à confirmer par la clinique]',
    request_appointment: 'Demander un rendez-vous',
    request_rdv_short: 'Demander un RDV',

    team_badge: '10 praticiens répertoriés — Profils à confirmer',
    team_heading: 'Équipe médicale pluridisciplinaire',
    team_sub:
      'Le centre répertorie 10 membres dans son équipe médicale. Les noms et plannings ci-dessous sont des emplacements réservés en attente de validation.',
    team_see_all: 'Voir les 10 profils',
    team_schedule_pending:
      'Planning de consultation : à confirmer par la direction médicale.',
    team_on_request: 'Sur demande de RDV',

    emergency_label: 'Urgences médicales — Service 24h/24 (selon annuaires publics)',
    emergency_title:
      "En cas d'urgence médicale, n'utilisez pas le formulaire de rendez-vous en ligne.",
    emergency_desc:
      "Contactez directement le standard d'urgence par téléphone ou présentez-vous à l'accueil : Cité des Frères Hadji, N°4, Bab Dzair, Blida.",
    emergency_call_suffix: '[Urgences]',

    location_title: 'Nous trouver à Blida',
    location_desc:
      'Clinica Santé Blida est située au cœur de Bab Dzair. Les coordonnées téléphoniques exactes et les horaires détaillés par spécialité sont en cours de confirmation.',
    verified_address_label: 'Adresse vérifiée',
    reception_phone_label: 'Téléphone accueil (modifiable)',
    phone_confirm_note: '[Numéro à confirmer]',
    access_map_hours_cta: 'Accès, carte et horaires',

    footer_desc:
      'Centre privé de diagnostic médical et de soins pluridisciplinaires. Cité des Frères Hadji, N°4, Bab Dzair, Blida, Algérie.',
    footer_disclaimer:
      'Les numéros de téléphone, noms des praticiens et horaires détaillés sont affichés à titre de maquette en attente de confirmation par la clinique.',
    footer_nav: 'Navigation',
    footer_contact_admin: 'Contact & Administration',
    footer_fb: 'Page Facebook officielle',
    footer_admin: 'Concept Espace Administration',
    footer_copy: '© Clinica Santé Blida — Prototype de conception',
    footer_langs: 'Français (défaut) / العربية (RTL)',

    about_eyebrow: 'Institution médicale privée — Blida',
    about_title: 'À propos de Clinica Santé Blida',
    about_lead:
      "Un établissement privé dédié au diagnostic médical, à l'imagerie, aux analyses biologiques et aux consultations spécialisées à Bab Dzair, Blida.",
    about_mission_title:
      'Une approche pluridisciplinaire centrée sur la clarté du parcours de soin',
    about_mission_p1:
      "Clinica Santé Blida réunit sur un même site des pôles d'imagerie médicale, de biologie et de consultations cliniques afin de faciliter la coordination des examens prescrits aux patients de Blida et de sa région.",
    about_mission_p2:
      "[Paragraphe institutionnel complémentaire à relire et approuver par la direction de la clinique — sans allégation non vérifiée sur l'ancienneté ou les certifications.]",
    about_note_title: "Note d'identification (à confirmer)",
    about_note_body_1:
      "L'établissement est identifié sous le nom principal ",
    about_note_body_2:
      ". Certains annuaires médicaux mentionnent également l'appellation ",
    about_note_alt_name: 'Centre de Diagnostic Médical Les Orangers',
    about_note_body_3:
      ' ; cette mention secondaire reste soumise à confirmation officielle de la direction avant publication définitive.',
    about_milestones: "Repères de l'établissement",
    about_status_label: 'Statut',
    about_status_val: 'Centre privé de diagnostic médical',
    about_loc_label: 'Localisation',
    about_team_label: 'Équipe répertoriée',
    about_team_val: '10 membres (noms à confirmer)',
    about_emerg_label: 'Urgences médicales',
    about_emerg_val: '24h/24 (selon annuaires publics)',
    about_pillars_title: 'Organisation des pôles vérifiés',
    about_pillar_1: 'Imagerie & Médecine nucléaire',
    about_pillar_2: 'Biologie médicale',
    about_pillar_2_note:
      '[Modalités de prélèvement et de remise des résultats à confirmer par la clinique.]',
    about_pillar_3: 'Consultations & Urgences',

    spec_page_count: '12 services vérifiés',
    spec_page_title: 'Spécialités médicales & diagnostic',
    spec_page_lead:
      "Chaque fiche présente un service vérifié de Clinica Santé Blida. Les descriptions détaillées sont des emplacements réservés à relire et approuver par l'équipe médicale.",
    spec_filter_all: 'Tous les services',
    spec_filter_imaging: 'Imagerie & Diagnostic',
    spec_filter_biology: 'Biologie',
    spec_filter_consult: 'Consultations',
    spec_filter_emergency: 'Urgences',
    spec_direct_contact_only: 'Contact direct uniquement',

    team_page_badge: '10 membres répertoriés — Fiches modifiables avant mise en ligne',
    team_page_title: 'Équipe médicale',
    team_page_lead:
      "Les noms complets et horaires de consultation des 10 praticiens du centre doivent être confirmés par la direction médicale. Aucun nom fictif n'est affiché.",
    team_filter_label: 'Filtrer par spécialité :',
    team_filter_all: 'Toutes les spécialités (10)',
    team_editable_tag: 'Profil modifiable',
    team_empty: 'Aucun praticien trouvé pour ce filtre.',

    book_title: 'Demande de rendez-vous',
    book_intro_1: 'Ce formulaire enregistre une ',
    book_intro_strong: 'demande de rendez-vous',
    book_intro_2:
      ' (et non une confirmation automatique). Le secrétariat médical vous contactera par téléphone pour confirmer le créneau.',
    book_prev: 'Précédent',
    book_next: 'Continuer',
    book_verify: 'Vérifier la demande',
    book_submit: 'Envoyer la demande',
    book_footer_note:
      "Aucune donnée médicale sensible n'est collectée sur ce formulaire public.",

    contact_title: 'Contact, horaires & accès',
    contact_lead:
      "Retrouvez l'adresse vérifiée du centre à Bab Dzair, Blida. Les numéros de téléphone et horaires par spécialité restent modifiables jusqu'à confirmation officielle.",
    contact_coords_title: 'Coordonnées du centre',
    contact_std_label: 'Standard & rendez-vous (à confirmer)',
    contact_copy_address: "Copier l'adresse",
    contact_copied: 'Adresse copiée',
    contact_hours_title: "Horaires d'ouverture",
    contact_hours_emerg: 'Urgences médicales',
    contact_hours_emerg_val: '24h/24 — 7j/7 (selon annuaires)',
    contact_hours_consult: 'Consultations & Imagerie',
    contact_hours_consult_val: 'Horaires par spécialité à confirmer',
    contact_map_title: 'Plan d’accès interactif — Bab Dzair, Blida',
    contact_map_sub: 'Cité des Frères Hadji, N°4, Bab Dzair, Blida',
    contact_form_title: 'Envoyer un message au secrétariat',
    contact_form_note:
      "Pour une demande de rendez-vous, utilisez plutôt la page dédiée. Ne transmettez pas d'informations médicales sensibles ici.",
    contact_fullname: 'Nom complet *',
    contact_phone: 'Téléphone *',
    contact_subject: 'Objet',
    contact_message: 'Message *',
    contact_send: 'Envoyer le message',
    contact_success:
      'Votre message a été enregistré (démonstration). Le secrétariat vous répondra dès que possible.',
  },
  ar: {
    top_emergency:
      'الاستعجالات الطبية 24/24 (حسب الأدلة العمومية) — الاتصال الهاتفي المباشر فقط:',
    top_emergency_booking:
      'الاستعجالات الطبية 24/24 — لا تستعمل هذا النموذج في حالة الطوارئ. اتصل مباشرة على:',
    top_emergency_link: 'عرض العنوان والأرقام',
    top_emergency_contacts: 'أرقام الاستعجالات',
    brand_sub: 'مركز التشخيص الطبي والعلاج',
    nav_home: 'الرئيسية',
    nav_about: 'من نحن',
    nav_specialties: 'التخصصات',
    nav_team: 'الفريق الطبي',
    nav_contact: 'اتصل بنا',
    nav_cta: 'طلب موعد',
    nav_back: 'رجوع',

    hero_badge: 'باب الجزائر، البليدة — الجزائر',
    hero_title: 'صحتكم تستحق رعاية طبية دقيقة ومهتمة.',
    hero_subtitle: 'مركز متعدد التخصصات للتشخيص الطبي والعلاج في البليدة.',
    hero_cta_primary: 'طلب موعد',
    hero_cta_secondary: 'اكتشاف التخصصات',
    hero_note: 'طلبات المواعيد عبر الإنترنت تخضع لتأكيد الأمانة الطبية للمركز.',

    spec_heading: 'وصول سريع إلى التخصصات المعتمدة',
    spec_sub: 'فحوصات طبية، أشعة تشخيصية، وتحاليل طبية في مؤسسة واحدة.',
    spec_all: 'عرض جميع التخصصات',

    diag_heading: 'أقطاب التشخيص الرئيسية',
    diag_sub:
      'فحوصات تُجرى بتوجيه طبي. الأوصاف التفصيلية قيد المراجعة من طرف إدارة المركز.',
    diag_card_1_cat: 'التصوير الطبي',
    diag_card_1_title: 'السكانير (TDM)، الأشعة والطب النووي',
    diag_card_1_desc:
      'يشمل السكانير (TDM)، الأشعة التقليدية، التصوير الومضاني والطب النووي. [الوصف قيد التأكيد من طرف العيادة]',
    diag_card_2_cat: 'الفحوصات الوظيفية',
    diag_card_2_title: 'الإيكوغرافيا والدوبلر',
    diag_card_2_desc:
      'فحوصات الإيكوغرافيا والدوبلر للأوعية الدموية بموعد مسبق. [البروتوكول والمواقيت قيد التأكيد]',
    diag_card_3_cat: 'البيولوجيا الطبية',
    diag_card_3_title: 'التحاليل الطبية',
    diag_card_3_desc:
      'سحب العينات والتحاليل المخبرية داخل المركز. [مواقيت التحاليل على الريق قيد التأكيد]',
    request_appointment: 'طلب موعد',
    request_rdv_short: 'طلب موعد',

    team_badge: '10 ممارسين مسجلين — ملفات قيد التأكيد',
    team_heading: 'الفريق الطبي متعدد التخصصات',
    team_sub:
      'يضم المركز 10 أعضاء في فريقه الطبي. الأسماء والجداول الزمنية أدناه نماذج قابلة للتعديل في انتظار التأكيد.',
    team_see_all: 'عرض الملفات العشرة',
    team_schedule_pending: 'جدول الاستشارات: قيد التأكيد من الإدارة الطبية.',
    team_on_request: 'بموعد مسبق',

    emergency_label: 'الاستعجالات الطبية — مصلحة 24/24 (حسب الأدلة العمومية)',
    emergency_title:
      'في حالة الطوارئ الطبية، لا تستخدموا استمارة طلب الموعد عبر الإنترنت.',
    emergency_desc:
      'اتصلوا مباشرة بمصلحة الاستعجالات عبر الهاتف أو توجهوا إلى الاستقبال: حي الإخوة حاجي، رقم 4، باب الجزائر، البليدة.',
    emergency_call_suffix: '[استعجالات]',

    location_title: 'موقعنا في البليدة',
    location_desc:
      'تقع كلينيكا سانتي البليدة في قلب باب الجزائر. أرقام الهاتف الدقيقة ومواقيت كل تخصص قيد التأكيد الرسمي.',
    verified_address_label: 'العنوان الموثق',
    reception_phone_label: 'هاتف الاستقبال (قابل للتعديل)',
    phone_confirm_note: '[رقم قيد التأكيد]',
    access_map_hours_cta: 'الوصول، الخريطة والمواقيت',

    footer_desc:
      'مركز خاص للتشخيص الطبي والرعاية متعددة التخصصات. حي الإخوة حاجي، رقم 4، باب الجزائر، البليدة، الجزائر.',
    footer_disclaimer:
      'أرقام الهاتف وأسماء الممارسين والمواقيت التفصيلية معروضة كنموذج أولي في انتظار تأكيد العيادة.',
    footer_nav: 'التصفح',
    footer_contact_admin: 'الاتصال والإدارة',
    footer_fb: 'صفحة فيسبوك الرسمية',
    footer_admin: 'نموذج فضاء الإدارة',
    footer_copy: '© كلينيكا سانتي البليدة — نموذج تصميمي',
    footer_langs: 'Français (défaut) / العربية (RTL)',

    about_eyebrow: 'مؤسسة طبية خاصة — البليدة',
    about_title: 'حول كلينيكا سانتي البليدة',
    about_lead:
      'مؤسسة خاصة مخصصة للتشخيص الطبي، التصوير بالأشعة، التحاليل الطبية والاستشارات المتخصصة في باب الجزائر، البليدة.',
    about_mission_title: 'مقاربة متعددة التخصصات تركز على وضوح مسار الرعاية',
    about_mission_p1:
      'تجمع كلينيكا سانتي البليدة في موقع واحد أقطاب التصوير الطبي والبيولوجيا والاستشارات السريرية لتسهيل تنسيق الفحوصات الموصوفة لمرضى البليدة والمناطق المجاورة.',
    about_mission_p2:
      '[فقرة مؤسساتية تكميلية للمراجعة والمصادقة من طرف إدارة العيادة — دون أي ادعاءات غير موثقة حول الأقدمية أو الشهادات.]',
    about_note_title: 'ملاحظة تعريفية (قيد التأكيد)',
    about_note_body_1: 'المؤسسة معروفة بالاسم الرئيسي ',
    about_note_body_2: '. تذكر بعض الأدلة الطبية أيضاً تسمية ',
    about_note_alt_name: 'مركز التشخيص الطبي ليز أورونجي (Les Orangers)',
    about_note_body_3:
      '؛ وتبقى هذه التسمية الثانوية خاضعة للتأكيد الرسمي من الإدارة قبل النشر النهائي.',
    about_milestones: 'معالم المؤسسة',
    about_status_label: 'الصفة',
    about_status_val: 'مركز خاص للتشخيص الطبي',
    about_loc_label: 'الموقع',
    about_team_label: 'الفريق المسجل',
    about_team_val: '10 أعضاء (أسماء قيد التأكيد)',
    about_emerg_label: 'الاستعجالات الطبية',
    about_emerg_val: '24/24 (حسب الأدلة العمومية)',
    about_pillars_title: 'تنظيم الأقطاب المعتمدة',
    about_pillar_1: 'التصوير والطب النووي',
    about_pillar_2: 'البيولوجيا الطبية',
    about_pillar_2_note:
      '[إجراءات سحب العينات وتسليم النتائج قيد التأكيد من طرف العيادة.]',
    about_pillar_3: 'الاستشارات والاستعجالات',

    spec_page_count: '12 مصلحة معتمدة',
    spec_page_title: 'التخصصات الطبية والتشخيص',
    spec_page_lead:
      'تقدم كل بطاقة مصلحة معتمدة في كلينيكا سانتي البليدة. الأوصاف التفصيلية نماذج قيد المراجعة والاعتماد من الفريق الطبي.',
    spec_filter_all: 'جميع المصالح',
    spec_filter_imaging: 'التصوير والتشخيص',
    spec_filter_biology: 'التحاليل الطبية',
    spec_filter_consult: 'الاستشارات',
    spec_filter_emergency: 'الاستعجالات',
    spec_direct_contact_only: 'اتصال هاتفي مباشر فقط',

    team_page_badge: '10 أعضاء مسجلين — بطاقات قابلة للتعديل قبل النشر',
    team_page_title: 'الفريق الطبي',
    team_page_lead:
      'يجب تأكيد الأسماء الكاملة ومواقيت الاستشارة للممارسين العشرة من طرف الإدارة الطبية. لا يتم عرض أي اسم وهمي.',
    team_filter_label: 'التصفية حسب التخصص:',
    team_filter_all: 'جميع التخصصات (10)',
    team_editable_tag: 'ملف قابل للتعديل',
    team_empty: 'لم يتم العثور على ممارسين لهذا التخصص.',

    book_title: 'طلب موعد',
    book_intro_1: 'تسجل هذه الاستمارة ',
    book_intro_strong: 'طلب موعد',
    book_intro_2:
      ' (وليس تأكيداً تلقائياً). ستتصل بكم الأمانة الطبية هاتفياً لتأكيد الموعد.',
    book_prev: 'السابق',
    book_next: 'متابعة',
    book_verify: 'مراجعة الطلب',
    book_submit: 'إرسال الطلب',
    book_footer_note: 'لا يتم جمع أي معطيات طبية حساسة عبر هذه الاستمارة العمومية.',

    contact_title: 'الاتصال، المواقيت والوصول',
    contact_lead:
      'اعثروا على العنوان الموثق للمركز في باب الجزائر، البليدة. تبقى أرقام الهاتف والمواقيت قابلة للتعديل إلى غاية التأكيد الرسمي.',
    contact_coords_title: 'بيانات الاتصال بالمركز',
    contact_std_label: 'الاستقبال والمواعيد (قيد التأكيد)',
    contact_copy_address: 'نسخ العنوان',
    contact_copied: 'تم نسخ العنوان',
    contact_hours_title: 'أوقات العمل',
    contact_hours_emerg: 'الاستعجالات الطبية',
    contact_hours_emerg_val: '24/24 — 7/7 (حسب الأدلة)',
    contact_hours_consult: 'الاستشارات والتصوير',
    contact_hours_consult_val: 'المواقيت حسب التخصص قيد التأكيد',
    contact_map_title: 'خريطة الوصول التفاعلية — باب الجزائر، البليدة',
    contact_map_sub: 'حي الإخوة حاجي، رقم 4، باب الجزائر، البليدة',
    contact_form_title: 'إرسال رسالة إلى الأمانة الطبية',
    contact_form_note:
      'لطلب موعد، يرجى استخدام الصفحة المخصصة. لا ترسلوا أي معلومات طبية حساسة هنا.',
    contact_fullname: 'الاسم الكامل *',
    contact_phone: 'رقم الهاتف *',
    contact_subject: 'الموضوع',
    contact_message: 'الرسالة *',
    contact_send: 'إرسال الرسالة',
    contact_success:
      'تم تسجيل رسالتكم (نموذج تجريبي). سترد عليكم الأمانة الطبية في أقرب وقت ممكن.',
  },
};
