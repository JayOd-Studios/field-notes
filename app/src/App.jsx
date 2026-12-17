"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import { MotionContext, useMotionEnabled } from "./motion.jsx";
import ArchiveSection from "./components/ArchiveSection.jsx";
import IssueSection from "./components/IssueSection.jsx";
import LeadStory from "./components/LeadStory.jsx";
import Masthead from "./components/Masthead.jsx";
import ScrollChrome from "./components/ScrollChrome.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SubscribeSection from "./components/SubscribeSection.jsx";

export default function App() {
  const motion = useMotionEnabled();
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [filterEpoch, setFilterEpoch] = useState(0);
  const [inLocalGallery, setInLocalGallery] = useState(false);
  const menuBtnRef = useRef(null);
  const navRef = useRef(null);
  const leadArtRef = useRef(null);

  useEffect(() => {
    if (!menuOpen || !motion || !navRef.current || typeof navRef.current.animate !== "function") return;

    const animation = navRef.current.animate(
      [
        { opacity: 0, transform: "translateY(-6px)" },
        { opacity: 1, transform: "none" }
      ],
      { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );

    return () => animation.cancel();
  }, [menuOpen, motion]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    setInLocalGallery(
      !window.location.hostname.endsWith(".github.io") &&
      window.location.pathname.includes("/field-notes/")
    );
  }, []);

  useEffect(() => {
    const node = leadArtRef.current;
    if (!motion || !node) return;

    let ticking = false;
    const update = () => {
      const rect = node.getBoundingClientRect();
      const progress = Math.max(
        -1,
        Math.min(1, (window.innerHeight * 0.5 - (rect.top + rect.height / 2)) / window.innerHeight)
      );
      node.style.setProperty("--shift", (progress * 14).toFixed(1) + "px");
      ticking = false;
    };
    const request = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      node.style.removeProperty("--shift");
    };
  }, [motion]);

  function toggleMenu() {
    setMenuOpen((open) => !open);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function applyFilter(kind, { scroll = false } = {}) {
    setFilter(kind);
    setFilterEpoch((epoch) => epoch + 1);

    if (scroll) {
      document.getElementById("issue")?.scrollIntoView({
        behavior: motion ? "smooth" : "auto",
        block: "start"
      });
    }
  }

  function handleFilterNav(kind) {
    setMenuOpen(false);
    setFilter(kind);
    setFilterEpoch((epoch) => epoch + 1);

    window.requestAnimationFrame(() => {
      document.getElementById("issue")?.scrollIntoView({
        behavior: motion ? "smooth" : "auto",
        block: "start"
      });
    });
  }

  function handleSubscribe() {
    const section = document.getElementById("about");
    if (!section) return;

    section.scrollIntoView({
      behavior: motion ? "smooth" : "auto",
      block: "start"
    });

    const focusEmail = () => {
      document.getElementById("email")?.focus({ preventScroll: true });
    };

    if (motion) {
      window.setTimeout(focusEmail, 450);
    } else {
      focusEmail();
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider value={motion}>
        <a className="skip" href="#main">Skip to content</a>
        {inLocalGallery && (
          <a className="back-gallery" href="../index.html">
            <span aria-hidden="true">←</span> All samples
          </a>
        )}
        <ScrollChrome />
        <Masthead
          menuOpen={menuOpen}
          onToggleMenu={toggleMenu}
          onCloseMenu={closeMenu}
          onFilterNav={handleFilterNav}
          onSubscribe={handleSubscribe}
          menuBtnRef={menuBtnRef}
          navRef={navRef}
        />
        <main id="main">
          <LeadStory leadArtRef={leadArtRef} />
          <IssueSection filter={filter} filterEpoch={filterEpoch} onFilter={applyFilter} />
          <ArchiveSection />
          <SubscribeSection />
        </main>
        <SiteFooter />
      </MotionContext.Provider>
    </MotionConfig>
  );
}
