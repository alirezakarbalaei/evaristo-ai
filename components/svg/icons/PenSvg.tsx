import * as React from "react"
import { SVGProps } from "react"
const PenSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <path
      stroke="#FC0"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M13.78 3.795a2.245 2.245 0 0 1 3.116-.303l1.733 1.347a2.142 2.142 0 0 1 .72 2.984c-.034.054-9.537 11.942-9.537 11.942a1.699 1.699 0 0 1-1.31.632l-3.638.046-.82-3.47c-.115-.489 0-1.001.316-1.396l9.42-11.782Z"
      clipRule="evenodd"
    />
    <path
      stroke="#FC0"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m12.02 6.001 5.453 4.187"
    />
  </svg>
)
export default PenSvg
