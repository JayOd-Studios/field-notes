import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { MotionButton } from "@/components/ui/motion-button";
import Reveal from "./Reveal.jsx";

export default function SubscribeSection() {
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
      <Reveal as="div" index={0}>
        <p className="kicker">The small print</p>
        <h2 id="subscribeTitle">Four issues a year. No adverts. No algorithm.</h2>
        <p className="subscribe-copy">
          Field Notes is written by six people and read by 2,400. A year costs £18, and every issue is printed in one colour on paper we can name.
        </p>
      </Reveal>

      <Reveal
        as="form"
        className={`signup${confirmed ? " is-confirmed" : ""}`}
        id="signup"
        noValidate
        onSubmit={handleSubmit}
        index={1}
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
          <MotionButton
            className="solid h-auto rounded-none focus-visible:ring-0"
            type="submit"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
          >
            Subscribe
          </MotionButton>
        </div>
        <p className="error" id="emailError" role="alert">{error}</p>
        <p className="fine">{fine}</p>
      </Reveal>
    </section>
  );
}
