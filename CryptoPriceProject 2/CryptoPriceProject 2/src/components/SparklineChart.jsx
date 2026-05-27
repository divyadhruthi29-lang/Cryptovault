// src/components/SparklineChart.jsx
// ─────────────────────────────────────────────────────────────
// Tiny SVG sparkline chart — no external library needed.
// Draws a line + gradient area fill from an array of numbers.
// ─────────────────────────────────────────────────────────────

/**
 * SparklineChart Component
 * Demonstrates how to create a simple, custom SVG chart in React without heavy third-party libraries.
 * Props:
 * - data: Array of numbers representing price points over the last 7 days.
 * - isUp: Boolean indicating if the overall trend is positive (green) or negative (red).
 * - width & height: Default dimensions for the SVG.
 */
export default function SparklineChart({ data = [], isUp = true, width = 88, height = 36 }) {
  // If we don't have enough data points to draw a line, return nothing.
  if (!data || data.length < 2) return null

  // Find the minimum and maximum values in the data array to scale the chart properly.
  // The spread operator (...) passes all array elements as individual arguments to Math.min/max.
  const min = Math.min(...data)
  const max = Math.max(...data)
  
  // Calculate the difference between highest and lowest points.
  // We use `|| 1` to prevent division by zero in case all data points are exactly the same.
  const range = max - min || 1

  /**
   * Data Mapping
   * We need to convert our raw price numbers into X and Y coordinates on the SVG canvas.
   * X goes from 0 to `width` (left to right).
   * Y goes from `height` to 0 (SVG coordinates start with 0 at the TOP, so we invert it).
   */
  const points = data.map((v, i) => ({
    x: (i / (data.length - 1)) * width,
    y: height - ((v - min) / range) * height,
  }))

  // Build the `points` attribute string required by the SVG <polyline> element.
  // Example format: "0,36 10,20 20,10"
  const linePoints = points.map((p) => `${p.x},${p.y}`).join(' ')

  // Build a polygon for the filled area under the line.
  // We start at the bottom-left, draw the line, and then close it at the bottom-right.
  const areaPoints =
    `${points[0].x},${height} ` +
    linePoints +
    ` ${points[points.length - 1].x},${height}`

  // Choose colors based on the trend (green for up, red for down)
  const color = isUp ? '#00D4AA' : '#FF4B6E'
  
  // Generate a unique ID for the SVG gradient so multiple charts don't conflict with each other
  const gradientId = `spark-${Math.random().toString(36).slice(2, 7)}`

  return (
    // The `<svg>` element acts as the canvas.
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      {/* <defs> is used to define reusable SVG elements, like gradients. */}
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Area fill (Polygon) */}
      <polygon
        points={areaPoints}
        fill={`url(#${gradientId})`} // Reference the gradient defined above
      />

      {/* Line (Polyline) */}
      <polyline
        points={linePoints}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round" // Makes the ends of the line rounded
        strokeLinejoin="round" // Makes the corners where line segments meet rounded
      />
    </svg>
  )
}
