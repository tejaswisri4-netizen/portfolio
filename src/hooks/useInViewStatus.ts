import { useEffect, useRef, useState } from 'react'

/**
 * Tracks whether an element is currently inside the viewport (for pausing
 * off-screen animations) and whether it has ever entered (for count-up /
 * one-shot reveals).
 */
export function useInViewStatus(rootMargin = '80px 0px') {
  const ref = useRef<HTMLDivElement | null>(null)
  const [isInView, setIsInView] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setIsInView(true)
      setHasEntered(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
        if (entry.isIntersecting) setHasEntered(true)
      },
      { rootMargin, threshold: 0.08 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin])

  return { ref, isInView, hasEntered }
}
