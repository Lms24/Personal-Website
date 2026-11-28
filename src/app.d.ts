// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
// and what to do when importing types
declare namespace App {
  // interface Locals {}
  // interface PageData {}
  // interface Error {}
  // interface Platform {}
}

// @sveltejs/enhanced-img only types plain `?enhanced` imports. We also pass
// widths (`?enhanced&w=400;200`), which its `*?enhanced` pattern doesn't match.
declare module '#lib/assets/*' {
  import type { Picture } from 'vite-imagetools';

  const value: Picture;
  export default value;
}
