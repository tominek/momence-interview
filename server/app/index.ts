import express, { Request, Response } from 'express'

const CNB_URL = process.env.CNB_URL || 'https://www.cnb.cz/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing/daily.txt'
const PORT = process.env.PORT || 3001

const app = express()

app.get('/api/conversion-rates', async (_req: Request, res: Response) => {
  try {
    const r = await fetch(CNB_URL)
    const text = await r.text()
    res.set('Access-Control-Allow-Origin', '*')
    res.type('text/plain').send(text)
  } catch (e) {
    res.status(502).json({ error: 'Upstream fetch failed' })
  }
})

app.listen(Number(PORT), () => console.log(`Proxy on http://localhost:${PORT}`))
