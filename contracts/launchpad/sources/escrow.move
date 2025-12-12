module launchpad::escrow {
    use sui::coin::{Self, Coin};
    use sui::balance::{Self, Balance};
    use sui::clock::{Self, Clock};
    use sui::object::{Self, UID};
    use sui::transfer;
    use sui::tx_context::{Self, TxContext};

    /// Error codes
    const ENotRecipient: u64 = 0;
    const ETooEarly: u64 = 1;
    const ENotSender: u64 = 2;
    const ENotExpired: u64 = 3;

    /// A Trustless Escrow Vault
    /// Holds funds until a specific time for a recipient.
    public struct Escrow<phantom T> has key, store {
        id: UID,
        balance: Balance<T>,
        sender: address,
        recipient: address,
        unlock_time: u64, // Timestamp in ms when recipient can withdraw
        expiration_time: u64, // Timestamp in ms when sender can refund (optional backup)
    }

    /// Create a new escrow vault.
    /// `unlock_time`: Earliest time recipient can withdraw.
    /// `expiration_time`: Earliest time sender can refund (must be > unlock_time).
    public entry fun create_escrow<T>(
        payment: Coin<T>,
        recipient: address,
        unlock_time: u64,
        expiration_time: u64,
        ctx: &mut TxContext
    ) {
        // Enforce expiration > unlock to give recipient a window (optional policy)
        // For strict trustless, maybe we don't enforce constraints other than logic.
        
        let escrow = Escrow {
            id: object::new(ctx),
            balance: coin::into_balance(payment),
            sender: tx_context::sender(ctx),
            recipient,
            unlock_time,
            expiration_time,
        };
        transfer::share_object(escrow);
    }

    /// Withdraw funds by Recipient after unlock_time.
    public fun withdraw<T>(
        escrow: &mut Escrow<T>,
        clock: &Clock,
        ctx: &mut TxContext
    ) {
        assert!(tx_context::sender(ctx) == escrow.recipient, ENotRecipient);
        assert!(clock::timestamp_ms(clock) >= escrow.unlock_time, ETooEarly);

        let amount = balance::value(&escrow.balance);
        let funds = balance::split(&mut escrow.balance, amount);
        transfer::public_transfer(coin::from_balance(funds, ctx), escrow.recipient);
    }

    /// Refund funds to Sender after expiration_time.
    /// Use this if recipient never claimed or lost access.
    public fun refund<T>(
        escrow: &mut Escrow<T>,
        clock: &Clock,
        ctx: &mut TxContext
    ) {
        assert!(tx_context::sender(ctx) == escrow.sender, ENotSender);
        assert!(clock::timestamp_ms(clock) >= escrow.expiration_time, ENotExpired);

        let amount = balance::value(&escrow.balance);
        let funds = balance::split(&mut escrow.balance, amount);
        transfer::public_transfer(coin::from_balance(funds, ctx), escrow.sender);
    }
}
