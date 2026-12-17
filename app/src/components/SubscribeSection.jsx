import { useRef, useState } from "react";

import Magnet from "@/components/Magnet";
import { Input } from "@/components/ui/input";
import { Marquee } from "@/components/ui/marquee";
import { MotionButton } from "@/components/ui/motion-button";
import { NumberTicker } from "@/components/ui/number-ticker";
import { useMotionReady } from "../motion.jsx";

export default function SubscribeSection() {
  const motionReady = useMotionReady();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [fine, setFine] = useState("A sample form — nothing is sent or stored.");
  const [confirmed, setConfirmed] = useState(false);
  const inputRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    const value = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    if (!valid) {
      setError("That address looks incomplete — try name@example.com.");
      inputRef.current?.focus();
      return;
    }

    setError("");
    setEmail("");
    setFine("Thanks — in a live build this would confirm by email. This sample sends nothing.");
    setConfirmed(false);
    window.requestAnimationFrame(() => setConfirmed(true));
  }

  return (
    <section className="subscribe" id="about" aria-labelledby="subscribeTitle">
      <div className="subscribe-lead">
        <p className="kicker">The small print</p>
        <h2 id="subscribeTitle" className="sr-only">
          Four issues a year. No adverts. No algorithm.
        </h2>
        <Marquee
          pauseOnHover
          repeat={4}
          className="smallprint-marquee"
          aria-hidden="true"
        >
          <span className="smallprint-phrase">Four issues a year.</span>
          <span className="smallprint-dot">·</span>
          <span className="smallprint-phrase">No adverts.</span>
          <span className="smallprint-dot">·</span>
          <span className="smallprint-phrase">No algorithm.</span>
          <span className="smallprint-dot">·</span>
        </Marquee>
        <p className="subscribe-copy">
          Field Notes is written by six people and read by{" "}
          <NumberTicker value={2400} className="number-inline" />.{" "}
          A year costs £<NumberTicker value={18} className="number-inline" />, and every issue is printed in one colour on paper we can name.
        </p>
      </div>

      <form
        className={`signup${confirmed ? " is-confirmed" : ""}`}
        id="signup"
        noValidate
        onSubmit={handleSubmit}
      >
        <label htmlFor="email">Email address</label>
        <div className="field">
          <Input
            ref={inputRef}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            aria-describedby="emailError"
            aria-invalid={error ? "true" : undefined}
            className="h-auto w-auto rounded-none shadow-none focus-visible:ring-0 aria-invalid:ring-0"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError("");
            }}
          />
          <Magnet
            padding={70}
            magnetStrength={6}
            maxOffset={8}
            disabled={!motionReady}
            wrapperClassName="magnet-subscribe"
            innerClassName="magnet-inner"
          >
            <MotionButton
              className="solid h-auto rounded-none focus-visible:ring-0"
              type="submit"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
            >
              <span className="solid-label">Subscribe</span>
            </MotionButton>
          </Magnet>
        </div>
        <p className="error" id="emailError" role="alert">{error}</p>
        <p className="fine">{fine}</p>
      </form>
    </section>
  );
}
