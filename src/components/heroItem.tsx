import type { Hero } from "../types.ts";

interface Props {
    hero: Hero;
    onAdds: (id:number) => void;
}

const HeroItem = ({  hero, onAdds}:Props) => {
    const {name, image, id , price} = hero;

    return (
        <>
            <button onClick={() => onAdds(id)}>
                <img src={image} alt={'image'} />
                <p>{ name } </p>
                <p>{ price }  сом </p>
            </button>
        </>
    );
};

export default HeroItem;