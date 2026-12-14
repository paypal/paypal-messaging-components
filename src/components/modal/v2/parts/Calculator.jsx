/** @jsx h */
import { h } from 'preact';
import { useState, useEffect } from 'preact/hooks';

import {
    useCalculator,
    useServerData,
    useXProps,
    delocalize,
    getDisplayValue,
    getAmountEndIndex,
    getComputedVariables,
    currencyFormat
} from '../lib';
import TermsTable from './TermsTable';
import Icon from './Icon';

/**
 * Picks the disclaimer shown under the offers. Defaults to the first entry; in the mixed 0%/interest case it
 * prefers an interest-bearing offer so per-offer variables (e.g. comparison rate APR) aren't taken from a 0% offer.
 */
export const getDisplayedAPRDisclaimer = (aprDisclaimer = {}) => {
    const entries = Object.values(aprDisclaimer);
    const mixedNonZero = entries.find(entry => entry?.aprType === 'mixedAPR' && entry?.isZeroAPR === false);

    return (mixedNonZero ?? entries[0])?.aprDisclaimer;
};

const getError = ({ offers, error = '' }, isLoading, calculator, amount, country = 'US') => {
    const {
        minAmount,
        maxAmount,
        content: {
            calculator: { belowThreshold, aboveThreshold }
        }
    } = getComputedVariables(offers);

    // Grabs the generic calculator error from offer json
    const { genericError } = calculator;

    /**
     * If there is an error with the request or we don't get a max amount back give back a generic error.
     * Generic error says something like - "Something went wrong, please try again later."
     */
    if (error || !maxAmount) {
        return genericError;
    }

    // If isLoading is true, do not return an error and instead return null. We don't return an error until debounce is complete.
    if (isLoading) {
        return null;
    }

    const replaceRegExp = {
        AT: /(,[0-9]*?)00/g,
        DE: /(,[0-9]*?)00/g,
        ES: /(,[0-9]*?)00/g,
        IT: /(,[0-9]*?)00/g,
        US: /(\.[0-9]*?)00/g,
        AU: /(\.[0-9]*?)00/g
    };
    // If amount is undefined (none is passed in), return the belowThreshold error.
    if (typeof amount === 'undefined') {
        return belowThreshold.replace(replaceRegExp[country], '').replace(/(EUR)/g, '€');
    }

    // Checks amount against qualifying min and max ranges to determine which error message to show.
    if (amount < minAmount) {
        return belowThreshold.replace(replaceRegExp[country], '').replace(/(EUR)/g, '€');
    }
    if (amount > maxAmount) {
        return aboveThreshold.replace(replaceRegExp[country], '').replace(/(EUR)/g, '€');
    }

    // if we don't get back any qualifying offers, we return a generic error. - "Something went wrong, please try again later."
    if (!offers?.[0]?.meta?.qualifying === 'true') {
        return genericError;
    }

    // If none of these checks apply, don't return an error.
    return null;
};

const Calculator = ({
    setExpandedState,
    calculator,
    aprDisclaimer,
    genericDisclaimer,
    cta,
    useV4Design,
    useV5Design,
    use5Dot1Design,
    useNewCheckoutDesign,
    useDarkMode
}) => {
    const { view, value, isLoading, submit, changeInput } = useCalculator({ autoSubmit: true });
    const { amount } = useXProps();
    const { country, views } = useServerData();
    const { language } = views[0].meta;
    const {
        title,
        genericTitle,
        inputLabel,
        inputPlaceholder,
        inputCurrencySymbol,
        loadingLabel = 'Loading financing options'
    } = calculator;
    const formattedInputPlaceholder = currencyFormat(inputPlaceholder).replace(/(\s?€)/g, '');

    // Set hasUsedInputField to true if someone has typed in the input field at any point.
    const [hasUsedInputField, setHasUsedInputField] = useState(false);

    // If an amount was passed in via xprops so amount is not undefined.
    const hasInitialAmount = typeof amount !== 'undefined';

    // If the person entered an amount in the calc and it is not 0.
    const hasEnteredAmount = !(parseFloat(delocalize(value || '0', country, language)) === 0);

    // If no initial amount is passed in (amount is undefined) and they have not entered any amount at all (aka empty input field).
    const emptyState = !hasInitialAmount && !hasEnteredAmount;

    const [displayValue, setDisplayValue] = useState(hasInitialAmount ? value : '');

    // Pass view, isLoading state, and calculator props into getError to get the appropriate error, if any. Could return as 'null'.
    const error = getError(view, isLoading, calculator, delocalize(displayValue ?? '0', country, language), country);
    const hasInputError = Boolean(
        error && error !== calculator.genericError && (hasInitialAmount || hasUsedInputField)
    );
    const showVisualInputError = Boolean(error && error !== calculator.genericError && hasEnteredAmount);

    useEffect(() => {
        if (!hasInitialAmount && !hasUsedInputField) {
            setDisplayValue('');
        } else {
            setDisplayValue(getDisplayValue(value, country, language));
        }
    }, [views, value]);

    /**
     * expandedState determines if the desktop view of the PAY_LATER_LONG_TERM modal is expanded (i.e. a view with offers exists or has loading shimmer).
     * If expandedState is false, a class of "collapsed" gets added to affected elements for styling purposes.
     */
    if (hasInitialAmount || hasEnteredAmount) {
        if (view || isLoading) {
            setExpandedState(true);
        } else setExpandedState(false);
    }

    const onKeyDown = evt => {
        // Only allow special keys or appropriate number/formatting keys
        if (evt.key.length === 1 && !/[\d.,]/.test(evt.key)) {
            evt.preventDefault();
        }

        // Ctrl (or Cmd) + a select all on input field.
        const selectedAll = (evt.ctrlKey && evt.key === 'a') || (evt.metaKey && evt.key === 'a');
        if (selectedAll) {
            evt.target.select();
        }

        /**
         * Currency suffixes (e.g. " CAD") are re-added on every input, so a Backspace with the cursor
         * inside the suffix would be a no-op. Move the cursor to the end of the amount so it deletes a digit.
         */
        if (evt.key === 'Backspace') {
            const { selectionStart, selectionEnd, value: inputValue } = evt.target;
            const amountEnd = getAmountEndIndex(inputValue);
            if (selectionStart === selectionEnd && selectionStart > amountEnd) {
                evt.target.setSelectionRange(amountEnd, amountEnd);
            }
        }

        // Blur the input on enter to close on-screen keyboards
        if (
            evt.code === 'Enter' ||
            evt.key === 'Enter' ||
            evt.keyCode === 13 ||
            evt.code === 'NumpadEnter' ||
            evt.key === 'NumpadEnter'
        ) {
            evt.target.blur();
        }
    };

    const onInput = evt => {
        setHasUsedInputField(true);

        const { selectionStart, selectionEnd, value: targetValue } = evt.target;
        const onInputValue = delocalize(targetValue, country, language);
        const newDisplayValue = getDisplayValue(targetValue, country, language);

        const finalValue = parseFloat(Number(onInputValue).toFixed(2)) < 1000000 ? newDisplayValue : displayValue;

        const selectionOffset = finalValue.length - targetValue.length;

        setDisplayValue(finalValue);
        changeInput(evt);

        // If we set the selection range in the event handler, the cursor will get reset to the end of the field
        const ref = evt.target;
        requestAnimationFrame(() => {
            // Update the position of the cursor to account for newly added characters from formatting
            ref.setSelectionRange(selectionStart + selectionOffset, selectionEnd + selectionOffset);
        });
    };

    const renderError = showErr => {
        if (showErr) {
            return (
                <div
                    className={`content-column transitional calculator__error ${
                        !(error || emptyState || isLoading) ? 'hide' : ''
                    } ${useDarkMode ? 'darkMode' : ''}`}
                >
                    <div>
                        {showVisualInputError ? <Icon name="warning" /> : null}
                        <div id={hasInputError ? 'purchase-amount-error' : undefined}>{error}</div>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div
            className={`calculator ${useNewCheckoutDesign === 'true' ? 'checkout' : ''} ${
                useV5Design === 'true' ? 'v5Design' : ''
            } ${cta ? 'border-checkout' : ''}`}
        >
            <form
                className={`form ${useV4Design === 'true' ? 'v4Design' : ''} ${
                    useV5Design === 'true' ? 'v5Design' : ''
                } ${useNewCheckoutDesign === 'true' ? 'checkout' : ''} ${useDarkMode ? 'darkMode' : ''}`}
                onSubmit={submit}
            >
                <label htmlFor="purchase-amount" className={`title ${cta ? 'checkout-title' : ''}`}>
                    {!hasInitialAmount ? genericTitle || title : title}
                </label>
                <div
                    className={`input__wrapper transitional ${useV5Design === 'true' ? 'v5Design' : ''} ${
                        cta ? 'checkout' : ''
                    } ${country || ''} ${showVisualInputError ? 'input__wrapper--error' : ''}`}
                >
                    <span aria-hidden="true" className={`input__label ${country}`}>
                        {inputLabel}
                    </span>
                    {inputCurrencySymbol && <div className="input__currency-symbol">{inputCurrencySymbol}</div>}
                    <input
                        id="purchase-amount"
                        aria-invalid={hasInputError ? 'true' : undefined}
                        aria-describedby={hasInputError ? 'purchase-amount-error' : undefined}
                        aria-required="true"
                        className={`input ${displayValue === '' && country === 'US' ? 'empty-input' : ''}`}
                        placeholder={formattedInputPlaceholder}
                        type="text"
                        value={displayValue}
                        onInput={onInput}
                        onKeyDown={onKeyDown}
                        inputmode="tel"
                    />
                </div>
                <div aria-live="polite">{renderError(error || emptyState || isLoading)}</div>
            </form>
            <div role="status" className="sr-only">
                {isLoading ? loadingLabel : ''}
            </div>
            {(hasInitialAmount || hasUsedInputField) && !error ? (
                <div className="content-column" aria-live="polite" aria-busy={isLoading ? 'true' : undefined}>
                    <TermsTable
                        view={view}
                        isLoading={isLoading}
                        aprDisclaimer={aprDisclaimer}
                        useV4Design={useV4Design}
                        useV5Design={useV5Design}
                        use5Dot1Design={use5Dot1Design}
                        useNewCheckoutDesign={useNewCheckoutDesign}
                        useDarkMode={useDarkMode}
                        language={language}
                    />
                </div>
            ) : null}
            {(country === 'US' || country === 'CA' || country === 'AU') && (
                <div
                    className={`finance-terms__disclaimer ${
                        !(hasInitialAmount || hasUsedInputField) || error ? 'no-amount' : ''
                    } ${useV5Design === 'true' ? 'v5Design' : ''} ${useDarkMode ? 'darkMode' : ''}`}
                >
                    {getDisplayedAPRDisclaimer(aprDisclaimer)}
                </div>
            )}
            {(country === 'ES' || country === 'IT') && (
                <div className={`finance-terms__disclaimer ${useV5Design === 'true' ? 'v5Design' : ''}`}>
                    {genericDisclaimer}
                </div>
            )}
        </div>
    );
};

export default Calculator;
