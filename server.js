import app from './src/index.js'

Bun.serve({ fetch: app.fetch, port: 3000 })