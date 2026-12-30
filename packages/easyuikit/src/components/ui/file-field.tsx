'use client';

import * as React from 'react';
import { FileIcon, UploadIcon, XIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Button } from './button.js';
import { Progress } from './progress.js';

/** "512 B", "48 KB", "3.2 MB": a size for people, in powers of 1024. */
function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB', 'MB', 'GB'];
    let value = bytes / 1024;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
        value /= 1024;
        unit++;
    }
    return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`;
}

/** The file a {@link FileField} shows once one is picked. */
type FileFieldFile = {
    name: string;
    /** Bytes. */
    size: number;
};

type FileFieldProps = Omit<React.ComponentProps<'div'>, 'onSelect' | 'children'> & {
    /**
     * `empty` asks for a file, `uploading` shows `file` with progress, `uploaded` shows `file` with
     * Remove. An `error` shows under any of them.
     */
    status: 'empty' | 'uploading' | 'uploaded';
    /** The picked or uploaded file, for `uploading` and `uploaded`. */
    file?: FileFieldFile;
    /** Upload progress, 0 to 100; `null` or left out while the size isn't known yet. */
    progress?: number | null;
    /** Why the last file was refused; announced, and marks the field invalid. */
    error?: React.ReactNode;
    /** Called with the file the person picked or dropped. */
    onSelect: (file: File) => void;
    /** Called by Remove, or by Cancel while uploading. */
    onRemove?: () => void;
    /** The file input's `accept`, e.g. `"image/*"`; a hint only, the server checks the bytes. */
    accept?: string;
    /** Opens the phone's camera instead of its files: `"environment"` for the back camera. */
    capture?: 'user' | 'environment';
    /** What the field takes, e.g. "PNG or JPEG, up to 2 MB". */
    hint?: React.ReactNode;
    /** The button's label. */
    label?: string;
    disabled?: boolean;
    /** Id of the button that opens the file picker, for a `Field` label. */
    id?: string;
    'aria-describedby'?: string;
    'aria-invalid'?: boolean;
};

/**
 * One file for a form: a drop zone with a button that opens the file picker, then the file's
 * name and size with upload progress, then Remove. It holds no file itself: the form uploads on
 * `onSelect` and passes back `status`, `file`, `progress` and `error`. Put it in a `Field` with
 * `FieldControl` so its label, description and error are wired to the button.
 */
function FileField({
    status,
    file,
    progress,
    error,
    onSelect,
    onRemove,
    accept,
    capture,
    hint,
    label = 'Choose file',
    disabled = false,
    id,
    className,
    'aria-describedby': describedBy,
    'aria-invalid': ariaInvalid,
    ...props
}: FileFieldProps) {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [dragging, setDragging] = React.useState(false);
    const invalid = ariaInvalid ?? Boolean(error);
    const errorId = React.useId();
    const describedByIds = [describedBy, error ? errorId : null].filter(Boolean).join(' ') || undefined;

    const pick = (files: FileList | null) => {
        const picked = files?.[0];
        if (picked) onSelect(picked);
    };

    return (
        <div data-slot="file-field" data-status={status} className={cn('flex flex-col gap-1.5', className)} {...props}>
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                capture={capture}
                tabIndex={-1}
                aria-hidden="true"
                className="sr-only"
                disabled={disabled}
                onChange={(event) => {
                    pick(event.target.files);
                    // Picking the same file again must still fire onChange.
                    event.target.value = '';
                }}
            />
            {status === 'empty' ? (
                <div
                    data-slot="file-field-dropzone"
                    data-dragging={dragging || undefined}
                    className={cn(
                        'flex flex-col items-center gap-1 rounded-card border border-dashed border-line-strong bg-surface-sunken px-4 py-6 text-center transition-colors duration-fast ease-standard',
                        'data-[dragging]:border-brand data-[dragging]:bg-brand-bg',
                        invalid && 'border-danger-line',
                        disabled && 'opacity-50',
                    )}
                    onDragOver={(event) => {
                        if (disabled) return;
                        event.preventDefault();
                        setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(event) => {
                        event.preventDefault();
                        setDragging(false);
                        if (!disabled) pick(event.dataTransfer.files);
                    }}
                >
                    <span
                        aria-hidden="true"
                        className="mb-1 grid size-10 place-items-center rounded-lg border border-line bg-surface shadow-2xs"
                    >
                        <UploadIcon className="size-4 text-ink-3" strokeWidth={1.75} />
                    </span>
                    <p className="text-body text-ink-2">
                        Drop a file here, or{' '}
                        <button
                            type="button"
                            id={id}
                            disabled={disabled}
                            aria-label={`Choose a file: ${label}`}
                            aria-describedby={describedByIds}
                            aria-invalid={invalid || undefined}
                            onClick={() => inputRef.current?.click()}
                            className="relative touch-target rounded-xs font-medium text-brand-deep underline-offset-4 outline-none hover:underline focus-visible:shadow-focus"
                        >
                            choose one
                        </button>
                    </p>
                    {hint ? <p className="text-description text-ink-3">{hint}</p> : null}
                </div>
            ) : (
                <div
                    data-slot="file-field-file"
                    className={cn(
                        'flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-3 shadow-2xs',
                        invalid && 'border-danger-line',
                    )}
                >
                    <span
                        aria-hidden="true"
                        className="grid size-9 shrink-0 place-items-center rounded-lg bg-canvas-sunken text-ink-3"
                    >
                        <FileIcon className="size-4" strokeWidth={1.75} />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-body font-medium text-ink">{file?.name}</span>
                        <span className="flex items-center gap-1.5 text-description text-ink-3 tabular-nums">
                            {file ? formatBytes(file.size) : null}
                            <span aria-hidden="true">·</span>
                            {status === 'uploading' ? (
                                <>Uploading{progress == null ? '' : ` ${Math.round(progress)}%`}</>
                            ) : invalid ? (
                                'Not uploaded'
                            ) : (
                                'Uploaded'
                            )}
                        </span>
                        {status === 'uploading' ? (
                            <Progress
                                size="sm"
                                className="mt-1.5"
                                value={progress ?? null}
                                aria-label={`Uploading ${file?.name ?? 'file'}`}
                            />
                        ) : null}
                    </div>
                    {onRemove ? (
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            id={id}
                            disabled={disabled}
                            aria-describedby={describedByIds}
                            aria-label={
                                status === 'uploading'
                                    ? `Cancel uploading ${file?.name ?? 'file'}`
                                    : `Remove ${file?.name ?? 'file'}`
                            }
                            onClick={onRemove}
                        >
                            <XIcon strokeWidth={1.75} />
                        </Button>
                    ) : null}
                </div>
            )}
            {error ? (
                <p id={errorId} role="alert" className="text-description text-danger-ink">
                    {error}
                </p>
            ) : null}
        </div>
    );
}

export { FileField, formatBytes };
export type { FileFieldFile, FileFieldProps };
