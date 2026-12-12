'use strict';

const motionRoot = document.documentElement;
const motionToggle = find('#motion-toggle');
const petalField = find('.petal-field');

const petalPositions = [8, 90, 13, 84, 20, 78, 10];
petalPositions.forEach((edge, index) => {
  const petal = document.createElement('i');
  const period = 18 + index * 2;
  petal.style.setProperty('--left', edge + '%');
  petal.style.setProperty('--size', (8 + index % 4 * 2) + 'px');
  petal.style.setProperty('--period', period + 's');
  petal.style.setProperty('--phase', (-period * (index + .4) / petalPositions.length) + 's');
  petal.style.setProperty('--drift', (index % 2 ? -1 : 1) * (12 + index % 3 * 4) + 'px');
  petalField.append(petal);
});

const revealBlocks = [
  ['.blessing-card', ':scope > :not(.verse,.invitation-lines), .verse > span, .invitation-lines > span'],
  ['.save-date', ':scope > *, .scratch-date > *'],
  ['.functions', ':scope > .eyebrow, :scope > h2'],
  ['.event', ':scope > .event-art, h3, .event-subtitle, time > *, p, .map'],
  ['.countdown', ':scope > :not(.clock), .clock > span'],
  ['.gallery', ':scope > .eyebrow, :scope > h2, .photo-open, #photo-caption, .gallery-nav > *, .thumbs > button'],
  ['.rsvp', ':scope > .eyebrow, :scope > h2, form > :is(p:first-child,label,input,#message,.action), legend, .presence, #guest-count > label, .stepper > *'],
  ['.thanks-copy', ':scope > :not(.thanks-lines), .thanks-lines > span'],
  ['.thanks-path', ':scope > *'],
  ['.footer-meta', ':scope > *']
];

const blockItems = new Map();
function revealBlock(block, show) {
  const items = blockItems.get(block);
  if (!items) return;
  for (const node of items) node.classList.toggle('revealing', show);
}

if ('IntersectionObserver' in window) {
  const reveals = new IntersectionObserver(entries => {
    for (const {target, isIntersecting, boundingClientRect} of entries) {
      if (isIntersecting && !motionIsOff()) {
        revealBlock(target, true);
      } else if (!isIntersecting && boundingClientRect.top > innerHeight) {
        revealBlock(target, false);
      }
    }
  }, {rootMargin: '40px 0px 40px 0px', threshold: 0.01});
  revealBlocks.forEach(([blockSel, itemSel]) => {
    document.querySelectorAll(blockSel).forEach(block => {
      const items = [...block.querySelectorAll(itemSel)];
      items.forEach((node, index) => {
        const mode = node.matches('h2,h3,.family-name,.thanks-names') ? 'write'
          : node.matches('.divider,.small-flourish') ? 'unfurl' : 'rise';
        node.dataset.reveal = mode;
        node.style.setProperty('--stagger', Math.min(index, 9) * 50 + 'ms');
      });
      blockItems.set(block, items);
      reveals.observe(block);
    });
  });
  const ambient = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      target.classList.toggle('in-view', isIntersecting);
      if (isIntersecting && !motionIsOff() && blockItems.has(target)) revealBlock(target, true);
    }
  }, {rootMargin: '60px'});
  [film, find('.blessing'), find('.save-date'), find('.functions'), find('.countdown'), find('.gallery'), find('.rsvp'), find('.farewell'), ...document.querySelectorAll('.event')].forEach(scene => {
    if (scene) ambient.observe(scene);
  });
} else {
  [film, find('.blessing'), find('.save-date'), find('.functions'), find('.gallery'), find('.farewell'), ...document.querySelectorAll('.event')].forEach(scene => scene?.classList.add('in-view'));
}

function refreshMotionControls() {
  const paused = motionIsOff();
  const opened = film.dataset.state === 'open';
  const isKn = motionRoot.lang === 'kn';
  const label = isKn
    ? (paused ? 'ಅನಿಮೇಷನ್ ಮುಂದುವರಿಸಿ' : 'ಅನಿಮೇಷನ್ ನಿಲ್ಲಿಸಿ')
    : (paused ? 'Resume animations' : 'Pause animations');
  motionRoot.classList.toggle('invitation-open', opened);
  motionRoot.classList.toggle('reveal-ready', !paused && 'IntersectionObserver' in window);
  motionToggle.hidden = !opened;
  motionToggle.setAttribute('aria-label', label);
  motionToggle.title = label;
  motionToggle.firstElementChild.textContent = paused ? '▶' : '❚❚';
}

function refreshMotion() {
  if (motionIsOff()) {
    document.querySelectorAll('.revealing').forEach(node => node.classList.remove('revealing'));
    butterfly.hidden = true;
    [...countdownValues, photo].forEach(node => node.getAnimations().forEach(animation => animation.cancel()));
  }
  refreshMotionControls();
}

motionToggle.addEventListener('click', () => {
  motionRoot.classList.toggle('motion-paused');
  refreshMotion();
});
document.addEventListener('visibilitychange', () => {
  motionRoot.classList.toggle('backgrounded', document.hidden);
});
film.addEventListener('invitation:opened', refreshMotionControls);
film.addEventListener('invitation:closed', refreshMotionControls);
document.addEventListener('invitation:languagechange', refreshMotionControls);
refreshMotion();
