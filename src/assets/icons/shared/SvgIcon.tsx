import type { ReactNode, SVGProps } from "react";

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  "width" | "height" | "viewBox" | "color" | "fill" | "stroke" | "children"
> {
  width?: number;
  height?: number;
}

export type IconComponent = (props: IconProps) => ReactNode;

interface SvgIconProps extends IconProps {
  viewBox: string;
  children: ReactNode;
  variant?: "stroke" | "fill";
}

export function SvgIcon({
  width = 20,
  height = 20,
  viewBox,
  children,
  variant = "stroke",
  ...rest
}: SvgIconProps) {
  const isFill = variant === "fill";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={viewBox}
      fill={isFill ? "currentColor" : "none"}
      stroke={isFill ? "none" : "currentColor"}
      strokeWidth={isFill ? undefined : 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}
