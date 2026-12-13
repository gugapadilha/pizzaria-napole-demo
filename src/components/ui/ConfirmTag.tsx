interface ConfirmTagProps {
  /** What still needs the owner's confirmation, read by screen readers and shown on hover. */
  what: string;
  label?: string;
}

/** Visible marker for facts we could not verify. Remove once the owner confirms. */
export function ConfirmTag({ what, label = "a confirmar" }: ConfirmTagProps) {
  return (
    <span className="confirm" title={`${what}: a confirmar com a casa`}>
      {label}
      <span className="visually-hidden">: {what}</span>
    </span>
  );
}
