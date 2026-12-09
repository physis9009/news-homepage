const overlay = document.querySelector('.overlay');
const closeBtn = document.querySelector('.close-menu');
const openBtn = document.querySelector('.menu');

openBtn.addEventListener('click', () => {
    // 使得被遮罩内容不再产生scroll-bar
    document.body.style.overflow = 'hidden';
    overlay.hidden = false;
});

closeBtn.addEventListener('click', () => {
    document.body.style.overflow = '';
    overlay.hidden = true;
});

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        document.body.style.overflow = '';
        overlay.hidden = true;
    }
})