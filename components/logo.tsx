import type * as React from "react"

export function LogoMark(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path d="M8.4 4.5L4 19.5H6.5L10.9 4.5H8.4Z" fill="currentColor" />
      <path
        d="M17.5 4.5L13.1 19.5H15.6L20 4.5H17.5Z"
        fill="currentColor"
        fillOpacity="0.5"
      />
    </svg>
  )
}

export function getLogoMarkSVG(color = "currentColor") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.4 4.5L4 19.5H6.5L10.9 4.5H8.4Z" fill="${color}"/><path d="M17.5 4.5L13.1 19.5H15.6L20 4.5H17.5Z" fill="${color}" fill-opacity="0.5"/></svg>`
}
