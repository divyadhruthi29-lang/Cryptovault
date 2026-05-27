// src/components/TableSkeleton.jsx
// ─────────────────────────────────────────────────────────────
// Loading skeleton rows shown while data is being "fetched".
// Uses the .skeleton CSS utility class for the shimmer effect.
// ─────────────────────────────────────────────────────────────

/**
 * SkeletonRow Component
 * This represents a fake, empty row that we display while waiting for real data to load.
 * It uses a CSS animation (defined in index.css as `.skeleton`) to create a shimmering effect,
 * which is a modern UX pattern for loading states (better than a simple spinning wheel).
 */
function SkeletonRow() {
  return (
    <tr className="border-b border-white/[0.04]">
      {/* Rank placeholder */}
      <td className="px-4 py-4">
        {/* We use empty divs with fixed widths/heights and the skeleton class */}
        <div className="skeleton h-3 w-5" />
      </td>
      {/* Coin (logo + name) placeholder */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="skeleton w-9 h-9 rounded-full" />
          <div className="space-y-2">
            <div className="skeleton h-3 w-20" />
            <div className="skeleton h-2.5 w-10" />
          </div>
        </div>
      </td>
      {/* Price placeholder */}
      <td className="px-4 py-4">
        <div className="skeleton h-3 w-24 ml-auto" />
      </td>
      {/* 24h change placeholder */}
      <td className="px-4 py-4">
        <div className="skeleton h-5 w-16 rounded-md ml-auto" />
      </td>
      {/* Market Cap placeholder (hidden on mobile) */}
      <td className="px-4 py-4 hidden md:table-cell">
        <div className="skeleton h-3 w-20 ml-auto" />
      </td>
      {/* Volume placeholder */}
      <td className="px-4 py-4 hidden lg:table-cell">
        <div className="skeleton h-3 w-16 ml-auto" />
      </td>
      {/* Sparkline placeholder */}
      <td className="px-4 py-4 hidden xl:table-cell">
        <div className="skeleton h-9 w-24 ml-auto" />
      </td>
    </tr>
  )
}

/**
 * TableSkeleton Component
 * Generates multiple skeleton rows.
 * By default, it generates 8 rows unless a different number is passed via the `rows` prop.
 */
export default function TableSkeleton({ rows = 8 }) {
  return (
    // React Fragment to group the generated rows without a wrapping container
    <>
      {/* 
        Array.from() creates a new, shallow-copied Array instance.
        Here we use it to create an array of a specific length (e.g., 8).
        Then we `.map()` over it to render 8 `<SkeletonRow />` components.
        The `_` is a convention for "I don't need this variable" (the current item).
        The `i` is the index, which we use as the `key`.
      */}
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </>
  )
}
