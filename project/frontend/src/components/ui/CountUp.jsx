import { useCountUp } from '../../hooks/useCountUp';

export default function CountUp({ target, format, className = '' }) {
  const { ref, display } = useCountUp(target, { format });
  return <p ref={ref} className={className}>{display}</p>;
}
