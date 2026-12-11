/** @jsx h */
import { h } from 'preact';
import { render, screen } from '@testing-library/preact';

import TermsTable from 'src/components/modal/v2/parts/TermsTable';

jest.mock('src/components/modal/v2/parts/OfferCard', () => ({ offer }) => (
    <div data-testid="offer">{offer.meta.total_payments}</div>
));
jest.mock('src/components/modal/v2/parts/OfferAccordion', () => ({ offer }) => (
    <div data-testid="offer">{offer.meta.total_payments}</div>
));

const buildOffer = (totalPayments, qualifying = 'true') => ({ meta: { qualifying, total_payments: totalPayments } });

const renderedTerms = (offerCountry, offers) => {
    render(
        <TermsTable
            isLoading={false}
            view={{ meta: { offerCountry }, offers }}
            aprDisclaimer={{ default: { aprDisclaimer: '' } }}
        />
    );
    return screen.queryAllByTestId('offer').map(node => node.textContent);
};

describe('TermsTable offer ordering', () => {
    test.each(['AU', 'CA', 'US'])('%s sorts offers ascending regardless of response order', country => {
        const offers = ['24', '18', '12'].map(term => buildOffer(term));

        expect(renderedTerms(country, offers)).toEqual(['12', '18', '24']);
    });

    test('DE sorts offers descending', () => {
        const offers = ['6', '24', '12'].map(term => buildOffer(term));

        expect(renderedTerms('DE', offers)).toEqual(['24', '12', '6']);
    });

    test('AU drops non-qualifying offers before sorting', () => {
        const offers = [buildOffer('24'), buildOffer('18', 'false'), buildOffer('12')];

        expect(renderedTerms('AU', offers)).toEqual(['12', '24']);
    });

    test('unlisted countries keep the response order', () => {
        const offers = ['24', '12', '18'].map(term => buildOffer(term));

        expect(renderedTerms('GB', offers)).toEqual(['24', '12', '18']);
    });
});
