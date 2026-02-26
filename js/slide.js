const track = document.querySelector('.poem-track');
const leftBtn = document.querySelector('.carousel-arrow.left');
const rightBtn = document.querySelector('.carousel-arrow.right');

const gap = parseInt(getComputedStyle(track).gap) || 0;
let cardWidth = document.querySelector('.poem-container').offsetWidth + gap;

// Slide function
function slideRight() {
    track.style.transition = 'transform 0.5s ease';
    track.style.transform = `translateX(-${cardWidth}px)`;

    track.addEventListener('transitionend', function handler() {
        track.style.transition = 'none';
        // move first card to end
        track.appendChild(track.firstElementChild);
        track.style.transform = 'translateX(0)';
        track.removeEventListener('transitionend', handler);
    });
}

function slideLeft() {
    // move last card to start
    track.insertBefore(track.lastElementChild, track.firstElementChild);
    track.style.transition = 'none';
    track.style.transform = `translateX(-${cardWidth}px)`;

    requestAnimationFrame(() => {
        track.style.transition = 'transform 0.5s ease';
        track.style.transform = 'translateX(0)';
    });
}

// Button clicks
rightBtn.addEventListener('click', slideRight);
leftBtn.addEventListener('click', slideLeft);

// Update cardWidth on resize
window.addEventListener('resize', () => {
    cardWidth = document.querySelector('.poem-container').offsetWidth + gap;
});