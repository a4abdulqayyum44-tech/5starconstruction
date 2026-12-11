// Small uppercase label with an orange dash, used above section headings.
export default function Eyebrow({ children, light = false }) {
  return <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{children}</span>;
}
