export default function GlobalLoader() {
    return (
        <div
            role="status"
            aria-live="polite"
            aria-label="Loading page contents"
            className="relative flex min-h-screen flex-1 items-center justify-center bg-warm-white"
        >
            <div className="flex flex-col items-center gap-3">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-warm-stone border-t-accent" />
                <p className="animate-pulse font-plex text-label-sm font-semibold uppercase text-warm-muted">Loading...</p>
            </div>
        </div>
    )
}
