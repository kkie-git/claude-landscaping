import { useId, useState } from "react";
import LazyImage from "./LazyImage";
import type { GalleryItem } from "../data/gallery";

interface BeforeAfterCardProps {
  item: GalleryItem;
}

export default function BeforeAfterCard({ item }: BeforeAfterCardProps) {
  const [showAfter, setShowAfter] = useState(false);
  const labelId = useId();

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest-100">
      <div className="relative h-64 w-full sm:h-72">
        <LazyImage
          src={item.before}
          alt={`${item.title}: before — ${item.beforeAlt}`}
          wrapperClassName={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
            showAfter ? "opacity-0" : "opacity-100"
          }`}
          className="h-full w-full object-cover"
        />
        <LazyImage
          src={item.after}
          alt={`${item.title}: after — ${item.afterAlt}`}
          wrapperClassName={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
            showAfter ? "opacity-100" : "opacity-0"
          }`}
          className="h-full w-full object-cover"
        />
        <span
          id={labelId}
          className="absolute left-4 top-4 rounded-full bg-forest-950/80 px-3 py-1 text-sm font-semibold text-white"
        >
          {showAfter ? "After" : "Before"}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 p-5">
        <h3 className="text-lg font-semibold text-forest-900">{item.title}</h3>
        <div
          role="group"
          aria-labelledby={labelId}
          className="inline-flex overflow-hidden rounded-full ring-1 ring-forest-200"
        >
          <button
            type="button"
            aria-pressed={!showAfter}
            onClick={() => setShowAfter(false)}
            className={`px-4 py-1.5 text-sm font-semibold transition-colors ${
              !showAfter ? "bg-forest-800 text-white" : "bg-white text-forest-700 hover:bg-forest-50"
            }`}
          >
            Before
          </button>
          <button
            type="button"
            aria-pressed={showAfter}
            onClick={() => setShowAfter(true)}
            className={`px-4 py-1.5 text-sm font-semibold transition-colors ${
              showAfter ? "bg-forest-800 text-white" : "bg-white text-forest-700 hover:bg-forest-50"
            }`}
          >
            After
          </button>
        </div>
      </div>
    </div>
  );
}
