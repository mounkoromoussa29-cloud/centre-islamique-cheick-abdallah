
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MENU MOBILE
    // =====================================
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");

            const ouvert = navLinks.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", ouvert);
            menuToggle.textContent = ouvert ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(function (lien) {
            lien.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }

    // =====================================
    // 2. TRADUCTIONS FRANÇAIS / ARABE / ANGLAIS
    // =====================================
    const traductions = {

        fr: {
            nav: ["Accueil", "À propos", "Nos formations", "Nos niveaux", "Enseignants", "Galerie", "Inscription", "Contact"],
            topbar: ["📍 Kati - Bamako, Mali", "📞 Contactez-nous", "✉️ Centre de Formation Islamique", "Apprendre • Comprendre • Transmettre"],
            whatsapp: "Besoin d'informations ? Contactez-nous !",
            menu: "Ouvrir le menu",
            heroTitle: "Bienvenue dans notre centre",
            heroText: "Apprendre le Saint Coran et les sciences islamiques dans un cadre de savoir, de discipline et de spiritualité.",
            heroButtons: ["S'inscrire maintenant", "Découvrir nos formations"],
            sectionTitles: [
                ["Nos domaines de formation", "Un enseignement islamique de qualité"],
                ["À propos de notre centre", "Un espace consacré au savoir et à l'éducation islamique"],
                ["Nos niveaux de formation", "Un parcours pédagogique progressif"],
                ["Nos enseignants", "Une équipe engagée dans la transmission du savoir"],
                ["Notre galerie", "Découvrez les activités de notre centre"],
                ["Inscription en ligne", "Rejoignez notre centre de formation islamique"]
            ],
            domains: [
                ["Saint Coran", "Lecture, mémorisation et compréhension du Coran."],
                ["Tajwid", "Apprentissage des règles de récitation du Saint Coran."],
                ["Sciences islamiques", "Étude des connaissances fondamentales de l'Islam."],
                ["Langue arabe", "Apprentissage de la lecture, de l'écriture et de la compréhension."]
            ],
            aboutTitle: "Qui sommes-nous ?",
            aboutParagraphs: [
                "Le Centre de Formation Islamique Cheick Abdallah Matrourd est un établissement consacré à l'enseignement du Saint Coran et des sciences islamiques.",
                "Notre ambition est de transmettre les connaissances religieuses et de promouvoir une éducation fondée sur le savoir, la discipline et les bonnes valeurs."
            ],
            aboutButton: "En savoir plus",
            levels: ["Niveau 1", "Niveau 2", "Niveau 3", "Niveau 4", "Niveau 5", "Niveau 6"],
            teacherPlaceholder: "Présentation de nos enseignants prochainement.",
            teacherLabels: ["Fonction", "Matières enseignées"],
            teacherRole: "Directeur du centre",
            subjects: ["Saint Coran", "Tajwid", "Langue arabe"],
            teacherFooter: "Centre de Formation Islamique Cheick Abdallah Matrourd",
            galleryPlaceholder: "Nos photos et vidéos seront présentées ici.",
            form: {
                labels: ["Nom et prénom *", "Date de naissance *", "Sexe *", "Téléphone *", "Adresse *", "Niveau souhaité *", "Formation choisie *"],
                placeholders: ["Votre nom complet", "Votre numéro de téléphone", "Votre quartier ou ville"],
                choose: "Choisir",
                chooseLevel: "Choisir un niveau",
                chooseCourse: "Choisir une formation",
                sex: ["Masculin", "Féminin"],
                courses: ["Saint Coran", "Tajwid", "Langue arabe", "Sciences islamiques"],
                submit: "Envoyer mon inscription sur WhatsApp",
                note: "Vos informations seront transmises au centre via WhatsApp."
            },
            contactTitle: "Contactez-nous",
            contactText: "Nous sommes à votre écoute pour toute information ou inscription.",
            contactCards: ["📞 Téléphones", "💬 WhatsApp", "📍 Nos adresses"]
        },

        ar: {
            nav: ["الرئيسية", "من نحن", "التكوينات", "المستويات", "المعلمون", "معرض الصور", "التسجيل", "اتصل بنا"],
            topbar: ["📍 كاتي - باماكو، مالي", "📞 اتصلوا بنا", "✉️ مركز التكوين الإسلامي", "تعلّم • افهم • انقل المعرفة"],
            whatsapp: "هل تحتاج إلى معلومات؟ اتصل بنا!",
            menu: "فتح القائمة",
            heroTitle: "مرحبًا بكم في مركزنا",
            heroText: "تعلّم القرآن الكريم والعلوم الإسلامية في بيئة قائمة على العلم والانضباط والروحانية.",
            heroButtons: ["سجّل الآن", "اكتشف تكويناتنا"],
            sectionTitles: [
                ["مجالات التكوين لدينا", "تعليم إسلامي ذو جودة"],
                ["نبذة عن مركزنا", "فضاء مخصص للعلم والتربية الإسلامية"],
                ["مستويات التكوين لدينا", "مسار تعليمي تدريجي"],
                ["معلمونا", "فريق ملتزم بنشر العلم"],
                ["معرض الصور", "اكتشف أنشطة مركزنا"],
                ["التسجيل عبر الإنترنت", "انضم إلى مركزنا للتكوين الإسلامي"]
            ],
            domains: [
                ["القرآن الكريم", "قراءة القرآن وحفظه وفهم معانيه."],
                ["التجويد", "تعلّم أحكام تلاوة القرآن الكريم."],
                ["العلوم الإسلامية", "دراسة المعارف الأساسية للإسلام."],
                ["اللغة العربية", "تعلّم القراءة والكتابة والفهم."]
            ],
            aboutTitle: "من نحن؟",
            aboutParagraphs: [
                "مركز التكوين الإسلامي الشيخ عبد الله مطرود مؤسسة مخصصة لتعليم القرآن الكريم والعلوم الإسلامية.",
                "نطمح إلى نقل المعارف الدينية وتعزيز تربية قائمة على العلم والانضباط والقيم الحسنة."
            ],
            aboutButton: "اعرف المزيد",
            levels: ["المستوى الأول", "المستوى الثاني", "المستوى الثالث", "المستوى الرابع", "المستوى الخامس", "المستوى السادس"],
            teacherPlaceholder: "سيتم تقديم معلمينا قريبًا.",
            teacherLabels: ["الوظيفة", "المواد المُدَرَّسَة"],
            teacherRole: "مدير المركز",
            subjects: ["القرآن الكريم", "التجويد", "اللغة العربية"],
            teacherFooter: "مركز التكوين الإسلامي الشيخ عبد الله مطرود",
            galleryPlaceholder: "ستُعرض صورنا ومقاطع الفيديو هنا.",
            form: {
                labels: ["الاسم الكامل *", "تاريخ الميلاد *", "الجنس *", "رقم الهاتف *", "العنوان *", "المستوى المطلوب *", "التكوين المختار *"],
                placeholders: ["اكتب اسمك الكامل", "رقم هاتفك", "الحي أو المدينة"],
                choose: "اختر",
                chooseLevel: "اختر المستوى",
                chooseCourse: "اختر التكوين",
                sex: ["ذكر", "أنثى"],
                courses: ["القرآن الكريم", "التجويد", "اللغة العربية", "العلوم الإسلامية"],
                submit: "إرسال التسجيل عبر واتساب",
                note: "سيتم إرسال معلوماتك إلى المركز عبر واتساب."
            },
            contactTitle: "اتصل بنا",
            contactText: "نحن في خدمتكم لتقديم المعلومات أو التسجيل.",
            contactCards: ["📞 الهواتف", "💬 واتساب", "📍 عناويننا"]
        },

        en: {
            nav: ["Home", "About us", "Our courses", "Our levels", "Teachers", "Gallery", "Registration", "Contact"],
            topbar: ["📍 Kati - Bamako, Mali", "📞 Contact us", "✉️ Islamic Training Centre", "Learn • Understand • Share"],
            whatsapp: "Need information? Contact us!",
            menu: "Open menu",
            heroTitle: "Welcome to our centre",
            heroText: "Learn the Holy Quran and Islamic sciences in an environment built on knowledge, discipline and spirituality.",
            heroButtons: ["Register now", "Discover our courses"],
            sectionTitles: [
                ["Our training areas", "Quality Islamic education"],
                ["About our centre", "A place dedicated to knowledge and Islamic education"],
                ["Our training levels", "A progressive learning pathway"],
                ["Our teachers", "A team committed to sharing knowledge"],
                ["Our gallery", "Discover our centre's activities"],
                ["Online registration", "Join our Islamic training centre"]
            ],
            domains: [
                ["Holy Quran", "Reading, memorisation and understanding of the Quran."],
                ["Tajwid", "Learning the rules of Holy Quran recitation."],
                ["Islamic sciences", "Study of the fundamental teachings of Islam."],
                ["Arabic language", "Learning reading, writing and comprehension."]
            ],
            aboutTitle: "Who are we?",
            aboutParagraphs: [
                "Cheick Abdallah Matrourd Islamic Training Centre is an institution dedicated to teaching the Holy Quran and Islamic sciences.",
                "Our ambition is to share religious knowledge and promote education based on learning, discipline and good values."
            ],
            aboutButton: "Learn more",
            levels: ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5", "Level 6"],
            teacherPlaceholder: "Our teachers will be introduced soon.",
            teacherLabels: ["Position", "Subjects taught"],
            teacherRole: "Centre Director",
            subjects: ["Holy Quran", "Tajwid", "Arabic language"],
            teacherFooter: "Cheick Abdallah Matrourd Islamic Training Centre",
            galleryPlaceholder: "Our photos and videos will be displayed here.",
            form: {
                labels: ["Full name *", "Date of birth *", "Gender *", "Phone number *", "Address *", "Desired level *", "Selected course *"],
                placeholders: ["Your full name", "Your phone number", "Your neighbourhood or city"],
                choose: "Choose",
                chooseLevel: "Choose a level",
                chooseCourse: "Choose a course",
                sex: ["Male", "Female"],
                courses: ["Holy Quran", "Tajwid", "Arabic language", "Islamic sciences"],
                submit: "Send my registration on WhatsApp",
                note: "Your information will be sent to the centre via WhatsApp."
            },
            contactTitle: "Contact us",
            contactText: "We are available to assist you with information or registration.",
            contactCards: ["📞 Phone numbers", "💬 WhatsApp", "📍 Our addresses"]
        }
    };

    // =====================================
    // 3. APPLIQUER LA LANGUE
    // =====================================
    function appliquerLangue(langue) {

        const t = traductions[langue];
        if (!t) return;

        document.documentElement.lang = langue;
        document.documentElement.dir = langue === "ar" ? "rtl" : "ltr";

        document.title = langue === "ar"
            ? "مركز التكوين الإسلامي الشيخ عبد الله مطرود"
            : langue === "en"
                ? "Cheick Abdallah Matrourd Islamic Training Centre"
                : "Centre de Formation Islamique Cheick Abdallah Matrourd";

        // Navigation
        document.querySelectorAll(".nav-links a").forEach((element, index) => {
            if (t.nav[index]) element.textContent = t.nav[index];
        });

        // Barre supérieure
        document.querySelectorAll(".topbar-content p").forEach((element, index) => {
            if (t.topbar[index]) element.textContent = t.topbar[index];
        });

        // Bouton WhatsApp flottant
        const whatsappMessage = document.querySelector(".whatsapp-message");
        if (whatsappMessage) whatsappMessage.textContent = t.whatsapp;

        // Accessibilité du menu
        if (menuToggle) menuToggle.setAttribute("aria-label", t.menu);

        // Accueil
        const hero = document.querySelector(".hero-text");
        if (hero) {
            const titre = hero.querySelector("h2");
            const paragraphe = hero.querySelectorAll("p");
            const boutons = hero.querySelectorAll(".hero-buttons a");

            if (titre) titre.textContent = t.heroTitle;
            if (paragraphe[1]) paragraphe[1].textContent = t.heroText;

            boutons.forEach((bouton, index) => {
                if (t.heroButtons[index]) bouton.textContent = t.heroButtons[index];
            });
        }

        // Titres des sections
        document.querySelectorAll(".section-title").forEach((section, index) => {
            const titre = section.querySelector("h2");
            const sousTitre = section.querySelector("p");

            if (t.sectionTitles[index]) {
                if (titre) titre.textContent = t.sectionTitles[index][0];
                if (sousTitre) sousTitre.textContent = t.sectionTitles[index][1];
            }
        });

        // Cartes des formations
        document.querySelectorAll(".domain-card").forEach((carte, index) => {
            const titre = carte.querySelector("h3");
            const texte = carte.querySelector("p");

            if (t.domains[index]) {
                if (titre) titre.textContent = t.domains[index][0];
                if (texte) texte.textContent = t.domains[index][1];
            }
        });

        // Présentation du centre
        const aboutTitle = document.querySelector(".about-text h3");
        if (aboutTitle) aboutTitle.textContent = t.aboutTitle;

        document.querySelectorAll(".about-text > p").forEach((p, index) => {
            if (t.aboutParagraphs[index]) p.textContent = t.aboutParagraphs[index];
        });

        const aboutButton = document.querySelector(".about-text .btn");
        if (aboutButton) aboutButton.textContent = t.aboutButton;

        // Niveaux
        document.querySelectorAll(".level-card").forEach((card, index) => {
            if (t.levels[index]) card.textContent = t.levels[index];
        });

        // Enseignants
        const teacherPlaceholder = document.querySelector(".teacher-placeholder p");
        if (teacherPlaceholder) teacherPlaceholder.textContent = t.teacherPlaceholder;

        document.querySelectorAll(".teacher-fr strong").forEach((element, index) => {
            if (t.teacherLabels[index]) element.textContent = t.teacherLabels[index];
        });

        const teacherRole = document.querySelector(".teacher-fr p");
        if (teacherRole) teacherRole.textContent = t.teacherRole;

        document.querySelectorAll(".teacher-fr p").forEach((element, index) => {
            if (index > 0 && t.subjects[index - 1]) {
                element.textContent = t.subjects[index - 1];
            }
        });

        const teacherFooter = document.querySelector(".teacher-footer");
        if (teacherFooter) teacherFooter.textContent = t.teacherFooter;

        // Galerie
        const galleryPlaceholder = document.querySelector(".gallery-placeholder p");
        if (galleryPlaceholder) galleryPlaceholder.textContent = t.galleryPlaceholder;

        // Formulaire
        const formulaire = document.getElementById("formInscription");

        if (formulaire) {
            const labels = formulaire.querySelectorAll(".form-group label");

            labels.forEach((label, index) => {
                if (t.form.labels[index]) label.textContent = t.form.labels[index];
            });

            document.getElementById("nom").placeholder = t.form.placeholders[0];
            document.getElementById("telephone").placeholder = t.form.placeholders[1];
            document.getElementById("adresse").placeholder = t.form.placeholders[2];

            const sexe = document.getElementById("sexe");
            if (sexe) {
                sexe.options[0].textContent = t.form.choose;
                sexe.options[1].textContent = t.form.sex[0];
                sexe.options[2].textContent = t.form.sex[1];
            }

            const niveau = document.getElementById("niveau");
            if (niveau) {
                niveau.options[0].textContent = t.form.chooseLevel;
                for (let i = 1; i <= 6; i++) {
                    niveau.options[i].textContent = t.levels[i - 1];
                }
            }

            const formation = document.getElementById("formation");
            if (formation) {
                formation.options[0].textContent = t.form.chooseCourse;
                t.form.courses.forEach((nom, index) => {
                    if (formation.options[index + 1]) {
                        formation.options[index + 1].textContent = nom;
                    }
                });
            }

            const bouton = formulaire.querySelector('button[type="submit"]');
            if (bouton) bouton.textContent = t.form.submit;

            const note = formulaire.querySelector(".form-note");
            if (note) note.textContent = t.form.note;
        }

        // Contacts
        const contactTitle = document.querySelector(".contact-section > h2");
        const contactText = document.querySelector(".contact-section > p");

        if (contactTitle) contactTitle.textContent = t.contactTitle;
        if (contactText) contactText.textContent = t.contactText;

        document.querySelectorAll(".contact-card h3").forEach((element, index) => {
            if (t.contactCards[index]) element.textContent = t.contactCards[index];
        });

        // Boutons de langue
        document.querySelectorAll(".lang-btn").forEach(button => {
            button.classList.toggle("active", button.dataset.lang === langue);
        });

        // Mémoriser la langue choisie
        try {
            localStorage.setItem("langueCentre", langue);
        } catch (erreur) {
            console.warn("Préférence de langue non enregistrée.");
        }
    }

    // =====================================
    // 4. CLIC SUR LES BOUTONS DE LANGUE
    // =====================================
    document.querySelectorAll(".lang-btn").forEach(button => {
        button.addEventListener("click", function () {
            appliquerLangue(this.dataset.lang);
        });
    });

    // =====================================
    // 5. NAVIGATION FLUIDE
    // =====================================
    document.querySelectorAll('a[href^="#"]').forEach(function (lien) {
        lien.addEventListener("click", function (event) {
            const destination = lien.getAttribute("href");
            if (destination === "#") return;

            const section = document.querySelector(destination);

            if (section) {
                event.preventDefault();
                section.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // =====================================
    // 6. FORMULAIRE D'INSCRIPTION WHATSAPP
    // =====================================
    const formulaire = document.getElementById("formInscription");

    if (formulaire) {
        formulaire.addEventListener("submit", function (event) {
            event.preventDefault();

            const nom = document.getElementById("nom").value.trim();
            const naissance = document.getElementById("naissance").value;
            const sexe = document.getElementById("sexe").value;
            const telephone = document.getElementById("telephone").value.trim();
            const adresse = document.getElementById("adresse").value.trim();
            const niveau = document.getElementById("niveau").value;
            const formation = document.getElementById("formation").value;

            const message = `NOUVELLE INSCRIPTION
Centre de Formation Islamique Cheick Abdallah Matrourd

Nom : ${nom}
Date de naissance : ${naissance}
Sexe : ${sexe}
Téléphone : ${telephone}
Adresse : ${adresse}
Niveau : ${niveau}
Formation : ${formation}`;

            const numeroCentre = "22370110277";
            const lien = "https://wa.me/" + numeroCentre +
                "?text=" + encodeURIComponent(message);

            window.location.href = lien;
        });
    }

    // =====================================
    // 7. COPYRIGHT AUTOMATIQUE
    // =====================================
    const annee = new Date().getFullYear();
    const copyright = document.querySelector(".footer-bottom p");

    if (copyright) {
        copyright.textContent =
            `© ${annee} Centre de Formation Islamique Cheick Abdallah Matrourd. Tous droits réservés.`;
    }

    // =====================================
    // 8. LANGUE PAR DÉFAUT
    // =====================================
    let langueEnregistree = "fr";

    try {
        langueEnregistree = localStorage.getItem("langueCentre") || "fr";
    } catch (erreur) {
        langueEnregistree = "fr";
    }

    appliquerLangue(langueEnregistree);

});
