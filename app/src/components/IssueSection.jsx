import { HoverEffect } from "@/components/ui/card-hover-effect";
import { MotionButton } from "@/components/ui/motion-button";
import SplitText from "@/components/SplitText";
import { pieces } from "../content.js";
import PieceRow from "./PieceRow.jsx";

const filters = [
  { kind: "all", label: "All" },
  { kind: "essay", label: "Essays" },
  { kind: "walk", label: "Walks" },
  { kind: "interview", label: "Interviews" }
];

export default function IssueSection({ filter, filterEpoch, onFilter }) {
  const visiblePieces = pieces.filter(
    (piece) => filter === "all" || piece.kind === filter
  );
  const visibleCount = visiblePieces.length;

  return (
    <section className="issue" id="issue" aria-labelledby="issueTitle">
      <header className="section-head">
        <div>
          <p className="kicker">In this issue</p>
          <div id="issueTitle" className="section-title-wrap">
            <SplitText
              text="Six pieces, one season"
              tag="h2"
              splitType="words"
              mask
              effect="rise"
              trigger="view"
              delay={70}
              duration={0.9}
              textAlign="left"
              className="section-title"
            />
          </div>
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
      </header>

      <HoverEffect
        items={visiblePieces}
        className="pieces-hover"
        itemClassName="piece-hover-item"
        hoverClassName="piece-hover-bg"
        wrapperRole="none"
        role="list"
        aria-label="Contents"
        renderItem={(piece, index, hovered) => (
          <PieceRow piece={piece} index={index} hovered={hovered} filterEpoch={filterEpoch} />
        )}
      />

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
