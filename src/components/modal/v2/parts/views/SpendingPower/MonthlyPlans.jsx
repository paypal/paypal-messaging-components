/** @jsx h */
import { h, Fragment } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { getContent, useXProps } from '../../../lib';
import { getOrCreateDeviceID } from '../../../../../../utils';
import TermsTable from '../../TermsTable';
import InlineLinks from '../../InlineLinks';
import { getAPRDetails } from '../LongTerm/Content';
import { hasOnlyZeroAprOffers } from './offers';

const EXAMPLE_AMOUNT = 250;

const MonthlyPlans = ({ view, examplePlans, zeroAprLabel, use5Dot1Design }) => {
    const xProps = useXProps();
    const [example, setExample] = useState();
    const needsExample = !view.offers.some(offer => offer.meta.qualifying === 'true');

    useEffect(() => {
        if (!needsExample) {
            return undefined;
        }

        let active = true;
        getContent({ ...xProps, amount: EXAMPLE_AMOUNT, deviceID: getOrCreateDeviceID() })
            .then(data => {
                const exampleView = data.views.find(item => item.meta.product === view.meta.product);
                if (!exampleView?.offers?.some(offer => offer.meta.qualifying === 'true')) {
                    throw new Error('No qualifying example Pay Monthly offers returned');
                }
                if (active) {
                    setExample({ sourceView: view, sourceProps: xProps, view: exampleView });
                }
            })
            .catch(() => {
                if (active) {
                    setExample({ sourceView: view, sourceProps: xProps, error: true });
                    if (typeof xProps.onError === 'function') {
                        xProps.onError({ message: 'Failed to fetch example Pay Monthly offers' });
                    }
                }
            });

        return () => {
            active = false;
        };
    }, [needsExample, view, xProps]);

    const currentExample = example?.sourceView === view && example?.sourceProps === xProps ? example : undefined;
    const isLoading = needsExample && !currentExample;
    const hasError = needsExample && currentExample?.error;
    const displayedView = needsExample ? currentExample?.view : view;
    const allZeroApr = displayedView && hasOnlyZeroAprOffers(displayedView.offers);
    // Keep equivalent zero formats aligned with getAPRDetails' zero-APR disclosure selection.
    const disclaimerOffers = allZeroApr
        ? displayedView.offers.map(offer => ({ ...offer, meta: { ...offer.meta, apr: '0' } }))
        : displayedView?.offers;
    const aprDisclaimer = displayedView && getAPRDetails({ ...displayedView.content, offers: disclaimerOffers });
    const disclaimers = displayedView?.offers
        .filter(offer => offer.meta.qualifying === 'true')
        .map(offer => aprDisclaimer[offer.meta.total_payments]?.aprDisclaimer ?? aprDisclaimer.default.aprDisclaimer);

    return (
        <Fragment>
            {needsExample && <p className="spending_power__example-label">{examplePlans.label}</p>}
            <div role="status" className="sr-only">
                {isLoading ? examplePlans.loadingLabel : ''}
            </div>
            {hasError ? (
                <p role="alert">{examplePlans.error}</p>
            ) : (
                <div aria-busy={isLoading ? 'true' : undefined}>
                    <TermsTable
                        view={displayedView ?? view}
                        isLoading={isLoading}
                        aprDisclaimer={aprDisclaimer}
                        useV4Design={view.meta.useV4Design}
                        useV5Design={view.meta.useV5Design}
                        use5Dot1Design={use5Dot1Design}
                        language={view.meta.language}
                        compact
                        compactZeroAprLabel={allZeroApr ? zeroAprLabel : undefined}
                    />
                    {!isLoading && (
                        <p className="spending_power__apr-disclaimer">
                            <InlineLinks text={Array.from(new Set(disclaimers)).join(' ')} />
                        </p>
                    )}
                </div>
            )}
        </Fragment>
    );
};

export default MonthlyPlans;
