/** @jsx h */
import { h, Fragment } from 'preact';
import { useState } from 'preact/hooks';
import { useServerData, useXProps, delocalize } from '../../../lib';
import SpendingPowerCard from '../../SpendingPowerCard';
import PaymentSchedule from '../../PaymentSchedule';
import InlineLinks from '../../InlineLinks';
import Icon from '../../Icon';
import MonthlyPlans from './MonthlyPlans';
import { hasOnlyZeroAprOffers } from './offers';
import styles from './styles.scss';

const SHORT_TERM = 'PAY_LATER_SHORT_TERM';
const DISCLOSURE_PRODUCTS = [SHORT_TERM, 'PAY_LATER_LONG_TERM'];

const getTileMessage = (body, { meta, offers = [] }, zeroAprMessage) => {
    if (typeof body === 'string') {
        return body;
    }

    const qualifyingOffers = offers.filter(offer => offer.meta.qualifying === 'true');
    const isShortTerm = meta.product === SHORT_TERM;
    const isQualifying = isShortTerm ? meta.qualifying === 'true' : qualifyingOffers.length > 0;
    let selectedMeta = meta;

    if (!isShortTerm && isQualifying) {
        // The lowest monthly payment is not necessarily the longest term when APRs differ.
        const selectedOffer = qualifyingOffers.reduce((lowest, offer) =>
            Number(delocalize(offer.meta.periodicPayment, 'US')) < Number(delocalize(lowest.meta.periodicPayment, 'US'))
                ? offer
                : lowest
        );
        selectedMeta = selectedOffer.meta;
    }

    let message = isQualifying ? body.qualifying : body.nonqualifying;
    if (!isShortTerm && isQualifying && hasOnlyZeroAprOffers(offers)) {
        message = zeroAprMessage;
    }
    return message.replace(/\{(\w+)\}/g, (match, name) => selectedMeta[name] ?? match);
};

const ProductAccordion = ({ header, body, view, examplePlans, monthlyOffer, paymentSchedule, use5Dot1Design }) => {
    const [expanded, setExpanded] = useState(false);
    const { amount } = useXProps();
    const { meta, content } = view;
    const isShortTerm = meta.product === SHORT_TERM;
    const panelId = `cysp-${meta.product}`;

    return (
        <section className={`cysp__tile ${expanded ? 'cysp__tile--open' : ''}`}>
            <h3 className="cysp__tile-heading">
                <button
                    type="button"
                    id={`${panelId}-button`}
                    className="cysp__toggle"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setExpanded(!expanded)}
                >
                    {header}
                    <span aria-hidden="true">
                        <Icon name={`chevron-${expanded ? 'up' : 'down'}`} />
                    </span>
                </button>
            </h3>
            <p className="cysp__message">
                <InlineLinks text={getTileMessage(body, view, monthlyOffer.zeroAprMessage)} />
            </p>
            <div id={panelId} role="region" aria-labelledby={`${panelId}-button`} hidden={!expanded}>
                {expanded && isShortTerm && (
                    <div className="cysp__schedule">
                        <PaymentSchedule
                            estimatedInstallments={content.estimatedInstallments}
                            donutTimestamps={content.donutTimestamps}
                            periodicPayment={meta.periodicPayment}
                            qualifying={meta.qualifying}
                            firstTimestamp={paymentSchedule.firstTimestamp}
                            paymentLabels={
                                meta.qualifying !== 'true' || amount === undefined || amount === null || amount === ''
                                    ? paymentSchedule.paymentLabels
                                    : undefined
                            }
                            useV4Design={meta.useV4Design}
                            useV5Design={meta.useV5Design}
                            use5Dot1Design={use5Dot1Design}
                        />
                    </div>
                )}
                {expanded && !isShortTerm && (
                    <MonthlyPlans
                        view={view}
                        examplePlans={examplePlans}
                        zeroAprLabel={monthlyOffer.zeroAprLabel}
                        use5Dot1Design={use5Dot1Design}
                    />
                )}
            </div>
        </section>
    );
};

export const CYSP = ({
    content: {
        disclosureHeadline,
        disclosure,
        productTiles,
        spendingPower,
        examplePlans,
        monthlyOffer,
        paymentSchedule
    },
    use5Dot1Design
}) => {
    const { views } = useServerData();
    const availableTiles = productTiles.payLater
        .map(tile => ({
            tile,
            view: views.find(productView => productView.meta.product === tile.viewName.toUpperCase())
        }))
        .filter(({ view }) => view);
    const visibleDisclosures = disclosure.filter((paragraph, index) =>
        availableTiles.some(({ view }) => view.meta.product === DISCLOSURE_PRODUCTS[index])
    );

    return (
        <Fragment>
            <style>{styles._getCss()}</style>
            <div className="cysp">
                <SpendingPowerCard content={spendingPower} hideHeadline />
                <div className="cysp__tiles">
                    {availableTiles.map(({ tile, view }) => (
                        <ProductAccordion
                            key={tile.viewName}
                            header={tile.header}
                            body={tile.body}
                            view={view}
                            examplePlans={examplePlans}
                            monthlyOffer={monthlyOffer}
                            paymentSchedule={paymentSchedule}
                            use5Dot1Design={use5Dot1Design}
                        />
                    ))}
                </div>
                {!!visibleDisclosures.length && (
                    <section className="cysp__terms" aria-labelledby="cysp-terms">
                        <h3 id="cysp-terms">{disclosureHeadline}</h3>
                        {visibleDisclosures.map((paragraph, index) => (
                            // eslint-disable-next-line react/no-array-index-key
                            <p key={index}>
                                <InlineLinks text={paragraph} />
                            </p>
                        ))}
                    </section>
                )}
            </div>
        </Fragment>
    );
};
