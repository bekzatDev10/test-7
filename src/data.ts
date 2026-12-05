import tigress from "./assets/tigres.png";
import masterShifu from "./assets/mister_shifu.png";
import dragonWarrior from "./assets/voinDrakona.png";
import masterOogway from "./assets/Master_Oogway.png";
import goat from "./assets/goat.png";
import monkey from "./assets/monkey.png";
import type { Hero } from "./types";

export const hero: Hero[] = [
    {
        id:1,
        name:"Po",
        price:200,image:dragonWarrior },
    {
        id:2,
        name:"Tigress",
        price:80,image:tigress },
    {
        id:3,
        name:"Monkey",
        price:110,image:monkey },
    {
        id:4,
        name:"Master Shifu",
        price:1000,image:masterShifu },
    {
        id:5,
        name:"Master Oogway",
        price:10000,image:masterOogway },
    {
        id:6,
        name:"Goat",
        price:500,
        image:goat},
];