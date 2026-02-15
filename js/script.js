/**
 * K病院 共通スクリプト
 */

document.addEventListener('DOMContentLoaded', () => {
    // モバイルメニューの制御
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            // シンプルなトグル処理（デザインはCSS側で制御が必要）
            // 今回はシンプルさを重視し、まずはボタンの存在確認まで
            console.log('Mobile menu clicked');
        });
    }
    
    // スムーズスクロール
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const targetId = href.replace('#', '');
                const target = document.getElementById(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
