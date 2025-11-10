interface Game {
  appid: number
  name: string
  playtime_forever: number
  img_icon_url?: string
}

const fetchSteamLibrary = async (
  steamId: string = '76561198094626341',
): Promise<Game[]> => {
  const response = await fetch(`/api/steam/library/${steamId}`)

  if (!response.ok) {
    throw new Error('Failed to fetch Steam library')
  }

  const data = await response.json()
  return data.response.games as Game[]
}

export { fetchSteamLibrary }
