#[test_only]
module launchpad::escrow_tests {
    use sui::test_scenario;
    use sui::coin::{Self};
    use sui::clock::{Self};
    use launchpad::escrow::{Self, Escrow};
    use sui::sui::SUI;

    const ALICE: address = @0xA;
    const BOB: address = @0xB;

    #[test]
    fun test_escrow_flow_success() {
        let mut scenario = test_scenario::begin(ALICE);
        let ctx = test_scenario::ctx(&mut scenario);

        // 1. Create Escrow
        // Unlock at T=100, Expire at T=200
        let coin = coin::mint_for_testing<SUI>(1000, ctx);
        escrow::create_escrow(coin, BOB, 100, 200, ctx);

        test_scenario::next_tx(&mut scenario, BOB);
        {
            let mut escrow = test_scenario::take_shared<Escrow<SUI>>(&scenario);
            let mut clock = clock::create_for_testing(test_scenario::ctx(&mut scenario));
            
            // Advance time to 101 (unlocked)
            clock::set_for_testing(&mut clock, 101);

            escrow::withdraw(&mut escrow, &clock, test_scenario::ctx(&mut scenario));
            
            clock::destroy_for_testing(clock);
            test_scenario::return_shared(escrow);
        };
        test_scenario::end(scenario);
    }

    #[test]
    #[expected_failure(abort_code = launchpad::escrow::ETooEarly)]
    fun test_withdraw_too_early() {
        let mut scenario = test_scenario::begin(ALICE);
        let ctx = test_scenario::ctx(&mut scenario);

        let coin = coin::mint_for_testing<SUI>(1000, ctx);
        escrow::create_escrow(coin, BOB, 100, 200, ctx);

        test_scenario::next_tx(&mut scenario, BOB);
        {
            let mut escrow = test_scenario::take_shared<Escrow<SUI>>(&scenario);
            let mut clock = clock::create_for_testing(test_scenario::ctx(&mut scenario));
            
            // Time is 0, should fail
            escrow::withdraw(&mut escrow, &clock, test_scenario::ctx(&mut scenario));
            
            clock::destroy_for_testing(clock);
            test_scenario::return_shared(escrow);
        };
        test_scenario::end(scenario);
    }

    #[test]
    fun test_refund_success() {
        let mut scenario = test_scenario::begin(ALICE);
        let ctx = test_scenario::ctx(&mut scenario);

        let coin = coin::mint_for_testing<SUI>(1000, ctx);
        escrow::create_escrow(coin, BOB, 100, 200, ctx);

        test_scenario::next_tx(&mut scenario, ALICE);
        {
            let mut escrow = test_scenario::take_shared<Escrow<SUI>>(&scenario);
            let mut clock = clock::create_for_testing(test_scenario::ctx(&mut scenario));
            
            // Advance time to 201 (expired)
            clock::set_for_testing(&mut clock, 201);

            escrow::refund(&mut escrow, &clock, test_scenario::ctx(&mut scenario));
            
            clock::destroy_for_testing(clock);
            test_scenario::return_shared(escrow);
        };
        test_scenario::end(scenario);
    }
}
