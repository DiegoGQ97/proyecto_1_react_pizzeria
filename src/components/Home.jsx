import Header from "./Header";
import CardPizza from "./CardPizza";

const Home = () => {
  return (
    <div className="bg-light min-vh-100">
      <Header />
      <div className="container py-4">
        <div className="d-flex flex-wrap justify-content-center gap-3">
          <CardPizza
            name="Napolitana"
            price={5950}
            ingredients={["mozzarella", "tomates", "jamón", "orégano"]}
            img="https://easyways.cl/storage/20210208143331pizza-napolitana.jpg"
          />
          <CardPizza
            name="Española"
            price={6950}
            ingredients={["mozzarella", "gorgonzola", "parmesano", "provolone"]}
            img="https://chefeel.com/chefgeneralfiles/2022/01/pizza-4quesos-scaled.jpg"
          />
          <CardPizza
            name="Pepperoni"
            price={6950}
            ingredients={["mozzarella", "pepperoni", "orégano"]}
            img="https://www.sortirambnens.com/wp-content/uploads/2019/02/pizza-de-peperoni.jpg"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
