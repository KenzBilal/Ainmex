"use client";
import { useState } from "react";
import Diagram from "@/components/home/Diagram";
import { ProductArt } from "@/components/home/CategoryGrid";
import { Box, DraftingCompass } from "lucide-react";
const captions: Record<string, string> = {
  "electrical-solutions": "Circuit breaker",
  "mechanical-components": "Valve",
  "automation-control": "PLC rack",
  construction: "Safety helmet",
  "oil-gas": "Filter element",
  "fire-safety": "Fire extinguisher",
};
export default function ProductView({ slug }: { slug: string }) {
  const [drawing, change] = useState(false);
  return (
    <div className={"blueprint" + (drawing ? " outlined" : "")}>
      <div className="example" key={String(drawing)}>
        {drawing ? <Diagram slug={slug} /> : <ProductArt slug={slug} />}
      </div>
      <div className="exampleBar">
        <small>
          {drawing
            ? captions[slug] + " · illustrative only"
            : "Product illustration"}
        </small>
        <button aria-pressed={drawing} onClick={() => change(!drawing)}>
          {drawing ? (
            <>
              <Box size={17} /> Products
            </>
          ) : (
            <>
              <DraftingCompass size={17} /> Sample drawing
            </>
          )}
        </button>
      </div>
    </div>
  );
}
