"use client"

import { useState } from "react"
import Header from "./Header"
import DossiersList from "./DossiersList"
import DossierForm from "./DossierForm"
import DossierDetail from "./DossierDetail"
import type { Dossier } from "@/types/sinistre"

type View = "list" | "form" | "detail"

export default function MainApp() {
  const [currentView, setCurrentView] = useState<View>("list")
  const [selectedDossierId, setSelectedDossierId] = useState<string | null>(null)
  const [editingDossier, setEditingDossier] = useState<Dossier | null>(null)

  const showList = () => {
    setCurrentView("list")
    setSelectedDossierId(null)
    setEditingDossier(null)
  }

  const showForm = (dossier?: Dossier) => {
    setCurrentView("form")
    setEditingDossier(dossier || null)
  }

  const showDetail = (dossier: Dossier) => {
    setCurrentView("detail")
    setSelectedDossierId(dossier.id)
  }

  return (
    <div className="min-h-screen bg-background text-main transition-all duration-300">
      <Header onNewDossier={() => showForm()} currentView={currentView} />

      <main className="container py-8">
        <div className="animate-fade-in">
          {currentView === "list" && <DossiersList onSelectDossier={showDetail} onEditDossier={showForm} />}

          {currentView === "form" && <DossierForm dossier={editingDossier} onCancel={showList} onSuccess={showList} />}

          {currentView === "detail" && selectedDossierId && (
            <DossierDetail
              dossierId={selectedDossierId}
              onBack={showList}
              onEdit={() => {
                if (typeof window !== "undefined") {
                  const dossier = selectedDossierId
                    ? JSON.parse(localStorage.getItem("axa-dossiers-sinistres") || "[]").find(
                        (d: any) => d.id === selectedDossierId,
                      )
                    : null
                  showForm(dossier)
                }
              }}
            />
          )}
        </div>
      </main>
    </div>
  )
}
