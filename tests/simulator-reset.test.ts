import { beforeEach, expect, it, vi } from 'vitest'
import type { CurrentUser } from '@/server/auth/session'
import { db } from '@/server/db'
import { POST } from '@/app/api/simulator/route'
import { runSimulatorExclusive } from '@/server/services/simulator'
import { makeFixture, resetDb, type Fixture } from './helpers/db'

let user: CurrentUser | null
vi.mock('@/server/auth/session', async (original) => ({
  ...(await original<typeof import('@/server/auth/session')>()),
  getCurrentUser: async () => user,
}))

let fixture: Fixture
beforeEach(async () => {
  await resetDb()
  fixture = await makeFixture()
  user = { id: fixture.manager.id, name: fixture.manager.name, role: 'MANAGER', userGroup: null }
})

function reset(group: string) {
  return POST(new Request('http://test.local/api/simulator', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'reset', group }),
  }), {})
}

it('rejects unknown groups, concurrent runs, and users without the manager role', async () => {
  expect((await reset('users')).status).toBe(400)
  expect(await runSimulatorExclusive(async () => (await reset('activity')).status)).toBe(409)

  for (const account of [fixture.staff, fixture.student]) {
    user = { id: account.id, name: account.name, role: account.roleCode as CurrentUser['role'], userGroup: null }
    expect((await reset('activity')).status).toBe(403)
  }
  user = null
  expect((await reset('activity')).status).toBe(401)
})

it('resets each selected group and preserves configuration, accounts, and access logs', async () => {
  const vehicleTypeCode = 'MOTORBIKE'
  const zoneId = fixture.zoneA.id
  const guest = await db.vehicle.create({
    data: { plate: '59K100001', qrCode: 'guest-qr', rfidCode: 'guest-rfid', vehicleTypeCode },
  })
  const registered = await db.vehicle.create({
    data: {
      plate: '59K100002', qrCode: 'owner-qr', rfidCode: 'owner-rfid',
      vehicleTypeCode, ownerId: fixture.student.id,
    },
  })
  const reservation = await db.reservation.create({
    data: {
      customerId: fixture.student.id, vehicleId: registered.id, zoneId, vehicleTypeCode,
      arrivalTime: new Date(), holdUntil: new Date(), status: 'USED',
    },
  })
  const session = await db.parkingSession.create({
    data: {
      vehicleId: registered.id, reservationId: reservation.id, zoneId, vehicleTypeCode,
      plateSnapshot: registered.plate, entryStaffId: fixture.staff.id, entryTime: new Date(),
      feeGroup: 'STUDENT', idMethod: 'PLATE', status: 'CLOSED',
    },
  })
  await db.parkingSession.create({
    data: {
      vehicleId: guest.id, zoneId, vehicleTypeCode, plateSnapshot: guest.plate,
      entryStaffId: fixture.staff.id, entryTime: new Date(),
      feeGroup: 'GUEST', idMethod: 'PLATE', status: 'OPEN',
    },
  })
  await db.payment.create({
    data: { sessionId: session.id, amount: 2000, paidAt: new Date(), confirmedById: fixture.staff.id },
  })
  await db.sessionEvent.create({
    data: { sessionId: session.id, type: 'ENTRY', staffId: fixture.staff.id },
  })
  await db.notification.create({ data: { userId: fixture.student.id, type: 'TEST' } })
  await db.accessLog.create({ data: { userId: fixture.manager.id, action: 'TEST' } })

  expect((await reset('notifications')).status).toBe(200)
  expect(await db.notification.count()).toBe(0)
  expect(await db.parkingSession.count()).toBe(2)
  await db.notification.create({ data: { userId: fixture.student.id, type: 'TEST' } })

  expect((await reset('activity')).status).toBe(200)
  expect(await db.payment.count()).toBe(0)
  expect(await db.sessionEvent.count()).toBe(0)
  expect(await db.parkingSession.count()).toBe(0)
  expect(await db.reservation.count()).toBe(0)
  expect(await db.vehicle.count()).toBe(2)

  expect((await reset('guestVehicles')).status).toBe(200)
  expect((await reset('guestVehicles')).status).toBe(200)
  expect(await db.vehicle.findMany({ select: { id: true } })).toEqual([{ id: registered.id }])
  expect(await db.notification.count()).toBe(1)
  expect(await db.accessLog.count()).toBe(1)
  expect(await db.user.count()).toBe(4)
  expect(await db.parkingLot.count()).toBe(1)
  expect(await db.zoneCapacity.count()).toBe(3)
  expect(await db.tariff.count()).toBe(6)
})
