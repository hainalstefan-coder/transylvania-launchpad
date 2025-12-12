module launchpad::transylvania_coin {
    use sui::coin::{Self, TreasuryCap};
    use sui::url;

    /// The type identifier of coin. The coin MyCoin is distinct from the
    /// coin SomeOtherCoin.
    public struct TRANSYLVANIA_COIN has drop {}

    fun init(witness: TRANSYLVANIA_COIN, ctx: &mut TxContext) {
        let (treasury, metadata) = coin::create_currency(
            witness, 
            9, 
            b"TRSY", 
            b"Transylvania Coin", 
            b"Equity in Transylvania Tech Startup", 
            option::some(url::new_unsafe_from_bytes(b"https://cdn.iconscout.com/icon/free/png-256/free-sui-3628468-3030208.png")), 
            ctx
        );
        transfer::public_freeze_object(metadata);
        transfer::public_transfer(treasury, ctx.sender())
    }

    public entry fun mint(
        treasury: &mut TreasuryCap<TRANSYLVANIA_COIN>, 
        amount: u64, 
        recipient: address, 
        ctx: &mut TxContext
    ) {
        coin::mint_and_transfer(treasury, amount, recipient, ctx)
    }
}
