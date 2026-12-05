import type { Hero } from "../types.ts";

interface Props {
    hero: Hero;
    onAdds: (id:number) => void;
}
const HeroItem = ({  hero, onAdds}:Props) => {
    const {name, image, id , price} = hero;
    return (
        <button className="hero" onClick={() => onAdds(id)}>
            <img src={image} alt={name} />
            <p>{ name }</p>
            <p>{ price } aura</p>
        </button>
    );
};

export default HeroItem;