export type MenuCategory = 'acai' | 'lanches'
export type MenuGroup = 'Açaí' | 'Lanches' | 'Cachorro-Quente'

export type MenuProduct = {
  id: string
  category: MenuCategory
  group: MenuGroup
  name: string
  description: string
  price: number
  image: string
}

export const acaiOptions = {
  freeChoices: 3,
  extraPrice: 3,
  fruits: ['Banana', 'Morango'],
  creams: ['Creme de leitinho', 'Creme de morango', 'Creme de avelã'],
  complements: [
    'Granola',
    'Paçoca',
    'Leite em pó',
    'Chocolate preto',
    'Chocolate branco',
    'Ovomaltine',
    'Sticadinho',
    'Gotas de chocolate',
    "M&M's",
    'Leite condensado',
  ],
} as const

export const snackExtras = [
  { id: 'bife', name: 'Bife', price: 7.5 },
  { id: 'ovo', name: 'Ovo', price: 2 },
  { id: 'calabresa', name: 'Calabresa', price: 7 },
  { id: 'frango', name: 'Frango', price: 6 },
  { id: 'coracao', name: 'Coração', price: 8 },
  { id: 'bacon', name: 'Bacon', price: 8 },
  { id: 'cebola', name: 'Cebola', price: 3 },
] as const

const commonSnackIngredients = 'queijo, ovo, presunto, salada, maionese caseira, milho, ervilha, batata palha, ketchup e mostarda.'

export const menuProducts: MenuProduct[] = [
  {
    id: 'acai-300ml', category: 'acai', group: 'Açaí', name: 'Copo 300 ml', price: 17,
    description: 'Açaí cremoso montado no capricho com direito a 3 complementos grátis à sua escolha.',
    image: '',
  },
  {
    id: 'acai-400ml', category: 'acai', group: 'Açaí', name: 'Copo 400 ml', price: 19,
    description: 'Tamanho ideal para matar a vontade, com direito a 3 complementos grátis à sua escolha.',
    image: '',
  },
  {
    id: 'acai-500ml', category: 'acai', group: 'Açaí', name: 'Copo 500 ml', price: 22,
    description: 'O mais pedido! Muito açaí em camadas com 3 complementos grátis à sua escolha.',
    image: '',
  },
  {
    id: 'acai-700ml', category: 'acai', group: 'Açaí', name: 'Copo 700 ml', price: 26,
    description: 'Copão bem servido para quem ama açaí de verdade, com 3 complementos grátis.',
    image: '',
  },
  {
    id: 'x-salada', category: 'lanches', group: 'Lanches', name: 'X-Salada', price: 25,
    description: `Pão, carne, ${commonSnackIngredients}`,
    image: '',
  },
  {
    id: 'x-calabresa', category: 'lanches', group: 'Lanches', name: 'X-Calabresa', price: 26,
    description: `Pão, calabresa, ${commonSnackIngredients}`,
    image: '',
  },
  {
    id: 'x-frango', category: 'lanches', group: 'Lanches', name: 'X-Frango', price: 26,
    description: `Pão, frango, ${commonSnackIngredients}`,
    image: '',
  },
  {
    id: 'x-fricasse', category: 'lanches', group: 'Lanches', name: 'X-Fricassê', price: 27,
    description: `Pão, fricassê, ${commonSnackIngredients}`,
    image: '',
  },
  {
    id: 'x-coracao', category: 'lanches', group: 'Lanches', name: 'X-Coração', price: 30,
    description: `Pão, coração, ${commonSnackIngredients}`,
    image: '',
  },
  {
    id: 'x-bacon', category: 'lanches', group: 'Lanches', name: 'X-Bacon', price: 30,
    description: `Pão, bacon, ${commonSnackIngredients}`,
    image: '',
  },
  {
    id: 'x-tudo', category: 'lanches', group: 'Lanches', name: 'X-Tudo', price: 43,
    description: `Pão, bacon, carne, calabresa, coração, frango, ${commonSnackIngredients}`,
    image: '',
  },
  {
    id: 'cachorro-quente-1-salsicha', category: 'lanches', group: 'Cachorro-Quente', name: 'Cachorro-Quente (1 Salsicha)', price: 18,
    description: `Pão, salsicha, ${commonSnackIngredients}`,
    image: '',
  },
  {
    id: 'cachorro-quente-2-salsichas', category: 'lanches', group: 'Cachorro-Quente', name: 'Cachorro-Quente (2 Salsichas)', price: 20,
    description: `Pão, 2 salsichas, ${commonSnackIngredients}`,
    image: '',
  },
]


