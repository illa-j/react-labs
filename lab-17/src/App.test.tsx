import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { expectNoAxeViolations } from '../tests/axe'
import { server } from '../tests/server'
import { App } from './App'

describe('App', () => {
  it('показує книжки після завантаження', async () => {
    render(<App />)

    expect(screen.getByText('Завантажуємо книжки…')).toBeInTheDocument()

    const cards = await screen.findAllByRole('article')

    expect(cards).toHaveLength(12)
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.queryByText('Завантажуємо книжки…')).not.toBeInTheDocument()
  })

  it('залишає книжки, що відповідають пошуку', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    await user.type(
      screen.getByRole('searchbox', { name: 'Пошук за назвою або автором' }),
      'Космос',
    )

    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('article', { name: 'Космос' })).toBeInTheDocument()
  })

  it('залишає книжки обраного жанру', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findAllByRole('article')

    await user.selectOptions(screen.getByLabelText('Жанр'), 'Наука')

    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(screen.getByRole('article', { name: 'Космос' })).toBeInTheDocument()
    expect(
      screen.queryByRole('article', { name: 'Місто' }),
    ).not.toBeInTheDocument()
  })

  it('оновлює кількість обраних книжок у шапці', async () => {
    const user = userEvent.setup()
    render(<App />)
    const card = await screen.findByRole('article', { name: 'Космос' })

    expect(screen.getByText('Обране: 0')).toBeInTheDocument()

    await user.click(within(card).getByRole('button', { name: 'В обране' }))

    expect(screen.getByText('Обране: 1')).toBeInTheDocument()
    expect(
      within(card).getByRole('button', { name: 'В обране', pressed: true }),
    ).toBeInTheDocument()
  })

  it('показує помилку і завантажує книжки після повторної спроби', async () => {
    const user = userEvent.setup()
    server.use(
      http.get('/api/books', () => new HttpResponse(null, { status: 500 }), {
        once: true,
      }),
    )
    render(<App />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Не вдалося завантажити книжки')

    await user.click(screen.getByRole('button', { name: 'Спробувати ще' }))

    expect(await screen.findAllByRole('article')).toHaveLength(12)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('не має порушень доступності після завантаження', async () => {
    const { container } = render(<App />)

    await screen.findAllByRole('article')

    await expectNoAxeViolations(container)
  })
})
