
function DonutChart({ percentage }) {
  const radius = 40
  const circumference = 2 * Math.PI * radius

  const progress = (percentage / 100) * circumference

  return (
    <svg viewBox="0 0 100 100" width="120" height="120">
      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke="#E5E7EB"
        strokeWidth="10"
      />

      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke="#16A34A"
        strokeWidth="10"
        strokeDasharray={`${progress} ${circumference}`}
        transform="rotate(-90 50 50)"
        strokeLinecap="round"
      />

      <text
        x="50"
        y="55"
        textAnchor="middle"
        fontSize="18"
        fontWeight="bold"
        fill="currentColor"
      >
        {percentage}%
      </text>
    </svg>
  )
}

export default DonutChart
