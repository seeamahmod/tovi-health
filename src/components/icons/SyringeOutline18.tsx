import type { SVGProps } from "react";

export type SyringeOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function SyringeOutline18({ strokeWidth = 1.5, ...props }: SyringeOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><line x1="4.75" y1="13.25" x2="1.75" y2="16.25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><line x1="12.245" y1="5.755" x2="14.836" y2="3.164" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><line x1="16.25" y1="4.578" x2="13.422" y2="1.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><path d="M13.836,7.346l-5.611,5.611c-.188,.188-.442,.293-.707,.293h-2.768v-2.768c0-.265,.105-.52,.293-.707l5.611-5.611" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><line x1="9.24" y1="2.75" x2="15.25" y2="8.76" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><line x1="8.381" y1="6.437" x2="9.442" y2="7.497" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/><line x1="6.364" y1="8.455" x2="7.424" y2="9.515" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} fill="none"/></svg>
  );
}
