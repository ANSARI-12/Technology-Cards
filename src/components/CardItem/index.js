import './index.css'

const CardDetail = props => {
  const {CardDetailItem} = props
  const {id, title, description, imgUrl, className} = CardDetailItem
  return (
    <li className={className} key={id}>
      <h1 className="heading">{title}</h1>
      <p className="paragraph">{description}</p>
      <div className="img-container">
        <img className="img" src={imgUrl} alt={title} />
      </div>
    </li>
  )
}
export default CardDetail
