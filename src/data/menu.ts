export type MenuCategory = 'acai' | 'lanches'
export type MenuGroup = 'A�a�' | 'Lanches' | 'Cachorro-Quente'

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
  creams: ['Creme de leitinho', 'Creme de morango', 'Creme de avel�'],
  complements: [
    'Granola',
    'Pa�oca',
    'Leite em p�',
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
  { id: 'coracao', name: 'Cora��o', price: 8 },
  { id: 'bacon', name: 'Bacon', price: 8 },
  { id: 'cebola', name: 'Cebola', price: 3 },
] as const

const commonSnackIngredients = 'queijo, ovo, presunto, salada, maionese caseira, milho, ervilha, batata palha, ketchup e mostarda.'

export const menuProducts: MenuProduct[] = [
  {
    id: 'acai-300ml', category: 'acai', group: 'A�a�', name: 'Copo 300 ml', price: 17,
    description: 'A�a� cremoso montado no capricho com direito a 3 complementos gr�tis � sua escolha.',
    image: '/images/products/acai-300ml.jpg',
  },
  {
    id: 'acai-400ml', category: 'acai', group: 'A�a�', name: 'Copo 400 ml', price: 19,
    description: 'Tamanho ideal para matar a vontade, com direito a 3 complementos gr�tis � sua escolha.',
    image: '/images/products/acai-400ml.jpg',
  },
  {
    id: 'acai-500ml', category: 'acai', group: 'A�a�', name: 'Copo 500 ml', price: 22,
    description: 'O mais pedido! Muito a�a� em camadas com 3 complementos gr�tis � sua escolha.',
    image: '/images/products/acai-500ml.jpg',
  },
  {
    id: 'acai-700ml', category: 'acai', group: 'A�a�', name: 'Copo 700 ml', price: 26,
    description: 'Cop�o bem servido para quem ama a�a� de verdade, com 3 complementos gr�tis.',
    image: '/images/products/acai-700ml.jpg',
  },
  {
    id: 'x-salada', category: 'lanches', group: 'Lanches', name: 'X-Salada', price: 25,
    description: `P�o, carne, ${commonSnackIngredients}`,
    image: '/images/products/x-salada.jpg',
  },
  {
    id: 'x-calabresa', category: 'lanches', group: 'Lanches', name: 'X-Calabresa', price: 26,
    description: `P�o, calabresa, ${commonSnackIngredients}`,
    image: '/images/products/x-calabresa.jpg',
  },
  {
    id: 'x-frango', category: 'lanches', group: 'Lanches', name: 'X-Frango', price: 26,
    description: `P�o, frango, ${commonSnackIngredients}`,
    image: '/images/products/x-frango.jpg',
  },
  {
    id: 'x-fricasse', category: 'lanches', group: 'Lanches', name: 'X-Fricass�', price: 27,
    description: `P�o, fricass�, ${commonSnackIngredients}`,
    image: '/images/products/x-fricasse.jpg',
  },
  {
    id: 'x-coracao', category: 'lanches', group: 'Lanches', name: 'X-Cora��o', price: 30,
    description: `P�o, cora��o, ${commonSnackIngredients}`,
    image: '/images/products/x-coracao.jpg',
  },
  {
    id: 'x-bacon', category: 'lanches', group: 'Lanches', name: 'X-Bacon', price: 30,
    description: `P�o, bacon, ${commonSnackIngredients}`,
    image: '/images/products/x-bacon.jpg',
  },
  {
    id: 'x-tudo', category: 'lanches', group: 'Lanches', name: 'X-Tudo', price: 43,
    description: `P�o, bacon, carne, calabresa, cora��o, frango, ${commonSnackIngredients}`,
    image: '/images/products/x-tudo.jpg',
  },
  {
    id: 'cachorro-quente-1-salsicha', category: 'lanches', group: 'Cachorro-Quente', name: 'Cachorro-Quente (1 Salsicha)', price: 18,
    description: `P�o, salsicha, ${commonSnackIngredients}`,
    image: '/images/products/cachorro-quente-1-salsicha.jpg',
  },
  {
    id: 'cachorro-quente-2-salsichas', category: 'lanches', group: 'Cachorro-Quente', name: 'Cachorro-Quente (2 Salsichas)', price: 20,
    description: `P�o, 2 salsichas, ${commonSnackIngredients}`,
    image: '/images/products/cachorro-quente-2-salsichas.jpg',
  },
]



