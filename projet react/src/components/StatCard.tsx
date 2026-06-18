interface StatCardProps {
  icon:      string
  label:     string
  value:     number
  bgColor:   string
  textColor: string
}

function StatCard({ icon, label, value, bgColor, textColor }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-3">
        <span className="text-3xl">{icon}</span>
        <div
          className="text-xs font-medium px-2.5 py-1 rounded-full"
          style={{ background: bgColor, color: textColor }}
        >
          {value}
        </div>
      </div>
      <div className="font-serif text-3xl font-semibold" style={{ color: '#1a3a2a' }}>
        {value}
      </div>
      <div className="text-sm mt-1" style={{ color: '#5a5a5a' }}>{label}</div>
    </div>
  )
}

export default StatCard
