export function Field({ label, required, error, ...props }) {
  return <label className={`field-label ${error ? 'has-error' : ''}`}>{label} {required && <span>*</span>}<input {...props} className={error ? 'input-error' : ''} aria-invalid={Boolean(error)} aria-describedby={error ? `${props.name}-error` : undefined} required={required} />{error && <span id={`${props.name}-error`} className="field-error" role="alert">{error}</span>}</label>
}
