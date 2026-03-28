import { useEffect } from 'react'

/**
 * useReveal — attaches IntersectionObserver to every element with class .reveal
 * on the page and adds .revealed when they enter the viewport.
 *
 * Drop this hook in any page component (call once at top level).
 * Add className="reveal" (plus optional "reveal-delay-1" etc.) to any element
 * you want to animate in on scroll.
 */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            // Stop observing once revealed — animation plays once
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
