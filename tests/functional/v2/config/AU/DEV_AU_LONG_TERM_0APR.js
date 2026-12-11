export const DEV_AU_LONG_TERM_0APR = {
    testFileName: 'longTerm',
    country: 'AU',
    description: 'AU merchant eligible for long term only at 0% APR (all terms bought down)',
    minAmount: 500,
    maxAmount: 15000,
    amounts: [
        {
            value: '0.00',
            message: 'Non-qualifying Pay Monthly 0% APR',
            expectedValue: 'Buy now, pay later.',
            modalContent: {
                offerHeadline: null,
                offerFieldValues: null,
                belowMinAmountErr: 'Enter an amount between $500 - $15,000.',
                // All terms 0%: no comparison rate disclaimer
                aprDisclaimer: ''
            }
        },
        {
            value: '500.00',
            message: 'Qualifying Pay Monthly 0% APR',
            expectedValue: 'Buy now, pay later.',
            modalContent: {
                offerHeadline: '$41.67/mo. for 12 instalments',
                updatedOfferHeadline: '$41.67/mo. for 12 instalments',
                offerFieldValues: ['0%', '$0.00', '$500.00'],
                aprDisclaimer: ''
            }
        },
        {
            value: '15000.01',
            message: 'Non-qualifying Pay Monthly 0% APR (above max)',
            expectedValue: 'Buy now, pay later.',
            modalContent: {
                offerHeadline: null,
                offerFieldValues: null,
                aboveMaxAmountErr: 'Enter an amount between $500 - $15,000.',
                aprDisclaimer: ''
            }
        }
    ]
};
