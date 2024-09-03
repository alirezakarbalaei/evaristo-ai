import * as React from "react"
import { SVGProps } from "react"

const LogoSvg = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={89}
    height={118}
    fill="none"
    {...props}
  >
    <path
      fill="#fff"
      d="M88.877 24.98C88.877 11.234 77.736.092 63.99.092H.1v66.106L14.103 78.69l14.002-12.492V28.059H60.91v16.957H44.485V72.97h6.275l10.15.03v16.956H.1l24.983 27.953h35.84L88.9 89.955V69.883c0-6.859-2.78-13.068-7.275-17.585l7.275-7.274V24.95l-.014.015-.008.014Z"
    />
  </svg>
)
export default LogoSvg
