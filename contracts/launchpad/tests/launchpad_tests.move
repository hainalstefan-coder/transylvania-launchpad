#[test_only]
module launchpad::launchpad_tests {
    use sui::test_scenario;
    use sui::coin::{Self};
    use sui::clock::{Self};
    use launchpad::launchpad::{Self, Sale};
    use sui::sui::SUI;
    use launchpad::transylvania_coin::TRANSYLVANIA_COIN;

    const ALICE: address = @0xA;
    const BOB: address = @0xB;
    const OWNER: address = @0xC;

    #[test]
    fun test_soft_cap_flow_success() {
        let mut scenario = test_scenario::begin(OWNER);
        let ctx = test_scenario::ctx(&mut scenario);

        // 1. Create Sale
        // Price: 1 SUI per token
        // Soft Cap: 10 SUI
        // Deadline: 100
        // Min Invest: 1 SUI
        let equity = coin::mint_for_testing<TRANSYLVANIA_COIN>(1000, ctx);
        launchpad::create_sale(
            equity,
            1_000_000_000, // 1 SUI
            10_000_000_000, // 10 SUI
            100, 
            1_000_000_000, // 1 SUI
            b"Test Sale",
            ctx
        );

        test_scenario::next_tx(&mut scenario, ALICE);
        {
            let mut sale = test_scenario::take_shared<Sale<TRANSYLVANIA_COIN>>(&scenario);
            let mut clock = clock::create_for_testing(test_scenario::ctx(&mut scenario));
            
            // Alice invests 10 SUI (hits soft cap)
            let payment = coin::mint_for_testing<SUI>(10_000_000_000, test_scenario::ctx(&mut scenario));
            launchpad::invest(&mut sale, payment, &clock, test_scenario::ctx(&mut scenario));
            
            clock::destroy_for_testing(clock);
            test_scenario::return_shared(sale);
        };

        // Bob claims (Success)
        test_scenario::next_tx(&mut scenario, ALICE);
        {
            let mut sale = test_scenario::take_shared<Sale<TRANSYLVANIA_COIN>>(&scenario);
            let mut clock = clock::create_for_testing(test_scenario::ctx(&mut scenario));
            
            // Check claim
            launchpad::claim_distribution(&mut sale, &clock, test_scenario::ctx(&mut scenario));
            
            clock::destroy_for_testing(clock);
            test_scenario::return_shared(sale);
        };
        test_scenario::end(scenario);
    }

    #[test]
    fun test_refund_flow() {
        let mut scenario = test_scenario::begin(OWNER);
        let ctx = test_scenario::ctx(&mut scenario);

        let equity = coin::mint_for_testing<TRANSYLVANIA_COIN>(1000, ctx);
        launchpad::create_sale(
            equity,
            1_000_000_000, // 1 SUI
            10_000_000_000, // 10 SUI
            100, 
            1_000_000_000, // 1 SUI
            b"Test Sale",
            ctx
        );

        test_scenario::next_tx(&mut scenario, ALICE);
        {
            let mut sale = test_scenario::take_shared<Sale<TRANSYLVANIA_COIN>>(&scenario);
            let mut clock = clock::create_for_testing(test_scenario::ctx(&mut scenario));
            
            // Alice invests 5 SUI (Under soft cap)
            let payment = coin::mint_for_testing<SUI>(5_000_000_000, test_scenario::ctx(&mut scenario));
            launchpad::invest(&mut sale, payment, &clock, test_scenario::ctx(&mut scenario));
            
            clock::destroy_for_testing(clock);
            test_scenario::return_shared(sale);
        };

        // Advance past deadline
        test_scenario::next_tx(&mut scenario, ALICE);
        {
            let mut sale = test_scenario::take_shared<Sale<TRANSYLVANIA_COIN>>(&scenario);
            let mut clock = clock::create_for_testing(test_scenario::ctx(&mut scenario));
            clock::set_for_testing(&mut clock, 101); // Past deadline

            // Refund
            launchpad::refund(&mut sale, &clock, test_scenario::ctx(&mut scenario));
            
            clock::destroy_for_testing(clock);
            test_scenario::return_shared(sale);
        };
        test_scenario::end(scenario);
    }
}
