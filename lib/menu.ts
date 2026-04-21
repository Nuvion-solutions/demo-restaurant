export interface MenuItem {
  name: string;
  description: string;
  price?: string;
  note?: string;
}

export interface MenuCourse {
  course: string;
  label: string;
  items: MenuItem[];
}

export const tastingMenu: MenuCourse[] = [
  {
    course: "Amuse-Bouche",
    label: "To Begin",
    items: [
      {
        name: "Verdant Bite",
        description:
          "A single, seasonal composition from the kitchen — today's expression of the garden.",
      },
    ],
  },
  {
    course: "First Course",
    label: "I",
    items: [
      {
        name: "Hudson Valley Beet",
        description:
          "Roasted golden and candy-stripe beets, whipped chèvre, crispy quinoa, pistou of spring herbs, edible nasturtium",
        price: "—",
      },
      {
        name: "Oyster & Sea",
        description:
          "Wellfleet oyster, cucumber granita, dill oil, crème fraîche, caviar pearls",
        price: "—",
      },
    ],
  },
  {
    course: "Second Course",
    label: "II",
    items: [
      {
        name: "Mushroom Consommé",
        description:
          "Wild foraged mushroom broth, porcini cloud, shaved black truffle, micro herbs from our garden",
        price: "—",
      },
      {
        name: "Stone Fruit Salad",
        description:
          "White peach, nectarine, shaved fennel, marcona almonds, aged sherry vinaigrette, burrata",
        price: "—",
        note: "Vegetarian",
      },
    ],
  },
  {
    course: "Third Course",
    label: "III",
    items: [
      {
        name: "Hand-Cut Tagliatelle",
        description:
          "Fresh pasta, brown butter, Parmesan fonduta, shaved summer truffle, garden chives",
        price: "—",
        note: "Vegetarian",
      },
      {
        name: "Atlantic Halibut",
        description:
          "Pan-roasted wild halibut, sunchoke purée, caramelized leek, clam nage, crispy capers",
        price: "—",
      },
    ],
  },
  {
    course: "Fourth Course",
    label: "IV",
    items: [
      {
        name: "Dry-Aged Duck Breast",
        description:
          "Hudson Valley duck, black cherry reduction, roasted root vegetables, smoked duck jus, herb oil",
        price: "—",
      },
      {
        name: "Prime Beef Tenderloin",
        description:
          "45-day dry-aged tenderloin, pomme purée, roasted bone marrow, bordelaise, watercress",
        price: "—",
        note: "+$18 supplement",
      },
    ],
  },
  {
    course: "Cheese",
    label: "V",
    items: [
      {
        name: "Artisan Cheese Course",
        description:
          "Three selections from our cheese program, accompanied by honeycomb, fig mostarda, candied walnuts, and house-baked crackers",
        price: "$28 per guest",
        note: "Optional add-on",
      },
    ],
  },
  {
    course: "Pre-Dessert",
    label: "VI",
    items: [
      {
        name: "Palate Cleanser",
        description:
          "Today's seasonal sorbet with a complement of the garden — a moment of pure clarity before the finale.",
      },
    ],
  },
  {
    course: "Dessert",
    label: "VII",
    items: [
      {
        name: "Chocolate & Bergamot",
        description:
          "Valrhona dark chocolate ganache, bergamot curd, honeycomb, cocoa nib tuile, crème anglaise",
        price: "—",
      },
      {
        name: "Stone Fruit Pavlova",
        description:
          "Meringue, whipped Chantilly, roasted stone fruits, elderflower, basil oil",
        price: "—",
        note: "Vegetarian · Gluten-free",
      },
    ],
  },
];

export const tastingMenuPrices = {
  fiveCourse: "$145 per guest",
  sevenCourse: "$195 per guest",
  winePairing: "$95 per guest",
  naturalWinePairing: "$115 per guest",
};

export const winePhilosophy = {
  heading: "The Wine Program",
  body: `Our cellar is an expression of our values: small producers, regenerative farming, minimal intervention. Sommelier Marcus Chen has curated over 400 selections from across France, Italy, the Finger Lakes, and the natural wine movement. Each pairing is chosen to harmonize — never to overshadow — Chef Voss's cuisine.`,
  highlight:
    "We offer a five-course tasting pairing at $95 and a seven-course pairing at $115. For guests who prefer to explore independently, our sommelier is always available for guidance.",
};

export const dietaryNote =
  "Verdant embraces every guest. Our kitchen accommodates vegetarian, vegan, gluten-free, and most allergy-specific needs with the same artistry applied to every course. Please note any requirements when reserving, and our team will ensure Chef Voss's full attention.";
