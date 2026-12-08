import { describe, expect, it } from 'vitest'
import { filterBooks } from './filterBooks'
import type { Book } from './types'

const books: Book[] = [
  {
    id: 'cosmos',
    title: 'Космос',
    author: 'Карл Саган',
    year: 1980,
    genre: 'science',
  },
  {
    id: 'city',
    title: 'Місто',
    author: "Валер'ян Підмогильний",
    year: 1928,
    genre: 'novel',
  },
  {
    id: 'hobbit',
    title: 'Гобіт, або Туди і звідти',
    author: 'Дж. Р. Р. Толкін',
    year: 1937,
    genre: 'fantasy',
  },
  {
    id: 'brief-history-of-time',
    title: 'Коротка історія часу',
    author: 'Стівен Гокінг',
    year: 1988,
    genre: 'science',
  },
  {
    id: 'history-of-ukraine',
    title: 'Історія України',
    author: 'Олександр Субтельний',
    year: 1991,
    genre: 'history',
  },
]

function titles(result: Book[]) {
  return result.map((book) => book.title)
}

describe('filterBooks', () => {
  it('знаходить книжку за частиною назви', () => {
    expect(titles(filterBooks(books, 'Косм', 'all'))).toEqual(['Космос'])
  })

  it('знаходить книжку за частиною імені автора', () => {
    expect(titles(filterBooks(books, 'Саган', 'all'))).toEqual(['Космос'])
  })

  it('не враховує регістр пошуку', () => {
    expect(titles(filterBooks(books, 'кОсМоС', 'all'))).toEqual(['Космос'])
  })

  it('залишає книжки обраного жанру', () => {
    expect(titles(filterBooks(books, '', 'fantasy'))).toEqual([
      'Гобіт, або Туди і звідти',
    ])
  })

  it('застосовує пошук і жанр разом', () => {
    expect(titles(filterBooks(books, 'історія', 'science'))).toEqual([
      'Коротка історія часу',
    ])
  })

  it('повертає всі книжки для порожнього пошуку й жанру «all»', () => {
    expect(titles(filterBooks(books, '', 'all'))).toEqual(titles(books))
  })
})
