<script lang="ts">
  import { resolve } from '$app/paths';
</script>

<footer class="mono">
  <span>© Lukas Stracke, {new Date().getFullYear()}</span>
  <nav aria-label="Site">
    <a href={resolve('/colophon')}>Colophon</a>
    <a href={resolve('/imprint')}>Imprint</a>
  </nav>
</footer>

<style>
  footer {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding-block: 24px 32px;
    margin-top: 48px;
    border-top: 1px solid var(--line);
    font-size: 12px;
    color: var(--muted);
  }
  nav {
    display: flex;
    gap: 20px;
  }
  a {
    transition: color 150ms ease;
  }
  a:hover {
    color: var(--fg);
  }
</style>
