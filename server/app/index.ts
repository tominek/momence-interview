import app from './src/app'

const PORT = process.env.PORT || 3001

app.listen(Number(PORT), () => console.log(`Proxy on http://localhost:${PORT}`))
