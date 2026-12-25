import { RouterProvider } from 'react-router/dom'
import router from './routes'

// The app shell. Anything that must wrap the whole site goes here, around <RouterProvider>.
// For example, if you later add light/dark mode: <ThemeProvider><RouterProvider .../></ThemeProvider>
export default function App() {
  return <RouterProvider router={router} />
}