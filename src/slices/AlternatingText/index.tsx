"use client";

import { Bounded } from "@/components/Bounded";

import clsx from "clsx";

// Utility functions
const asText = (content: any): string => {
  if (!content?.value) return "";
  return content.value.map((item: any) => item.content?.text || "").join("");
};

/**
 * Props for `AlternatingText`.
 */
export type AlternatingTextProps = {
  slice: {
    slice_type: string;
    variation: string;
    primary: {
      text_group: Array<{
        heading: any;
        body: any;
      }>;
    };
    items: any[];
  };
};

/**
 * Component for "AlternatingText" Slices.
 */
const AlternatingText = ({ slice }: AlternatingTextProps): JSX.Element => {
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="alternating-text-container relative bg-yellow-300 text-sky-950"
    >
      <div>
        <div className="relative z-[100] grid">
          {slice.primary.text_group.map((item, index) => (
            <div
              key={asText(item.heading)}
              className="alternating-section grid h-screen place-items-center gap-x-12 md:grid-cols-2"
            >
              <div
                className={clsx(
                  index % 2 === 0 ? "col-start-1" : "md:col-start-2",

                  "rounded-lg p-4 backdrop-blur-lg max-md:bg-white/30",
                )}
              >
                <h2 className="text-balance text-6xl font-bold">
                  {asText(item.heading)}
                </h2>
                <div className="mt-4 text-xl">
                  {asText(item.body)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Bounded>
  );
};

export default AlternatingText;
