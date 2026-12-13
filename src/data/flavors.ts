export type Flavor = { id: string; name: string; accent: string; wash: string; note: string; fruitClass: string };
export const flavors: Flavor[] = [
  { id: "three-jewels", name: "Three Jewels", accent: "#f26b36", wash: "#f8d7a7", note: "The signature pack in this campaign.", fruitClass: "fruit-trio" },
  { id: "orange", name: "Orange", accent: "#ee762e", wash: "#f8d6a0", note: "A bright citrus chapter.", fruitClass: "fruit-orange" },
  { id: "apple", name: "Apple", accent: "#5c8d42", wash: "#d8e6b9", note: "A crisp green colour world.", fruitClass: "fruit-apple" },
  { id: "mango", name: "Mango", accent: "#eaa52d", wash: "#f7e4a6", note: "A sun-warmed golden mood.", fruitClass: "fruit-mango" },
  { id: "carrot-orange", name: "Carrot & Orange", accent: "#e66d2b", wash: "#f6d2a1", note: "A bold orange-on-orange scene.", fruitClass: "fruit-carrot" },
  { id: "cocktail", name: "Cocktail", accent: "#e84b37", wash: "#f7c4a0", note: "A colourful mixed-fruit mood.", fruitClass: "fruit-cocktail" },
  { id: "pineapple", name: "Pineapple", accent: "#d3a62d", wash: "#f2e7a4", note: "A sunny tropical palette.", fruitClass: "fruit-pineapple" },
  { id: "guava", name: "Guava", accent: "#d96d67", wash: "#f4d0bd", note: "A soft coral colour world.", fruitClass: "fruit-guava" },
  { id: "tomato", name: "Tomato", accent: "#c94c3e", wash: "#efc2a9", note: "A deep red visual direction.", fruitClass: "fruit-tomato" }
];