import { OFFER } from '../../../../src/utils/constants';
// Note that these values are solely mock structures for development purposes
// that are not guaranteed to be reflective of what is in production
export default {
    DEV_US_MULTI: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'ppc_ni_q.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAYPAL_CREDIT_NO_INTEREST]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 149,
                    maxAmount: 9999.99
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_SHORT_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_SHORT_TERM_CYSP: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_cysp.json',
                product: 'CYSP'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: '/prequalification/short_term_q.json',
                templateV2: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_SHORT_TERM_CHECKOUT: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_short_term_xo.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_SHORT_TERM_PL2GO: {
        country: 'US',
        modalViews: [
            {
                template: 'PL2GO/pl2go_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_APPLE_SHORT_TERM_PL2GO: {
        country: 'US',
        modalViews: [
            {
                template: 'PL2GO/apple_wallet_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },

    DEV_US_SHORT_TERM_PLHUB: {
        country: 'US',
        modalViews: [
            {
                template: 'PLHub/plhub_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_TIKTOK_SHORT_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'PLHub/tiktok_paypal_pay_later_short_term_us.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 10,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 2000.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 10,
                    maxAmount: 2000
                }
            ]
        }
    },
    DEV_US_SHORT_TERM_ONBOARDING: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_short_term-onboarding.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_NO_INTEREST: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'ppc_ni_nq.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                amount: 149,
                template: 'ppc_ni_q.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            }
        ],
        offers: {
            [OFFER.PAYPAL_CREDIT_NO_INTEREST]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 149,
                    maxAmount: 9999.99
                }
            ]
        }
    },
    DEV_US_LONG_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 199,
                template: 'long_term_single_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_LONG_TERM_CHECKOUT: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_long_term_xo.json',
                offersTemplate: 'v2_long-term_checkout.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 10,
                    nominalRate: 10,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_LONG_TERM_PL2GO: {
        country: 'US',
        modalViews: [
            {
                template: 'PL2GO/pl2go_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 199,
                template: 'long_term_single_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_APPLE_LONG_TERM_PL2GO: {
        country: 'US',
        modalViews: [
            {
                template: 'PL2GO/apple_wallet_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 199,
                template: 'long_term_single_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },

    DEV_US_LONG_TERM_PLHUB: {
        country: 'US',
        modalViews: [
            {
                template: 'PLHub/plhub_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 199,
                template: 'long_term_single_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_LONG_TERM_ONBOARDING: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_long_term-onboarding.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 199,
                template: 'long_term_single_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_LONG_TERM_DF: {
        country: 'US',
        modalViews: [
            {
                template: 'long_term_df.json',
                offersTemplate: 'long_term_df.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 199,
                template: 'long_term_single_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 3,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 50,
                    maxAmount: 5000
                },
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 50,
                    maxAmount: 5000
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 50,
                    maxAmount: 5000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 50,
                    maxAmount: 5000
                }
            ]
        }
    },
    // contextualComponents local dev test accounts
    // PayPal Button only
    DEV_US_PAYPAL_BUTTON_MULTI: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/buttons/generic_pay_later.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 30,
                template: '/buttons/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/buttons/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_PAYPAL_BUTTON_SHORT_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/buttons/generic_pay_later.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 30,
                template: '/buttons/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 10000.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_PAYPAL_BUTTON_LONG_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/buttons/generic_pay_later.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 199,
                template: '/buttons/long_term_single_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 500,
                template: '/buttons/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    // Pay Later Button Only
    DEV_US_PL_BUTTON_MULTI: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/buttons/generic_pay_later_bnpl.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/buttons/short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: '/buttons/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/buttons/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/buttons/long_term_nq_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_PL_BUTTON_SHORT_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/buttons/generic_pay_later_bnpl.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/buttons/short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: '/buttons/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/buttons/short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_PL_BUTTON_LONG_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/buttons/generic_pay_later_bnpl.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/buttons/long_term_nq_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 199,
                template: '/buttons/long_term_single_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 500,
                template: '/buttons/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/buttons/long_term_nq_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    // PayPal Button + Pay Later Button
    DEV_US_BUTTON_STACK_MULTI: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/buttons/generic_pay_later.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 30,
                template: '/buttons/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/buttons/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_BUTTON_STACK_SHORT_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/buttons/generic_pay_later.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 30,
                template: '/buttons/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_BUTTON_STACK_LONG_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/buttons/generic_pay_later.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/buttons/generc_paypal.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 199,
                template: '/buttons/long_term_single_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 500,
                template: '/buttons/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/buttons/purchase_protection.json',
                product: 'PRODUCT_LIST'
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    // PayPal Mark only
    DEV_US_PAYPAL_MARK_MULTI: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/marks/generic_pay_later.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/marks/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 30,
                template: '/marks/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/marks/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/marks/purchase_protection.json',
                product: 'PRODUCT_LIST'
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_PAYPAL_MARK_SHORT_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/marks/generic_pay_later.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/marks/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 30,
                template: '/marks/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/marks/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 10000.01,
                template: '/marks/purchase_protection.json',
                product: 'PRODUCT_LIST'
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_PAYPAL_MARK_LONG_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/marks/generic_pay_later.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/marks/purchase_protection.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 199,
                template: '/marks/long_term_single_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 500,
                template: '/marks/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/marks/purchase_protection.json',
                product: 'PRODUCT_LIST'
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    // Pay Later Mark Only
    DEV_US_PL_MARK_MULTI: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/marks/generic_pay_later_bnpl.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/marks/short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: '/marks/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/marks/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/marks/long_term_nq_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_PL_MARK_SHORT_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/marks/generic_pay_later_bnpl.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/marks/short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: '/marks/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: '/marks/short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ]
        }
    },
    DEV_US_PL_MARK_LONG_TERM: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/marks/generic_pay_later_bnpl.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: '/marks/long_term_nq_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 199,
                template: '/marks/long_term_single_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 500,
                template: '/marks/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: '/marks/long_term_nq_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    // Risk-based (RB) accounts
    DEV_US_MULTI_RB: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_product_list_rb.json',
                product: 'PRODUCT_LIST'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term_rb.json',
                offersTemplate: 'v2_long_term_rb.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'ppc_ni_q.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAYPAL_CREDIT_NO_INTEREST]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 149,
                    maxAmount: 9999.99
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    DEV_US_LONG_TERM_RB: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_long_term_rb.json',
                offersTemplate: 'v2_long_term_rb.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 199,
                template: 'long_term_single_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 199,
                    maxAmount: 20000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 20000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 20000
                }
            ]
        }
    },
    // CYSP long term accounts
    DEV_US_MULTI_CYSP: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_cysp.json',
                product: 'CYSP'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: '/prequalification/generic.json',
                templateV2: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: '/prequalification/short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'ppc_ni_q.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                amount: 10000,
                template: '/prequalification/long_term_multi_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAYPAL_CREDIT_NO_INTEREST]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 149,
                    maxAmount: 9999.99
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 10000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 10000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 10000
                }
            ]
        }
    },
    DEV_US_LONG_TERM_CYSP: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_cysp.json',
                product: 'CYSP'
            },
            {
                template: 'v2_long_term.json',
                offersTemplate: 'v2_long_term.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 49,
                template: '/prequalification/long_term_single_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_gtz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 10000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 10000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 10000
                }
            ]
        }
    },
    DEV_US_MULTI_RB_CYSP: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_cysp.json',
                product: 'CYSP'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term_rb.json',
                offersTemplate: 'v2_long_term_rb.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'ppc_ni_q.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                amount: 10000,
                template: '/prequalification/long_term_multi_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAYPAL_CREDIT_NO_INTEREST]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 149,
                    maxAmount: 9999.99
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 10000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 10000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 10000
                }
            ]
        }
    },
    DEV_US_LONG_TERM_RB_CYSP: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_cysp.json',
                product: 'CYSP'
            },
            {
                template: 'v2_long_term_rb.json',
                offersTemplate: 'v2_long_term_rb.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 49,
                template: '/prequalification/long_term_single_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 10000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 10000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 10000
                }
            ]
        }
    },
    DEV_US_MULTI_RB_MIXED_CYSP: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_cysp.json',
                product: 'CYSP'
            },
            {
                template: 'v2_short_term.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                template: 'v2_ppc_ni.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                template: 'v2_long_term_rb.json',
                offersTemplate: 'v2_long_term_rb.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'short_term_nq.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 30,
                template: 'short_term_q.json',
                product: OFFER.PAY_LATER_SHORT_TERM
            },
            {
                amount: 1500.01,
                template: 'ppc_ni_q.json',
                product: OFFER.PAYPAL_CREDIT_NO_INTEREST
            },
            {
                amount: 10000,
                template: '/prequalification/long_term_multi_eqz_mixed.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_SHORT_TERM]: [
                {
                    totalPayments: 4,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 30,
                    maxAmount: 1500
                }
            ],
            [OFFER.PAYPAL_CREDIT_NO_INTEREST]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 149,
                    maxAmount: 9999.99
                }
            ],
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 10000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 10000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 10000
                }
            ]
        }
    },
    DEV_US_LONG_TERM_RB_MIXED_CYSP: {
        country: 'US',
        modalViews: [
            {
                template: 'v2_cysp.json',
                product: 'CYSP'
            },
            {
                template: 'v2_long_term_rb.json',
                offersTemplate: 'v2_long_term_rb.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        messageThresholds: [
            {
                amount: 0,
                template: 'generic.json',
                product: 'PRODUCT_LIST'
            },
            {
                amount: 0.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 49,
                template: '/prequalification/long_term_single_eqz_mixed.json',
                product: OFFER.PAY_LATER_LONG_TERM
            },
            {
                amount: 10000.01,
                template: 'long_term_nq_eqz.json',
                product: OFFER.PAY_LATER_LONG_TERM
            }
        ],
        offers: {
            [OFFER.PAY_LATER_LONG_TERM]: [
                {
                    totalPayments: 6,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 2999.99
                },
                {
                    totalPayments: 12,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 49,
                    maxAmount: 10000
                },
                {
                    totalPayments: 24,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 500,
                    maxAmount: 10000
                },
                {
                    totalPayments: 36,
                    apr: 0,
                    nominalRate: 0,
                    minAmount: 3000,
                    maxAmount: 10000
                }
            ]
        }
    }
};
