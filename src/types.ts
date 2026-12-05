export interface Hero {
    id: number;
    name: string;
    price: number;
    image: string;
}

export interface OrderItem extends Hero {
    count: number;
}
