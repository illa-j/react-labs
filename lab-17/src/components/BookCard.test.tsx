import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { Book } from '../types'
import { BookCard } from './BookCard'

const book: Book = {
  id: 'cosmos',
  title: 'Космос',
  author: 'Карл Саган',
  year: 1980,
  genre: 'science',
}

describe('BookCard', () => {
  it('показує назву книжки заголовком', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('heading', { name: 'Космос', level: 3 }),
    ).toBeInTheDocument()
  })

  it('показує автора і рік видання', () => {
    render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(screen.getByText('Карл Саган, 1980')).toBeInTheDocument()
  })

  it('показує, чи книжка в обраному', () => {
    const { rerender } = render(
      <BookCard book={book} isFavorite={false} onToggleFavorite={vi.fn()} />,
    )

    expect(
      screen.getByRole('button', { name: 'В обране', pressed: false }),
    ).toBeInTheDocument()

    rerender(<BookCard book={book} isFavorite onToggleFavorite={vi.fn()} />)

    expect(
      screen.getByRole('button', { name: 'В обране', pressed: true }),
    ).toBeInTheDocument()
  })

  it('передає в onToggleFavorite id книжки', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = vi.fn()
    render(
      <BookCard
        book={book}
        isFavorite={false}
        onToggleFavorite={onToggleFavorite}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'В обране' }))

    expect(onToggleFavorite).toHaveBeenCalledTimes(1)
    expect(onToggleFavorite).toHaveBeenCalledWith('cosmos')
  })
})
