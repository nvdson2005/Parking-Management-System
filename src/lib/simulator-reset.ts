export const RESET_GROUPS = ['activity', 'guestVehicles', 'notifications'] as const
export type ResetGroup = (typeof RESET_GROUPS)[number]
