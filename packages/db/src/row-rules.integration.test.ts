import { afterAll, afterEach, beforeAll, describe, it } from 'vitest';

import { makeRowRulesDriver } from './row-rules.driver.js';

// everything here runs as kasa_api, the api's own user: the owner skips row rules, so a test run as the owner proves
// nothing.
describe('what postgres shows and accepts from one member', () => {
    const driver = makeRowRulesDriver();
    const { assert, given, when } = driver;

    beforeAll(async () => {
        await driver.start();
    });

    afterEach(async () => {
        await driver.reset();
    });

    afterAll(async () => {
        await driver.stop();
    });

    it('shows a member their own row and not another member’s', async () => {
        await given.members(['dana', 'noam']);

        await when.reads({ caller: 'dana', table: 'member' });

        assert.saw(['dana']);
    });

    it('shows nothing to a request that never said who is asking', async () => {
        await given.members(['dana', 'noam']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await given.viewing({ viewing: 'tuesday', household: 'florentin', finder: 'noam' });

        await when.readsEveryMemberTableAnonymously();

        assert.sawNothingAnywhere();
    });

    it('shows nothing to an anonymous request that reuses the connection of a member', async () => {
        await given.members(['dana']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await when.reads({ caller: 'dana', table: 'household' });

        await when.readsEveryMemberTableAnonymously();

        assert.sawNothingAnywhere();
    });

    it('shows no household to a member who has none', async () => {
        await given.members(['dana', 'noam']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });

        await when.reads({ caller: 'noam', table: 'household' });

        assert.saw([]);
    });

    it('shows a member their household and not another one', async () => {
        await given.members(['dana', 'noam']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await given.householdOf({ household: 'neve tzedek', poster: 'noam' });

        await when.reads({ caller: 'dana', table: 'household' });

        assert.saw(['florentin']);
    });

    it('shows a member their own membership and not a housemate’s', async () => {
        await given.members(['dana', 'noam']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await given.stayer({ household: 'florentin', member: 'noam', seat: 1 });

        await when.reads({ caller: 'noam', table: 'household_member' });

        assert.saw(['noam']);
    });

    it('hides the old city’s household from a member who moved city', async () => {
        await given.members(['dana']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await given.movedToAnotherCity('dana');

        await when.reads({ caller: 'dana', table: 'household' });

        assert.saw([]);
    });

    it('hides the old city’s membership from a member who moved city', async () => {
        await given.members(['dana']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await given.movedToAnotherCity('dana');

        await when.reads({ caller: 'dana', table: 'household_member' });

        assert.saw([]);
    });

    it('lets a member create a household and join it as its poster', async () => {
        await given.members(['dana']);

        await when.createsHousehold({ caller: 'dana', household: 'florentin' });
        assert.accepted();
        await when.addsPoster({ caller: 'dana', household: 'florentin', member: 'dana' });
        assert.accepted();

        await when.reads({ caller: 'dana', table: 'household' });
        assert.saw(['florentin']);
    });

    it('refuses a household in a city that isn’t the member’s', async () => {
        await given.members(['dana']);

        await when.createsHouseholdInAnotherCity({ caller: 'dana', household: 'beersheba flat' });

        assert.refusedByRowRule();
    });

    it('refuses a household from a request that never said who is asking', async () => {
        await given.members(['dana']);

        await when.createsHousehold({ caller: undefined, household: 'florentin' });

        assert.refusedByRowRule();
    });

    it('refuses adding someone else to a household', async () => {
        await given.members(['dana', 'noam']);
        await given.emptyHousehold('florentin');

        await when.addsPoster({ caller: 'dana', household: 'florentin', member: 'noam' });

        assert.refusedByRowRule();
    });

    it('refuses joining a household as an ordinary stayer', async () => {
        await given.members(['dana', 'noam']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });

        await when.addsSelfAsStayer({ caller: 'noam', household: 'florentin' });

        assert.refusedByRowRule();
    });

    it('refuses a second poster, so nobody can slip into a household that has one', async () => {
        await given.members(['dana', 'noam']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });

        await when.addsPoster({ caller: 'noam', household: 'florentin', member: 'noam' });

        assert.refusedBy('household_member_one_poster');
    });

    it('refuses joining a household of another city as its poster', async () => {
        await given.members(['dana']);
        await given.emptyHousehold('florentin');
        await given.movedToAnotherCity('dana');

        await when.addsPoster({ caller: 'dana', household: 'florentin', member: 'dana' });

        assert.refusedByRowRule();
    });

    it('shows a viewing to its finder and not to another finder', async () => {
        await given.members(['dana', 'noam', 'yael']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await given.viewing({ viewing: 'noam’s visit', household: 'florentin', finder: 'noam' });
        await given.viewing({ viewing: 'yael’s visit', household: 'florentin', finder: 'yael' });

        await when.reads({ caller: 'noam', table: 'viewing' });

        assert.saw(['noam’s visit']);
    });

    it('shows a household’s viewings to a stayer who posted nothing', async () => {
        await given.members(['dana', 'avi', 'noam']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await given.stayer({ household: 'florentin', member: 'avi', seat: 1 });
        await given.viewing({ viewing: 'noam’s visit', household: 'florentin', finder: 'noam' });

        await when.reads({ caller: 'avi', table: 'viewing' });

        assert.saw(['noam’s visit']);
    });

    it('hides a viewing from someone who lives in another household', async () => {
        await given.members(['dana', 'noam', 'yael']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await given.householdOf({ household: 'neve tzedek', poster: 'yael' });
        await given.viewing({ viewing: 'noam’s visit', household: 'florentin', finder: 'noam' });

        await when.reads({ caller: 'yael', table: 'viewing' });

        assert.saw([]);
    });

    it('hides the old city’s viewing from a finder who moved city', async () => {
        await given.members(['dana', 'noam']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });
        await given.viewing({ viewing: 'noam’s visit', household: 'florentin', finder: 'noam' });
        await given.movedToAnotherCity('noam');

        await when.reads({ caller: 'noam', table: 'viewing' });

        assert.saw([]);
    });

    it('lets nobody make up a viewing, because booking doesn’t exist yet', async () => {
        await given.members(['dana', 'noam']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });

        await when.addsViewing({ caller: 'noam', viewing: 'made up', household: 'florentin', finder: 'noam' });

        assert.lackedPermission();
    });

    it('lets nobody change or delete a row yet', async () => {
        await given.members(['dana']);
        await given.householdOf({ household: 'florentin', poster: 'dana' });

        await when.triesToChangeOrDeleteEveryRow('dana');

        assert.everyAttemptLackedPermission();
    });
});

// constraints bind every writer, the owner too, so these seed rows directly.
describe('what a household can hold', () => {
    const driver = makeRowRulesDriver();
    const { assert, given, when } = driver;

    beforeAll(async () => {
        await driver.start();
    });

    afterEach(async () => {
        await driver.reset();
    });

    afterAll(async () => {
        await driver.stop();
    });

    it('fits three stayers and a leaver, and refuses a fourth stayer', async () => {
        await given.members(['leaver', 'one', 'two', 'three', 'four']);
        await given.householdOf({ household: 'florentin', poster: 'leaver' });
        await given.stayer({ household: 'florentin', member: 'one', seat: 1 });
        await given.stayer({ household: 'florentin', member: 'two', seat: 2 });
        await given.stayer({ household: 'florentin', member: 'three', seat: 3 });

        await when.rowStored({ household: 'florentin', member: 'four', role: 'stayer', seat: 3 });
        assert.refusedBy('household_member_seat_taken');

        await when.rowStored({ household: 'florentin', member: 'four', role: 'stayer', seat: 4 });
        assert.refusedBy('household_member_seat_range');
    });

    it('refuses a seat below the first one', async () => {
        await given.members(['one']);
        await given.emptyHousehold('florentin');

        await when.rowStored({ household: 'florentin', member: 'one', role: 'stayer', seat: 0 });

        assert.refusedBy('household_member_seat_range');
    });

    it('refuses a stayer with no seat', async () => {
        await given.members(['one']);
        await given.emptyHousehold('florentin');

        await when.rowStored({ household: 'florentin', member: 'one', role: 'stayer', seat: undefined });

        assert.refusedBy('household_member_seat_matches_role');
    });

    it('refuses a leaver with a seat', async () => {
        await given.members(['one']);
        await given.emptyHousehold('florentin');

        await when.rowStored({ household: 'florentin', member: 'one', role: 'leaver', seat: 1 });

        assert.refusedBy('household_member_seat_matches_role');
    });

    it('refuses a second leaver', async () => {
        await given.members(['one', 'two']);
        await given.householdOf({ household: 'florentin', poster: 'one' });

        await when.rowStored({ household: 'florentin', member: 'two', role: 'leaver', seat: undefined });

        assert.refusedBy('household_member_one_leaver');
    });

    it('refuses a membership whose city isn’t its household’s', async () => {
        await given.members(['one']);
        await given.emptyHousehold('florentin');

        await when.rowStoredWithAnotherCity({ household: 'florentin', member: 'one' });

        assert.refusedBy('household_member_household_city_fk');
    });

    it('refuses a viewing whose city isn’t its household’s', async () => {
        await given.members(['noam']);
        await given.emptyHousehold('florentin');

        await when.viewingStoredWithAnotherCity({ viewing: 'tuesday', household: 'florentin', finder: 'noam' });

        assert.refusedBy('viewing_household_city_fk');
    });
});

describe('the guard over every table', () => {
    const driver = makeRowRulesDriver();
    const { assert, given } = driver;

    beforeAll(async () => {
        await driver.start();
    });

    afterEach(async () => {
        await driver.reset();
    });

    afterAll(async () => {
        await driver.stop();
    });

    it('finds row rules and a city check on every table that needs them', async () => {
        await assert.unguardedTables([]);
    });

    it('catches a table whose row rules were forgotten', async () => {
        await given.forgottenTable();

        await assert.unguardedTables(['forgotten: row rules are off']);
    });

    it('catches a table whose rule forgets the city', async () => {
        await given.forgottenTableWithRuleButNoCity();

        await assert.unguardedTables(['forgotten: rule "open" has no city check']);
    });
});
