import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { signOut, useUser } from '../shared/auth/session.js'

// Шапка сайту над кожною сторінкою. Link і NavLink змінюють адресу без
// перезавантаження, а Outlet показує сторінку поточного маршруту.
export default function RootLayout() {
  const navigate = useNavigate()
  const user = useUser()

  function handleSignOut() {
    signOut()
    navigate('/')
  }

  return (
    <div className="site">
      <header className="site-header">
        <Link className="brand" to="/">
          Кінотеатр
        </Link>
        <nav aria-label="Основна навігація">
          <ul className="site-nav">
            <li>
              <NavLink to="/">Афіша</NavLink>
            </li>
            <li>
              <NavLink to="/schedule">Розклад</NavLink>
            </li>
            {user ? (
              <>
                <li>
                  <NavLink to="/account">Кабінет</NavLink>
                </li>
                <li>
                  <button type="button" onClick={handleSignOut}>
                    Вийти
                  </button>
                </li>
              </>
            ) : (
              <li>
                <NavLink to="/login">Увійти</NavLink>
              </li>
            )}
          </ul>
        </nav>
      </header>
      <main className="page">
        <Outlet />
      </main>
    </div>
  )
}
