import cors from 'cors'
import app from './src/app'

const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS?.split(',') || '*'
const PORT = process.env.PORT || 3001

app.use(cors({
  origin: ALLOWED_ORIGINS
}))

app.listen(Number(PORT), () => console.log(`Proxy on http://localhost:${PORT}`))
