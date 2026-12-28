/** The switch and the segmented control. */
export const PICKERS = `.dn-switch {
  box-sizing: border-box;
  position: relative;
  flex: 0 0 auto;
  width: 36px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-border-l3);
  cursor: pointer;
}

.dn-switch[aria-checked='true'] {
  background: var(--dsw-alias-brand-primary);
}

.dn-switch:disabled {
  cursor: default;
  opacity: 0.5;
}

.dn-switch:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dn-switch__thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-label-primary-foreground);
  transition: transform 120ms ease;
}

.dn-switch[aria-checked='false'] .dn-switch__thumb {
  background: var(--dsw-alias-switch-thumb);
}

.dn-switch[aria-checked='true'] .dn-switch__thumb {
  transform: translateX(16px);
}

.dn-segmented {
  display: inline-grid;
  grid-auto-flow: column;
  align-self: flex-start;
  gap: 2px;
  padding: 4px;
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-module-platform));
}

.dn-segmented__tab {
  box-sizing: border-box;
  height: 28px;
  padding: 0 16px;
  border: none;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.12s ease, color 0.12s ease;
}

.dn-segmented__tab[aria-checked='true'] {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-soft);
}

.dn-segmented__tab:disabled {
  opacity: 0.4;
  cursor: default;
}

`
