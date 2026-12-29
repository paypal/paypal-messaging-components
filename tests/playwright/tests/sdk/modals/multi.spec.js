import { expect } from '@playwright/test';
import { modalTest } from '../../../pages/modals_fixture';

/**
 * Calculates relative luminance for an RGB color.
 * @param {Array<Number>} color Red, green, and blue channels.
 * @returns {Number} Relative luminance from 0 to 1.
 */
const relativeLuminance = color => {
    const channels = color
        .map(channel => channel / 255)
        .map(channel => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));

    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
};

/**
 * Calculates the WCAG contrast ratio between two RGB colors.
 * @param {Array<Number>} firstColor First RGB color.
 * @param {Array<Number>} secondColor Second RGB color.
 * @returns {Number} Contrast ratio from 1 to 21.
 */
const contrastRatio = (firstColor, secondColor) => {
    const luminances = [relativeLuminance(firstColor), relativeLuminance(secondColor)].sort((a, b) => b - a);

    return (luminances[0] + 0.05) / (luminances[1] + 0.05);
};

/**
 * Measures each rendered shimmer color against the composited background layers behind it.
 * @param {import('@playwright/test').Locator} shimmers Rendered shimmer elements.
 * @returns {Promise<Array<{ foregroundColor: Array<Number>, backgroundColor: Array<Number> }>>} Color pairs.
 */
const getShimmerContrastMeasurements = shimmers =>
    shimmers.evaluateAll(elements => {
        const parseCssColor = value => {
            const channels = value.match(/[\d.]+/g)?.map(Number);

            if (!channels || channels.length < 3) {
                throw new Error(`Unsupported CSS color: ${value}`);
            }

            return [...channels.slice(0, 3), channels[3] ?? 1];
        };

        const compositeColor = ([foregroundRed, foregroundGreen, foregroundBlue, foregroundAlpha], background) => {
            const [backgroundRed, backgroundGreen, backgroundBlue, backgroundAlpha] = background;
            const alpha = foregroundAlpha + backgroundAlpha * (1 - foregroundAlpha);

            if (alpha === 0) {
                return [0, 0, 0, 0];
            }

            return [
                (foregroundRed * foregroundAlpha + backgroundRed * backgroundAlpha * (1 - foregroundAlpha)) / alpha,
                (foregroundGreen * foregroundAlpha + backgroundGreen * backgroundAlpha * (1 - foregroundAlpha)) / alpha,
                (foregroundBlue * foregroundAlpha + backgroundBlue * backgroundAlpha * (1 - foregroundAlpha)) / alpha,
                alpha
            ];
        };

        const getEffectiveBackgroundColor = element => {
            const backgroundLayers = [];

            for (let layer = element; layer; layer = layer.parentElement) {
                backgroundLayers.push(parseCssColor(window.getComputedStyle(layer).backgroundColor));
            }

            return backgroundLayers
                .reverse()
                .reduce((background, foreground) => compositeColor(foreground, background), [255, 255, 255, 1]);
        };

        return elements.flatMap(element => {
            const { backgroundImage } = window.getComputedStyle(element);
            const foregroundColors = Array.from(backgroundImage.matchAll(/rgba?\([^)]+\)/g), match =>
                parseCssColor(match[0])
            );
            const backgroundColor = getEffectiveBackgroundColor(element);

            return foregroundColors.map(foregroundColor => ({
                foregroundColor: compositeColor(foregroundColor, backgroundColor).slice(0, 3),
                backgroundColor: backgroundColor.slice(0, 3)
            }));
        });
    });

const loadingContrastScenarios = [
    {
        name: 'standard card',
        account: 'DEV_US_LONG_TERM',
        loadingLabel: 'Loading financing options',
        shimmerContainer: '.offer__container.shimmer'
    },
    {
        name: 'checkout card',
        account: 'DEV_US_LONG_TERM_CHECKOUT',
        loadingLabel: 'Loading financing options',
        shimmerContainer: '.offer__container.shimmer'
    },
    {
        name: 'accordion',
        account: 'DEV_DE_LONG_TERM',
        loadingLabel: 'Finanzierungsoptionen werden geladen',
        shimmerContainer: '.accordion__container.shimmer'
    },
    {
        name: 'dark-mode card',
        account: 'DEV_US_LONG_TERM_PL2GO',
        colorScheme: 'dark',
        loadingLabel: 'Loading financing options',
        shimmerContainer: '.content__row.dynamic.darkMode .offer__container.shimmer'
    }
];

modalTest.describe('Long Term Modals', () => {
    loadingContrastScenarios.forEach(({ name, account, colorScheme, loadingLabel, shimmerContainer }) => {
        modalTest(`Announces ${name} loading with contrasting shimmers`, async ({ navigatePage, page, loadModal }) => {
            if (colorScheme) {
                await page.emulateMedia({ colorScheme });
            }

            await navigatePage({ account, amount: '', offer: 'PAY_LATER_LONG_TERM' });
            const modalIframeElement = await loadModal();
            const modalIframe = await modalIframeElement.contentFrame();

            await modalIframe.locator('input').fill('100');
            const loadingStatus = modalIframe.getByRole('status');
            await expect(loadingStatus).toHaveCount(1);
            await expect(loadingStatus).toHaveText(loadingLabel);
            await expect(modalIframe.locator('.content-column[aria-live="polite"][aria-busy="true"]')).toHaveCount(1);

            const shimmerContainers = modalIframe.locator(shimmerContainer);
            await expect(shimmerContainers).not.toHaveCount(0);
            const shimmers = shimmerContainers.locator('.offer__field-loading');
            expect(await shimmers.count()).toBeGreaterThan(0);
            const contrastMeasurements = await getShimmerContrastMeasurements(shimmers);

            expect(contrastMeasurements).not.toHaveLength(0);
            contrastMeasurements.forEach(({ foregroundColor, backgroundColor }) =>
                expect(contrastRatio(foregroundColor, backgroundColor)).toBeGreaterThanOrEqual(3)
            );
        });
    });

    modalTest('US Long Term Multi & LT Q', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_US_MULTI', amount: 1501, offer: 'PAY_LATER_LONG_TERM' });
        const modalIframeElement = await loadModal();
        const modalIframe = await modalIframeElement.contentFrame();
        const financingPlanHeadings = modalIframe.getByRole('heading', { level: 3 });

        await expect(financingPlanHeadings).toHaveCount(3);
        await expect(modalIframe.getByRole('heading', { level: 3, name: /for 6 months$/ })).toBeVisible();
        await expect(modalIframe.getByRole('heading', { level: 3, name: /for 12 months$/ })).toBeVisible();
        await expect(modalIframe.getByRole('heading', { level: 3, name: /for 24 months$/ })).toBeVisible();
        await modalAxeCoreScan(modalIframeElement);
    });
    modalTest('US/DE Long Term Multi & LT NQ', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_US_MULTI', amount: 20001, offer: 'PAY_LATER_LONG_TERM' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });
    modalTest('DE Long Term Multi & LT Q', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_DE_LONG_TERM', amount: 200, offer: 'PAY_LATER_LONG_TERM' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });

    modalTest('US Long Term Manual Error', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_US_LONG_TERM', amount: '', offer: 'PAY_LATER_LONG_TERM' });
        const modalIframeElement = await loadModal();
        const modalIframe = await modalIframeElement.contentFrame();
        await modalIframe.locator('input').type('90');
        await modalIframe.waitForTimeout(3000);
        await modalAxeCoreScan(modalIframe);
    });
    modalTest('US Paypal Credit No Interest', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_US_MULTI', amount: 29, offer: 'PAYPAL_CREDIT_NO_INTEREST' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });
    modalTest('US Long Term pl2go', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_US_LONG_TERM_PL2GO', amount: 200, offer: 'PAY_LATER_LONG_TERM' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });
});

modalTest.describe('Short Term Modals', () => {
    modalTest(
        'SPENDING_POWER payment schedule colors and alignment without an amount',
        async ({ navigatePage, loadModal, page }) => {
            await navigatePage({ account: 'DEV_US_MULTI_SPENDING_POWER' });
            await page.waitForLoadState('load');
            const modalIframeElement = await loadModal();
            const modalIframe = await modalIframeElement.contentFrame();
            await expect(modalIframe.locator('#close-btn')).toBeFocused();
            const assertBodyAlignment = async () => {
                const bounds = await modalIframe.locator('.spending_power').evaluate(element => {
                    const headline = document.querySelector('#header__headline').getBoundingClientRect();
                    const wrapper = document.querySelector('.content__wrapper').getBoundingClientRect();
                    return {
                        headlineLeft: headline.left,
                        rightEdge: wrapper.right - (headline.left - wrapper.left),
                        sections: [
                            element,
                            element.querySelector('.spending-power-card'),
                            element.querySelector('.spending_power__tiles'),
                            element.querySelector('.spending_power__terms')
                        ].map(section => {
                            const rect = section.getBoundingClientRect();
                            return { left: rect.left, right: rect.right };
                        })
                    };
                });
                bounds.sections.forEach(section => {
                    expect(Math.abs(section.left - bounds.headlineLeft)).toBeLessThan(1);
                    expect(Math.abs(section.right - bounds.rightEdge)).toBeLessThan(1);
                });
            };
            await assertBodyAlignment();
            await expect(modalIframe.locator('.spending-power-card__headline')).toHaveCount(0);
            await expect(modalIframe.locator('.spending-power-card__subtext')).toHaveCSS('color', 'rgb(0, 0, 0)');
            const toggle = modalIframe.getByRole('button', { name: 'Pay in 4' });
            await expect(toggle).toHaveAttribute('aria-expanded', 'false');
            await toggle.click();
            await expect(toggle).toHaveAttribute('aria-expanded', 'true');

            const schedule = modalIframe.locator('.spending_power__schedule');
            await expect(schedule.getByText('Due today')).toHaveCSS('color', 'rgb(104, 106, 109)');
            const markers = await schedule.locator('.donut__single_payment').evaluateAll(elements =>
                elements.map(element => {
                    const marker = element.querySelector('.donut__percent');
                    const timestamp = element.querySelector('[class*="donut__timestamp"]');
                    const payment = element.querySelector('[class*="donut__payment_v5"]');
                    const connector = getComputedStyle(element.querySelector('.svg'), '::after');
                    return {
                        fill: getComputedStyle(marker).fill,
                        stroke: getComputedStyle(marker).stroke,
                        markerTop: marker.getBoundingClientRect().top,
                        timestampTop: timestamp.getBoundingClientRect().top,
                        paymentTop: payment.getBoundingClientRect().top,
                        connectorColor: connector.borderTopColor,
                        connectorStyle: connector.borderTopStyle,
                        connectorVisibility: connector.visibility
                    };
                })
            );

            expect(markers).toHaveLength(4);
            expect(markers[0].fill).toBe('rgb(0, 0, 0)');
            expect(markers[0].stroke).toBe('rgb(0, 0, 0)');
            markers.slice(1).forEach(marker => {
                expect(marker.fill).toBe('none');
                expect(marker.stroke).toBe('rgb(104, 106, 109)');
                expect(Math.abs(marker.markerTop - markers[0].markerTop)).toBeLessThan(1);
                expect(Math.abs(marker.timestampTop - markers[0].timestampTop)).toBeLessThan(1);
                expect(Math.abs(marker.paymentTop - markers[0].paymentTop)).toBeLessThan(1);
            });
            markers.slice(0, 3).forEach(marker => {
                expect(marker.connectorColor).toBe('rgb(84, 93, 104)');
                expect(marker.connectorStyle).toBe('solid');
            });
            expect(markers[3].connectorVisibility).toBe('hidden');
            expect(await schedule.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);

            await modalIframe.getByRole('button', { name: 'Pay Monthly' }).click();
            const offers = modalIframe.locator('.spending_power-offer');
            await expect(offers.first()).toBeVisible();
            await assertBodyAlignment();
            const measurements = await offers.evaluateAll(elements =>
                elements.map(offer => {
                    const header = offer.querySelector('.spending_power-offer__header').getBoundingClientRect();
                    const label = offer.querySelector('.spending_power-offer__total-label').getBoundingClientRect();
                    const details = offer.querySelector('.spending_power-offer__details').getBoundingClientRect();
                    const total = offer.querySelector('.spending_power-offer__total').getBoundingClientRect();
                    return {
                        headerTop: header.top,
                        labelTop: label.top,
                        detailsTop: details.top,
                        totalTop: total.top,
                        headerHeight: header.height,
                        detailsHeight: details.height,
                        overflows: offer.scrollWidth > offer.clientWidth
                    };
                })
            );
            measurements.forEach(offer => {
                expect(Math.abs(offer.headerTop - offer.labelTop)).toBeLessThan(1);
                expect(Math.abs(offer.detailsTop - offer.totalTop)).toBeLessThan(1);
                expect(offer.headerHeight).toBeLessThanOrEqual(20);
                expect(offer.detailsHeight).toBeLessThanOrEqual(20);
                expect(offer.overflows).toBe(false);
            });
        }
    );

    modalTest('US Short Term Multi & ST Q', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_US_MULTI', amount: 200, offer: 'PAY_LATER_SHORT_TERM' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });
    modalTest(
        'US Modal Short Term Multi & ST & No Amount NQ',
        async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
            await navigatePage({ account: 'DEV_US_MULTI', amount: 29, offer: 'PAY_LATER_SHORT_TERM' });
            const modalIframe = await loadModal();
            await modalAxeCoreScan(modalIframe);
        }
    );
    modalTest('GB Short Term Q', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_GB_SHORT_TERM', amount: 200, offer: 'PAY_LATER_SHORT_TERM' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });
    modalTest('DE Pay In One', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_DE_MULTI', amount: 200, offer: 'PAY_LATER_PAY_IN_1' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });

    modalTest('FR, IT, ES, AU Short Term Q', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_FR_SHORT_TERM', amount: 200, offer: 'PAY_LATER_SHORT_TERM' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });

    modalTest('FR, IT, ES, AU Short Term NQ', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_FR_SHORT_TERM', amount: 29, offer: 'PAY_LATER_SHORT_TERM' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });
});

modalTest.describe('US/DE Product List Modals', () => {
    modalTest('SPENDING_POWER shows zero-APR copy and compact plans', async ({ navigatePage, loadModal, page }) => {
        await navigatePage({ account: 'DEV_US_MULTI_RB_SPENDING_POWER', amount: 600 });
        await page.waitForLoadState('load');
        const modalIframeElement = await loadModal();
        const modalIframe = await modalIframeElement.contentFrame();
        await expect(modalIframe.locator('#close-btn')).toBeFocused();
        await page.waitForLoadState('networkidle');
        const tile = modalIframe
            .locator('.spending_power__tile')
            .filter({ has: modalIframe.getByRole('button', { name: 'Pay Monthly' }) });
        const message = tile.locator('.spending_power__message');
        await expect(message).toHaveText('As low as $25.00/mo at 0%$0 due today. No late fees.');
        await expect(message.locator('br')).toHaveCount(1);
        await tile.getByRole('button', { name: 'Pay Monthly' }).click();
        const offers = tile.locator('.spending_power-offer');
        await expect(offers).toHaveCount(3);
        const details = offers.locator('.spending_power-offer__details');
        await expect(details).toHaveText(['APR* 0%', 'APR* 0%', 'APR* 0%']);
        await expect(offers.locator('.spending_power-offer__interest-label')).toHaveCount(0);
        const rowsFit = await offers.evaluateAll(elements =>
            elements.every(element =>
                ['.spending_power-offer__header', '.spending_power-offer__details'].every(
                    selector => element.querySelector(selector).getBoundingClientRect().height <= 20
                )
            )
        );
        expect(rowsFit).toBe(true);
    });

    modalTest('US, DE Product List', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_US_MULTI', amount: 200, offer: '' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });
});

modalTest.describe('US/GB Checkout', () => {
    modalTest('GB Short Term Checkout Q', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_GB_SHORT_TERM_CHECKOUT', amount: 200, offer: 'PAY_LATER_SHORT_TERM' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });
    modalTest('US Short Term Checkout Q', async ({ navigatePage, loadModal, modalAxeCoreScan }) => {
        await navigatePage({ account: 'DEV_US_SHORT_TERM_CHECKOUT', amount: 200, offer: 'PAY_LATER_SHORT_TERM' });
        const modalIframe = await loadModal();
        await modalAxeCoreScan(modalIframe);
    });
});
