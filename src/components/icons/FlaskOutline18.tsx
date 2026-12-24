import type { SVGProps } from "react";

export type FlaskOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function FlaskOutline18({ strokeWidth = 1.5, ...props }: FlaskOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><line x1="5.068" y1="11.25" x2="12.932" y2="11.25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><path d="M7.25,1.75V7l-3.628,7.065c-.513,.998,.212,2.185,1.334,2.185H13.044c1.122,0,1.847-1.187,1.334-2.185l-3.628-7.065V1.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><line x1="5.75" y1="1.75" x2="12.25" y2="1.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/></svg>
  );
}
