import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeParallaxFrame,
  computeScrollProgress,
  lerp,
} from './parallaxMath';

test('clamp restricts values within bounds', () => {
  assert.equal(clamp(-5, 0, 1), 0);
  assert.equal(clamp(0.4, 0, 1), 0.4);
  assert.equal(clamp(2.5, 0, 1), 1);
});

test('lerp smoothly interpolates toward target', () => {
  assert.equal(lerp(0, 10, 0.25), 2.5);
  assert.equal(lerp(10, 10, 0.5), 10);
});

test('computeScrollProgress normalizes scrollY against heroHeight safely', () => {
  assert.equal(computeScrollProgress(0, 900), 0);
  assert.equal(computeScrollProgress(450, 900), 0.5);
  assert.equal(computeScrollProgress(1800, 900), 1);
  assert.equal(computeScrollProgress(100, 0), 0);
});

test('computeParallaxFrame generates opposing multi-layer depth transforms on scroll', () => {
  const top = computeParallaxFrame({
    scrollProgress: 0,
    pointerX: 0,
    pointerY: 0,
    enablePointer: true,
  });
  const scrolled = computeParallaxFrame({
    scrollProgress: 0.6,
    pointerX: 0,
    pointerY: 0,
    enablePointer: true,
  });

  assert.equal(top.photoY, 0);
  assert.equal(top.textOpacity, 1);
  assert.ok(scrolled.photoY > 50, 'Photo should shift downward on scroll');
  assert.ok(scrolled.photoScale > top.photoScale, 'Photo should subtly zoom in on scroll');
  assert.ok(scrolled.textY < 0, 'Foreground text should lift upward in counterpoint');
  assert.ok(scrolled.textOpacity < 1 && scrolled.textOpacity >= 0.28);
  assert.ok(scrolled.scrollVeilOpacity > 0);
});

test('computeParallaxFrame applies pointer tilt only when enablePointer is true', () => {
  const desktop = computeParallaxFrame({
    scrollProgress: 0,
    pointerX: 1,
    pointerY: -0.5,
    enablePointer: true,
  });
  const touch = computeParallaxFrame({
    scrollProgress: 0,
    pointerX: 1,
    pointerY: -0.5,
    enablePointer: false,
  });

  assert.ok(desktop.photoX < 0);
  assert.ok(desktop.photoRotateY > 0);
  assert.ok(desktop.lightX > 0);
  assert.equal(touch.photoX, 0);
  assert.equal(touch.photoRotateY, 0);
  assert.equal(touch.lightX, 0);
});
