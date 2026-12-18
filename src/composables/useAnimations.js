import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function animateHero(elements) {
  if (prefersReducedMotion() || !elements.length) {
    return
  }

  gsap.from(elements, {
    opacity: 0,
    y: 28,
    duration: 0.85,
    stagger: 0.1,
    ease: 'power3.out',
  })
}

export function animateScrollReveal(selector, trigger) {
  if (prefersReducedMotion()) {
    return () => {}
  }

  const items = document.querySelectorAll(selector)
  if (!items.length) {
    return () => {}
  }

  const animation = gsap.from(items, {
    scrollTrigger: {
      trigger: trigger || items[0],
      start: 'top 88%',
      once: true,
    },
    opacity: 0,
    y: 36,
    duration: 0.65,
    stagger: 0.12,
    ease: 'power2.out',
  })

  return () => {
    animation.scrollTrigger?.kill()
    animation.kill()
  }
}

export function animatePageHeader(elements) {
  if (prefersReducedMotion() || !elements.length) {
    return
  }

  gsap.from(elements, {
    opacity: 0,
    y: 20,
    duration: 0.7,
    stagger: 0.08,
    ease: 'power2.out',
  })
}
