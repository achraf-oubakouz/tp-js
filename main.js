import { PRODUCTS } from "./data/products.js";
import { isExpired } from "./utils/date.js";

PRODUCTS.forEach((p) => console.log(p.name)); //Afficher les noms des produits

const expired = PRODUCTS.filter(p => isExpired(p.expiryDate));
console.log("Produits expirés :", expired); //Afficher les produits expirés

const total = PRODUCTS.reduce(
  (somme, p) => somme + p.price * p.quantity,
  0
);
console.log("Valeur totale du stock :", total, "MAD"); //Afficher la valeur totale du stock

const promo = PRODUCTS.filter(p => p.tags.includes("promo"));
console.log("Produits en promo :", promo.map(p => p.name)); //Afficher les produits en promo

const sorted = [...PRODUCTS].sort((a, b) => a.price - b.price);
console.log("Tri par prix croissant :", sorted.map(p => p.name)); //Afficher les produits triés par prix croissant
