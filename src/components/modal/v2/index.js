/** @jsx h */
import { h, render } from 'preact';

import Modal from './parts/Modal';
import BodyContent from './parts/BodyContent';

export function setupModal(props) {
    // Try to capture TE testDomain from xprops
    // This runs early before components render, so we just set up a listener
    if (typeof window.xprops !== 'undefined' && typeof window.xprops.onProps === 'function') {
        window.xprops.onProps(newProps => {
            if (newProps && newProps.testDomain) {
                window.__MODAL_TEST_DOMAIN__ = newProps.testDomain;
            }
        });

        // Also check if testDomain is already available on the xprops object
        if (window.xprops.testDomain) {
            window.__MODAL_TEST_DOMAIN__ = window.xprops.testDomain;
        }
    }

    render(
        <Modal serverData={props}>
            <BodyContent />
        </Modal>,
        document.body
    );
}
