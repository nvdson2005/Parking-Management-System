import { randomUUID } from 'node:crypto'
import { spawn, spawnSync } from 'node:child_process'
import { mkdir, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as pause } from 'node:timers/promises'
import { chromium, type Page } from 'playwright'

const port = process.env.DEMO_PORT ?? '3177'
const baseURL = `http://127.0.0.1:${port}`
const delay = Number(process.env.DEMO_DELAY_MS ?? '1250')
const output = resolve(process.env.DEMO_OUTPUT ?? join('.tmp', 'wayfind-demo', Date.now().toString()))
const password = 'password123'

if (!Number.isFinite(delay) || delay < 0) throw new Error('DEMO_DELAY_MS must be a non-negative number')

async function capture(page: Page, route: string, name = route.slice(1).replaceAll('/', '-')) {
  await page.waitForURL(route)
  await page.locator('main').getByRole('heading').first().waitFor()
  await page.evaluate(() => document.fonts.ready.then(() => {}))
  await pause(delay)
  await page.screenshot({ path: join(output, 'screens', `${name}.png`), fullPage: true })
  console.log(`Captured ${route}`)
}

async function visit(page: Page, route: string, name?: string) {
  const link = page.locator('nav').locator(`a[href="${route}"]:visible`).first()
  if (await link.count()) await link.click()
  else await page.goto(route)
  await capture(page, route, name)
}

async function login(page: Page, role: string, email: string) {
  await page.goto('/login')
  await page.locator('#email').fill(email)
  await page.locator('#password').fill(password)
  await page.locator('main form button[type=submit]').click()
  await page.waitForURL(`/${role}`)
}

async function logout(page: Page) {
  await page.getByRole('button', { name: 'Log out', exact: true }).click()
  await page.waitForURL('/login')
  await pause(delay)
}

async function journey(page: Page) {
  await page.goto('/')
  await capture(page, '/login')
  await visit(page, '/register')
  await page.locator('#name').fill('Parking Demo')
  await page.locator('#email').fill('wayfind@demo.local')
  await page.locator('#password').fill(password)
  await page.locator('main form button[type=submit]').click()
  await page.waitForURL('/customer')
  await page.goto('/manager')
  await capture(page, '/denied')
  await logout(page)

  await login(page, 'customer', 'customer01@demo.local')
  await capture(page, '/customer')
  await visit(page, '/customer/vehicles')
  await page.locator('#plate').fill('29A-99701')
  await Promise.all([
    page.waitForResponse(response => response.url().endsWith('/api/vehicles') && response.request().method() === 'POST' && response.ok()),
    page.locator('main form button[type=submit]').click(),
  ])
  await capture(page, '/customer/vehicles')
  await visit(page, '/customer/reservations')
  await page.locator('#vehicle').click()
  await page.getByRole('option', { name: /29A-01001/ }).click()
  await page.locator('#zone').click()
  await page.getByRole('option').first().click()
  await Promise.all([
    page.waitForResponse(response => response.url().endsWith('/api/reservations') && response.request().method() === 'POST' && response.ok()),
    page.locator('main form button[type=submit]').click(),
  ])
  await capture(page, '/customer/reservations')
  await Promise.all([
    page.waitForResponse(response => /\/api\/reservations\/[^/]+\/cancel$/.test(response.url()) && response.ok()),
    page.getByRole('button', { name: 'Cancel', exact: true }).click(),
  ])
  await pause(delay)
  await visit(page, '/customer/history')
  await logout(page)

  await login(page, 'staff', 'staff1@demo.local')
  await capture(page, '/staff')
  await visit(page, '/staff/entry')
  await page.locator('#identifier').fill('29A-01001')
  await Promise.all([
    page.waitForResponse(response => response.url().endsWith('/api/events/entry') && response.ok()),
    page.locator('main form button[type=submit]').click(),
  ])
  await pause(delay)
  await visit(page, '/staff/sessions')
  const detail = page.getByRole('link', { name: '29A-01001', exact: true })
  const href = await detail.getAttribute('href')
  if (!href) throw new Error('No staff session detail link')
  await detail.click()
  await capture(page, href, 'staff-session-detail')
  await visit(page, '/staff/lookup')
  await page.locator('#identifier').fill('29A-01001')
  await page.locator('main form button[type=submit]').click()
  await pause(delay)
  await visit(page, '/staff/exit')
  await page.locator('#identifier').fill('29A-01001')
  await page.locator('#observedPlate').fill('29A-01001')
  await page.locator('main form button[type=submit]').click()
  const confirmExit = page.getByRole('button', { name: 'Confirm simulated payment & close', exact: true })
  await confirmExit.waitFor()
  await capture(page, '/staff/exit')
  await Promise.all([
    page.waitForResponse(response => response.url().endsWith('/api/events/exit/confirm') && response.ok()),
    confirmExit.click(),
  ])
  await pause(delay)
  await visit(page, '/staff/sessions')
  const closedList = '/staff/sessions?status=CLOSED'
  await page.getByRole('link', { name: 'Closed parking sessions', exact: true }).click()
  await capture(page, closedList, 'staff-closed-sessions')
  const maskedPlate = '***-**001'
  await page.getByRole('row').filter({ has: page.locator(`a[href="${href}"]`) })
    .getByRole('link', { name: maskedPlate, exact: true }).click()
  await page.locator('main').getByText(maskedPlate, { exact: true }).waitFor()
  await capture(page, href, 'staff-closed-session-detail')
  await logout(page)

  await login(page, 'manager', 'manager1@demo.local')
  await capture(page, '/manager')
  for (const name of ['lots', 'tariffs', 'accounts', 'payments', 'reports', 'simulator', 'access-log']) {
    await visit(page, `/manager/${name}`)
    if (name === 'simulator') {
      await page.locator('#live-count').fill('6')
      await page.locator('#live-seed').fill('42')
      await page.getByRole('button', { name: 'Fire N events', exact: true }).click()
      await page.getByRole('status').filter({ hasText: /Seed 42/ }).waitFor()
      await capture(page, '/manager/simulator')
    }
  }

  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Menu', exact: true }).click()
  await page.locator('nav a[href="/manager/lots"]').click()
  await page.waitForURL('/manager/lots')
  await page.getByRole('button', { name: 'VI', exact: true }).click()
  await page.locator('html[lang="vi"]').waitFor({ state: 'attached' })
  await capture(page, '/manager/lots', 'manager-lots-mobile-vi')
}

async function main() {
  await mkdir(join(output, 'screens'), { recursive: true })
  const databaseDirectory = await mkdtemp(join(tmpdir(), 'smart-parking-demo-'))
  const env = {
    ...process.env,
    DATABASE_URL: `file:${join(databaseDirectory, 'demo.db')}`,
    AUTH_SECRET: randomUUID(),
  }
  let server: ReturnType<typeof spawn> | undefined

  try {
    for (const [command, args] of [
      ['node_modules/.bin/prisma', ['migrate', 'deploy']],
      [process.execPath, ['--import', 'tsx', 'prisma/seed.ts']],
    ] as const) {
      const result = spawnSync(command, args, { env, stdio: 'inherit' })
      if (result.status !== 0) throw result.error ?? new Error(`${command} failed`)
    }
    server = spawn('node_modules/.bin/next', [process.env.DEMO_PRODUCTION === '1' ? 'start' : 'dev', '-H', '127.0.0.1', '-p', port], {
      env,
      stdio: 'inherit',
      detached: true,
    })
    for (let attempt = 0; ; attempt++) {
      if (server.exitCode !== null) throw new Error('Demo server exited before it was ready')
      if (await fetch(baseURL).then(response => response.ok).catch(() => false)) break
      if (attempt >= 90) throw new Error('Demo server did not become ready')
      await pause(1000)
    }

    const browser = await chromium.launch({ channel: process.env.DEMO_BROWSER_CHANNEL || undefined })
    try {
      const context = await browser.newContext({
        baseURL,
        viewport: { width: 1440, height: 1000 },
        recordVideo: { dir: output, size: { width: 1440, height: 1000 } },
      })
      try {
        await context.addCookies([{ name: 'lang', value: 'en', url: baseURL }])
        const page = await context.newPage()
        await journey(page)
        const video = page.video()
        await page.close()
        await video?.saveAs(join(output, 'wayfind-demo.webm'))
        await video?.delete()
      } finally {
        await context.close()
      }
    } finally {
      await browser.close()
    }
    console.log(`Demo evidence saved in ${output}`)
  } finally {
    const runningServer = server
    if (runningServer?.pid && runningServer.exitCode === null) {
      const exited = new Promise(resolve => runningServer.once('exit', resolve))
      process.kill(-runningServer.pid, 'SIGTERM')
      await exited
    }
    await rm(databaseDirectory, { recursive: true, force: true })
  }
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
