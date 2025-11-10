import { createFileRoute, useLoaderData } from '@tanstack/react-router'
import { fetchSteamLibrary } from '../api/library'

export const Route = createFileRoute('/library')({
  component: App,
  loader: async () => {
    const data = await fetchSteamLibrary()
    return { data }
  },
})

function App() {
  const { data } = useLoaderData({ from: '/library' })

  return (
    <div className="py-10 px-10">
      <div className="w-fit mx-auto grid grid-cols-5 gap-4">
        {data.map((game) => (
          <div key={game.appid} className=" shadow-sm">
            <img
              src={`https://cdn.akamai.steamstatic.com/steam/apps/${game.appid}/library_600x900.jpg`}
              alt={game.name}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
