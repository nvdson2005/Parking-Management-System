// BASE_URL=https://your-hostname node e2e/hosted-vehicles.e2e.mjs
import assert from 'node:assert/strict'
import { randomBytes, randomInt } from 'node:crypto'
import { request } from 'playwright'

const baseURL = process.env.BASE_URL
if (!baseURL) throw new Error('Set BASE_URL to the deployment to verify.')
const api = await request.newContext({ baseURL, timeout: 15000 })
const email = `vehicle-smoke-${randomBytes(8).toString('hex')}@example.com`
const created = []

async function check(response, operation) {
  assert.ok(response.ok(), `${operation}: HTTP ${response.status()} ${await response.text()}`)
}

try {
  const registration = await api.post('/api/auth/register', {
    data: { email, password: randomBytes(24).toString('hex'), name: 'Vehicle Smoke Test', userGroup: 'STUDENT' },
  })
  await check(registration, 'Register test customer')
  console.log(`Created test customer ${email}`)

  for (const vehicleType of ['MOTORBIKE', 'CAR']) {
    const plate = `59Z${randomInt(100000, 1000000)}`
    const response = await api.post('/api/vehicles', { data: { plate, vehicleType } })
    await check(response, `Register ${vehicleType}`)
    const vehicle = await response.json()
    created.push(vehicle.id)
    assert.equal(vehicle.vehicleTypeCode, vehicleType)
  }

  const response = await api.get('/api/vehicles')
  await check(response, 'List customer vehicles')
  const vehicles = await response.json()
  assert.ok(created.every(id => vehicles.some(vehicle => vehicle.id === id)))
  console.log('Registered and listed both vehicle types over the deployed API.')
} finally {
  try {
    const results = await Promise.allSettled(created.map(async id => {
      await check(await api.delete(`/api/vehicles/${id}`), 'Remove test vehicle')
    }))
    for (const result of results) {
      if (result.status === 'rejected') {
        console.error(result.reason)
        process.exitCode = 1
      }
    }
  } finally {
    await api.dispose()
  }
}
