'use client';

import * as React from 'react';

/**
 * Copies text to the clipboard and remembers, for `timeout` ms, that it did, so a button can show
 * a check mark.
 *
 * @param options.timeout - How long `copied` stays true. Defaults to 1500 ms.
 * @returns `copied`, and `copy(text)`, which resolves to whether the write succeeded.
 */
export function useCopy({ timeout = 1500 }: { timeout?: number } = {}) {
    const [copied, setCopied] = React.useState(false);
    const timerRef = React.useRef<number | undefined>(undefined);

    React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

    const copy = React.useCallback(
        async (text: string) => {
            try {
                if (navigator.clipboard?.writeText) {
                    await navigator.clipboard.writeText(text);
                } else {
                    const area = document.createElement('textarea');
                    area.value = text;
                    area.setAttribute('readonly', '');
                    area.style.position = 'fixed';
                    area.style.opacity = '0';
                    document.body.appendChild(area);
                    area.select();
                    document.execCommand('copy');
                    area.remove();
                }
            } catch {
                return false;
            }
            setCopied(true);
            window.clearTimeout(timerRef.current);
            timerRef.current = window.setTimeout(() => setCopied(false), timeout);
            return true;
        },
        [timeout],
    );

    return { copied, copy };
}
