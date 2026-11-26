'use client'

/**
 * An on/off switch with its label, as a real button with role="switch", so it
 * works from the keyboard and reads correctly to screen readers. Controlled:
 * pass `checked` and handle `onChange`. On is the red action fill.
 */
export function Toggle({
  checked,
  onChange,
  label,
  disabled = false,
  hideLabel = false,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
  disabled?: boolean
  /** Keep the label for screen readers but don't show it. */
  hideLabel?: boolean
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={hideLabel ? label : undefined}
      disabled={disabled}
      className="toggle"
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-track" aria-hidden="true">
        <span className="toggle-knob" />
      </span>
      {hideLabel ? null : <span>{label}</span>}
    </button>
  )
}
