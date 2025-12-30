// src/components/ImageCard.js
function ImageCard(props) {
  return (
    <div className="card">
      <img src={props.url} alt={props.title} />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </div>
  );
}

export default ImageCard;
