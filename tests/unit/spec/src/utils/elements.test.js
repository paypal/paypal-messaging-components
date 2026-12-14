import { getInlineOptions } from 'src/utils/elements';

// Spy on window in order to manipulate attributes
const windowSpy = jest.spyOn(window, 'window', 'get');

describe('elements utils', () => {
    afterEach(() => {
        windowSpy.mockClear();
    });

    describe('getInlineOptions', () => {
        test('Handles top-level and nested properties', () => {
            const div = document.createElement('div');
            div.setAttribute('data-pp-amount', '100.00');
            div.setAttribute('data-pp-style-logo-type', 'primary');
            div.setAttribute('something-else', 'garbage');

            const options = getInlineOptions(div);

            expect(options).toMatchObject({
                amount: '100.00',
                style: {
                    logo: {
                        type: 'primary'
                    }
                }
            });
        });

        test('Handles camel-case property', () => {
            const div = document.createElement('div');
            div.setAttribute('data-pp-buyercountry', 'US');
            div.setAttribute('data-pp-nocamelcase', 'US');

            const options = getInlineOptions(div);

            expect(options).toMatchObject({
                buyerCountry: 'US',
                nocamelcase: 'US'
            });
        });

        test('Handles inline event hooks', () => {
            window.testOnClick = jest.fn();
            window.testOnRender = jest.fn();
            window.testOnApply = jest.fn();

            const div = document.createElement('div');
            div.setAttribute('data-pp-onclick', 'testOnClick');
            div.setAttribute('data-pp-onrender', 'testOnRender()');
            div.setAttribute('data-pp-onapply', 'testOnApply');

            const options = getInlineOptions(div);

            expect(options).toMatchObject({
                // Ensure values are converted to functions
                onClick: expect.any(Function),
                onRender: expect.any(Function),
                onApply: expect.any(Function)
            });

            options.onClick('arg1');
            options.onRender();
            options.onApply();

            expect(window.testOnClick).toHaveBeenCalledTimes(1);
            expect(window.testOnClick).toHaveBeenCalledWith('arg1');
            expect(window.testOnRender).toHaveBeenCalledTimes(1);
            expect(window.testOnApply).toHaveBeenCalledTimes(1);

            delete window.testOnClick;
            delete window.testOnRender;
            delete window.testOnApply;
        });

        test('Handles dot-notation inline event hooks', () => {
            window.testNs = { onClick: jest.fn() };

            const div = document.createElement('div');
            div.setAttribute('data-pp-onclick', 'testNs.onClick');

            const options = getInlineOptions(div);

            options.onClick();

            expect(window.testNs.onClick).toHaveBeenCalledTimes(1);

            delete window.testNs;
        });

        test('Logs a console warning for expression-style values instead of silently no-oping', () => {
            const warnspy = jest.spyOn(console, 'warn').mockImplementation(() => {});
            window.testFn = jest.fn();

            const div = document.createElement('div');
            div.setAttribute('data-pp-onclick', "testFn('arg', 42)");

            const options = getInlineOptions(div);
            options.onClick();

            expect(window.testFn).not.toHaveBeenCalled();
            expect(warnspy).toHaveBeenCalledTimes(1);
            expect(warnspy.mock.calls[0][0]).toContain('data-pp-onclick');

            warnspy.mockRestore();
            delete window.testFn;
        });

        test('Sets inlineExpression to false when no inline event handler attributes are present', () => {
            const div = document.createElement('div');
            div.setAttribute('data-pp-amount', '100.00');

            const options = getInlineOptions(div);

            expect(options.inlineExpression).toBe(false);
            expect(options.inlineExpressionOnclickValue).toBeUndefined();
            expect(options.inlineExpressionOnapplyValue).toBeUndefined();
            expect(options.inlineExpressionOnrenderValue).toBeUndefined();
        });

        test('Sets inlineExpression to true and captures the raw value for a plain identifier handler', () => {
            window.testOnClick = jest.fn();

            const div = document.createElement('div');
            div.setAttribute('data-pp-onclick', 'testOnClick');

            const options = getInlineOptions(div);

            expect(options.inlineExpression).toBe(true);
            expect(options.inlineExpressionOnclickValue).toBe('testOnClick');

            delete window.testOnClick;
        });

        test('Sets inlineExpression to true and captures the raw value for a call-style expression, without changing execution', () => {
            const div = document.createElement('div');
            div.setAttribute('data-pp-onclick', "trackEvent('click', 42)");

            const options = getInlineOptions(div);

            expect(options.inlineExpression).toBe(true);
            expect(options.inlineExpressionOnclickValue).toBe("trackEvent('click', 42)");
            expect(options.inlineExpressionOnapplyValue).toBeUndefined();
            expect(options.inlineExpressionOnrenderValue).toBeUndefined();
            // Execution is unchanged: the expression still runs via new Function, same as today.
            expect(options.onClick).toEqual(expect.any(Function));
            expect(options.onClick.toString()).toContain("trackEvent('click', 42)");
        });

        test('Tracks onclick, onapply, and onrender independently', () => {
            const div = document.createElement('div');
            div.setAttribute('data-pp-onclick', "clickFn('a')");
            div.setAttribute('data-pp-onapply', 'myApplyHandler');
            div.setAttribute('data-pp-onrender', "renderFn('c')");

            const options = getInlineOptions(div);

            expect(options.inlineExpression).toBe(true);
            expect(options.inlineExpressionOnclickValue).toBe("clickFn('a')");
            expect(options.inlineExpressionOnapplyValue).toBe('myApplyHandler');
            expect(options.inlineExpressionOnrenderValue).toBe("renderFn('c')");
        });
    });
});
