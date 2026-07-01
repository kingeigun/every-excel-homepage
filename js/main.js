/**
 * EveryExcel官网主脚本
 * 包含：多语言切换、轮播图、移动端菜单、下载链接占位提示
 */

// ============================================
// 下载链接配置
// 请将以下占位地址替换为实际的百度云目录和 GitHub 托管目录链接
// 用户进入目录后可自行选择 Windows / macOS ARM / macOS Intel 版本
// ============================================
const downloadLinks = {
  // 百度网盘链接已包含提取码 pwd=6666，用户点击后无需手动输入
  baidu: 'https://pan.baidu.com/s/1CYRkCQdBPXrGqsCX20TcUg?pwd=6666',
  // GitHub 仓库 res 目录，用户进入后可选择对应平台安装包下载
  github: 'https://github.com/kingeigun/every-excel-homepage/tree/main/res'
};

// 多语言提示语：下载链接待配置
let toastMessages = {};

function initToastMessages() {
  toastMessages = {
    'zh-CN': '下载链接即将上线，请通过邮箱联系购买。',
    'zh-TW': '下載連結即將上線，請透過郵箱聯繫購買。',
    'en': 'Download link coming soon. Please contact us by email to purchase.',
    'ja': 'ダウンロードリンクはまもなく公開されます。購入はメールでお問い合わせください。',
    'ko': '다운로드 링크가 곧 공개됩니다. 구매는 이메일로 문의해 주세요.',
    'es': 'El enlace de descarga estará disponible pronto. Contáctanos por correo para comprar.'
  };
}

// ============================================
// 初始化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initToastMessages();
  initI18n();
  initCarousel();
  initMobileMenu();
  initHeaderScroll();
  initDownloadLinks();
  initSmoothScroll();
});

function initI18n() {
  i18n.init();
  i18n.apply();
  updateLangSwitcherUI();

  const langCurrent = document.getElementById('langCurrent');
  const langMenu = document.getElementById('langMenu');

  langCurrent.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = langCurrent.parentElement.classList.toggle('open');
    langCurrent.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  langMenu.querySelectorAll('li').forEach(item => {
    item.addEventListener('click', () => {
      const lang = item.getAttribute('data-lang');
      i18n.setLang(lang);
      updateLangSwitcherUI();
      langCurrent.parentElement.classList.remove('open');
      langCurrent.setAttribute('aria-expanded', 'false');
      initToastMessages();
    });
  });

  document.addEventListener('click', () => {
    langCurrent.parentElement.classList.remove('open');
    langCurrent.setAttribute('aria-expanded', 'false');
  });
}

function updateLangSwitcherUI() {
  const currentLangName = document.getElementById('currentLangName');
  currentLangName.textContent = i18n.t('langName');

  document.querySelectorAll('.lang-menu li').forEach(item => {
    item.classList.toggle('active', item.getAttribute('data-lang') === i18n.currentLang);
  });
}

// ============================================
// 轮播图
// ============================================
function initCarousel() {
  const slides = document.querySelectorAll('.carousel-slide');
  const indicators = document.querySelectorAll('.carousel-indicators button');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  let current = 0;
  let interval;
  const total = slides.length;
  const delay = 5000;

  function goTo(index) {
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    current = index;

    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    indicators.forEach((dot, i) => dot.classList.toggle('active', i === current));
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    interval = setInterval(next, delay);
  }

  function stopAutoplay() {
    if (interval) clearInterval(interval);
  }

  nextBtn.addEventListener('click', () => { next(); startAutoplay(); });
  prevBtn.addEventListener('click', () => { prev(); startAutoplay(); });

  indicators.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startAutoplay(); });
  });

  const carousel = document.getElementById('heroCarousel');
  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  carousel.addEventListener('touchstart', stopAutoplay, { passive: true });
  carousel.addEventListener('touchend', startAutoplay, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { next(); startAutoplay(); }
    if (e.key === 'ArrowLeft') { prev(); startAutoplay(); }
  });

  startAutoplay();
}

// ============================================
// 移动端菜单
// ============================================
function initMobileMenu() {
  const toggle = document.getElementById('mobileMenuToggle');
  const nav = document.getElementById('mainNav');

  toggle.addEventListener('click', () => {
    const isOpen = toggle.classList.toggle('active');
    nav.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============================================
// 头部滚动效果
// ============================================
function initHeaderScroll() {
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 20) {
      header.style.background = 'rgba(11, 13, 18, 0.92)';
      header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
      header.style.background = 'rgba(11, 13, 18, 0.75)';
      header.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

// ============================================
// 下载链接处理
// ============================================
function initDownloadLinks() {
  document.querySelectorAll('[data-source]').forEach(link => {
    const source = link.getAttribute('data-source');
    const url = downloadLinks[source];

    if (url) {
      link.setAttribute('href', url);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    } else {
      link.setAttribute('href', '#');
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(toastMessages[i18n.currentLang] || toastMessages['en']);
      });
    }
  });
}

// ============================================
// 平滑滚动
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = target.offsetTop - varHeaderHeight();
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
    });
  });
}

function varHeaderHeight() {
  return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height'), 10) || 68;
}

// ============================================
// Toast 提示
// ============================================
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
