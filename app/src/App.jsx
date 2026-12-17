"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import { ScrollTrigger } from "./gsap.js";
import { MotionContext, useMotionEnabled, useMounted } from "./motion.jsx";
import ArchiveSection from "./components/ArchiveSection.jsx";
import IssueSection from "./components/IssueSection.jsx";
import LeadStory from "./components/LeadStory.jsx";
import Masthead from "./components/Masthead.jsx";
import ScrollChrome from "./components/ScrollChrome.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SubscribeSection from "./components/SubscribeSection.jsx";

export default function App() {
  const motion = useMotionEnabled();
  const mounted = useMounted();
  const motionReady = motion && mounted;
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [filterEpoch, setFilterEpoch] = useState(0);
  const [inLocalGallery, setInLocalGallery] = useState(false);
  const menuBtnRef = useRef(null);
  const navRef = useRef(null);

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
    if (!motionReady) return;

    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 700);
    window.addEventListener("load", refresh);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
    };
  }, [motionReady]);

  function refreshScroll() {
    if (!motionReady) return;
    window.setTimeout(() => ScrollTrigger.refresh(), 80);
  }

  function toggleMenu() {
    setMenuOpen((open) => !open);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function applyFilter(kind, { scroll = false } = {}) {
    setFilter(kind);
    setFilterEpoch((epoch) => epoch + 1);
    refreshScroll();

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
    refreshScroll();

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
          <LeadStory />
          <IssueSection filter={filter} filterEpoch={filterEpoch} onFilter={applyFilter} />
          <ArchiveSection />
          <SubscribeSection />
        </main>
        <SiteFooter />
      </MotionContext.Provider>
    </MotionConfig>
  );
}
