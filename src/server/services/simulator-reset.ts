import type { PrismaClient } from '@prisma/client'
import type { ResetGroup } from '@/lib/simulator-reset'
import { publishAvailabilityChanged } from '@/server/bus'
import { withLock } from '@/server/lock'

export function resetSimulatorData(db: PrismaClient, group: ResetGroup) {
  return withLock(async () => {
    await db.$transaction(async (tx) => {
      if (group === 'notifications') {
        await tx.notification.deleteMany()
        return
      }

      await tx.payment.deleteMany()
      await tx.sessionEvent.deleteMany()
      await tx.parkingSession.deleteMany()
      await tx.reservation.deleteMany()
      if (group === 'guestVehicles') {
        await tx.vehicle.deleteMany({ where: { ownerId: null } })
      }
    })

    if (group !== 'notifications') publishAvailabilityChanged()
    return { group }
  })
}
