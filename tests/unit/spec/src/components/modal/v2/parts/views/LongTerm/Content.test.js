import { getAPRDetails } from 'src/components/modal/v2/parts/views/LongTerm/Content';
import { getDisplayedAPRDisclaimer } from 'src/components/modal/v2/parts/Calculator';

const buildOffer = (totalPayments, apr, disclaimer) => ({
    meta: { qualifying: 'true', total_payments: totalPayments, apr },
    content: { disclaimer }
});

describe('getAPRDetails', () => {
    test.each([
        ['ascending order (US/ES/IT/CA-shaped)', ['6', '12', '24']],
        ['descending order (AT/DE/FR-shaped)', ['24', '12', '6']]
    ])('pairs each offer with its own disclaimer by total_payments, given %s', (_, order) => {
        const offers = order.map(totalPayments =>
            buildOffer(totalPayments, '9.99', { nonZeroAPR: `disclaimer-${totalPayments}` })
        );

        const result = getAPRDetails({ offers, genericDisclaimer: 'generic', disclaimer: {} });

        expect(result['6'].aprDisclaimer).toBe('disclaimer-6');
        expect(result['12'].aprDisclaimer).toBe('disclaimer-12');
        expect(result['24'].aprDisclaimer).toBe('disclaimer-24');
    });

    test('flags 0% offers in the mixed case', () => {
        const offers = [
            buildOffer('12', '0.00', { mixedAPR: 'mixed-12' }),
            buildOffer('18', '14.99', { mixedAPR: 'mixed-18' })
        ];

        const result = getAPRDetails({ offers, disclaimer: {} });

        expect(result['12']).toMatchObject({ aprType: 'mixedAPR', isZeroAPR: true });
        expect(result['18']).toMatchObject({ aprType: 'mixedAPR', isZeroAPR: false });
    });

    test('falls back to the generic default when no offers qualify', () => {
        const offers = [{ meta: { qualifying: 'false', total_payments: '6' }, content: {} }];

        const result = getAPRDetails({ offers, genericDisclaimer: 'generic', disclaimer: {} });

        expect(result.default.aprDisclaimer).toBe('generic');
    });

    describe('mixed APR scenarios', () => {
        test('uses mixedAPR disclaimer when mixedAPR content exists', () => {
            const offers = [
                buildOffer('6', '0.00', { zeroAPR: 'zero', mixedAPR: 'mixed-6', nonZeroAPR: 'nonzero' }),
                buildOffer('12', '15.99', { zeroAPR: 'zero', mixedAPR: 'mixed-12', nonZeroAPR: 'nonzero' })
            ];

            const result = getAPRDetails({
                offers,
                genericDisclaimer: 'generic',
                disclaimer: { mixedAPR: 'global-mixed' }
            });

            expect(result['6'].aprType).toBe('mixedAPR');
            expect(result['6'].aprDisclaimer).toBe('mixed-6');
            expect(result['12'].aprType).toBe('mixedAPR');
            expect(result['12'].aprDisclaimer).toBe('mixed-12');
        });

        test('uses per-offer APR type when mixedAPR content does not exist', () => {
            const offers = [
                buildOffer('6', '0.00', { zeroAPR: 'zero-6', nonZeroAPR: 'nonzero-6' }),
                buildOffer('12', '15.99', { zeroAPR: 'zero-12', nonZeroAPR: 'nonzero-12' })
            ];

            // No mixedAPR in the disclaimer parameter - triggers per-offer logic
            const result = getAPRDetails({
                offers,
                genericDisclaimer: 'generic',
                disclaimer: { zeroAPR: 'global-zero', nonZeroAPR: 'global-nonzero' }
            });

            expect(result['6'].aprType).toBe('zeroAPR');
            expect(result['6'].aprDisclaimer).toBe('zero-6');
            expect(result['12'].aprType).toBe('nonZeroAPR');
            expect(result['12'].aprDisclaimer).toBe('nonzero-12');
        });

        test('falls back to global disclaimer when offer content is missing', () => {
            const offers = [buildOffer('6', '0.00', {}), buildOffer('12', '15.99', {})];

            // No mixedAPR in the disclaimer parameter - triggers per-offer logic with fallback
            const result = getAPRDetails({
                offers,
                genericDisclaimer: 'generic',
                disclaimer: { zeroAPR: 'global-zero', nonZeroAPR: 'global-nonzero' }
            });

            expect(result['6'].aprType).toBe('zeroAPR');
            expect(result['6'].aprDisclaimer).toBe('global-zero');
            expect(result['12'].aprType).toBe('nonZeroAPR');
            expect(result['12'].aprDisclaimer).toBe('global-nonzero');
        });
    });
});

describe('getDisplayedAPRDisclaimer', () => {
    const disclaimers = offers => getAPRDetails({ offers, disclaimer: {} });

    test('mixed case uses an interest-bearing offer even when the first term is 0%', () => {
        const result = disclaimers([
            buildOffer('12', '0.00', { mixedAPR: 'rate 0' }),
            buildOffer('18', '14.99', { mixedAPR: 'rate 14.99' }),
            buildOffer('24', '14.99', { mixedAPR: 'rate 14.99' })
        ]);

        expect(getDisplayedAPRDisclaimer(result)).toBe('rate 14.99');
    });

    test('all interest-bearing uses the first offer', () => {
        const result = disclaimers([
            buildOffer('12', '14.99', { nonZeroAPR: 'first' }),
            buildOffer('24', '14.99', { nonZeroAPR: 'second' })
        ]);

        expect(getDisplayedAPRDisclaimer(result)).toBe('first');
    });

    test('all 0% uses the first offer', () => {
        const result = disclaimers([
            buildOffer('12', '0.00', { zeroAPR: 'zero-12' }),
            buildOffer('24', '0.00', { zeroAPR: 'zero-24' })
        ]);

        expect(getDisplayedAPRDisclaimer(result)).toBe('zero-12');
    });
});
