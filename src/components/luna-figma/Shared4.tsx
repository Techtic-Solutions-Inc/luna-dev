/**
 * Luna generated shared component
 * Figma componentId: 741:2411
 * Component: Shared4
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { figmaTextContent, useFigmaPayloadVersion } from "./figmaDisplay";

export function Shared4({
  className = "",
  titleNodeId = "I3047:21276;741:2399",
  fallbackTitle = "Hates to see me coming",
  ...rest
}: {
  className?: string;
  titleNodeId?: string;
  fallbackTitle?: string;
  [key: string]: unknown;
}) {
  useFigmaPayloadVersion();
  return (
  <div data-figma-node="3047:21276" data-figma-component="741:2411" className={`box-border w-[219px] h-[381px] overflow-hidden rounded-[6.07px] ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <div data-figma-node="I3047:21276;741:2397" className="box-border w-[218px] h-[381px] absolute left-[0px] top-[0px] rounded-[6.07px] block"></div>
    <div data-figma-node="I3047:21276;741:2398" className="box-border w-[211px] h-auto absolute left-[-20px] rounded-[3.64px] bottom-[-69px] flex flex-col items-start justify-end gap-[8.5px] pt-[8px] pr-[7px] pb-[8px] pl-[7px] bg-success">
      <p data-figma-node="I3047:21276;741:2399" className="box-border self-stretch min-w-0 h-auto min-h-[16px] shrink-0 font-almarai text-[14px] font-[400] leading-[16px] text-left text-text-primary">{figmaTextContent(titleNodeId, fallbackTitle)}</p>
      <div data-figma-node="I3047:21276;741:2400" className="box-border self-stretch min-w-0 h-[1px] shrink-0 bg-warning" />
      <div data-figma-node="I3047:21276;741:2401" className="box-border w-max max-w-[min(89px,100%)] h-[17px] max-[1439px]:h-auto max-[1439px]:min-h-[17px] shrink-0 rounded-full relative flex flex-row items-center justify-center gap-[6.07px] border-[rgba(200,164,126,0.2)] border-[0.61px] pt-[5.39px] pr-[6.39px] pb-[5.39px] pl-[6.39px]" style={{backgroundColor: "rgba(200, 164, 126, 0.1)"}}>
        <p data-figma-node="I3047:21276;741:2402" className="box-border w-max max-w-[min(74px,100%)] h-auto min-h-[11px] font-almarai text-[10px] font-[300] leading-[11px] text-left whitespace-nowrap text-text-primary">Instagram Feed</p>
      </div>
    </div>
  </div>
  );
}
