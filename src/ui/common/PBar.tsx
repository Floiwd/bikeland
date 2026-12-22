export const PBar = ({ v, color }: { v: number; color?: string }) => (
  <div className="pbar"><i style={{ width: `${Math.max(0, Math.min(1, v)) * 100}%`, background: color }} /></div>
)
