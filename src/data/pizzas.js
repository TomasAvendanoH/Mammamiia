export const pizzas = [
  {
    id: 1,
    name: "Napolitana",
    price: 5950,
    ingredients: ["mozzarella", "tomates", "jamón", "orégano"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1239077_640_cl.jpg?alt=media"
  },
  {
    id: 2,
    name: "Española",
    price: 6950,
    ingredients: ["mozzarella", "gorgonzola", "parmesano", "provolone"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fcheese-164872_640_com.jpg?alt=media"
  },
  {
    id: 3,
    name: "Pepperoni",
    price: 6950,
    ingredients: ["mozzarella", "pepperoni", "orégano"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1239077_640_com.jpg?alt=media"
  },
  {
    id: 4,
    name: "Hawaiana",
    price: 6450,
    ingredients: ["mozzarella", "jamón", "piña", "orégano"],
    img: "https://images.unsplash.com/photo-1601924582975-7f2b1e3aa1a2"
  },
  {
    id: 5,
    name: "Cuatro Quesos",
    price: 7450,
    ingredients: ["mozzarella", "gorgonzola", "parmesano", "provolone"],
    img: "https://images.unsplash.com/photo-1542281286-9e0a16bb7366"
  },
  {
    id: 6,
    name: "Vegetariana",
    price: 6250,
    ingredients: ["mozzarella", "pimientos", "cebolla", "aceitunas"],
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
  }
]

// pizzaCart simula un carrito pre-cargado para el Hito 3
export const pizzaCart = [
  { id: 1, name: "Napolitana", price: 5950, qty: 2, img: pizzas[0].img },
  { id: 3, name: "Pepperoni", price: 6950, qty: 1, img: pizzas[2].img }
]
