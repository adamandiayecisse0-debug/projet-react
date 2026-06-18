import type { Book, Membre, Emprunt } from '../types'

export const BOOKS: Book[] = [
  { id: 1,  title: 'Le Petit Prince',           author: 'Antoine de Saint-Exupéry', genre: 'Littérature', status: 'Disponible', cover: '📖', isbn: '978-2-07-040850-4' },
  { id: 2,  title: "L'Étranger",                author: 'Albert Camus',             genre: 'Roman',       status: 'Emprunté',   cover: '📚', isbn: '978-2-07-036024-7' },
  { id: 3,  title: 'Les Misérables',            author: 'Victor Hugo',              genre: 'Classique',   status: 'Disponible', cover: '📕', isbn: '978-2-07-040137-6' },
  { id: 4,  title: 'Madame Bovary',             author: 'Gustave Flaubert',         genre: 'Roman',       status: 'Emprunté',   cover: '📗', isbn: '978-2-07-036024-8' },
  { id: 5,  title: 'Le Rouge et le Noir',       author: 'Stendhal',                 genre: 'Classique',   status: 'Disponible', cover: '📘', isbn: '978-2-07-036025-4' },
  { id: 6,  title: 'Germinal',                  author: 'Émile Zola',               genre: 'Naturalisme', status: 'Réservé',    cover: '📙', isbn: '978-2-07-040851-1' },
  { id: 7,  title: 'Candide',                   author: 'Voltaire',                 genre: 'Philosophie', status: 'Disponible', cover: '📖', isbn: '978-2-07-040852-8' },
  { id: 8,  title: 'Bel-Ami',                   author: 'Guy de Maupassant',        genre: 'Roman',       status: 'Disponible', cover: '📚', isbn: '978-2-07-040853-5' },
  { id: 9,  title: 'Notre-Dame de Paris',       author: 'Victor Hugo',              genre: 'Classique',   status: 'Emprunté',   cover: '📕', isbn: '978-2-07-040854-2' },
  { id: 10, title: 'Voyage au bout de la nuit', author: 'Louis-Ferdinand Céline',   genre: 'Roman',       status: 'Disponible', cover: '📗', isbn: '978-2-07-040855-9' },
  { id: 11, title: 'La Peste',                  author: 'Albert Camus',             genre: 'Roman',       status: 'Disponible', cover: '📖', isbn: '978-2-07-036026-1' },
  { id: 12, title: 'Père Goriot',               author: 'Honoré de Balzac',         genre: 'Classique',   status: 'Réservé',    cover: '📚', isbn: '978-2-07-040856-6' },
  { id: 13, title: 'Les Fleurs du Mal',         author: 'Charles Baudelaire',       genre: 'Poésie',      status: 'Disponible', cover: '📕', isbn: '978-2-07-040857-3' },
  { id: 14, title: 'Vanité équitable',          author: 'Thackeray',                genre: 'Roman',       status: 'Emprunté',   cover: '📗', isbn: '978-2-07-040858-0' },
  { id: 15, title: 'Jane Eyre',                 author: 'Charlotte Brontë',         genre: 'Romance',     status: 'Disponible', cover: '📘', isbn: '978-2-07-040859-7' },
]

export const MEMBRES: Membre[] = []

export const EMPRUNTS: Emprunt[] = []
