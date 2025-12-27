import styles from './fancyTitle.module.css'

export default function FancyTitle({
  title,
}: {
  title: string
}) {
  return (
    <div className={styles.container}>
      <h1 data-title={title} tabIndex={0}>{title}</h1>
      <div tabIndex={0} />
      <div tabIndex={0} />
      <div tabIndex={0} />
      <div tabIndex={0} />
      <div tabIndex={0} />
      <div tabIndex={0} />
      <div tabIndex={0} />
      <div tabIndex={0} />
    </div >
  )
}