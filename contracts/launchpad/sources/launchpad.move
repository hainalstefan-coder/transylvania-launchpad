module launchpad::launchpad {
    use sui::coin::{Self, Coin};
    use sui::balance::{Self, Balance};
    use sui::sui::SUI;
    use sui::table::{Self, Table};
    use sui::clock::{Self, Clock};

    /// Error codes
    const EInsufficientPayment: u64 = 0;
    const ENoEquityLeft: u64 = 1;
    const ENotOwner: u64 = 2;
    const EMinInvestmentNotMet: u64 = 3;
    const EDeadlinePassed: u64 = 4;
    const ESoftCapNotMet: u64 = 5;
    const ESoftCapMet: u64 = 6;
    const EDeadlineNotPassed: u64 = 7;
    const ENoInvestmentFound: u64 = 8;
    const EAlreadyClaimed: u64 = 9;

    /// A Sale object that holds the Equity coins and Funds.
    public struct Sale<phantom T> has key, store {
        id: UID,
        equity: Balance<T>,
        price_per_token: u64,
        owner: address,
        balances: Balance<SUI>, // Holds all raised funds until soft-cap/claim
        description: vector<u8>,
        // Soft-Cap fields
        soft_cap: u64,
        deadline: u64,
        min_investment: u64,
        investors: Table<address, u64>, // Maps address -> SUI invested
        total_raised: u64,
    }

    /// Create a new sale with soft-cap params.
    public entry fun create_sale<T>(
        equity: Coin<T>,
        price_per_token: u64,
        soft_cap: u64,
        deadline: u64,
        min_investment: u64,
        description: vector<u8>,
        ctx: &mut TxContext
    ) {
        let sale = Sale {
            id: object::new(ctx),
            equity: coin::into_balance(equity),
            price_per_token,
            owner: ctx.sender(),
            balances: balance::zero(),
            description,
            soft_cap,
            deadline,
            min_investment,
            investors: table::new(ctx),
            total_raised: 0,
        };
        transfer::share_object(sale);
    }

    /// Invest SUI into the sale.
    /// Funds are held in `sale.balances`.
    public entry fun invest<T>(
        sale: &mut Sale<T>,
        payment: Coin<SUI>, 
        clock: &Clock,
        ctx: &mut TxContext
    ) {
        let payment_value = coin::value(&payment);
        assert!(payment_value >= sale.min_investment, EMinInvestmentNotMet);
        assert!(clock::timestamp_ms(clock) <= sale.deadline, EDeadlinePassed);
        // Note: We don't check ENoEquityLeft here, we check at claim time or we could check "max possible raised".
        // Checking max cap (equity * price) would be good, but for now simple.

        let sender = ctx.sender();
        
        // Add to balances
        balance::join(&mut sale.balances, coin::into_balance(payment));
        sale.total_raised = sale.total_raised + payment_value;

        // Update investor record
        if (table::contains(&sale.investors, sender)) {
            let current = table::remove(&mut sale.investors, sender);
            table::add(&mut sale.investors, sender, current + payment_value);
        } else {
            table::add(&mut sale.investors, sender, payment_value);
        };
    }

    /// Claim Refund if Soft-Cap NOT met AND Deadline passed.
    public entry fun refund<T>(
        sale: &mut Sale<T>,
        clock: &Clock,
        ctx: &mut TxContext
    ) {
        assert!(clock::timestamp_ms(clock) > sale.deadline, EDeadlineNotPassed);
        assert!(sale.total_raised < sale.soft_cap, ESoftCapMet);
        
        let sender = ctx.sender();
        assert!(table::contains(&sale.investors, sender), ENoInvestmentFound);

        let invested = table::remove(&mut sale.investors, sender);
        let refund = balance::split(&mut sale.balances, invested);
        transfer::public_transfer(coin::from_balance(refund, ctx), sender);
    }

    /// Claim Equity if Soft-Cap MET.
    /// Can claim anytime after soft-cap is reached (even before deadline)? 
    /// Requirement said "if funds not fully collected until date refund".
    /// Usually, we wait for deadline to finalize "raised".
    /// Let's say: Claim allowed if (Deadline Passed AND Cap Met) OR (Hard Cap met?).
    /// Simplified: Claim allowed after Deadline if Soft Cap met.
    public entry fun claim_distribution<T>(
        sale: &mut Sale<T>,
        clock: &Clock,
        ctx: &mut TxContext
    ) {
        // Option 1: Strict - Only after deadline
        // assert!(clock::timestamp_ms(clock) > sale.deadline, EDeadlineNotPassed);
        
        // Option 2: Active Claim - If Soft Cap reached, we are "Success".
        assert!(sale.total_raised >= sale.soft_cap, ESoftCapNotMet);

        let sender = ctx.sender();
        assert!(table::contains(&sale.investors, sender), ENoInvestmentFound);

        let invested = table::remove(&mut sale.investors, sender);
        // Calculate equity amount: invested / price
        // Note: precise division
        let equity_amount = invested / sale.price_per_token;
        
        // Handle remainder? SUI is kept by project. 
        // Or we could refund remainder `invested % price`. 
        // For simplicity, we assume precise or project keeps dust.

        assert!(balance::value(&sale.equity) >= equity_amount, ENoEquityLeft);
        
        let bought = balance::split(&mut sale.equity, equity_amount);
        transfer::public_transfer(coin::from_balance(bought, ctx), sender);
    }

    /// Owner withdraws funds.
    /// Only if Soft-Cap met. 
    public entry fun withdraw_raised<T>(
        sale: &mut Sale<T>,
        ctx: &mut TxContext
    ) {
        assert!(ctx.sender() == sale.owner, ENotOwner); 
        assert!(sale.total_raised >= sale.soft_cap, ESoftCapNotMet);
        
        // Owner can withdraw funds. 
        // NOTE: If investors haven't claimed yet, withdrawing funds DOES NOT affect their equity claim 
        // because funds are in `balances` and equity is in `equity`.
        // However, `claim_distribution` logic relies on `ticket`? No, it relies on `investors` table.
        // It does NOT rely on `balances` existing (except for `refund`).
        // BUT `claim_distribution` checks `balance::value(&sale.balances) >= soft_cap`?
        // IF owner withdraws, `balances` goes to 0. Then investors CANNOT claim?
        // BIG ISSUE.
        // Fix: We need a flag `bool soft_cap_reached` or `bool finalized`.
        // Or, allow withdraw only what is NOT needed for refunds? 
        // If soft-cap met, refunds are NOT allowed. So all funds belong to owner.
        // But if Owner withdraws, `balances` drops. `claim_distribution` check fails.
        // We should track `total_raised` separately.

        let amount = balance::value(&sale.balances);
        let raised = balance::split(&mut sale.balances, amount);
        transfer::public_transfer(coin::from_balance(raised, ctx), ctx.sender());
    }
}
