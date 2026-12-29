export const hasOnlyZeroAprOffers = offers => {
    const qualifyingOffers = offers.filter(offer => offer.meta.qualifying === 'true');
    return (
        qualifyingOffers.length > 0 &&
        qualifyingOffers.every(({ meta }) => {
            if (typeof meta.apr !== 'string') return false;
            const apr = meta.apr.trim();
            return apr !== '' && !/[^0.]/.test(apr) && Number(apr) === 0;
        })
    );
};
