"use client"
import { useSinistres } from "@/contexts/SinistresContext"
import { type Dossier, TYPOLOGIES, RESPONSABILITES } from "@/types/sinistre"
import { Edit, Eye, Calendar, AlertCircle, TrendingUp } from "lucide-react"

interface DossiersListProps {
  onSelectDossier: (dossier: Dossier) => void
  onEditDossier: (dossier: Dossier) => void
}

export default function DossiersList({ onSelectDossier, onEditDossier }: DossiersListProps) {
  const { dossiers } = useSinistres()

  const getCompletionRate = (dossier: Dossier) => {
    const completed = dossier.checklist.filter((item) => item.completed).length
    return Math.round((completed / dossier.checklist.length) * 100)
  }

  if (dossiers.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-full flex items-center justify-center border-2 border-primary shadow">
          <AlertCircle size={48} className="text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-primary mb-4">Aucun dossier créé</h3>
        <p className="text-base text-light max-w-md mx-auto mb-8">
          Commencez par créer votre premier dossier sinistre pour gérer vos déclarations efficacement.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-primary mb-2">Dossiers Sinistres</h2>
        <p className="text-base text-light">Gérez et suivez vos dossiers de sinistres automobile</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dossiers.map((dossier) => {
          const completionRate = getCompletionRate(dossier)

          return (
            <div key={dossier.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-1">{dossier.id}</h3>
                  <div className="flex items-center gap-2 text-sm text-light">
                    <Calendar size={14} />
                    {new Date(dossier.dateCreation).toLocaleDateString("fr-FR")}
                  </div>
                </div>
                <span className={`${dossier.kycStatus === "OK" ? "badge-ok" : "badge-warning"}`}>
                  {dossier.kycStatus}
                </span>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-white border border-primary rounded-xl p-4">
                  <p className="text-sm font-semibold mb-1 text-light">Typologie</p>
                  <p className="text-base font-medium text-primary">
                    {TYPOLOGIES[dossier.typologie as keyof typeof TYPOLOGIES]}
                  </p>
                </div>

                <div className="bg-white border border-primary rounded-xl p-4">
                  <p className="text-sm font-semibold mb-1 text-light">Responsabilité</p>
                  <p className="text-base font-medium text-primary">
                    {RESPONSABILITES[dossier.responsabilite as keyof typeof RESPONSABILITES]}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={16} className="text-primary" />
                    <span className="text-sm font-semibold text-primary">Progression</span>
                  </div>
                  <span className="text-sm font-bold text-primary">{completionRate}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${completionRate}%` }}></div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => onSelectDossier(dossier)}
                  className="btn-secondary flex-1 flex items-center justify-center gap-2"
                >
                  <Eye size={16} />
                  Voir
                </button>
                <button
                  onClick={() => onEditDossier(dossier)}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <Edit size={16} />
                  Modifier
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
