// ============================================
// جسر التعلم - ملف JavaScript التفاعلي
// ============================================

// ============================================
// متغيرات عامة
// ============================================
let currentLanguage = 'ar';
let currentFont = 'Cairo';
let currentBgColor = '#0a0e27';
let currentFontSize = 16;

// ============================================
// تهيئة الصفحة
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadSavedSettings();
    initializeChatBot();
    initializeReviews();
});

// ============================================
// تهيئة التطبيق
// ============================================
function initializeApp() {
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Progress bars animation
    animateProgressBars();
}

// ============================================
// إعداد مستمعي الأحداث
// ============================================
function setupEventListeners() {
    // Language toggle
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }

    // Profile button
    const profileBtn = document.getElementById('profileBtn');
    if (profileBtn) {
        profileBtn.addEventListener('click', openProfileModal);
    }

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Settings
    setupSettingsListeners();
    
    // Course tabs
    setupCourseTabs();
    
    // Modal close
    setupModalClose();
    
    // Review form
    setupReviewForm();
}

// ============================================
// Navbar Scroll Effect
// ============================================
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ============================================
// تبديل اللغة
// ============================================
function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.body.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
    
    // Update all text elements
    updateLanguage();
    
    // Update language toggle button
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        const span = langToggle.querySelector('span');
        if (span) {
            span.textContent = currentLanguage === 'ar' ? 'EN' : 'AR';
        }
    }
    
    // Update language options in settings
    const langOptions = document.querySelectorAll('.lang-option');
    langOptions.forEach(option => {
        if (option.dataset.lang === currentLanguage) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
    
    saveSettings();
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-ar][data-en]');
    elements.forEach(element => {
        if (currentLanguage === 'ar') {
            if (element.tagName === 'INPUT' && element.placeholder) {
                element.placeholder = element.getAttribute('data-ar-placeholder') || element.getAttribute('data-ar');
            } else if (element.tagName === 'OPTION') {
                element.textContent = element.getAttribute('data-ar');
            } else {
                element.textContent = element.getAttribute('data-ar');
            }
        } else {
            if (element.tagName === 'INPUT' && element.placeholder) {
                element.placeholder = element.getAttribute('data-en-placeholder') || element.getAttribute('data-en');
            } else if (element.tagName === 'OPTION') {
                element.textContent = element.getAttribute('data-en');
            } else {
                element.textContent = element.getAttribute('data-en');
            }
        }
    });
}

// ============================================
// إعدادات الإعدادات
// ============================================
function setupSettingsListeners() {
    // Font selector
    const fontSelector = document.getElementById('fontSelector');
    if (fontSelector) {
        fontSelector.addEventListener('change', (e) => {
            currentFont = e.target.value;
            applyFont();
            saveSettings();
        });
    }

    // Background color picker
    const bgColorPicker = document.getElementById('bgColorPicker');
    if (bgColorPicker) {
        bgColorPicker.addEventListener('change', (e) => {
            currentBgColor = e.target.value;
            applyBackgroundColor();
            saveSettings();
        });
    }

    // Font size slider
    const fontSizeSlider = document.getElementById('fontSizeSlider');
    const fontSizeValue = document.getElementById('fontSizeValue');
    if (fontSizeSlider && fontSizeValue) {
        fontSizeSlider.addEventListener('input', (e) => {
            currentFontSize = parseInt(e.target.value);
            fontSizeValue.textContent = currentFontSize + 'px';
            applyFontSize();
            saveSettings();
        });
    }

    // Language options
    const langOptions = document.querySelectorAll('.lang-option');
    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const lang = option.dataset.lang;
            if (lang !== currentLanguage) {
                currentLanguage = lang;
                document.documentElement.lang = currentLanguage;
                document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
                document.body.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
                updateLanguage();
                
                langOptions.forEach(opt => {
                    if (opt.dataset.lang === currentLanguage) {
                        opt.classList.add('active');
                    } else {
                        opt.classList.remove('active');
                    }
                });
                
                const langToggle = document.getElementById('langToggle');
                if (langToggle) {
                    const span = langToggle.querySelector('span');
                    if (span) {
                        span.textContent = currentLanguage === 'ar' ? 'EN' : 'AR';
                    }
                }
                
                saveSettings();
            }
        });
    });
}

function applyFont() {
    document.body.style.fontFamily = currentFont + ', sans-serif';
}

function applyBackgroundColor() {
    document.documentElement.style.setProperty('--bg-dark', currentBgColor);
    document.documentElement.style.setProperty('--bg-darker', darkenColor(currentBgColor, 20));
}

function applyFontSize() {
    document.body.style.fontSize = currentFontSize + 'px';
}

function darkenColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
}

// ============================================
// حفظ وتحميل الإعدادات
// ============================================
function saveSettings() {
    const settings = {
        language: currentLanguage,
        font: currentFont,
        bgColor: currentBgColor,
        fontSize: currentFontSize
    };
    localStorage.setItem('learningBridgeSettings', JSON.stringify(settings));
}

function loadSavedSettings() {
    const saved = localStorage.getItem('learningBridgeSettings');
    if (saved) {
        const settings = JSON.parse(saved);
        currentLanguage = settings.language || 'ar';
        currentFont = settings.font || 'Cairo';
        currentBgColor = settings.bgColor || '#0a0e27';
        currentFontSize = settings.fontSize || 16;
        
        // Apply settings
        document.documentElement.lang = currentLanguage;
        document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
        document.body.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
        
        applyFont();
        applyBackgroundColor();
        applyFontSize();
        
        // Update UI
        const fontSelector = document.getElementById('fontSelector');
        if (fontSelector) fontSelector.value = currentFont;
        
        const bgColorPicker = document.getElementById('bgColorPicker');
        if (bgColorPicker) bgColorPicker.value = currentBgColor;
        
        const fontSizeSlider = document.getElementById('fontSizeSlider');
        const fontSizeValue = document.getElementById('fontSizeValue');
        if (fontSizeSlider) fontSizeSlider.value = currentFontSize;
        if (fontSizeValue) fontSizeValue.textContent = currentFontSize + 'px';
        
        const langOptions = document.querySelectorAll('.lang-option');
        langOptions.forEach(option => {
            if (option.dataset.lang === currentLanguage) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
        
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            const span = langToggle.querySelector('span');
            if (span) {
                span.textContent = currentLanguage === 'ar' ? 'EN' : 'AR';
            }
        }
        
        updateLanguage();
    }
}

// ============================================
// Modal Profile
// ============================================
function openProfileModal() {
    const modal = document.getElementById('profileModal');
    if (modal) {
        modal.style.display = 'block';
        
        // Load saved profile
        const savedProfile = localStorage.getItem('learningBridgeProfile');
        if (savedProfile) {
            const profile = JSON.parse(savedProfile);
            document.getElementById('profileName').value = profile.name || '';
            document.getElementById('profileEmail').value = profile.email || '';
            document.getElementById('profileSpecialization').value = profile.specialization || 'tech';
        }
    }
}

function setupModalClose() {
    const modal = document.getElementById('profileModal');
    const closeBtn = document.querySelector('.close');
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    // Save profile button
    const saveProfileBtn = document.querySelector('.btn-save-profile');
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', () => {
            const name = document.getElementById('profileName').value;
            const email = document.getElementById('profileEmail').value;
            const specialization = document.getElementById('profileSpecialization').value;
            
            const profile = { name, email, specialization };
            localStorage.setItem('learningBridgeProfile', JSON.stringify(profile));
            
            if (modal) {
                modal.style.display = 'none';
            }
            
            // Show success message
            showNotification('تم حفظ البروفايل بنجاح!', 'success');
        });
    }
}

// ============================================
// Course Tabs
// ============================================
function setupCourseTabs() {
    // Game design tabs
    const gameTabs = document.querySelectorAll('#gamedesign .tab-btn');
    gameTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            const tabContent = document.getElementById(tabName + '-tab');
            
            // Remove active from all tabs
            gameTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('#gamedesign .tab-content').forEach(tc => tc.classList.remove('active'));
            
            // Add active to clicked tab
            tab.classList.add('active');
            if (tabContent) tabContent.classList.add('active');
        });
    });
    
    // Web dev tabs
    const webdevTabs = document.querySelectorAll('#webdev .course-tab-btn');
    webdevTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            const tabContent = document.getElementById(tabName);
            
            // Remove active from all tabs
            webdevTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('#webdev .course-tab-content').forEach(tc => tc.classList.remove('active'));
            
            // Add active to clicked tab
            tab.classList.add('active');
            if (tabContent) tabContent.classList.add('active');
        });
    });
}

// ============================================
// Progress Bars Animation
// ============================================
function animateProgressBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.dataset.progress;
                if (progress) {
                    progressBar.style.width = progress + '%';
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.progress-fill').forEach(bar => {
        observer.observe(bar);
    });
}

// ============================================
// Reviews System
// ============================================
function initializeReviews() {
    loadReviews();
}

function setupReviewForm() {
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('reviewName').value;
            const comment = document.getElementById('reviewComment').value;
            const rating = document.querySelector('input[name="rating"]:checked')?.value || '5';
            
            if (!name || !comment) {
                showNotification('يرجى ملء جميع الحقول', 'error');
                return;
            }
            
            const review = {
                id: Date.now(),
                name,
                comment,
                rating: parseInt(rating),
                date: new Date().toLocaleDateString('ar-SA')
            };
            
            // Save review
            let reviews = JSON.parse(localStorage.getItem('learningBridgeReviews') || '[]');
            reviews.unshift(review);
            localStorage.setItem('learningBridgeReviews', JSON.stringify(reviews));
            
            // Add to UI
            addReviewToUI(review);
            
            // Reset form
            reviewForm.reset();
            
            showNotification('تم إرسال تعليقك بنجاح!', 'success');
        });
    }
}

function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem('learningBridgeReviews') || '[]');
    const reviewsList = document.getElementById('reviewsList');
    
    if (reviewsList) {
        if (reviews.length === 0) {
            reviewsList.innerHTML = '<p style="text-align: center; color: var(--text-gray); padding: 2rem;">لا توجد تعليقات بعد. كن أول من يعلق!</p>';
        } else {
            reviewsList.innerHTML = '';
            reviews.forEach(review => {
                addReviewToUI(review);
            });
        }
    }
}

function addReviewToUI(review) {
    const reviewsList = document.getElementById('reviewsList');
    if (!reviewsList) return;
    
    // Remove empty message if exists
    const emptyMsg = reviewsList.querySelector('p');
    if (emptyMsg) emptyMsg.remove();
    
    const reviewItem = document.createElement('div');
    reviewItem.className = 'review-item';
    reviewItem.innerHTML = `
        <div class="review-header">
            <div class="review-name">${review.name}</div>
            <div class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
        </div>
        <div class="review-text">${review.comment}</div>
        <div class="review-date">${review.date}</div>
    `;
    
    reviewsList.insertBefore(reviewItem, reviewsList.firstChild);
}

// ============================================
// Chat Bot
// ============================================
const chatBotQuestions = {
    'ar': {
        '1': {
            q: 'ما هو موقع جسر التعلّم؟',
            a: 'هو منصة تعليمية تقنية ورياضية شاملة تهدف لتطوير مهارات الشباب والمجتمع في مجالات التكنولوجيا، البرمجة، الأمن السيبراني، الرياضة، وتصميم الألعاب.'
        },
        '2': {
            q: 'لمن هذا الموقع؟',
            a: 'الموقع موجّه لجميع فئات المجتمع، خاصة الطلاب والشباب من عمر 12 إلى 30 سنة.'
        },
        '3': {
            q: 'هل الموقع مجاني؟',
            a: 'نعم، يحتوي على محتوى مجاني بالكامل، إضافة إلى أقسام مدفوعة متقدمة لمن يريد التعمق.'
        },
        '4': {
            q: 'ما التخصصات التي يدعمها الموقع؟',
            a: 'التكنولوجيا، الأمن السيبراني، البرمجة، تصميم الألعاب، كرة القدم، الفنون القتالية، وتصميم المواقع.'
        },
        '5': {
            q: 'هل أحتاج إلى خبرة مسبقة؟',
            a: 'لا، الموقع يدعم المبتدئين والمحترفين على حد سواء.'
        },
        '6': {
            q: 'هل يوجد دورات تعليمية حقيقية؟',
            a: 'نعم، توجد دورات مجانية ومدفوعة في عدة مجالات، منظّمة بشكل احترافي.'
        },
        '7': {
            q: 'هل الموقع مناسب للطلاب في المدارس؟',
            a: 'نعم 100%، وهو مصمم لدعم المناهج والمهارات العملية للطلاب.'
        },
        '8': {
            q: 'هل يدعم الموقع اللغة الإنجليزية؟',
            a: 'نعم، الموقع يدعم العربية والإنجليزية وقابل للتبديل بسهولة.'
        },
        '9': {
            q: 'هل يمكنني إنشاء حساب شخصي؟',
            a: 'نعم، يمكنك إنشاء بروفايل كامل داخل الموقع لحفظ تقدمك والتواصل.'
        },
        '10': {
            q: 'ماذا أستفيد من البروفايل الشخصي؟',
            a: 'متابعة الدورات، حفظ الإنجازات، التواصل مع الإدارة، تخصيص الإعدادات وتحميل الشهادات.'
        },
        '11': {
            q: 'هل الموقع آمن؟',
            a: 'نعم، يُطبّق إجراءات حماية أساسية لحفظ بيانات المستخدم وتأمين المحتوى.'
        },
        '12': {
            q: 'هل يتم جمع بيانات المستخدمين؟',
            a: 'نجمع البيانات الأساسية الضرورية فقط، ولا نشاركها مع جهات خارجية.'
        },
        '13': {
            q: 'كيف أبدأ تعلم البرمجة؟',
            a: 'ابدأ من قسم تصميم مواقع الويب والبرمجة، هناك مسارات من الصفر إلى الاحتراف.'
        },
        '14': {
            q: 'هل يوجد شرح للأمن السيبراني من الصفر؟',
            a: 'نعم، قسم الأمن السيبراني يحتوي شرحًا مفصّلاً يبدأ من كالي لينكس خطوة-ب-خطوة.'
        },
        '15': {
            q: 'هل تقدّمون روابط أدوات رسمية؟',
            a: 'نعم، جميع الروابط الرسمية موجودة ومأخوذة من مواقع الأدوات أو GitHub الرسمي.'
        },
        '16': {
            q: 'هل يوجد دعم فني؟',
            a: 'نعم، يوجد بوت دردشة للدعم الفني بالإضافة إلى نموذج تواصل مباشر.'
        },
        '17': {
            q: 'هل يمكنني إرسال اقتراح؟',
            a: 'بالتأكيد، قسم الآراء والشكاوى مخصّص لاقتراحاتكم.'
        },
        '18': {
            q: 'هل يمكنني تقييم المحتوى؟',
            a: 'نعم، يمكنك تقييم الدورات والمحتوى من 1 إلى 5 نجوم.'
        },
        '19': {
            q: 'هل التعليقات تظهر مباشرة؟',
            a: 'التعليقات تُعرض بعد مراجعة بسيطة لضمان احترام القواعد وجودة المحتوى.'
        },
        '20': {
            q: 'هل الموقع يعمل على الهاتف؟',
            a: 'نعم، الموقع متجاوب ومصمّم لجميع أحجام الشاشات (هاتف، تابليت، لابتوب، شاشات كبيرة).'
        },
        '21': {
            q: 'هل يوجد قسم لتصميم الألعاب؟',
            a: 'نعم، قسم تصميم الألعاب يعتمد Unity ويحتوي دورات مجانية ومدفوعة وموارد تعليمية.'
        },
        '22': {
            q: 'هل الدورات المرتبطة باليوتيوب موثوقة؟',
            a: 'نعم، يتم اختيار محتوى تعليمي موثوق فقط وروابط أصلية.'
        },
        '23': {
            q: 'من هو هايل الحسان المساعيد؟',
            a: 'هايل طالب مجتهد (17 سنة) في مدرسة رحبة ركاد الثانوية للبنين، له قناة يوتيوب تعليمية مميزة في تصميم الألعاب.'
        },
        '24': {
            q: 'هل يوجد قسم للرياضة؟',
            a: 'نعم، قسم الرياضة يتضمن كرة القدم والفنون القتالية ودورات تدريبية ومقالات صحية.'
        },
        '25': {
            q: 'من هو راشد عبد الرحمن الشرفات؟',
            a: 'راشد لاعب شاب (17 سنة) ومتفوق في كرة القدم، فاز بعدة مسابقات محلية ومشارك نشيط رياضيًا.'
        },
        '26': {
            q: 'من هو الحارث بدر الشرفات؟',
            a: 'الحارث لاعب فنون قتالية متمرس وحائز على عدة أحزمة وألقاب في هذا المجال.'
        },
        '27': {
            q: 'هل يوجد دورات رياضية؟',
            a: 'نعم، هناك دورات مجانية ومدفوعة في كرة القدم والفنون القتالية.'
        },
        '28': {
            q: 'من هو مطوّر الموقع؟',
            a: 'المطور الرئيسي هو محمد فياض المساعيد، طالب متميّز في مدرسة رحبة ركاد الثانوية للبنين.'
        },
        '29': {
            q: 'هل المطور لديه خبرة؟',
            a: 'نعم، لديه خبرة في تصميم مواقع متخصّصة بالأمن السيبراني والشبكات والمشاريع التعليمية.'
        },
        '30': {
            q: 'هل الموقع يدعم المستقبل الوظيفي؟',
            a: 'نعم، يساعدك على بناء مهارات قابلة للتطبيق في سوق العمل ويساعدك في إعداد سيرتك الذاتية.'
        },
        '31': {
            q: 'هل يوجد ذكاء اصطناعي داخل الموقع؟',
            a: 'نعم — يتوفر نظام مساعد ذكي لتوليد سيرة ذاتية، توصيات دورات، ودردشة إرشادية (سيتم تفعيله تدريجيًا).'
        },
        '32': {
            q: 'هل يمكنني التعلم بدون تسجيل؟',
            a: 'نعم، بعض المحتويات مفتوحة للجميع، لكن الميزات المتقدّمة تتطلب تسجيلًا.'
        },
        '33': {
            q: 'هل الموقع يعمل دون إنترنت؟',
            a: 'بعض الموارد المتاحة للتنزيل تعمل أوفلاين، لكن المنصة نفسها تحتاج إنترنت للوصول الكامل.'
        },
        '34': {
            q: 'هل يمكنني التواصل مع الإدارة؟',
            a: 'نعم عبر صفحة "تواصل مع المطور" أو عبر حساب إنستغرام المعلن.'
        },
        '35': {
            q: 'هل يوجد تطبيق للهاتف؟',
            a: 'قريبًا سيتم إطلاق تطبيق رسمي للموبايل.'
        },
        '36': {
            q: 'هل الموقع متاح خارج الأردن؟',
            a: 'نعم، جسر التعلّم موقع عالمي ومتوفر لكل المستخدمين.'
        },
        '37': {
            q: 'هل يتم تحديث المحتوى باستمرار؟',
            a: 'نعم، المحتوى يتم تحديثه وإضافة دورات ومقالات جديدة بانتظام.'
        },
        '38': {
            q: 'هل يوجد شهادات عند انتهاء الدورات؟',
            a: 'نعم، يحصل المتدرّب على شهادة إلكترونية قابلة للتحميل عند انتهاء الدورات المحددة.'
        },
        '39': {
            q: 'هل يمكنني مشاركة الموقع مع أصدقائي؟',
            a: 'نعم بكل سرور — شارك الرابط ودع الآخرين يستفيدون.'
        },
        '40': {
            q: 'كيف أبدأ باستخدام الموقع؟',
            a: 'ادخل إلى الموقع، أنشئ حسابًا، أكمل ملفك الشخصي، واختر المسار أو الدورة التي تناسب هدفك وابدأ التعلم.'
        }
    },
    'en': {
        '1': {
            q: 'What is Learning Bridge?',
            a: 'It is a comprehensive educational platform for technology and sports that aims to develop the skills of youth and the community in the fields of technology, programming, cybersecurity, sports, and game design.'
        },
        '2': {
            q: 'Who is this site for?',
            a: 'The site is directed to all segments of society, especially students and youth aged 12 to 30 years.'
        },
        '3': {
            q: 'Is the site free?',
            a: 'Yes, it contains completely free content, in addition to advanced paid sections for those who want to go deeper.'
        },
        '4': {
            q: 'What specializations does the site support?',
            a: 'Technology, cybersecurity, programming, game design, football, martial arts, and web design.'
        },
        '5': {
            q: 'Do I need prior experience?',
            a: 'No, the site supports both beginners and professionals.'
        },
        '6': {
            q: 'Are there real educational courses?',
            a: 'Yes, there are free and paid courses in several fields, organized professionally.'
        },
        '7': {
            q: 'Is the site suitable for school students?',
            a: 'Yes 100%, and it is designed to support curricula and practical skills for students.'
        },
        '8': {
            q: 'Does the site support English?',
            a: 'Yes, the site supports Arabic and English and can be switched easily.'
        },
        '9': {
            q: 'Can I create a personal account?',
            a: 'Yes, you can create a complete profile within the site to save your progress and communicate.'
        },
        '10': {
            q: 'What do I benefit from the personal profile?',
            a: 'Follow courses, save achievements, communicate with management, customize settings and download certificates.'
        },
        '11': {
            q: 'Is the site safe?',
            a: 'Yes, basic protection measures are applied to preserve user data and secure content.'
        },
        '12': {
            q: 'Is user data collected?',
            a: 'We collect only the necessary basic data, and we do not share it with external parties.'
        },
        '13': {
            q: 'How do I start learning programming?',
            a: 'Start from the web design and programming section, there are paths from scratch to professionalism.'
        },
        '14': {
            q: 'Is there an explanation of cybersecurity from scratch?',
            a: 'Yes, the cybersecurity section contains a detailed explanation starting from Kali Linux step by step.'
        },
        '15': {
            q: 'Do you provide official tool links?',
            a: 'Yes, all official links are available and taken from the tools\' websites or official GitHub.'
        },
        '16': {
            q: 'Is there technical support?',
            a: 'Yes, there is a chat bot for technical support in addition to a direct contact form.'
        },
        '17': {
            q: 'Can I send a suggestion?',
            a: 'Of course, the reviews and complaints section is dedicated to your suggestions.'
        },
        '18': {
            q: 'Can I rate the content?',
            a: 'Yes, you can rate courses and content from 1 to 5 stars.'
        },
        '19': {
            q: 'Do comments appear immediately?',
            a: 'Comments are displayed after a simple review to ensure respect for rules and content quality.'
        },
        '20': {
            q: 'Does the site work on mobile?',
            a: 'Yes, the site is responsive and designed for all screen sizes (phone, tablet, laptop, large screens).'
        },
        '21': {
            q: 'Is there a game design section?',
            a: 'Yes, the game design section uses Unity and contains free and paid courses and educational resources.'
        },
        '22': {
            q: 'Are YouTube-linked courses reliable?',
            a: 'Yes, only reliable educational content and original links are selected.'
        },
        '23': {
            q: 'Who is Hayel Al-Hassan Al-Masaeed?',
            a: 'Hayel is a hardworking student (17 years old) at Rahbat Rakkad Secondary School for Boys, with an outstanding educational YouTube channel in game design.'
        },
        '24': {
            q: 'Is there a sports section?',
            a: 'Yes, the sports section includes football and martial arts, training courses and health articles.'
        },
        '25': {
            q: 'Who is Rashid Abdul Rahman Al-Sharafat?',
            a: 'Rashid is a young player (17 years old) and outstanding in football, won several local competitions and is an active sports participant.'
        },
        '26': {
            q: 'Who is Harith Badr Al-Sharafat?',
            a: 'Harith is an experienced martial arts player and holder of several belts and titles in this field.'
        },
        '27': {
            q: 'Are there sports courses?',
            a: 'Yes, there are free and paid courses in football and martial arts.'
        },
        '28': {
            q: 'Who is the site developer?',
            a: 'The main developer is Mohammed Fayyad Al-Masaeed, an outstanding student at Rahbat Rakkad Secondary School for Boys.'
        },
        '29': {
            q: 'Does the developer have experience?',
            a: 'Yes, he has experience in designing websites specialized in cybersecurity, networks and educational projects.'
        },
        '30': {
            q: 'Does the site support career future?',
            a: 'Yes, it helps you build skills applicable in the job market and helps you prepare your resume.'
        },
        '31': {
            q: 'Is there artificial intelligence in the site?',
            a: 'Yes — there is an intelligent assistant system for generating resumes, course recommendations, and guidance chat (will be activated gradually).'
        },
        '32': {
            q: 'Can I learn without registration?',
            a: 'Yes, some content is open to everyone, but advanced features require registration.'
        },
        '33': {
            q: 'Does the site work offline?',
            a: 'Some downloadable resources work offline, but the platform itself needs internet for full access.'
        },
        '34': {
            q: 'Can I contact the administration?',
            a: 'Yes through the "Contact Developer" page or through the advertised Instagram account.'
        },
        '35': {
            q: 'Is there a mobile app?',
            a: 'Soon an official mobile app will be launched.'
        },
        '36': {
            q: 'Is the site available outside Jordan?',
            a: 'Yes, Learning Bridge is a global site and available to all users.'
        },
        '37': {
            q: 'Is the content updated regularly?',
            a: 'Yes, the content is updated and new courses and articles are added regularly.'
        },
        '38': {
            q: 'Are there certificates upon completion of courses?',
            a: 'Yes, the trainee receives a downloadable electronic certificate upon completion of specified courses.'
        },
        '39': {
            q: 'Can I share the site with my friends?',
            a: 'Yes with pleasure — share the link and let others benefit.'
        },
        '40': {
            q: 'How do I start using the site?',
            a: 'Enter the site, create an account, complete your profile, and choose the path or course that suits your goal and start learning.'
        }
    }
};

function initializeChatBot() {
    const quickQuestionsGrid = document.getElementById('quickQuestions');
    if (quickQuestionsGrid) {
        const questions = chatBotQuestions[currentLanguage];
        quickQuestionsGrid.innerHTML = '';
        
        for (let i = 1; i <= 10; i++) {
            const question = questions[i.toString()];
            if (question) {
                const btn = document.createElement('button');
                btn.className = 'quick-question-btn';
                btn.textContent = question.q;
                btn.addEventListener('click', () => {
                    sendChatMessage(question.q);
                });
                quickQuestionsGrid.appendChild(btn);
            }
        }
    }
    
    const sendChatBtn = document.getElementById('sendChatBtn');
    const chatInput = document.getElementById('chatInput');
    
    if (sendChatBtn && chatInput) {
        sendChatBtn.addEventListener('click', () => {
            const message = chatInput.value.trim();
            if (message) {
                sendChatMessage(message);
                chatInput.value = '';
            }
        });
        
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const message = chatInput.value.trim();
                if (message) {
                    sendChatMessage(message);
                    chatInput.value = '';
                }
            }
        });
    }
}

function sendChatMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'user-message';
    userMessage.innerHTML = `
        <i class="fas fa-user"></i>
        <p>${message}</p>
    `;
    chatMessages.appendChild(userMessage);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Find answer
    setTimeout(() => {
        const answer = findAnswer(message);
        
        const botMessage = document.createElement('div');
        botMessage.className = 'bot-message';
        botMessage.innerHTML = `
            <i class="fas fa-robot"></i>
            <p>${answer}</p>
        `;
        chatMessages.appendChild(botMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

function findAnswer(message) {
    const questions = chatBotQuestions[currentLanguage];
    
    // Try to find exact match
    for (let key in questions) {
        if (questions[key].q.toLowerCase() === message.toLowerCase()) {
            return questions[key].a;
        }
    }
    
    // Try to find partial match
    for (let key in questions) {
        if (questions[key].q.toLowerCase().includes(message.toLowerCase()) || 
            message.toLowerCase().includes(questions[key].q.toLowerCase())) {
            return questions[key].a;
        }
    }
    
    // Check for keywords
    const keywords = {
        'ar': {
            'موقع': questions['1'].a,
            'مجاني': questions['3'].a,
            'تخصص': questions['4'].a,
            'خبرة': questions['5'].a,
            'دورات': questions['6'].a,
            'مدارس': questions['7'].a,
            'لغة': questions['8'].a,
            'حساب': questions['9'].a,
            'بروفايل': questions['10'].a,
            'آمن': questions['11'].a,
            'بيانات': questions['12'].a,
            'برمجة': questions['13'].a,
            'أمن': questions['14'].a,
            'روابط': questions['15'].a,
            'دعم': questions['16'].a,
            'اقتراح': questions['17'].a,
            'تقييم': questions['18'].a,
            'تعليقات': questions['19'].a,
            'هاتف': questions['20'].a,
            'ألعاب': questions['21'].a,
            'يوتيوب': questions['22'].a,
            'هايل': questions['23'].a,
            'رياضة': questions['24'].a,
            'راشد': questions['25'].a,
            'حارث': questions['26'].a,
            'مطور': questions['28'].a,
            'وظيفي': questions['30'].a,
            'ذكاء': questions['31'].a,
            'تسجيل': questions['32'].a,
            'إنترنت': questions['33'].a,
            'تواصل': questions['34'].a,
            'تطبيق': questions['35'].a,
            'أردن': questions['36'].a,
            'تحديث': questions['37'].a,
            'شهادات': questions['38'].a,
            'مشاركة': questions['39'].a,
            'ابدأ': questions['40'].a
        },
        'en': {
            'site': questions['1'].a,
            'free': questions['3'].a,
            'specialization': questions['4'].a,
            'experience': questions['5'].a,
            'courses': questions['6'].a,
            'school': questions['7'].a,
            'language': questions['8'].a,
            'account': questions['9'].a,
            'profile': questions['10'].a,
            'safe': questions['11'].a,
            'data': questions['12'].a,
            'programming': questions['13'].a,
            'security': questions['14'].a,
            'links': questions['15'].a,
            'support': questions['16'].a,
            'suggestion': questions['17'].a,
            'rate': questions['18'].a,
            'comments': questions['19'].a,
            'mobile': questions['20'].a,
            'games': questions['21'].a,
            'youtube': questions['22'].a,
            'hayel': questions['23'].a,
            'sports': questions['24'].a,
            'rashid': questions['25'].a,
            'harith': questions['26'].a,
            'developer': questions['28'].a,
            'career': questions['30'].a,
            'ai': questions['31'].a,
            'register': questions['32'].a,
            'internet': questions['33'].a,
            'contact': questions['34'].a,
            'app': questions['35'].a,
            'jordan': questions['36'].a,
            'update': questions['37'].a,
            'certificate': questions['38'].a,
            'share': questions['39'].a,
            'start': questions['40'].a
        }
    };
    
    const langKeywords = keywords[currentLanguage];
    for (let keyword in langKeywords) {
        if (message.toLowerCase().includes(keyword)) {
            return langKeywords[keyword];
        }
    }
    
    // Default answer
    return currentLanguage === 'ar' 
        ? 'شكراً لسؤالك! يمكنك اختيار أحد الأسئلة السريعة أعلاه أو كتابة سؤالك بشكل أكثر تفصيلاً.'
        : 'Thank you for your question! You can choose one of the quick questions above or write your question in more detail.';
}

// ============================================
// Notification System
// ============================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

