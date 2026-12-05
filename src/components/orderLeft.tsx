import  type { OrderItem } from "../types.ts";

interface Props {
    item: OrderItem;
    onRemove: (id: number) => void;
}

const OrderLeft = ( { item , onRemove }:Props) => {
    return (
        <div className="left">
            <p>{ item.name }</p>
            <p>x{ item.count }</p>
            <p>{ item.price * item.count } aura</p>
            <button onClick={() => onRemove(item.id)}>Удалить</button>
        </div>
    );
};

export default OrderLeft;