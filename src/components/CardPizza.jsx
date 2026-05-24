const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card shadow-sm" style={{ width: "22rem", margin: "15px" }}>
      <img src={img} className="card-img-top" alt={`Pizza ${name}`} />
      <div className="card-body p-0">
        <h4 className="card-title fw-light px-3 pt-3 pb-2 m-0 text-start">Pizza {name}</h4>
        <hr className="m-0 border-secondary-subtle" />
        
        <div className="text-center py-3">
          <p className="text-secondary small m-0 uppercase-text">INGREDIENTES:</p>
          <p className="card-text text-secondary mt-1 px-3" style={{ fontSize: "0.85rem" }}>
            🍕 {ingredients.join(", ")}
          </p>
        </div>
        <hr className="m-0 border-secondary-subtle" />
        
        <div className="text-center py-3">
          <h4 className="fw-semibold text-dark-emphasis m-0" style={{ fontSize: "1.3rem" }}>
            Precio: ${price.toLocaleString('es-CL')}
          </h4>
        </div>
        
        <div className="d-flex justify-content-around pb-4 pt-1">
          <button className="btn btn-sm btn-outline-dark px-3" style={{ fontSize: "0.85rem" }}>
            Ver Más 👀
          </button>
          <button className="btn btn-sm btn-dark px-3" style={{ fontSize: "0.85rem" }}>
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
