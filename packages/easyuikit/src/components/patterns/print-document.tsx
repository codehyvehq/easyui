import * as React from 'react';
import { createPortal } from 'react-dom';

import { useHydrated } from '../../hooks/use-hydrated.js';
import { cn } from '../../lib/utils.js';

/** The organization at the top of every printed page. */
type PrintLetterhead = {
    name: string;
    address: string | null;
    phone: string | null;
    email: string | null;
    logo_url: string | null;
};

/** Who a document is to or from. */
type PrintParty = {
    name: string;
    address: string | null;
    phone: string | null;
    tin: string | null;
    bin: string | null;
};

/** One printed document, as the server's `dtos/printing.Document` sends it, text already in `lang`. */
type PrintDocumentData = {
    letterhead: PrintLetterhead;
    title: string;
    number: string;
    date: string;
    due_date: string | null;
    party: PrintParty | null;
    columns: ReadonlyArray<{ label: string; numeric: boolean }> | null;
    rows: ReadonlyArray<ReadonlyArray<string>> | null;
    totals: ReadonlyArray<{ label: string; amount: string; strong: boolean }> | null;
    amount_in_words: string;
    notes: string | null;
    terms: string | null;
    sections: ReadonlyArray<{
        title: string;
        body: string | null;
        rows: ReadonlyArray<ReadonlyArray<string>> | null;
    }> | null;
    signatures: ReadonlyArray<string> | null;
    witnesses: ReadonlyArray<string> | null;
    /** An inline `<svg>` QR code of a verification or listing link, drawn by the server. */
    qr_svg: string | null;
    lang: string;
};

const labels = {
    en: {
        number: 'No.',
        date: 'Date',
        due: 'Due',
        tin: 'e-TIN',
        bin: 'BIN',
        words: 'In words',
        notes: 'Notes',
        terms: 'Terms',
        witness: 'Witness',
    },
    bn: {
        number: 'নং',
        date: 'তারিখ',
        due: 'পরিশোধের তারিখ',
        tin: 'ই-টিআইএন',
        bin: 'বিআইএন',
        words: 'কথায়',
        notes: 'মন্তব্য',
        terms: 'শর্তাবলি',
        witness: 'সাক্ষী',
    },
};

type PrintDocumentProps = {
    /** The documents to print, one A4 page (or more) each, in order. */
    documents: ReadonlyArray<PrintDocumentData>;
    /**
     * Show the documents on screen too, as a print page does. Left off, they render only when
     * printing, so a record's page can print its document with `window.print()`.
     */
    onScreen?: boolean;
    /** Formats a `YYYY-MM-DD` date for the page; defaults to the date as sent. */
    formatDate?: (date: string, lang: string) => string;
    className?: string;
};

/**
 * Printed documents on A4: letterhead, title block, party, lines, totals, amount in words, notes,
 * terms, free sections, signatures and witnesses. Printing shows only the documents, each starting
 * a new page.
 */
function PrintDocument({ documents, onScreen = false, formatDate = (date) => date, className }: PrintDocumentProps) {
    const hydrated = useHydrated();
    const sheet = (
        <div
            data-slot="print-documents"
            className={cn(onScreen ? 'flex flex-col gap-8' : 'hidden print:block', className)}
        >
            {documents.map((document, index) => (
                <PrintSheet key={`${document.number}-${index}`} document={document} formatDate={formatDate} />
            ))}
        </div>
    );

    // A server has no body to put it in, so the browser moves it there.
    if (onScreen || !hydrated) return sheet;

    return createPortal(sheet, window.document.body);
}

function PrintSheet({
    document,
    formatDate,
}: {
    document: PrintDocumentData;
    formatDate: (date: string, lang: string) => string;
}) {
    const text = document.lang === 'bn' ? labels.bn : labels.en;
    const { letterhead, party } = document;
    const columns = document.columns ?? [];

    return (
        <article
            data-slot="print-document"
            lang={document.lang}
            className="mx-auto flex w-full max-w-[210mm] flex-col gap-6 bg-surface p-[14mm] text-body text-ink print:max-w-none print:bg-transparent print:p-0"
        >
            <header className="flex items-start justify-between gap-6 border-b border-line pb-4">
                <div className="flex items-start gap-3">
                    {letterhead.logo_url ? <img src={letterhead.logo_url} alt="" className="h-12 w-auto" /> : null}
                    <div>
                        <p className="text-h3 font-semibold">{letterhead.name}</p>
                        {letterhead.address ? <p className="text-ink-2">{letterhead.address}</p> : null}
                        {letterhead.phone || letterhead.email ? (
                            <p className="text-ink-2">
                                {[letterhead.phone, letterhead.email].filter(Boolean).join(' · ')}
                            </p>
                        ) : null}
                    </div>
                </div>
                {document.qr_svg ? (
                    <div className="size-20 shrink-0" dangerouslySetInnerHTML={{ __html: document.qr_svg }} />
                ) : null}
            </header>

            <div className="flex items-end justify-between gap-6">
                <h1 className="text-h2 font-semibold">{document.title}</h1>
                <dl className="grid grid-cols-[auto_auto] gap-x-3 text-right">
                    <dt className="text-ink-2">{text.number}</dt>
                    <dd className="font-semibold">{document.number}</dd>
                    <dt className="text-ink-2">{text.date}</dt>
                    <dd>{formatDate(document.date, document.lang)}</dd>
                    {document.due_date ? (
                        <>
                            <dt className="text-ink-2">{text.due}</dt>
                            <dd>{formatDate(document.due_date, document.lang)}</dd>
                        </>
                    ) : null}
                </dl>
            </div>

            {party ? (
                <div>
                    <p className="font-semibold">{party.name}</p>
                    {party.address ? <p className="text-ink-2">{party.address}</p> : null}
                    {party.phone ? <p className="text-ink-2">{party.phone}</p> : null}
                    {party.tin || party.bin ? (
                        <p className="text-ink-2">
                            {[
                                party.tin ? `${text.tin} ${party.tin}` : null,
                                party.bin ? `${text.bin} ${party.bin}` : null,
                            ]
                                .filter(Boolean)
                                .join(' · ')}
                        </p>
                    ) : null}
                </div>
            ) : null}

            {columns.length > 0 ? (
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b border-line">
                            {columns.map((column) => (
                                <th
                                    key={column.label}
                                    className={cn(
                                        'py-2 font-medium text-ink-2',
                                        column.numeric ? 'text-right' : 'text-left',
                                    )}
                                >
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {(document.rows ?? []).map((row, index) => (
                            <tr key={index} className="border-b border-line/60 break-inside-avoid">
                                {row.map((cell, cellIndex) => (
                                    <td
                                        key={cellIndex}
                                        className={cn(
                                            'py-2 align-top',
                                            columns[cellIndex]?.numeric && 'text-right tabular-nums',
                                        )}
                                    >
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : null}

            {document.totals && document.totals.length > 0 ? (
                <dl className="ml-auto grid min-w-64 grid-cols-[1fr_auto] gap-x-6 gap-y-1">
                    {document.totals.map((total) => (
                        <React.Fragment key={total.label}>
                            <dt className={cn(total.strong ? 'font-semibold' : 'text-ink-2')}>{total.label}</dt>
                            <dd className={cn('text-right tabular-nums', total.strong && 'font-semibold')}>
                                {total.amount}
                            </dd>
                        </React.Fragment>
                    ))}
                </dl>
            ) : null}

            <p>
                <span className="text-ink-2">{text.words}: </span>
                <span className="font-medium">{document.amount_in_words}</span>
            </p>

            {document.notes ? <Block title={text.notes}>{document.notes}</Block> : null}
            {document.terms ? <Block title={text.terms}>{document.terms}</Block> : null}
            {(document.sections ?? []).map((section) => (
                <Block key={section.title} title={section.title}>
                    {section.body}
                    {section.rows && section.rows.length > 0 ? (
                        <table className="mt-2 w-full border-collapse">
                            <tbody>
                                {section.rows.map((row, index) => (
                                    <tr key={index} className="border-b border-line/60">
                                        {row.map((cell, cellIndex) => (
                                            <td key={cellIndex} className="py-1 pr-4">
                                                {cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : null}
                </Block>
            ))}

            {document.signatures && document.signatures.length > 0 ? (
                <SignatureRow labels={document.signatures} />
            ) : null}
            {document.witnesses && document.witnesses.length > 0 ? (
                <SignatureRow labels={document.witnesses.map((label) => `${text.witness}: ${label}`)} />
            ) : null}
        </article>
    );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="break-inside-avoid">
            <h2 className="mb-1 font-semibold">{title}</h2>
            <div className="whitespace-pre-line text-ink-2">{children}</div>
        </section>
    );
}

function SignatureRow({ labels: names }: { labels: ReadonlyArray<string> }) {
    return (
        <div className="mt-12 flex break-inside-avoid justify-between gap-8">
            {names.map((name) => (
                <p key={name} className="w-48 border-t border-line pt-1 text-center text-ink-2">
                    {name}
                </p>
            ))}
        </div>
    );
}

export { PrintDocument };
export type { PrintDocumentData, PrintDocumentProps, PrintLetterhead, PrintParty };
