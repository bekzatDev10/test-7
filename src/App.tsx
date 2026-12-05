import "./App.css";
import { hero } from "./data";
import HeroItem from "./components/heroItem";
import {useState} from "react";
import type {OrderItem} from "./types.ts";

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
          setOrder(prev => [...prev, { ...newhero,count: 1}]);
      }
  }

    }
    return (
        <>
                <p>{JSON.stringify(order)}</p>
            {hero.map((h) => (
                <HeroItem key={h.id} hero={h} onAdds={addHero} />
            ))}
        </>
    );
};

export default App;