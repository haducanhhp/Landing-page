import { useScrollFadeIn } from '../hooks/useScrollFadeIn'

const hidden = {
  up: 'opacity-0 translate-y-8',
  down: 'opacity-0 -translate-y-8',
  left: 'opacity-0 -translate-x-10',
  right: 'opacity-0 translate-x-10',
  zoom: 'opacity-0 scale-90',
}

// Bọc nội dung để reveal mượt khi cuộn tới. delay tính bằng ms.
export default function FadeIn({
  children,
  delay = 0,
  variant = 'up',
  className = '',
  as: Tag = 'div',
}) {
  const [ref, visible] = useScrollFadeIn()

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : hidden[variant]
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
