/** @jsx h */
import { h } from 'preact';
import Donut from './Donut';

const PaymentSchedule = ({
    estimatedInstallments,
    donutTimestamps,
    periodicPayment,
    qualifying,
    firstTimestamp,
    paymentLabels,
    useV4Design,
    useV5Design,
    use5Dot1Design,
    useNewCheckoutDesign,
    useDarkMode
}) => {
    const hasInstallments = Object.keys(estimatedInstallments?.items ?? {}).length;
    const elements = hasInstallments ? estimatedInstallments.items : donutTimestamps ?? [];
    const localeFormattedPayment = periodicPayment.replace(/(\s?EUR)/g, ' €');

    return elements.length > 0 ? (
        <div className={`content__row donuts ${useNewCheckoutDesign === 'true' ? 'checkout' : ''}`}>
            <div className="donuts__container">
                {elements.map((installment, index) => (
                    <Donut
                        // eslint-disable-next-line react/no-array-index-key
                        key={index}
                        useV4Design={useV4Design}
                        useV5Design={useV5Design}
                        use5Dot1Design={use5Dot1Design}
                        useNewCheckoutDesign={useNewCheckoutDesign}
                        useDarkMode={useDarkMode}
                        qualifying={qualifying}
                        paymentLabel={paymentLabels?.[index]}
                        periodicPayment={
                            installment?.total_payment
                                ? installment.total_payment.replace(/(\s?EUR)/g, ' €')
                                : localeFormattedPayment
                        }
                        currentNum={index + 1}
                        timeStamp={
                            (index === 0 ? firstTimestamp : undefined) ??
                            installment?.payment_date ??
                            donutTimestamps?.[index]
                        }
                        numOfPayments={elements.length}
                    />
                ))}
            </div>
        </div>
    ) : null;
};

export default PaymentSchedule;
