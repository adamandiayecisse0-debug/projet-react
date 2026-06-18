// ─── Statuts ────────────────────────────────────────────────
export type BookStatus    = 'Disponible' | 'Emprunté' | 'Réservé'
export type EmpruntStatus = 'En cours'   | 'En retard' | 'Rendu'

// ─── Entités ─────────────────────────────────────────────────
export interface Book {
  id:     number
  title:  string
  author: string
  genre:  string
  status: BookStatus
  cover:  string
  isbn:   string
}

export interface Membre {
  id:             number
  prenom:         string
  nom:            string
  email:          string
  empruntsActifs: number
  totalEmprunts:  number
}

export interface Emprunt {
  id:          number
  livreId:     number
  livre:       string
  emprunteur:  string
  membreId:    number
  dateEmprunt: string
  dateRetour:  string
  statut:      EmpruntStatus
}

// ─── Formulaires ─────────────────────────────────────────────
export interface BookFormData {
  title:  string
  author: string
  genre:  string
  status: BookStatus
  cover:  string
  isbn:   string
}

export interface MembreFormData {
  prenom: string
  nom:    string
  email:  string
}

export interface EmpruntFormData {
  livreId:     number
  membreId:    number
  dateRetour:  string
}

// ─── Navigation Dashboard ────────────────────────────────────
export type DashboardPage =
  | 'dashboard'
  | 'catalogue'
  | 'emprunts'
  | 'historique'
  | 'membres'
  | 'admin'
