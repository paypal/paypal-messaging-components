/** @jsx h */
import { h } from 'preact';

const OfferCard = ({
    offer: { content, meta },
    useV4Design,
    useV5Design,
    use5Dot1Design,
    useNewCheckoutDesign,
    useDarkMode,
    offerCountry,
    language,
    compact,
    compactZeroAprLabel
}) => {
    const { termsLabel } = content;
    const aprRemoveTrailingZeros = meta?.apr.replace(/\D00$/, '');
    const aprFieldTitle = aprRemoveTrailingZeros === '0' ? termsLabel?.zeroApr : termsLabel?.nonZeroApr;
    const offerHeaderField = termsLabel?.offerHeader;
    const addCurrencySuffix = value => {
        if (offerCountry !== 'CA' || !value) return value;
        return language === 'fr-CA' ? value.replace(/\s?\$$/, ' $ CA') : `${value} CAD`;
    };

    if (compact) {
        const allZeroApr = compactZeroAprLabel !== undefined;
        const totalInterest = meta?.formattedTotalInterest === '$0.00' ? '$0' : meta?.formattedTotalInterest;
        return (
            <div className="offer__container spending_power-offer">
                <h3
                    className="spending_power-offer__header"
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML={{ __html: offerHeaderField }}
                />
                <span className="spending_power-offer__total-label">{termsLabel?.total}</span>
                <div className="spending_power-offer__details">
                    <span
                        // eslint-disable-next-line react/no-danger
                        dangerouslySetInnerHTML={{ __html: allZeroApr ? compactZeroAprLabel : aprFieldTitle }}
                    />{' '}
                    {allZeroApr ? '0' : aprRemoveTrailingZeros}%
                    {!allZeroApr && (
                        <span>
                            {' '}
                            <span aria-hidden="true">•</span> {addCurrencySuffix(totalInterest)}{' '}
                            <span className="spending_power-offer__interest-label">{termsLabel?.totalInterest}</span>
                        </span>
                    )}
                </div>
                <strong className="spending_power-offer__total">{addCurrencySuffix(meta?.formattedTotalCost)}</strong>
            </div>
        );
    }

    return (
        <div
            className={`offer__container ${useV5Design === 'true' ? 'v5Design' : ''} ${useDarkMode ? 'darkMode' : ''}`}
        >
            <div className={`offer__row ${useV5Design === 'true' ? 'v5Design' : ''}`}>
                <h3
                    className={`offer__field-header ${use5Dot1Design ? 'v5Dot1Design' : ''}`}
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML={{ __html: offerHeaderField }}
                />
            </div>
            <div className={`offer__row ${useV5Design === 'true' ? 'v5Design' : ''}`}>
                <div className="offer__field-col">
                    <p
                        className={`offer__field-title ${useV5Design === 'true' ? 'v5Design' : ''}`}
                        // eslint-disable-next-line react/no-danger
                        dangerouslySetInnerHTML={{ __html: aprFieldTitle }}
                    />
                    <div className="offer__field-value">{aprRemoveTrailingZeros}%</div>
                </div>
                <div className="offer__field-col">
                    <p className={`offer__field-title ${useV5Design === 'true' ? 'v5Design' : ''}`}>
                        {termsLabel?.totalInterest}
                    </p>
                    <p className="offer__field-value">{addCurrencySuffix(meta?.formattedTotalInterest)}</p>
                </div>
                <div className="offer__field-col">
                    <strong
                        className={`offer__field-title ${useV4Design === 'true' ? 'v4Design' : ''} ${
                            useV5Design === 'true' ? 'v5Design' : ''
                        } ${use5Dot1Design ? 'v5Dot1Design' : ''} ${useNewCheckoutDesign === 'true' ? 'checkout' : ''}`}
                    >
                        {termsLabel?.total}
                    </strong>
                    <strong className={`offer__field-value ${use5Dot1Design ? 'v5Dot1Design' : ''}`}>
                        {addCurrencySuffix(meta?.formattedTotalCost)}
                    </strong>
                </div>
            </div>
        </div>
    );
};

export default OfferCard;
