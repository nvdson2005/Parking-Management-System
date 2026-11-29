import Link from 'next/link'
import { db } from '@/server/db'
import { getDict, getLang, t } from '@/i18n'
import { requireRole } from '@/server/auth/rbac'
import { logAccess } from '@/server/services/accessLog'
import { canViewFullPlate, presentEventNote, presentPlate } from '@/lib/plate'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { IdMethod } from '@/lib/types'

export default async function StaffSessionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const user = await requireRole('STAFF', 'MANAGER')
  const { id } = await params
  const lang = await getLang()
  const dict = getDict(lang)

  const session = await db.parkingSession.findUnique({
    where: { id },
    include: {
      zone: true,
      vehicle: true,
      entryStaff: { select: { name: true } },
      events: { orderBy: { createdAt: 'asc' } },
      payment: true,
    },
  })

  if (!session) {
    return (
      <div className="flex flex-col gap-4">
        <Link href="/staff/sessions" className="text-sm hover:underline">
          ← {t(dict, 'sessions.back')}
        </Link>
        <p className="text-sm text-muted-foreground">{t(dict, 'sessions.notFound')}</p>
      </div>
    )
  }

  // The detail reveals the full plate to a Manager, the owner, or Staff while
  // the session is open (Q46); each such view is logged (D-31, FR-43).
  const closed = session.status === 'CLOSED'
  const fullPlate = session.plateSnapshot !== '[purged]' && canViewFullPlate(user, session.ownerId, closed)
  if (fullPlate) {
    await logAccess(db, { userId: user.id, action: 'VIEW_FULL_PLATE', target: session.id })
  }

  const fee = session.payment ? new Intl.NumberFormat('vi-VN').format(session.payment.amount) : null
  const methodLabel = {
    PLATE: t(dict, 'entry.methodPlate'),
    QR: t(dict, 'entry.methodQr'),
    RFID: t(dict, 'entry.methodRfid'),
  }[session.idMethod as IdMethod] ?? session.idMethod

  return (
    <div className="flex flex-col gap-4">
      <Link href={closed ? '/staff/sessions?status=CLOSED' : '/staff/sessions'} className="text-sm hover:underline">
        ← {t(dict, 'sessions.back')}
      </Link>
      <h1 className="font-heading text-xl font-semibold">{t(dict, 'sessions.detailTitle')}</h1>

      <Card>
        <CardHeader>
          <CardTitle>{t(dict, 'sessions.vehicleInfo')}</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-2 gap-2 text-sm">
            <dt className="text-muted-foreground">{t(dict, 'sessions.plate')}</dt>
            <dd className="font-mono">
              {presentPlate(session.plateSnapshot, user, session.ownerId, closed)}
            </dd>
            <dt className="text-muted-foreground">{t(dict, 'sessions.zone')}</dt>
            <dd>{session.zone.name}</dd>
            <dt className="text-muted-foreground">{t(dict, 'sessions.vehicleType')}</dt>
            <dd>{t(dict, `availability.vehicleTypes.${session.vehicleTypeCode}`)}</dd>
            <dt className="text-muted-foreground">{t(dict, 'sessions.feeGroup')}</dt>
            <dd>{t(dict, `exit.feeGroups.${session.feeGroup}`)}</dd>
            <dt className="text-muted-foreground">{t(dict, 'sessions.entryTime')}</dt>
            <dd>{session.entryTime.toLocaleString()}</dd>
            <dt className="text-muted-foreground">{t(dict, 'sessions.identificationMethod')}</dt>
            <dd>{methodLabel}</dd>
            <dt className="text-muted-foreground">{t(dict, 'sessions.entryStaff')}</dt>
            <dd>{session.entryStaff.name}</dd>
            <dt className="text-muted-foreground">{t(dict, 'sessions.entryGate')}</dt>
            <dd>{t(dict, `gates.${session.entryGate}`)}</dd>
            <dt className="text-muted-foreground">{t(dict, 'sessions.entrySource')}</dt>
            <dd>{t(dict, `sources.${session.entrySource}`)}</dd>
            {session.exitGate ? (
              <>
                <dt className="text-muted-foreground">{t(dict, 'sessions.exitGate')}</dt>
                <dd>{t(dict, `gates.${session.exitGate}`)}</dd>
              </>
            ) : null}
            {session.exitSource ? (
              <>
                <dt className="text-muted-foreground">{t(dict, 'sessions.exitSource')}</dt>
                <dd>{t(dict, `sources.${session.exitSource}`)}</dd>
              </>
            ) : null}
            <dt className="text-muted-foreground">{t(dict, 'sessions.status')}</dt>
            <dd>{session.status}</dd>
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t(dict, 'sessions.events')}</CardTitle>
        </CardHeader>
        <CardContent>
          {session.events.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t(dict, 'sessions.noEvents')}</p>
          ) : (
            <ul className="flex flex-col gap-2 text-sm">
              {session.events.map((event) => (
                <li key={event.id} className="flex flex-col gap-0.5">
                  <span className="font-medium">{t(dict, `sessions.eventTypes.${event.type}`)}</span>
                  <span className="text-xs text-muted-foreground">{event.createdAt.toLocaleString()}</span>
                  {event.note ? (
                    <span className="text-muted-foreground">{presentEventNote(event.note, event.type, fullPlate)}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t(dict, 'sessions.payment')}</CardTitle>
        </CardHeader>
        <CardContent>
          {session.payment ? (
            <dl className="grid grid-cols-2 gap-2 text-sm">
              <dt className="text-muted-foreground">{t(dict, 'sessions.amount')}</dt>
              <dd className="font-semibold">{fee} ₫</dd>
              <dt className="text-muted-foreground">{t(dict, 'sessions.status')}</dt>
              <dd>{session.payment.status}</dd>
              <dt className="text-muted-foreground">{t(dict, 'sessions.paidAt')}</dt>
              <dd>{session.payment.paidAt.toLocaleString()}</dd>
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{t(dict, 'sessions.noPayment')}</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
