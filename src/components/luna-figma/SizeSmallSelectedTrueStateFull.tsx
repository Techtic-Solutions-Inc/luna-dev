/**
 * Luna generated shared component
 * Figma componentId: 41:31
 * Component: SizeSmallSelectedTrueStateFull
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { figmaVariantProps } from "./FigmaVariantSwitch";
import { SocialRatingFull } from "./SocialRatingFull";
export function SizeSmallSelectedTrueStateFull({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <button data-figma-node="I2270:16933;2615:382325" data-figma-component="41:31" type="button" aria-label="Testimonial rating star" data-figma-action="act_3401d440f163" {...figmaVariantProps("41:27")} className={`box-border w-[20px] h-[20px] block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <SocialRatingFull data-figma-node="I2270:16933;2615:382325;2615:382304" data-figma-component="41:24" className="box-border w-[20px] h-[20px] absolute left-[0px] top-[0px]" />
  </button>
  );
}
