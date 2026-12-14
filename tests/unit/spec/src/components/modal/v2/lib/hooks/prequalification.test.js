import usePrequalification from 'src/components/modal/v2/lib/hooks/prequalification';
import { openPrequalification } from 'src/components/modal/v2/lib/utils';

jest.mock('src/components/modal/v2/lib/utils', () => ({
    openPrequalification: jest.fn()
}));

describe('modal/v2/lib/hooks/prequalification', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('calls onClick and opens prequalification', () => {
        const onClick = jest.fn();
        const handler = usePrequalification('Check Spending Power', onClick, {});

        handler();

        expect(onClick).toHaveBeenCalledWith({ linkName: 'Check Spending Power' });
        expect(openPrequalification).toHaveBeenCalledWith({});
    });

    test('handles missing onClick callback', () => {
        const handler = usePrequalification('Check Spending Power', undefined, {});

        handler();

        expect(openPrequalification).toHaveBeenCalledWith({});
    });
});
