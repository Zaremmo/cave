const fetchSteamLibrary = async (steamId: string = '76561198094626341') => {
  const response = await fetch(`/api/steam/library/${steamId}`)

  if (!response.ok) {
    throw new Error('Failed to fetch Steam library')
  }

  const data = await response.json()
  return data.response.games
}

export { fetchSteamLibrary }
