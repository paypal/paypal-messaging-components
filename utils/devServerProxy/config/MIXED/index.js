// Throwaway mock accounts: 0% APR at 6 and 12 months, interest-bearing at 24 months.
const offers = (aprAt24, nominalAt24, extra = []) => ({
    PAY_LATER_LONG_TERM: [
        { totalPayments: 6, apr: 0, nominalRate: 0, minAmount: 60, maxAmount: 5000 },
        { totalPayments: 12, apr: 0, nominalRate: 0, minAmount: 60, maxAmount: 5000 },
        { totalPayments: 24, apr: aprAt24, nominalRate: nominalAt24, minAmount: 60, maxAmount: 5000 },
        ...extra
    ]
});

const euMessageThresholds = [
    { amount: 60, template: 'long_term_q.json', product: 'PAY_LATER_LONG_TERM' },
    { amount: 5000.01, template: 'long_term_nq.json', product: 'PAY_LATER_LONG_TERM' }
];

export default {
    DEV_ES_MIXED_APR: {
        country: 'ES',
        modalViews: [{ template: 'long_term.json', offersTemplate: 'long_term.json', product: 'PAY_LATER_LONG_TERM' }],
        messageThresholds: euMessageThresholds,
        offers: offers(15.99, 14.91)
    },
    DEV_IT_MIXED_APR: {
        country: 'IT',
        modalViews: [{ template: 'long_term.json', offersTemplate: 'long_term.json', product: 'PAY_LATER_LONG_TERM' }],
        messageThresholds: euMessageThresholds,
        offers: offers(13.99, 13.15)
    },
    // US: mixedAPR exists only in the per-offer content (content/offers/US/v2_long_term.json),
    // not in the modal template (content/modals/US/v2_long_term.json).
    DEV_US_MIXED_APR: {
        country: 'US',
        modalViews: [
            { template: 'v2_long_term.json', offersTemplate: 'v2_long_term.json', product: 'PAY_LATER_LONG_TERM' }
        ],
        messageThresholds: [
            { amount: 0, template: 'generic.json', product: 'PRODUCT_LIST' },
            { amount: 0.01, template: 'long_term_nq_eqz.json', product: 'PAY_LATER_LONG_TERM' },
            { amount: 199, template: 'long_term_single_eqz.json', product: 'PAY_LATER_LONG_TERM' },
            { amount: 10000.01, template: 'long_term_nq_eqz.json', product: 'PAY_LATER_LONG_TERM' }
        ],
        offers: {
            PAY_LATER_LONG_TERM: [
                { totalPayments: 6, apr: 0, nominalRate: 0, minAmount: 199, maxAmount: 2999.99 },
                { totalPayments: 12, apr: 0, nominalRate: 0, minAmount: 199, maxAmount: 20000 },
                { totalPayments: 24, apr: 24.99, nominalRate: 24.99, minAmount: 199, maxAmount: 20000 }
            ]
        }
    }
};
