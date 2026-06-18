interface BadgeProps {
  statut: string
}

const STATUS_CLASS: Record<string, string> = {
  'Disponible': 'badge-green',
  'Emprunté':   'badge-amber',
  'Réservé':    'badge-blue',
  'En cours':   'badge-blue',
  'En retard':  'badge-red',
  'Rendu':      'badge-green',
}

function Badge({ statut }: BadgeProps) {
  return (
    <span className={`badge ${STATUS_CLASS[statut] ?? 'badge-blue'}`}>
      {statut}
    </span>
  )
}

export default Badge
