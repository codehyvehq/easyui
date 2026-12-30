/**
 * One example by itself, for the frames of the site and for the visual tests:
 * `preview.html?example=button&theme=dark`. And the pictures of the README: `?picture=social`.
 */
import { createRoot } from 'react-dom/client';

import { findEntry, loadExample } from './examples.ts';
import './styles.css';

const query = new URLSearchParams(location.search);
const entry = findEntry(query.get('example'));
const root = document.getElementById('root')!;

document.documentElement.dataset.theme = query.get('theme') === 'dark' ? 'dark' : 'light';

// Until someone uses it, an example must not take the focus or scroll the page it sits in.
let isUsed = false;
const nativeFocus = HTMLElement.prototype.focus;
const nativeScroll = Element.prototype.scrollIntoView;
HTMLElement.prototype.focus = function (...args) {
    if (isUsed) nativeFocus.apply(this, args);
};
Element.prototype.scrollIntoView = function (...args) {
    if (isUsed) nativeScroll.apply(this, args);
};
for (const type of ['pointerdown', 'keydown']) {
    addEventListener(type, (event) => (isUsed ||= event.isTrusted), true);
}

// The links of an example lead nowhere.
document.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a[href]')) event.preventDefault();
});

const picture = query.get('picture');

if (picture) {
    const { Picture } = await import('./readme-picture.tsx');
    createRoot(root).render(<Picture isSocial={picture === 'social'} />);
} else if (entry) {
    document.title = entry.name;
    if (!entry.bare) root.className = 'p-6';
    const Example = await loadExample(entry);
    createRoot(root).render(<Example />);

    if (entry.opens) {
        const selector = `#root ${entry.opens}`;
        setTimeout(() => {
            const trigger = document.querySelector<HTMLElement>(selector);
            trigger?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }));
            if (trigger?.getAttribute('aria-expanded') !== 'true') trigger?.click();
        }, 60);
    }
} else {
    root.textContent = 'There is no such example.';
}
