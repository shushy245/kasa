import { HouseholdRole } from '@kasa/db';

export type StayerMembership = { role: HouseholdRole.Stayer; seat: number };
export type LeaverMembership = { role: HouseholdRole.Leaver };

// what someone is in a household. only a stayer has a seat, so a leaver holding one can't be written down.
export type HouseholdMembership = StayerMembership | LeaverMembership;

export const isStayer = (membership: HouseholdMembership): membership is StayerMembership =>
    membership.role === HouseholdRole.Stayer;

export const seatOf = (membership: HouseholdMembership): number | undefined =>
    isStayer(membership) ? membership.seat : undefined;

// a poster is the first person in, so a poster who is staying takes the first seat.
const posterMembershipMap: Record<HouseholdRole, HouseholdMembership> = {
    [HouseholdRole.Stayer]: { role: HouseholdRole.Stayer, seat: 1 },
    [HouseholdRole.Leaver]: { role: HouseholdRole.Leaver },
};

export const toPosterMembership = (role: HouseholdRole): HouseholdMembership => posterMembershipMap[role];
