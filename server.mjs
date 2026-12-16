import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

const port = Number(process.env.PORT || 8000)
const page = await readFile(new URL('./index.html', import.meta.url))
let startApp

async function loadApp() {
  // Simulate an app that loads a required asset after its initial health check.
  await new Promise(resolve => setTimeout(resolve, 4000))
  const styles = await readFile(new URL('./theme.css', import.meta.url))
  return styles
}

createServer(async (req, res) => {
  if (req.url === '/favicon.ico') {
    res.writeHead(204).end()
    return
  }
  if (!startApp) {
    // The first GET / is the bootstrap check. Subsequent requests wait for startup.
    res.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' })
    res.end(page)
    startApp = loadApp().catch(error => {
      console.error('Could not load the preview theme:', error.message)
      process.exit(1)
    })
    return
  }
  const styles = await startApp
  const css = req.url === '/theme.css'
  res.writeHead(200, { 'Content-Type': css ? 'text/css' : 'text/html', 'Cache-Control': 'no-store' })
  res.end(css ? styles : page)
}).listen(port, '0.0.0.0', () => console.log('Listening on port', port))
