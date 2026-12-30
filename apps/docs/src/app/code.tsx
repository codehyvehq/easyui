import { cn, CopyButton } from '@codehyve/easyui';
import { highlight, type LanguageName } from 'sugar-high';

const languages: Record<string, LanguageName> = { sh: 'shell', css: 'css', html: 'html' };

/** Code in color, with a button to copy it. */
export function Code({ code, language = 'tsx', className }: { code: string; language?: string; className?: string }) {
    return (
        <div className={cn('relative overflow-hidden rounded-card border border-line bg-surface-sunken', className)}>
            <pre
                tabIndex={0}
                className="overflow-x-auto p-4 pr-12 font-mono text-description text-ink outline-none focus-visible:shadow-focus-inset"
            >
                {/* The colors are made here from the code of this site, never from what someone wrote. */}
                <code
                    className="text-[length:inherit]"
                    dangerouslySetInnerHTML={{
                        __html: highlight(code, { lang: languages[language] ?? 'typescript' }),
                    }}
                />
            </pre>
            <CopyButton value={code} label="Copy code" size="icon-sm" className="absolute top-2.5 right-2.5" />
        </div>
    );
}
