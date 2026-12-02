import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { config } from './config.js'
import { logger } from './logger.js'
import { createApiRouter } from './routes.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '..', 'dist')

const app = express()

if (config.trustProxy) {
  app.set('trust proxy', 1)
}

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
)

app.use(
  cors({
    origin: config.frontendOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  })
)

app.use(cookieParser())
app.use(express.json({ limit: '256kb' }))

// Mount Daxko BFF API routes
app.use('/api', createApiRouter())

// Optional: serve static Vite frontend build when hosted together on a Node.js server
if (config.isProduction && fs.existsSync(distDir)) {
  app.use(express.static(distDir))
  app.get(/^\/(?!api\/).*/, (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'))
  })
}

app.listen(config.port, () => {
  logger.info('Bright Minds Daxko BFF server listening', {
    port: config.port,
    nodeEnv: config.nodeEnv,
    frontendOrigin: config.frontendOrigin,
    partnerApiConfigured: config.daxko.isPartnerApiConfigured,
    memberOAuthConfigured: config.daxko.isMemberOAuthConfigured,
  })
})
