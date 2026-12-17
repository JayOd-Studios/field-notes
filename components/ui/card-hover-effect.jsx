import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { useState } from "react";

export const HoverEffect = ({
  items,
  className,
  renderItem,
  itemClassName,
  hoverClassName,
  cardClassName,
  wrapperRole,
  ...props
}) => {
  let [hoveredIndex, setHoveredIndex] = useState(null);
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3  py-10",
        className
      )}
      {...props}
    >
      {items.map((item, idx) => {
        const Tag = item?.href ? "a" : "div";
        const linkProps = item?.href ? { href: item.href } : {};
        return (
          <Tag
            {...linkProps}
            role={item?.href ? undefined : wrapperRole}
            key={item?.key ?? item?.id ?? item?.link ?? idx}
            className={cn(
              "relative group  block p-2 h-full w-full",
              itemClassName
            )}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            onFocus={() => setHoveredIndex(idx)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setHoveredIndex(null);
              }
            }}
          >
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.span
                  className={cn(
                    "absolute inset-0 h-full w-full bg-neutral-200 dark:bg-slate-800/[0.8] block  rounded-3xl",
                    hoverClassName
                  )}
                  layoutId="hoverBackground"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: {
                      duration: reduceMotion ? 0 : 0.15,
                      layout: { duration: reduceMotion ? 0 : 0.2 },
                    },
                  }}
                  exit={{
                    opacity: 0,
                    transition: {
                      duration: reduceMotion ? 0 : 0.15,
                      delay: reduceMotion ? 0 : 0.2,
                      layout: { duration: reduceMotion ? 0 : 0.2 },
                    },
                  }}
                />
              )}
            </AnimatePresence>
            {renderItem ? (
              renderItem(item, idx, hoveredIndex === idx)
            ) : (
              <Card className={cardClassName}>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </Card>
            )}
          </Tag>
        );
      })}
    </div>
  );
};

export const Card = ({
  className,
  children
}) => {
  return (
    <div
      className={cn(
        "rounded-2xl h-full w-full p-4 overflow-hidden bg-black border border-transparent dark:border-white/[0.2] group-hover:border-slate-700 relative z-20",
        className
      )}
    >
      <div className="relative z-50">
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};
export const CardTitle = ({
  className,
  children
}) => {
  return (
    <h4 className={cn("text-zinc-100 font-bold tracking-wide mt-4", className)}>
      {children}
    </h4>
  );
};
export const CardDescription = ({
  className,
  children
}) => {
  return (
    <p
      className={cn(
        "mt-8 text-zinc-400 tracking-wide leading-relaxed text-sm",
        className
      )}
    >
      {children}
    </p>
  );
};
