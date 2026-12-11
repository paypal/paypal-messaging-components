export const DEV_AU_LONG_TERM_MIXED = {
    testFileName: 'longTerm',
    country: 'AU',
    description: 'AU merchant eligible for long term only with mixed APR (12 months 0%, 18/24 months interest-bearing)',
    minAmount: 500,
    maxAmount: 15000,
    amounts: [
        {
            value: '0.00',
            message: 'Non-qualifying Pay Monthly mixed APR',
            expectedValue: 'Buy now, pay later.',
            modalContent: {
                offerHeadline: null,
                offerFieldValues: null,
                belowMinAmountErr: 'Enter an amount between $500 - $15,000.',
                // Mixed: comparison rate comes from an interest-bearing offer, never the 0% one
                aprDisclaimer: 'Comparison rate: 12.99% p.a.*'
            }
        },
        {
            value: '500.00',
            message: 'Qualifying Pay Monthly mixed APR',
            expectedValue: 'Buy now, pay later.',
            modalContent: {
                offerHeadline: '$41.67/mo. for 12 instalments',
                updatedOfferHeadline: '$41.67/mo. for 12 instalments',
                offerFieldValues: ['0%', '$0.00', '$500.00'],
                aprDisclaimer: 'Comparison rate: 12.99% p.a.*'
            }
        },
        {
            value: '15000.01',
            message: 'Non-qualifying Pay Monthly mixed APR (above max)',
            expectedValue: 'Buy now, pay later.',
            modalContent: {
                offerHeadline: null,
                offerFieldValues: null,
                aboveMaxAmountErr: 'Enter an amount between $500 - $15,000.',
                aprDisclaimer: 'Comparison rate: 12.99% p.a.*'
            }
        }
    ]
};
