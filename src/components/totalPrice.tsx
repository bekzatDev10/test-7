import type {OrderItem} from "../types.ts";

interface Props {
    order: OrderItem[];
}

const TotalPrice = ({ order }: Props) => {
    const total = order.reduce((sum, item) => sum + item.count * item.price, 0);
    return <p className={"total"}>Total price:{ total } aura</p>;
};

export default TotalPrice;