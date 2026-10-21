import styles from '../ButtonLink/ButtonLink.module.css'

export function Button({ children, variant = 'primary', type = 'button', ...props }) {
  return <button {...props} type={type} className={`${styles.button} ${variant === 'secondary' ? styles.secondary : styles.primary}`}>{children}</button>
}
