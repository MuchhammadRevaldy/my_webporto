// Outline filters: grow the glyph alpha and cut the original out, which
// gives a clean outline even where a variable font's contours overlap
// (a plain stroke would draw those inner seams).
export function OutlineFilters() {
    return (
        <svg aria-hidden width="0" height="0" className="absolute">
            <defs>
                {[['outline-white', 'rgba(255,255,255,0.75)', 1.4], ['outline-moss', '#9db37a', 1.6], ['outline-faint', 'rgba(255,255,255,0.5)', 1.2]].map(([id, color, r]) => (
                    <filter key={id} id={id} x="-5%" y="-5%" width="110%" height="110%">
                        <feMorphology in="SourceAlpha" operator="dilate" radius={r} result="grown" />
                        <feComposite in="grown" in2="SourceAlpha" operator="out" result="ring" />
                        <feFlood floodColor={color} />
                        <feComposite in2="ring" operator="in" />
                    </filter>
                ))}
            </defs>
        </svg>
    );
}

// A fixed, iOS-style wallpaper of slow colour fields for the glass to blur.
export default function Wallpaper() {
    return (
        <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-ink-950">
            <OutlineFilters />
            <div className="absolute -top-[20%] -left-[10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,#3b5bdb_0%,transparent_62%)] opacity-60 blur-3xl animate-drift" />
            <div
                className="absolute top-[25%] -right-[20%] h-[65vmax] w-[65vmax] rounded-full bg-[radial-gradient(circle,#6d8a4e_0%,transparent_62%)] opacity-50 blur-3xl animate-drift"
                style={{ animationDelay: '-9s' }}
            />
            <div
                className="absolute -bottom-[30%] left-[15%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,#c2410c_0%,transparent_62%)] opacity-35 blur-3xl animate-drift"
                style={{ animationDelay: '-17s' }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(5_6_10/0.75)_100%)]" />
        </div>
    );
}
