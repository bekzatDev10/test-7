import "./App.css";
import { hero } from "./data";
import HeroItem from "./components/heroItem";
import {useState} from "react";
import type {OrderItem} from "./types.ts";
import OrderDetails from "./components/orderDetails.tsx";
import TotalPrice from "./components/totalPrice.tsx";

const App = () => {
    const [order, setOrder] = useState<OrderItem[]>([]);
    const addHero = (id:number) => {

  if (order.find(h => h.id === id)) {
      setOrder(prev => prev.map(item => {
          if (item.id === id) {
              return {
                  ...item,
                  count: item.count + 1,
              };
          }
          return item;
      }));
  } else {
      const newhero = hero.find(h => h.id === id);
      if (newhero) {
          setOrder(prev => [...prev, { ...newhero,count: 1 }]);
      }}}

    const onRemove = (id:number) => {
        setOrder(prevState => prevState.filter( item => item.id !== id ));
    }
    return (
        <div className="app">
            <div className="order">
                <OrderDetails order={ order } onRemove={ onRemove } />
                <TotalPrice order={ order } />
            </div>
            <div className="menu">
                <h2>Heroes</h2>
                <div className="list">
                    {hero.map(h => (
                        <HeroItem
                            key={ h.id }
                            hero={ h }
                            onAdds={ addHero } />
                    ))}
                </div>
            </div>
        </div>
    );
};
export default App;