import { randomBytes } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { hashPassword } from '../src/server/auth/password'
import { db } from '../src/server/db'

const accounts = [
  { email: 'hosted-manager@demo.local', name: 'Demo Manager', roleCode: 'MANAGER' },
  { email: 'hosted-staff@demo.local', name: 'Demo Staff', roleCode: 'STAFF' },
] as const

type Passwords = Record<(typeof accounts)[number]['roleCode'], string>

async function loadPasswords(path: string): Promise<Passwords> {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
    const passwords = {
      MANAGER: randomBytes(24).toString('base64url'),
      STAFF: randomBytes(24).toString('base64url'),
    }
    await writeFile(path, JSON.stringify(passwords, null, 2) + '\n', {
      flag: 'wx',
      mode: 0o600,
    })
    return passwords
  }
}

async function main() {
  const credentialsPath = process.argv[2]
  if (!credentialsPath) throw new Error('Pass the path to the hosted demo credentials file.')

  const passwords = await loadPasswords(credentialsPath)
  const missing = []
  for (const account of accounts) {
    const existing = await db.user.findUnique({ where: { email: account.email } })
    if (existing) {
      if (existing.roleCode !== account.roleCode) {
        throw new Error(`Hosted demo email already belongs to a different role: ${account.email}`)
      }
      continue
    }
    const password = passwords[account.roleCode]
    if (typeof password !== 'string' || password.length < 24) {
      throw new Error(`Missing or invalid hosted demo password for ${account.roleCode}.`)
    }
    missing.push({ ...account, passwordHash: await hashPassword(password) })
  }
  if (missing.length) await db.user.createMany({ data: missing })
  console.log('Hosted demo accounts are provisioned.')
}

main()
  .catch(error => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => db.$disconnect())
