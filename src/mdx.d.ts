// Type declaration for .mdx file imports.
// This tells TypeScript: "importing a .mdx file gives you a React component."
declare module '*.mdx' {
  import type { ComponentType } from 'react'
  const Component: ComponentType
  export default Component
}
