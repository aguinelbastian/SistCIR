import { Badge } from '@/components/ui/badge'

export function ProcedureBadge({ weight }: { weight: number }) {
  if (weight >= 8) {
    return (
      <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-transparent font-medium">
        Alta ({weight})
      </Badge>
    )
  }
  if (weight >= 4) {
    return (
      <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-transparent font-medium">
        Média ({weight})
      </Badge>
    )
  }
  return (
    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-transparent font-medium">
      Baixa ({weight})
    </Badge>
  )
}
