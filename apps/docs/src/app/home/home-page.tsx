import {
    AppLink,
    Button,
    CopyButton,
    CtaBand,
    FeatureCard,
    MarketingSection,
    SwatchPicker,
    SwatchPickerItem,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@codehyve/easyui';
import {
    AccessibilityIcon,
    ArrowRightIcon,
    BotIcon,
    BracesIcon,
    ComponentIcon,
    ContrastIcon,
    LayoutTemplateIcon,
    PaletteIcon,
    PuzzleIcon,
    ServerIcon,
} from 'lucide-react';
import { useState } from 'react';

import { catalog } from '../../catalog.ts';
import { findEntry } from '../../examples.ts';
import { Code } from '../code.tsx';
import { PreviewFrame } from '../preview-frame.tsx';
import { SiteEnd } from '../site-end.tsx';
import { Wall } from './wall.tsx';

const install = 'pnpm add @codehyve/easyui';
const countOf = (section: string) => catalog.filter((entry) => entry.section.slug === section).length;

const accents = [
    { value: 'iris', label: 'Iris' },
    { value: 'blue', label: 'Blue' },
    { value: 'green', label: 'Green' },
    { value: 'orange', label: 'Orange' },
    { value: 'rose', label: 'Rose' },
    { value: 'slate', label: 'Slate' },
];

const levels = [
    {
        href: '/components',
        icon: ComponentIcon,
        title: `${countOf('components')} components`,
        about: 'Every control of an app, from a button to a data table with filters, sorting and pages.',
    },
    {
        href: '/patterns',
        icon: PuzzleIcon,
        title: `${countOf('patterns')} patterns`,
        about: 'Several of them for one job: the app shell, a page header, plans, invitations, sessions.',
    },
    {
        href: '/blocks',
        icon: LayoutTemplateIcon,
        title: `${countOf('blocks')} blocks`,
        about: 'Whole pages with sample content, from signing in to billing. Copy one and change it.',
    },
];

const shown = [
    { slug: 'overview-page', label: 'Overview' },
    { slug: 'list-page', label: 'List' },
    { slug: 'billing-page', label: 'Billing' },
    { slug: 'sign-in-page', label: 'Sign-in' },
];

const frameworks = [
    {
        name: 'Inertia',
        code: `import { createInertiaApp } from '@inertiajs/react';
import { EasyUIProvider } from '@codehyve/easyui/inertia';

createInertiaApp({
  withApp: (app) => <EasyUIProvider>{app}</EasyUIProvider>,
});`,
    },
    {
        name: 'Next.js',
        code: `import '@codehyve/easyui/styles.css';
import { EasyUIProvider } from '@codehyve/easyui/next';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <EasyUIProvider>{children}</EasyUIProvider>
      </body>
    </html>
  );
}`,
    },
    {
        name: 'React Router',
        code: `import { Outlet } from 'react-router';
import { EasyUIProvider } from '@codehyve/easyui/react-router';

export default function Root() {
  return (
    <EasyUIProvider>
      <Outlet />
    </EasyUIProvider>
  );
}`,
    },
    {
        name: 'TanStack',
        code: `import { createRootRoute, Outlet } from '@tanstack/react-router';
import { EasyUIProvider } from '@codehyve/easyui/tanstack-router';

export const Route = createRootRoute({
  component: () => (
    <EasyUIProvider>
      <Outlet />
    </EasyUIProvider>
  ),
});`,
    },
];

const features = [
    {
        icon: AccessibilityIcon,
        title: 'For everyone',
        about: 'Works with the keyboard and a screen reader, with a focus you can see. Built on Radix.',
    },
    {
        icon: ContrastIcon,
        title: 'Light and dark',
        about: 'Two sets of colors chosen by hand, not one turned around. Follows the device if you like.',
    },
    {
        icon: PaletteIcon,
        title: 'Yours to color',
        about: 'Every color, corner and shadow is a token. Change it once and it changes everywhere.',
    },
    {
        icon: BracesIcon,
        title: 'Written in TypeScript',
        about: 'Each prop has a type and a line that says what it does, right in your editor.',
    },
    {
        icon: ServerIcon,
        title: 'Ready for servers',
        about: 'The server and the browser draw the same page. Works in Server Components.',
    },
    {
        icon: BotIcon,
        title: 'Made for agents too',
        about: 'A skill and plain-text docs, so a coding agent uses the parts the way you would.',
    },
];

const Hero = () => (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 pt-16 pb-14 text-center md:pt-24">
        <AppLink
            href="/docs/frameworks"
            className="flex h-control-sm items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-meta font-medium text-ink-2 shadow-2xs transition-colors duration-fast ease-standard hover:border-line-strong hover:text-ink"
        >
            For Inertia, Next.js, React Router and TanStack
            <ArrowRightIcon aria-hidden strokeWidth={1.75} className="size-icon-xs" />
        </AppLink>
        <h1 className="text-h1 font-semibold text-balance text-ink">Everything a SaaS product is made of</h1>
        <p className="max-w-xl text-lead text-ink-2">
            React components, patterns and whole pages for the software people work in all day. Calm, dense, and ready
            for light and dark.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="xl" asChild>
                <AppLink href="/docs">Get started</AppLink>
            </Button>
            <Button size="xl" variant="outline" asChild>
                <AppLink href="/components">Browse components</AppLink>
            </Button>
        </div>
        <div className="flex h-control-lg items-center gap-2 rounded-control pr-1 pl-3 font-mono text-description text-ink-2">
            <span aria-hidden className="text-ink-4">
                $
            </span>
            <span>{install}</span>
            <CopyButton value={install} label="Copy the command" />
        </div>
    </div>
);

export function HomePage() {
    const [accent, setAccent] = useState('iris');

    return (
        <>
            <title>Easy UI: React components for SaaS products</title>
            <meta
                name="description"
                content="React components, patterns and whole pages for SaaS products, in light and dark."
            />
            <main id="content">
                <Hero />
                <section aria-label="Parts at work" className="mx-auto max-w-wide px-4 pb-20 md:px-6 md:pb-28">
                    <div className="mb-6 flex items-center justify-center gap-4">
                        <span id="accent" className="text-description text-ink-3">
                            Accent
                        </span>
                        <SwatchPicker aria-labelledby="accent" value={accent} onValueChange={setAccent}>
                            {accents.map(({ value, label }) => (
                                <SwatchPickerItem
                                    key={value}
                                    value={value}
                                    label={label}
                                    data-accent={value}
                                    className="size-5"
                                />
                            ))}
                        </SwatchPicker>
                    </div>
                    <div data-tinted data-accent={accent === 'iris' ? undefined : accent}>
                        <Wall />
                    </div>
                </section>

                <MarketingSection
                    id="levels"
                    reveal={false}
                    align="center"
                    title="From a button to a whole page"
                    lead="Start as large or as small as you like. It is all made of the same parts."
                >
                    <div className="grid gap-4 md:grid-cols-3">
                        {levels.map(({ href, icon, title, about }) => (
                            <FeatureCard key={href} href={href} icon={icon} title={title}>
                                {about}
                            </FeatureCard>
                        ))}
                    </div>
                </MarketingSection>

                <MarketingSection
                    id="pages"
                    reveal={false}
                    tone="sunken"
                    align="center"
                    title="Pages you can start from"
                    lead="Real layouts with sample content, right down to the empty and the failed states."
                >
                    <Tabs defaultValue={shown[0]!.slug} className="items-center gap-6">
                        <TabsList variant="pill">
                            {shown.map(({ slug, label }) => (
                                <TabsTrigger key={slug} value={slug}>
                                    {label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                        {shown.map(({ slug }) => (
                            <TabsContent key={slug} value={slug} className="w-full">
                                <div className="overflow-hidden rounded-panel border border-line bg-surface shadow-lg">
                                    <PreviewFrame entry={findEntry(slug)!} device="desktop" />
                                </div>
                            </TabsContent>
                        ))}
                        <Button variant="outline" asChild>
                            <AppLink href="/blocks">
                                Browse all {countOf('blocks')} blocks
                                <ArrowRightIcon aria-hidden strokeWidth={1.75} />
                            </AppLink>
                        </Button>
                    </Tabs>
                </MarketingSection>

                <MarketingSection id="frameworks" reveal={false}>
                    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                        <div className="flex flex-col items-start gap-5">
                            <h2 id="frameworks-title" className="text-h2 font-semibold text-ink">
                                Uses the router you have
                            </h2>
                            <p className="text-lead text-ink-2">
                                Put one provider around your app, and every link of the kit goes through your own
                                router. Without one, links are plain links and it all still works.
                            </p>
                            <Button variant="outline" asChild>
                                <AppLink href="/docs/frameworks">
                                    Set up your framework
                                    <ArrowRightIcon aria-hidden strokeWidth={1.75} />
                                </AppLink>
                            </Button>
                        </div>
                        <Tabs defaultValue={frameworks[0]!.name} className="min-w-0 gap-3">
                            <TabsList variant="pill">
                                {frameworks.map(({ name }) => (
                                    <TabsTrigger key={name} value={name}>
                                        {name}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                            {frameworks.map(({ name, code }) => (
                                <TabsContent key={name} value={name}>
                                    <Code code={code} className="h-72" />
                                </TabsContent>
                            ))}
                        </Tabs>
                    </div>
                </MarketingSection>

                <MarketingSection
                    id="features"
                    reveal={false}
                    tone="sunken"
                    align="center"
                    title="The parts you do not have to think about"
                >
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {features.map(({ icon, title, about }) => (
                            <FeatureCard key={title} icon={icon} title={title}>
                                {about}
                            </FeatureCard>
                        ))}
                    </div>
                </MarketingSection>

                <CtaBand
                    title="Build the part that is yours"
                    actions={
                        <>
                            <Button size="xl" asChild>
                                <AppLink href="/docs">Get started</AppLink>
                            </Button>
                            <Button size="xl" variant="outline" asChild>
                                <AppLink href="/blocks">See the blocks</AppLink>
                            </Button>
                        </>
                    }
                >
                    The sign-in page, the tables and the billing are done.
                </CtaBand>
            </main>
            <SiteEnd />
        </>
    );
}
