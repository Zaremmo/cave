import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="text-center">
      <h1>Home</h1>
      <Link to="/library" className="text-blue-500">
        Library
      </Link>
    </div>
  )
}
