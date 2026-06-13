"use client"
import { useEffect } from "react"

export function ScrollSpy() {
  useEffect(() => {
    const sections = [
      "sec-hero",
      "sec-features",
      "sec-diferencial",
      "sec-precos",
      "sec-depoimentos",
    ]
    const navItems = document.querySelectorAll<HTMLElement>(".sidebar-nav li[data-target]")

    function onScroll() {
      const scrollY = window.scrollY + window.innerHeight * 0.35
      let current = sections[0]
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollY) current = id
      }
      navItems.forEach((li) => {
        li.classList.toggle("active", li.dataset.target === current)
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()

    navItems.forEach((li) => {
      li.addEventListener("click", () => {
        const el = document.getElementById(li.dataset.target ?? "")
        if (el) el.scrollIntoView({ behavior: "smooth" })
      })
    })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return null
}
