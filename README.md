# Frontend Mentor - News homepage solution

This is a solution to the [News homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl).

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Links

- Solution URL: https://github.com/physis9009/news-homepage.git
- Live Site URL: https://physis9009.github.io/news-homepage/

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanilla JavaScript

### What I learned

- Using `document.body.style.overflow = 'hidden'` to prevent the page behind the overlay from scrolling while the mobile menu is open.
- Using `inset: 0` to make the overlay cover the full page.
- Using `[hidden]` with `display: none` to toggle the overlay, and closing it when clicking outside the menu panel.

```js
openBtn.addEventListener('click', () => {
  // 使得被遮罩内容不再产生scroll-bar
  document.body.style.overflow = 'hidden';
  overlay.hidden = false;
});
```

```css
.overlay {
  /* 让蒙版铺满页面 */
  inset: 0;
}

.overlay[hidden] {
  display: none;
}
```
