import { images } from "./images";

export const restaurant = {
  name: "Splendido",
  group: "Big Mamma",
  city: "Marseille",
  address: "16-18 Rue de la Republique, 13001 Marseille",
  neighborhood: "1er arrondissement, proche du Vieux-Port",
  chef: "Simone Vallefuoco",
  claim: "Une trattoria comme un spectacle.",
  description:
    "Trattoria italienne flamboyante, festive et familiale au coeur de Marseille, entre lustres de Murano, velours rouge et grandes tablees.",
};

export const menuItems = [
  {
    title: "Burrata al pesto",
    category: "Antipasti",
    description:
      "Burrata de 250g, pesto de basilic et pain carasau croustillant.",
    image: images.burrata,
  },
  {
    title: "Torre di prodotti",
    category: "A partager",
    description:
      "Burrata, prosciutto di Parma, bresaola et focaccia pour lancer la table.",
    image: images.table,
  },
  {
    title: "Spaghettoni al ragu bolognese",
    category: "Pasta fresca",
    description:
      "Ragu de boeuf et veau mijote, Parmigiano et pasta bien enrobee.",
    image: images.pasta,
  },
  {
    title: "Pistacchio Disco",
    category: "Pizza",
    description:
      "Ricotta, mozzarella, mortadelle a la pistache, stracciatella fumee.",
    image: images.pizza,
  },
  {
    title: "La Reine de ton coeur",
    category: "Pizza",
    description:
      "Tomate San Marzano, mozzarella, prosciutto cotto et champignons.",
    image: images.pizza,
  },
  {
    title: "Nocciolamisu",
    category: "Dolci",
    description:
      "Tiramisu maison a la noisette du Piemont, gourmand et profond.",
    image: images.dessert,
  },
];

export const experiencePillars = [
  {
    title: "Lumiere doree",
    text: "Lustres, reflets doux et chaleur de salle pour une arrivee theatrale.",
  },
  {
    title: "Velours rouge",
    text: "Une palette bordeaux profonde, presque scenique, jamais criarde.",
  },
  {
    title: "Grandes tablees",
    text: "L'esprit famiglia, les plats qui circulent et les soirees qui durent.",
  },
];

export const faqs = [
  {
    q: "Comment reserver ?",
    a: "Les reservations se font via le systeme officiel Big Mamma / SevenRooms. Cette maquette redirige vers ce lien externe.",
  },
  {
    q: "Les horaires sont-ils definitifs ?",
    a: "Non. Les horaires et disponibilites peuvent evoluer ; il faut verifier les informations sur le site officiel.",
  },
  {
    q: "Peut-on venir sans reservation ?",
    a: "Big Mamma indique qu'une partie des tables peut etre disponible sans reservation selon les services.",
  },
  {
    q: "Le site est-il officiel ?",
    a: "Non. Il s'agit d'une maquette de presentation non officielle.",
  },
];
