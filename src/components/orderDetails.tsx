import type { OrderItem } from "../types.ts";
import OrderLeft from "./orderLeft.tsx";

interface Props {
    order: OrderItem[];
    onRemove: (id: number) => void;
}

const OrderDetails = ({ order, onRemove }: Props) => {
    return (
        <div>
            <h1>Details Hero</h1>
            {order.length === 0 ?

                (<p> Добавьте героя!</p>)
                :

                (order.map(item => (
                    <OrderLeft
                        key={ item.id }
                        item={ item }
                        onRemove={ onRemove } />
                ))
            )}
        </div>
    );
};

export default OrderDetails;