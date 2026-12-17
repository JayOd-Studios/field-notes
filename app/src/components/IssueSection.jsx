import { MotionButton } from "@/components/ui/motion-button";
import { pieces } from "../content.js";
import PieceRow from "./PieceRow.jsx";
import Reveal from "./Reveal.jsx";

const filters = [
  { kind: "all", label: "All" },
  { kind: "essay", label: "Essays" },
  { kind: "walk", label: "Walks" },
  { kind: "interview", label: "Interviews" }
];

export default function IssueSection({ filter, filterEpoch, onFilter }) {
  const visibleCount = pieces.filter(
    (piece) => filter === "all" || piece.kind === filter
  ).length;

  return (
    <section className="issue" id="issue" aria-labelledby="issueTitle">
      <Reveal as="header" className="section-head" index={0}>
        <div>
          <p className="kicker">In this issue</p>
          <h2 id="issueTitle">Six pieces, one season</h2>
        </div>
        <div className="filters" role="group" aria-label="Filter the issue">
          {filters.map(({ kind, label }) => (
            <MotionButton
              key={kind}
              type="button"
              variant="ghost"
              size="sm"
              className="chip h-auto focus-visible:ring-0"
              aria-pressed={filter === kind}
              onClick={() => onFilter(kind)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
            >
              {label}
            </MotionButton>
          ))}
        </div>
      </Reveal>

      <ol className="pieces" role="list">
        {pieces.map((piece, index) => (
          <PieceRow
            key={piece.id}
            piece={piece}
            index={index}
            visible={filter === "all" || piece.kind === filter}
            filterEpoch={filterEpoch}
          />
        ))}
      </ol>

      <p className="empty" id="issueEmpty" hidden={visibleCount !== 0}>
        Nothing in this section yet.{" "}
        <button
          className="link-btn"
          type="button"
          id="showAll"
          onClick={() => onFilter("all")}
        >
          Show everything
        </button>
      </p>
    </section>
  );
}
