// @ts-nocheck
"use client";

import { useEffect } from "react";

export default function ClientScripts() {
  useEffect(() => {
    
          // ---------- Mobile menu toggle ----------
          const burger = document.getElementById("burger");
          const navLinks = document.getElementById("navLinks");
          burger.addEventListener("click", () => {
            burger.classList.toggle("open");
            navLinks.classList.toggle("open");
          });
          navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
              burger.classList.remove("open");
              navLinks.classList.remove("open");
            });
          });
    
          // ---------- Active nav link on scroll ----------
          const sections = ["home", "about", "services", "work", "process", "contact"]
            .map((id) => document.getElementById(id))
            .filter(Boolean);
          const navAnchors = navLinks.querySelectorAll("a");
          const sectionObserver = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  const id = entry.target.getAttribute("id");
                  navAnchors.forEach((a) => {
                    a.classList.toggle(
                      "active",
                      a.getAttribute("href") === "#" + id,
                    );
                  });
                }
              });
            },
            { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
          );
          sections.forEach((s) => sectionObserver.observe(s));
    
          // ---------- Scroll reveal ----------
          const revealEls = document.querySelectorAll(".reveal:not(.in)");
          document.querySelectorAll("section").forEach((section) => {
            section.querySelectorAll(".reveal").forEach((el, index) => {
              el.style.setProperty("--reveal-delay", `${Math.min(index * 90, 540)}ms`);
            });
          });
          const io = new IntersectionObserver(
            (entries) => {
              entries.forEach((e) => {
                if (e.isIntersecting) {
                  e.target.classList.add("in");
                  io.unobserve(e.target);
                }
              });
            },
            { threshold: 0.15 },
          );
          revealEls.forEach((el) => io.observe(el));
    
          const sectionRevealObserver = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("section-in");
                  sectionRevealObserver.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.22 },
          );
          document.querySelectorAll("section").forEach((section) => {
            sectionRevealObserver.observe(section);
          });
    
          // ---------- Magnetic buttons ----------
          document.querySelectorAll(".magnetic").forEach((btn) => {
            btn.addEventListener("mousemove", (e) => {
              const r = btn.getBoundingClientRect();
              const x = e.clientX - r.left - r.width / 2;
              const y = e.clientY - r.top - r.height / 2;
              btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
            });
            btn.addEventListener("mouseleave", () => {
              btn.style.transform = "translate(0,0)";
            });
          });
    
          // ---------- Contact form email submit ----------
          const contactForm = document.getElementById("contactForm");
          const submitBtn = document.getElementById("submitBtn");
          const formMsg = document.getElementById("formMsg");
    
          if (contactForm) {
            contactForm.addEventListener("submit", async (event) => {
              event.preventDefault();
              const originalText = submitBtn.textContent;
    
              submitBtn.disabled = true;
              submitBtn.textContent = "Sending...";
              formMsg.style.opacity = 1;
              formMsg.style.color = "var(--cyan)";
              formMsg.textContent = "Sending your message...";
    
              try {
                const response = await fetch(contactForm.action, {
                  method: "POST",
                  body: new FormData(contactForm),
                  headers: {
                    Accept: "application/json",
                  },
                });
    
                if (!response.ok) {
                  throw new Error("Form submission failed");
                }
    
                contactForm.reset();
                formMsg.style.color = "var(--cyan)";
                formMsg.textContent =
                  "Message sent. We'll respond within one business day.";
              } catch (error) {
                formMsg.style.color = "var(--danger)";
                formMsg.textContent =
                  "Message could not send. Please email pesexpo.dev@gmail.com directly.";
              } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
              }
            });
          }
    
          // ---------- Growth calculator ----------
          const slider = document.getElementById("scaleSlider");
          const scaleValue = document.getElementById("scaleValue");
          const timeSaved = document.getElementById("timeSaved");
          const costSaved = document.getElementById("costSaved");
          const hiresSaved = document.getElementById("hiresSaved");
    
          function updateCalc() {
            const n = parseInt(slider.value, 10);
            scaleValue.textContent = n;
            const weeks = Math.max(1, Math.ceil(n / 10));
            const cost = n * 15;
            const team = Math.max(1, Math.ceil(n / 35));
            timeSaved.textContent = weeks + (weeks === 1 ? " week" : " weeks");
            costSaved.textContent = "$" + cost.toLocaleString();
            hiresSaved.textContent = team + (team === 1 ? " person" : " people");
          }
          slider.addEventListener("input", updateCalc);
          updateCalc();

          // ---------- Scroll to top button ----------
          const scrollTopBtn = document.getElementById("scrollToTopBtn");
          if (scrollTopBtn) {
            window.addEventListener("scroll", () => {
              if (window.scrollY > 400) {
                scrollTopBtn.classList.add("visible");
              } else {
                scrollTopBtn.classList.remove("visible");
              }
            });
            scrollTopBtn.addEventListener("click", () => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            });
          }
        
  }, []);

  return null;
}
