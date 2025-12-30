// src/components/Gallery.js
import ImageCard from "./ImageCard";
import "./Gallery.css";

const imageData = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9vZHxlbnwwfDJ8MHx8fDA%3D",
    title: "Healthy Buddha Bowl",
    description: "Nutritious balanced wholesom"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Zm9vZHxlbnwwfDJ8MHx8fDA%3D",
    title: "Gourmet Avocado Toast",
    description: "Fresh, creamy, vibrant"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Zm9vZHxlbnwwfDJ8MHx8fDA%3D",
    title: "Bread Omelette",
    description: "Simple tasty filling"
  },
    {
    id: 3,
    url: "https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Zm9vZHxlbnwwfDJ8MHx8fDA%3D",
    title: "Salad",
    description: "Healthy fresh colorfull"
  },
    {
    id: 3,
    url: "https://images.unsplash.com/photo-1717588874169-da2ba5ec3ec2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZvb2R8ZW58MHwyfDB8fHww",
    title: "French Fries",
    description: "Crispy salty delicious"
  },
    {
    id: 3,
    url: "https://images.unsplash.com/photo-1632104667384-06f58cb7ad44?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Zm9vZCUyMGluZGlhbnxlbnwwfDJ8MHx8fDA%3D",
    title: "Idly",
    description: "Soft steamed healthy"
  }
];

function Gallery() {
  return (
    <>
      <h2 className="heading">Image Gallery</h2>

      <div className="gallery">
        {imageData.map((image) => (
          <ImageCard
            key={image.id}
            url={image.url}
            title={image.title}
            description={image.description}
          />
        ))}
      </div>
    </>
  );
}

export default Gallery;
