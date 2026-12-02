import { randomBytes, createHash } from 'node:crypto'
import { access, mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import QRCode from 'qrcode'

async function exists(path) {
  try {
    await access(path)
    return true
  } catch (error) {
    if (error.code === 'ENOENT') return false
    throw error
  }
}

async function generate() {
  const args = process.argv.slice(2)
  if (args.length && (args.length !== 1 || args[0] !== '--regenerate')) {
    throw new Error('Usage: npm run qr:generate [-- --regenerate]')
  }

  const regenerate = args[0] === '--regenerate'
  const root = resolve('.wedding-qr')
  const original = join(root, 'original')
  const originalExists = await exists(original)

  if (originalExists && !regenerate) {
    throw new Error('A print set already exists. Use --regenerate only before printing.')
  }
  if (regenerate && !originalExists) {
    throw new Error('Create the first print set with npm run qr:generate.')
  }

  const token = randomBytes(32).toString('base64url')
  const hash = createHash('sha256').update(token).digest('hex')
  const destination = regenerate ? join(root, `replacement-${hash.slice(0, 12)}`) : original
  const options = { errorCorrectionLevel: 'H', margin: 4 }

  await mkdir(root, { recursive: true, mode: 0o700 })
  const staging = await mkdtemp(join(root, '.generating-'))
  try {
    const png = await QRCode.toBuffer(token, { ...options, type: 'png', width: 2400 })
    const svg = await QRCode.toString(token, { ...options, type: 'svg' })
    await writeFile(join(staging, 'invitation-qr.png'), png, { mode: 0o600 })
    await writeFile(join(staging, 'invitation-qr.svg'), svg, { mode: 0o600 })
    await writeFile(join(staging, 'approved-hash.txt'), `${hash}\n`, { mode: 0o600 })
    await rename(staging, destination)
  } finally {
    await rm(staging, { recursive: true, force: true })
  }

  const folder = relative(process.cwd(), destination)
  console.log(`Private print set created at ${folder}/`)
  console.log('Set VITE_APPROVED_QR_HASH to the value in approved-hash.txt and rebuild the scanner.')
  console.log('Keep the print files and their matching hash together.')
}

generate().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
