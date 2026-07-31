import { AMAZON_PARTNER_TAG } from "../config";

export type AffiliateProduct = {
  id: string;
  title: string;
  description: string;
  category: string;
  asin: string;
  affiliateUrl: string;
  affiliateStatus: "active" | "placeholder";
  image: string;
  imageAlt: string;
  buttonText: string;
  verifiedAt: string;
};

const amazonUrl = (asin: string) => `https://www.amazon.de/dp/${asin}?tag=${AMAZON_PARTNER_TAG}`;

export const strawberryMintToolProducts: AffiliateProduct[] = [
  {
    id: "amazon-basics-cocktailshaker-set",
    title: "Amazon Basics Barbesteck Set, 710-ml-Shaker, Sieb, Jigger und Muddler, 5er-Pack, Edelstahl",
    description: "Der Edelstahlshaker kühlt Erdbeeren, Limette und Mineralwasser schnell herunter und vermischt die Zutaten gleichmäßig.",
    category: "Cocktailshaker",
    asin: "B09KH8KF7B",
    affiliateUrl: amazonUrl("B09KH8KF7B"),
    affiliateStatus: "active",
    image: "/images/products/erdbeer-minze/cocktailshaker.webp",
    imageAlt: "Markenfreier Edelstahl-Cocktailshaker mit Erdbeere und Minze auf hellem Studiohintergrund",
    buttonText: "Bei Amazon ansehen",
    verifiedAt: "2026-07-31",
  },
  {
    id: "tala-jigger",
    title: "Tala Jigger 25 ml 50 ml Edelstahl Doppel Shotmaß Barmaß Cocktail Messbecher für Cocktails Mixgetränke und Spirituosen Spülmaschinengeeignet Silber",
    description: "Mit dem Doppelmaß lassen sich Limettensaft und weitere flüssige Varianten sauber und reproduzierbar dosieren.",
    category: "Jigger / Messbecher",
    asin: "B0034ZAML0",
    affiliateUrl: amazonUrl("B0034ZAML0"),
    affiliateStatus: "active",
    image: "/images/products/erdbeer-minze/jigger.webp",
    imageAlt: "Markenfreier Edelstahl-Jigger mit Limette und Minze auf hellem Studiohintergrund",
    buttonText: "Bei Amazon ansehen",
    verifiedAt: "2026-07-31",
  },
  {
    id: "etens-barsieb",
    title: "Etens Barsieb [Mit herausnehmbarer Spirale] - Cocktail Sieb für Boston Shaker & Mixing Glas - Barsieb für Cocktails aus Edelstahl (Spülmaschinenfest)",
    description: "Das Barsieb hält grobe Fruchtstücke und überschüssiges Eis beim Abgießen zurück, wenn der Mocktail besonders fein serviert werden soll.",
    category: "Barsieb",
    asin: "B0C5W1WTGW",
    affiliateUrl: amazonUrl("B0C5W1WTGW"),
    affiliateStatus: "active",
    image: "/images/products/erdbeer-minze/barsieb.webp",
    imageAlt: "Markenfreies Edelstahl-Barsieb mit Erdbeere und Minze auf hellem Studiohintergrund",
    buttonText: "Bei Amazon ansehen",
    verifiedAt: "2026-07-31",
  },
  {
    id: "westmark-cocktailstoessel",
    title: "Westmark Caipirinha-Stößel, Monopol Edition, Länge: 21 cm, Rostfreier Edelstahl/Kunststoff, Sol, Silber/Schwarz, 62793360",
    description: "Der Stößel zerdrückt Erdbeeren und Limette kontrolliert, damit Saft und Aroma direkt im Glas freigesetzt werden.",
    category: "Cocktailstößel",
    asin: "B0071JWL7I",
    affiliateUrl: amazonUrl("B0071JWL7I"),
    affiliateStatus: "active",
    image: "/images/products/erdbeer-minze/cocktailstoessel.webp",
    imageAlt: "Markenfreier Cocktailstößel mit Limette, Erdbeere und Minze auf hellem Studiohintergrund",
    buttonText: "Bei Amazon ansehen",
    verifiedAt: "2026-07-31",
  },
];
