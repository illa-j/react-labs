import { GENRE_LABELS } from '../genres'
import type { Genre, GenreFilter } from '../types'

type BookFiltersProps = {
  query: string
  genre: GenreFilter
  onQueryChange: (query: string) => void
  onGenreChange: (genre: GenreFilter) => void
}

function isGenre(value: string): value is Genre {
  return Object.hasOwn(GENRE_LABELS, value)
}

// Пошук за назвою або автором і вибір жанру. Значення зберігає App.
export function BookFilters({
  query,
  genre,
  onQueryChange,
  onGenreChange,
}: BookFiltersProps) {
  return (
    <div className="filters">
      <label>
        Пошук за назвою або автором
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>
      <label>
        Жанр
        <select
          value={genre}
          onChange={(event) => {
            const value = event.target.value
            if (value === 'all' || isGenre(value)) {
              onGenreChange(value)
            }
          }}
        >
          <option value="all">Усі жанри</option>
          {Object.entries(GENRE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
