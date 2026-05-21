import { useCountUp } from '../hooks/useCountUp'

// Định dạng số kiểu Việt: dấu "." ngăn cách hàng nghìn, "." cho phần thập phân.
function format(value, decimals) {
  const fixed = value.toFixed(decimals)
  const [intPart, decPart] = fixed.split('.')
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return decPart ? `${grouped}.${decPart}` : grouped
}

export default function CountUp({ to, decimals = 0, prefix = '', suffix = '', className = '' }) {
  const [ref, value] = useCountUp(to, { decimals })
  return (
    <span ref={ref} className={className}>
      {prefix}
      {format(value, decimals)}
      {suffix}
    </span>
  )
}
