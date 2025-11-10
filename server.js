import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Steam API proxy endpoint
app.get('/api/steam/library/:steamId', async (req, res) => {
  try {
    const { steamId } = req.params
    const apiKey = process.env.STEAM_API_KEY

    if (!apiKey) {
      return res.status(500).json({ error: 'Steam API key not configured' })
    }

    const response = await fetch(
      `https://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=${apiKey}&steamid=${steamId}&include_appinfo=1&format=json`,
    )

    if (!response.ok) {
      throw new Error(`Steam API error: ${response.status}`)
    }

    const data = await response.json()
    res.json(data)
  } catch (error) {
    console.error('Error fetching Steam library:', error)
    res.status(500).json({ error: 'Failed to fetch Steam library' })
  }
})

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`)
})
