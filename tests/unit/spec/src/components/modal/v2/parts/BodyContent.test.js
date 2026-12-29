/** @jsx h */
import { h } from 'preact';
import { act, render, fireEvent, within } from '@testing-library/preact';

import BodyContent from 'src/components/modal/v2/parts/BodyContent';
import { getContent, openPrequalification } from 'src/components/modal/v2/lib/utils';
import getDevAccountDetails from '../../../../../../../../utils/devServerProxy/lib/devAccountDetails';
import { populateTemplate } from '../../../../../../../../utils/devServerProxy/lib/miscellaneous';
import usAccounts from '../../../../../../../../utils/devServerProxy/config/US';

let mockServerData;
let mockXProps;

jest.mock('src/components/modal/v2/lib/providers', () => ({
    ...jest.requireActual('src/components/modal/v2/lib/providers'),
    useServerData: () => mockServerData,
    useXProps: () => mockXProps,
    useScroll: () => ({ scrollTo: jest.fn() }),
    useTransitionState: () => ['OPEN', jest.fn()],
    useDisclosureView: () => ({})
}));

jest.mock('src/components/modal/v2/lib/hooks/prefersDarkMode', () => () => false);
jest.mock('src/components/modal/v2/parts/Calculator', () => () => <div>Purchase calculator</div>);
jest.mock('src/components/modal/v2/parts/views/SpendingPower/styles.scss', () => ({ _getCss: () => '' }));
jest.mock('src/components/modal/v2/parts/views/ShortTerm/styles.scss', () => ({ _getCss: () => '' }));
jest.mock('src/components/modal/v2/parts/views/ProductList/styles.scss', () => ({ _getCss: () => '' }));
jest.mock('src/components/modal/v2/lib/utils', () => ({
    ...jest.requireActual('src/components/modal/v2/lib/utils'),
    openPrequalification: jest.fn(),
    getContent: jest.fn()
}));

const getAccountData = (account, amount) => {
    const data = getDevAccountDetails({ account, amount });
    return {
        country: data.country,
        payerId: account,
        views: data.modalViews.map(({ template, morsVars, offers }) => ({
            ...JSON.parse(populateTemplate(template, morsVars)),
            ...(offers && {
                offers: offers.map(offer => JSON.parse(populateTemplate(offer.template, offer.morsVars)))
            })
        }))
    };
};

const loadAccount = (account, amount) => {
    mockServerData = getAccountData(account, amount);
    mockXProps = { payerId: account, amount, onClick: jest.fn() };
};

const loadLiveAccount = (account, amount) => {
    loadAccount(account, amount);
    mockServerData.views = mockServerData.views.filter(view => view.meta.product !== 'SPENDING_POWER');
    mockServerData.views[0].meta.prequalExperience = 'true';
};

describe('SPENDING_POWER upstream experience', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        loadAccount('DEV_US_MULTI_SPENDING_POWER', 600);
        getContent.mockReset();
        getContent.mockResolvedValue(getAccountData('DEV_US_MULTI_SPENDING_POWER', 250));
    });

    test('renders the requested order, independent accessible accordions, financing details, and two Terms paragraphs', () => {
        const { getByRole, getAllByRole, queryByRole, container } = render(<BodyContent />);
        expect(getByRole('heading', { name: 'Your Pay Later spending power' })).toBeInTheDocument();
        expect(queryByRole('heading', { name: /what.s your spending power/i })).not.toBeInTheDocument();
        const pi4 = getByRole('button', { name: 'Pay in 4' });
        const pm = getByRole('button', { name: 'Pay Monthly' });
        expect(getAllByRole('button').map(button => button.textContent)).toEqual([
            '',
            'See Your Spending Power',
            'Pay in 4',
            'Pay Monthly'
        ]);
        expect(pi4).toHaveAttribute('aria-expanded', 'false');
        expect(pm).toHaveAttribute('aria-expanded', 'false');
        expect(getByRole('heading', { name: 'Terms' }).parentElement.querySelectorAll('p')).toHaveLength(2);
        expect(container.querySelector('.spending_power__message')).toHaveTextContent(
            '4 payments of $150.00, starting today.'
        );

        fireEvent.click(pi4);
        expect(pi4).toHaveAttribute('aria-expanded', 'true');
        const schedule = getByRole('region', { name: 'Pay in 4' });
        expect(schedule).toHaveAttribute('id', pi4.getAttribute('aria-controls'));
        expect(within(schedule).getByText('Due today')).toBeInTheDocument();
        expect(schedule.querySelectorAll('.donut__payment_v5')).toHaveLength(4);
        expect(schedule.querySelectorAll('.donut__payment_v5')[0]).toHaveTextContent('$150.00');

        fireEvent.click(pm);
        const terms = getByRole('region', { name: 'Pay Monthly' });
        expect(within(terms).getAllByRole('heading')).toHaveLength(3);
        expect(terms.querySelectorAll('.offer__container')).toHaveLength(3);
        expect(terms).not.toHaveTextContent('[object Set]');
        expect(getContent).not.toHaveBeenCalled();
        expect(pi4).toHaveAttribute('aria-expanded', 'true');
        fireEvent.click(pi4);
        expect(pi4).toHaveAttribute('aria-expanded', 'false');
        expect(schedule).toHaveAttribute('hidden');
    });

    test.each(['lowercase', 'uppercase'])('renders %s tile identifiers against uppercase product views', casing => {
        loadAccount('DEV_US_MULTI_SPENDING_POWER', 150);
        const spendingPower = mockServerData.views.find(view => view.meta.product === 'SPENDING_POWER');
        spendingPower.content.productTiles.payLater = spendingPower.content.productTiles.payLater.map(tile => ({
            ...tile,
            viewName: casing === 'uppercase' ? tile.viewName.toUpperCase() : tile.viewName.toLowerCase()
        }));
        spendingPower.content.productTiles.payLater[0].body.qualifying =
            '4 payments of $37.50, starting today.<br />Interest-free. No late fees.';
        spendingPower.content.productTiles.payLater[1].body.qualifying =
            'As low as $52.18/mo or 0% APR up to 6mo.<br />$0 due today. No late fees.';
        const monthly = mockServerData.views.find(view => view.meta.product === 'PAY_LATER_LONG_TERM');
        mockServerData.views.push({ ...monthly });
        const { getByRole, container } = render(<BodyContent />);
        const messages = container.querySelectorAll('.spending_power__message');
        expect(messages[0]).toHaveTextContent('4 payments of $37.50, starting today.');
        expect(messages[1]).toHaveTextContent('As low as $52.18/mo or 0% APR up to 6mo.');

        fireEvent.click(getByRole('button', { name: 'Pay in 4' }));
        const schedule = getByRole('region', { name: 'Pay in 4' });
        expect(schedule.querySelectorAll('.donut__payment_v5')).toHaveLength(4);
        expect(within(schedule).getByText('Due today')).toBeInTheDocument();

        fireEvent.click(getByRole('button', { name: 'Pay Monthly' }));
        const terms = getByRole('region', { name: 'Pay Monthly' });
        expect(terms.querySelectorAll('.offer__container')).toHaveLength(2);
        expect(within(terms).getByRole('heading', { name: /15.75.*12 months/ })).toBeInTheDocument();
    });

    test.each(['0', '0.00', '0.000'])(
        'shows zero-APR copy and omits interest when all qualifying offers are %s%%',
        apr => {
            loadAccount('DEV_US_MULTI_RB_SPENDING_POWER', 600);
            const view = mockServerData.views.find(item => item.meta.product === 'PAY_LATER_LONG_TERM');
            view.offers = view.offers.map(offer => ({
                ...offer,
                meta: { ...offer.meta, apr: offer.meta.qualifying === 'true' ? apr : '26' }
            }));
            mockServerData.views.find(item => item.meta.product === 'SPENDING_POWER').content.spendingPower.headline =
                'What’s your spending power?';
            const { getByRole, queryByRole, container } = render(<BodyContent />);
            expect(queryByRole('heading', { name: /what.s your spending power/i })).not.toBeInTheDocument();
            const message = container.querySelectorAll('.spending_power__message')[1];
            expect(message).toHaveTextContent('As low as $25.00/mo at 0%');
            expect(message).toHaveTextContent('$0 due today. No late fees.');
            fireEvent.click(getByRole('button', { name: 'Pay Monthly' }));
            const offers = getByRole('region', { name: 'Pay Monthly' }).querySelectorAll('.spending_power-offer');
            expect(offers.length).toBeGreaterThan(0);
            offers.forEach(offer => {
                expect(offer.querySelector('.spending_power-offer__header')).toHaveTextContent(/for \d+ months/);
                expect(offer.querySelector('.spending_power-offer__details')).toHaveTextContent('APR* 0%');
                expect(offer.querySelector('.spending_power-offer__details')).not.toHaveTextContent(/interest|•/i);
                expect(offer.querySelector('.spending_power-offer__total-label')).toHaveTextContent('Total');
                expect(offer.querySelector('.spending_power-offer__total-label').tagName).toBe('SPAN');
                expect(offer.querySelector('.spending_power-offer__total')).toHaveTextContent(/\$[\d,.]+/);
            });
            expect(container.querySelector('.spending_power__apr-disclaimer')).toHaveTextContent(
                view.offers[0].content.disclaimer.zeroAPR
            );
        }
    );

    test('retains existing tile copy and interest for mixed and invalid APRs', () => {
        const view = mockServerData.views.find(item => item.meta.product === 'PAY_LATER_LONG_TERM');
        view.offers[0].meta.apr = '0.00';
        view.offers[0].meta.formattedTotalInterest = '$0.00';
        view.offers[1].meta.formattedTotalInterest = '$26.00';
        const { getByRole, container, rerender } = render(<BodyContent />);
        const message = container.querySelectorAll('.spending_power__message')[1];
        expect(message).toHaveTextContent('As low as $38.00/mo or 0% APR up to 6mo.');
        fireEvent.click(getByRole('button', { name: 'Pay Monthly' }));
        const offers = getByRole('region', { name: 'Pay Monthly' }).querySelectorAll('.spending_power-offer');
        expect(offers[0].querySelector('.spending_power-offer__details')).toHaveTextContent('0% • $0 Interest');
        expect(offers[1].querySelector('.spending_power-offer__details')).toHaveTextContent('26% • $26.00 Interest');

        view.offers[0].meta.formattedTotalInterest = '$0.01';
        rerender(<BodyContent />);
        expect(offers[0].querySelector('.spending_power-offer__details')).toHaveTextContent('0% • $0.01 Interest');

        view.offers = view.offers.map(offer => ({ ...offer, meta: { ...offer.meta, apr: '' } }));
        rerender(<BodyContent />);
        expect(message).toHaveTextContent('As low as $38.00/mo or 0% APR up to 6mo.');
    });

    test('uses the server zero-APR copy for a single offer', () => {
        loadAccount('DEV_US_MULTI_RB_SPENDING_POWER', 600);
        const view = mockServerData.views.find(item => item.meta.product === 'PAY_LATER_LONG_TERM');
        view.offers = [view.offers[0]];
        const { getByRole, container } = render(<BodyContent />);
        expect(container.querySelectorAll('.spending_power__message')[1]).toHaveTextContent(
            'As low as $100.00/mo at 0%'
        );
        fireEvent.click(getByRole('button', { name: 'Pay Monthly' }));
        const offer = getByRole('region', { name: 'Pay Monthly' }).querySelector('.spending_power-offer');
        expect(offer.querySelector('.spending_power-offer__details')).toHaveTextContent('APR* 0%');
        expect(offer.querySelector('.spending_power-offer__details')).not.toHaveTextContent(/interest|•/i);
    });

    test('applies zero-APR table formatting to fetched example offers', async () => {
        loadAccount('DEV_US_LONG_TERM_SPENDING_POWER');
        const example = getAccountData('DEV_US_LONG_TERM_SPENDING_POWER', 250);
        const view = example.views.find(item => item.meta.product === 'PAY_LATER_LONG_TERM');
        view.offers = view.offers.map(offer => ({ ...offer, meta: { ...offer.meta, apr: '0.00' } }));
        getContent.mockResolvedValue(example);
        const { getByRole, getByText } = render(<BodyContent />);
        await act(async () => fireEvent.click(getByRole('button', { name: 'Pay Monthly' })));
        expect(getByText('Example plans for a purchase of $250.')).toBeInTheDocument();
        const region = getByRole('region', { name: 'Pay Monthly' });
        await within(region).findAllByRole('heading');
        const offers = region.querySelectorAll('.spending_power-offer');
        expect(offers.length).toBeGreaterThan(0);
        offers.forEach(offer => {
            expect(offer.querySelector('.spending_power-offer__details')).toHaveTextContent('APR* 0%');
            expect(offer.querySelector('.spending_power-offer__details')).not.toHaveTextContent(/interest|•/i);
        });
    });

    test('renders a disclosure link in each Terms paragraph without changing the disclosure copy', () => {
        const { getByRole } = render(<BodyContent />);
        const terms = getByRole('heading', { name: 'Terms' }).parentElement;
        const paragraphs = terms.querySelectorAll('p');
        expect(paragraphs).toHaveLength(2);
        expect(paragraphs[0]).toHaveTextContent('purchases of $10 to $2,000');
        expect(paragraphs[0]).toHaveTextContent('Find more disclosures related to Pay in 4.');
        expect(paragraphs[1]).toHaveTextContent('Find more disclosures by going to PayPal’s page on Pay Later.');
        paragraphs.forEach(paragraph => {
            const link = within(paragraph).getByRole('link', { name: 'Find more disclosures, opens new tab.' });
            expect(link).toHaveTextContent('Find more disclosures');
            expect(link).toHaveAttribute(
                'href',
                'https://www.paypal.com/us/digital-wallet/ways-to-pay/buy-now-pay-later'
            );
            expect(link).toHaveAttribute('target', '__blank');
        });
    });

    test.each([
        ['DEV_US_SHORT_TERM_SPENDING_POWER', 'Pay in 4', 'Pay Monthly', 'Pay in 4 is available'],
        ['DEV_US_LONG_TERM_SPENDING_POWER', 'Pay Monthly', 'Pay in 4', 'Pay Monthly is subject']
    ])('renders only the disclosure for the available product in %s', (account, shown, omitted, disclosure) => {
        loadAccount(account, 15);
        const { getByRole, queryByRole } = render(<BodyContent />);
        expect(getByRole('button', { name: shown })).toBeInTheDocument();
        expect(queryByRole('button', { name: omitted })).not.toBeInTheDocument();
        const paragraphs = getByRole('heading', { name: 'Terms' }).parentElement.querySelectorAll('p');
        expect(paragraphs).toHaveLength(1);
        expect(paragraphs[0]).toHaveTextContent(disclosure);
        expect(
            within(paragraphs[0]).getByRole('link', { name: 'Find more disclosures, opens new tab.' })
        ).toBeInTheDocument();
    });

    test.each([
        ['PAY_LATER_SHORT_TERM', 'Pay in 4 is available', 'Pay Monthly is subject'],
        ['PAY_LATER_LONG_TERM', 'Pay Monthly is subject', 'Pay in 4 is available']
    ])('selects the %s disclosure by product regardless of JSON order', (product, expected, other) => {
        const { content } = mockServerData.views.find(view => view.meta.product === 'SPENDING_POWER');
        content.disclosure = Object.fromEntries(Object.entries(content.disclosure).reverse());
        content.productTiles.payLater = content.productTiles.payLater.filter(
            tile => tile.viewName.toUpperCase() === product
        );
        const { getByRole } = render(<BodyContent />);
        const terms = getByRole('heading', { name: 'Terms' }).parentElement;
        expect(terms.querySelectorAll('p')).toHaveLength(1);
        expect(terms).toHaveTextContent(expected);
        expect(terms).not.toHaveTextContent(other);
    });

    test.each(['legacy array', 'missing product'])('rejects %s disclosures for a rendered tile', shape => {
        const { content } = mockServerData.views.find(view => view.meta.product === 'SPENDING_POWER');
        if (shape === 'legacy array') {
            content.disclosure = Object.values(content.disclosure);
        } else {
            delete content.disclosure.PAY_LATER_SHORT_TERM;
        }
        expect(() => render(<BodyContent />)).toThrow(
            'Missing product-keyed Spending Power disclosure for PAY_LATER_SHORT_TERM'
        );
    });

    test('only shows disclosures for rendered tiles even when both product views are available', () => {
        const { content } = mockServerData.views.find(view => view.meta.product === 'SPENDING_POWER');
        content.productTiles.payLater = content.productTiles.payLater.filter(
            tile => tile.viewName.toUpperCase() === 'PAY_LATER_LONG_TERM'
        );
        const { getByRole, queryByRole } = render(<BodyContent />);
        expect(queryByRole('button', { name: 'Pay in 4' })).not.toBeInTheDocument();
        expect(getByRole('button', { name: 'Pay Monthly' })).toBeInTheDocument();
        const paragraphs = getByRole('heading', { name: 'Terms' }).parentElement.querySelectorAll('p');
        expect(paragraphs).toHaveLength(1);
        expect(paragraphs[0]).toHaveTextContent('Pay Monthly is subject');
    });

    test('hides Terms when no product tiles are rendered', () => {
        mockServerData.views.find(view => view.meta.product === 'SPENDING_POWER').content.productTiles.payLater = [];
        const { queryByRole } = render(<BodyContent />);
        expect(queryByRole('heading', { name: 'Terms' })).not.toBeInTheDocument();
    });

    test.each([undefined, null, ''])('shows ordinal payment labels for a missing amount %s', amount => {
        loadAccount('DEV_US_SHORT_TERM_SPENDING_POWER', amount);
        const { getByRole } = render(<BodyContent />);
        fireEvent.click(getByRole('button', { name: 'Pay in 4' }));
        const schedule = getByRole('region', { name: 'Pay in 4' });
        expect([...schedule.querySelectorAll('.donut__payment_v5')].map(element => element.textContent)).toEqual([
            '1st',
            '2nd',
            '3rd',
            '4th'
        ]);
        expect(within(schedule).getByText('Due today')).toBeInTheDocument();
        expect(within(schedule).getByText('2 weeks')).toBeInTheDocument();
    });

    test.each([0, '0', 9.99, 2000.01])('shows ordinal payment labels for nonqualifying amount %s', amount => {
        loadAccount('DEV_US_SHORT_TERM_SPENDING_POWER', amount);
        const { getByRole } = render(<BodyContent />);
        fireEvent.click(getByRole('button', { name: 'Pay in 4' }));
        const schedule = getByRole('region', { name: 'Pay in 4' });
        expect([...schedule.querySelectorAll('.donut__payment_v5')].map(element => element.textContent)).toEqual([
            '1st',
            '2nd',
            '3rd',
            '4th'
        ]);
        expect(within(schedule).getByText('Due today')).toBeInTheDocument();
    });

    test.each([
        'DEV_US_MULTI_SPENDING_POWER',
        'DEV_US_MULTI_RB_SPENDING_POWER',
        'DEV_US_MULTI_RB_MIXED_SPENDING_POWER'
    ])('%s shows Pay in 4 payments when Pay Monthly is nonqualifying', account => {
        loadAccount(account, 15);
        const { getByRole, container } = render(<BodyContent />);
        expect(container.querySelectorAll('.spending_power__message')[0]).toHaveTextContent(
            '4 payments of $3.75, starting today.'
        );
        expect(container.querySelectorAll('.spending_power__message')[1]).toHaveTextContent(
            'Available for purchases of $49 to $10,000.'
        );
        fireEvent.click(getByRole('button', { name: 'Pay in 4' }));
        const schedule = getByRole('region', { name: 'Pay in 4' });
        expect([...schedule.querySelectorAll('.donut__payment_v5')].map(element => element.textContent)).toEqual([
            '$3.75',
            '$3.75',
            '$3.75',
            '$3.75'
        ]);
    });

    test.each(Object.keys(usAccounts).filter(account => account.endsWith('_SPENDING_POWER')))(
        '%s routes to SPENDING_POWER and shows only available products',
        account => {
            loadAccount(account, 600);
            const { getByRole, queryByRole } = render(<BodyContent />);
            expect(getByRole('heading', { name: 'Your Pay Later spending power' })).toBeInTheDocument();
            ['PAY_LATER_SHORT_TERM', 'PAY_LATER_LONG_TERM'].forEach((product, index) => {
                const available = mockServerData.views.some(view => view.meta.product === product);
                expect(Boolean(queryByRole('button', { name: ['Pay in 4', 'Pay Monthly'][index] }))).toBe(available);
            });
            expect(queryByRole('button', { name: /PayPal Credit Card/ })).not.toBeInTheDocument();
        }
    );

    test.each([
        [undefined, 'Available for purchases of $10 to $2,000.'],
        [9.99, 'Available for purchases of $10 to $2,000.'],
        [10, '4 payments of $2.50, starting today.'],
        [2000, '4 payments of $500.00, starting today.'],
        [2000.01, 'Available for purchases of $10 to $2,000.']
    ])('selects two-line Pi4 tile copy at amount %s', (amount, message) => {
        loadAccount('DEV_US_SHORT_TERM_SPENDING_POWER', amount);
        const { container } = render(<BodyContent />);
        const messageContent = container.querySelector('.spending_power__message > span');
        expect(messageContent.querySelectorAll('br')).toHaveLength(1);
        expect(messageContent.firstChild.textContent).toBe(message);
        expect(messageContent.lastChild.textContent).toBe('Interest-free. No late fees.');
    });

    test.each([
        [undefined, 'Available for purchases of $49 to $10,000.'],
        [48.99, 'Available for purchases of $49 to $10,000.'],
        [49, 'As low as $5.15/mo or 0% APR up to 6mo.'],
        [150, 'As low as $15.75/mo or 0% APR up to 6mo.'],
        [10000, 'As low as $494.44/mo or 0% APR up to 6mo.'],
        [10000.01, 'Available for purchases of $49 to $10,000.']
    ])('selects two-line PM tile copy at amount %s', (amount, message) => {
        loadAccount('DEV_US_LONG_TERM_SPENDING_POWER', amount);
        const { container } = render(<BodyContent />);
        const messageContent = container.querySelector('.spending_power__message > span');
        expect(messageContent.querySelectorAll('br')).toHaveLength(1);
        expect(messageContent.firstChild.textContent).toBe(message);
        expect(messageContent.lastChild.textContent).toBe('$0 due today. No late fees.');
    });

    test('uses the same qualifying PM copy for single, mixed, and nonzero APR offers', () => {
        loadAccount('DEV_US_LONG_TERM_SPENDING_POWER', 600);
        const view = mockServerData.views.find(item => item.offers);
        view.offers = [view.offers[0]];
        const { container, rerender } = render(<BodyContent />);
        expect(container.querySelector('.spending_power__message')).toHaveTextContent(
            'As low as $113.00/mo or 0% APR up to 6mo.'
        );
        view.offers[0].meta.apr = '9.99';
        rerender(<BodyContent />);
        expect(container.querySelector('.spending_power__message')).toHaveTextContent(
            'As low as $113.00/mo or 0% APR up to 6mo.'
        );
        view.offers.push({
            ...view.offers[0],
            meta: { ...view.offers[0].meta, apr: '0', total_payments: '12', periodicPayment: '$50.00' }
        });
        rerender(<BodyContent />);
        expect(container.querySelector('.spending_power__message')).toHaveTextContent(
            'As low as $50.00/mo or 0% APR up to 6mo.'
        );
    });

    test('updates expanded tiles when the amount response changes, using $250 examples rather than nonqualifying offers', async () => {
        const { getByRole, container, rerender } = render(<BodyContent />);
        fireEvent.click(getByRole('button', { name: 'Pay Monthly' }));
        expect(container.querySelectorAll('.offer__container')).toHaveLength(3);

        loadAccount('DEV_US_MULTI_SPENDING_POWER', 10000.01);
        rerender(<BodyContent />);
        expect(getByRole('button', { name: 'Pay Monthly' })).toHaveAttribute('aria-expanded', 'true');
        expect(container.querySelector('[aria-busy="true"]')).toBeInTheDocument();
        expect(container.querySelectorAll('.spending_power__message')[1]).toHaveTextContent(
            'Available for purchases of $49 to $10,000.'
        );
        await act(async () => {
            await Promise.resolve();
        });
        expect(await within(getByRole('region', { name: 'Pay Monthly' })).findAllByRole('heading')).toHaveLength(2);
        expect(container.querySelector('[aria-busy="true"]')).not.toBeInTheDocument();
    });

    test.each([undefined, 48.99, 10000.01])(
        'fetches example plans at $250 for amount %s without changing the merchant amount',
        async amount => {
            loadAccount('DEV_US_MULTI_SPENDING_POWER', amount);
            const originalViews = mockServerData.views;
            const { getByRole, getByText } = render(<BodyContent />);
            expect(getContent).not.toHaveBeenCalled();
            await act(async () => {
                fireEvent.click(getByRole('button', { name: 'Pay Monthly' }));
            });
            expect(getByText('Example plans for a purchase of $250.')).toBeInTheDocument();
            const region = getByRole('region', { name: 'Pay Monthly' });
            expect(await within(region).findAllByRole('heading')).toHaveLength(2);
            expect(within(region).getByRole('heading', { name: /47.08.*6 months/ })).toBeInTheDocument();
            expect(within(region).getByRole('heading', { name: /26.25.*12 months/ })).toBeInTheDocument();
            expect(region).not.toHaveTextContent('[object Set]');
            expect(getContent).toHaveBeenCalledWith(
                expect.objectContaining({
                    amount: 250,
                    payerId: 'DEV_US_MULTI_SPENDING_POWER',
                    deviceID: expect.any(String)
                })
            );
            expect(mockXProps.amount).toBe(amount);
            expect(mockServerData.views).toBe(originalViews);
        }
    );

    test('renders qualifying plans at $150 without an example request', () => {
        loadAccount('DEV_US_MULTI_SPENDING_POWER', 150);
        const { getByRole, queryByText } = render(<BodyContent />);
        fireEvent.click(getByRole('button', { name: 'Pay Monthly' }));
        const region = getByRole('region', { name: 'Pay Monthly' });
        expect(within(region).getAllByRole('heading')).toHaveLength(2);
        expect(within(region).getByRole('heading', { name: /15.75.*12 months/ })).toBeInTheDocument();
        expect(queryByText('Example plans for a purchase of $250.')).not.toBeInTheDocument();
        expect(getContent).not.toHaveBeenCalled();
    });

    test.each(['request failed', 'missing qualifying offers'])(
        'shows an explicit example-plans error when %s',
        async failure => {
            loadAccount('DEV_US_LONG_TERM_SPENDING_POWER');
            mockXProps.onError = jest.fn();
            if (failure === 'request failed') {
                getContent.mockRejectedValue(new Error('Network failed'));
            } else {
                getContent.mockResolvedValue({ views: [] });
            }
            const { getByRole, findByRole } = render(<BodyContent />);
            await act(async () => {
                fireEvent.click(getByRole('button', { name: 'Pay Monthly' }));
            });
            await act(async () => {
                await Promise.resolve();
            });
            expect(await findByRole('alert')).toHaveTextContent(
                'Unable to load example plans. Please try again later.'
            );
            expect(mockXProps.onError).toHaveBeenCalledWith({
                message: 'Failed to fetch example Pay Monthly offers'
            });
        }
    );

    test('ignores a stale example response after switching to a qualifying amount', async () => {
        loadAccount('DEV_US_MULTI_SPENDING_POWER');
        let resolveExample;
        const pending = new Promise(resolve => {
            resolveExample = resolve;
        });
        getContent.mockReturnValue(pending);
        const { getByRole, queryByText, rerender } = render(<BodyContent />);
        fireEvent.click(getByRole('button', { name: 'Pay Monthly' }));
        loadAccount('DEV_US_MULTI_SPENDING_POWER', 600);
        rerender(<BodyContent />);
        await act(async () => {
            resolveExample(getAccountData('DEV_US_MULTI_SPENDING_POWER', 250));
            await pending;
        });
        const region = getByRole('region', { name: 'Pay Monthly' });
        expect(within(region).getAllByRole('heading')).toHaveLength(3);
        expect(within(region).getByRole('heading', { name: /113.00.*6 months/ })).toBeInTheDocument();
        expect(queryByText('Example plans for a purchase of $250.')).not.toBeInTheDocument();
    });

    test('uses the lowest payment rather than the longest term and renders server installment amounts', () => {
        const monthly = mockServerData.views.find(view => view.offers);
        monthly.offers[0].meta.periodicPayment = '$20.00';
        monthly.offers[0].meta.apr = '9.99';
        const shortTerm = mockServerData.views.find(view => view.meta.product === 'PAY_LATER_SHORT_TERM');
        shortTerm.content.estimatedInstallments = {
            items: shortTerm.content.donutTimestamps.map((paymentDate, index) => ({
                payment_date: paymentDate,
                total_payment: index === 0 ? '$150.03' : '$149.99'
            }))
        };
        const { getByRole, container } = render(<BodyContent />);
        expect(container.querySelectorAll('.spending_power__message')[1]).toHaveTextContent(
            'As low as $20.00/mo or 0% APR up to 6mo.'
        );
        fireEvent.click(getByRole('button', { name: 'Pay in 4' }));
        const amounts = container.querySelectorAll('.donut__payment_v5');
        expect(amounts[0]).toHaveTextContent('$150.03');
        expect(amounts[1]).toHaveTextContent('$149.99');
        expect(within(getByRole('region', { name: 'Pay in 4' })).getByText('Due today')).toBeInTheDocument();
    });

    test.each([
        ['DEV_US_MULTI', undefined, 'Buy now, pay over time'],
        ['DEV_US_MULTI', 'PAY_LATER_SHORT_TERM', 'Pay in 4 interest-free payments'],
        ['DEV_US_SHORT_TERM', undefined, 'Pay in 4 interest-free payments']
    ])(
        'preserves existing views for flagged %s without SPENDING_POWER content and offer %s',
        (account, offer, headline) => {
            loadLiveAccount(account, 600);
            mockXProps.offer = offer;
            const { getByRole, queryByRole, container } = render(<BodyContent />);
            expect(getByRole('heading', { name: headline })).toBeInTheDocument();
            expect(queryByRole('heading', { name: 'Your Pay Later spending power' })).not.toBeInTheDocument();
            expect(container.querySelector('.spending_power')).not.toBeInTheDocument();
        }
    );

    test('uses the SPENDING_POWER content supplied by the server', () => {
        const { content } = mockServerData.views.find(view => view.meta.product === 'SPENDING_POWER');
        content.headline = 'Server headline';
        content.spendingPower.buttonText = 'Server CTA';
        content.productTiles.payLater[0].header = 'Server product';
        const { getByRole } = render(<BodyContent />);
        expect(getByRole('heading', { name: 'Server headline' })).toBeInTheDocument();
        expect(getByRole('button', { name: 'Server CTA' })).toBeInTheDocument();
        expect(getByRole('button', { name: 'Server product' })).toBeInTheDocument();
    });

    test('updates the view when a later response removes or restores SPENDING_POWER content', () => {
        const { getByRole, rerender } = render(<BodyContent />);
        expect(getByRole('heading', { name: 'Your Pay Later spending power' })).toBeInTheDocument();

        loadLiveAccount('DEV_US_MULTI', 600);
        rerender(<BodyContent />);
        expect(getByRole('heading', { name: 'Buy now, pay over time' })).toBeInTheDocument();

        loadAccount('DEV_US_MULTI_SPENDING_POWER', 600);
        rerender(<BodyContent />);
        expect(getByRole('heading', { name: 'Your Pay Later spending power' })).toBeInTheDocument();
    });

    test('preserves unflagged ProductList and explicit product selection', () => {
        loadAccount('DEV_US_MULTI', 600);
        const { getByRole, queryByRole, rerender } = render(<BodyContent />);
        expect(getByRole('heading', { name: 'Buy now, pay over time' })).toBeInTheDocument();
        expect(queryByRole('button', { name: 'See Your Spending Power' })).not.toBeInTheDocument();
        mockXProps.offer = 'PAY_LATER_SHORT_TERM';
        rerender(<BodyContent />);
        expect(getByRole('heading', { name: 'Pay in 4 interest-free payments' })).toBeInTheDocument();
    });

    test.each(['channel', 'cta', 'feature'])('preserves checkout when identified by %s', checkoutType => {
        loadLiveAccount('DEV_US_SHORT_TERM', 600);
        if (checkoutType === 'channel') mockXProps.channel = 'CHECKOUT';
        if (checkoutType === 'cta') mockServerData.views[0].content.cta = {};
        if (checkoutType === 'feature') mockXProps.features = ['new-checkout-design'];
        const { getByRole, queryByRole } = render(<BodyContent />);
        expect(getByRole('heading', { name: 'Pay in 4 interest-free payments' })).toBeInTheDocument();
        expect(queryByRole('button', { name: 'See Your Spending Power' })).not.toBeInTheDocument();
    });

    test('does not redirect other countries to the US view', () => {
        loadAccount('DEV_US_SHORT_TERM', 600);
        mockServerData.country = 'GB';
        mockServerData.views[0].meta.prequalExperience = 'true';
        const { queryByRole } = render(<BodyContent />);
        expect(queryByRole('heading', { name: 'Your Pay Later spending power' })).not.toBeInTheDocument();
    });

    test('opens Spending Power with the current amount and payer', () => {
        const { getByRole } = render(<BodyContent />);
        fireEvent.click(getByRole('button', { name: 'See Your Spending Power' }));
        expect(openPrequalification).toHaveBeenCalledWith({
            amount: 600,
            payerId: 'DEV_US_MULTI_SPENDING_POWER',
            offer: undefined
        });
        expect(mockXProps.onClick).toHaveBeenCalledWith({ linkName: 'Check Spending Power' });
    });
});
