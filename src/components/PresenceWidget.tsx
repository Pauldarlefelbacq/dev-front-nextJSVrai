'use client'

import { usePresence } from "@/lib/hooks/use-presence"

export function PresenceWidget({ dropId }: { dropId: number }){
    const viewers = usePresence(dropId);
    return (
        <aside
            aria-label="Personnes qui consultent ce drop"
            className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2 text-card-foreground shadow-sm"
        >
            <div className="flex -space-x-2">
                {viewers.slice(0, 4).map((viewer) => (
                    <span
                        key={viewer.id}
                        title={viewer.displayName}
                        className="group relative flex h-9 w-9 items-center justify-center overflow-visible rounded-full border-2 border-background bg-secondary text-sm font-semibold text-secondary-foreground"
                    >
                        {viewer.avatarUrl ? (
                            <img
                                src={viewer.avatarUrl}
                                alt=""
                                className="h-full w-full object-cover rounded-full"
                            />
                        ) : (
                            viewer.displayName.trim().charAt(0).toUpperCase() || "?"
                        )}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background opacity-0 shadow transition-opacity group-hover:opacity-100"
                        >
                            {viewer.displayName}
                        </span>
                    </span>
                ))}
                {viewers.length > 4 && (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-accent text-xs font-medium text-accent-foreground">
                        +{viewers.length - 4}
                    </span>
                )}
            </div>
            <div className="min-w-0">
                <p className="mb-0 text-sm font-semibold">Présents sur ce drop</p>
                <p className="mb-0 truncate text-xs text-muted-foreground">
                    {viewers.length > 0
                        ? viewers.map((viewer) => viewer.displayName).join(", ")
                        : "Aucun visiteur pour le moment"}
                </p>
            </div>
        </aside>
    )
}