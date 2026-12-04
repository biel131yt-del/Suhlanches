export type CustomerReview = {
  id: number
  name: string
  rating: number
  order: string
  comment: string
}

export const customerReviews: CustomerReview[] = [
  { id: 1, name: 'Mariana S.', rating: 5, order: 'Copo 500 ml', comment: 'A�a� muito cremoso e bem montado. Os complementos vieram no capricho!' },
  { id: 2, name: 'Rafael M.', rating: 5, order: 'X-Tudo', comment: 'Lanche enorme, saboroso e chegou bem quentinho. Vale muito a pena.' },
  { id: 3, name: 'Camila R.', rating: 5, order: 'X-Fricass�', comment: 'O fricass� � maravilhoso e a maionese caseira faz toda a diferen�a.' },
  { id: 4, name: 'Jo�o P.', rating: 5, order: 'Copo 700 ml', comment: 'Muito bem servido e com bastante a�a� entre as camadas. Recomendo!' },
  { id: 5, name: 'Bianca L.', rating: 5, order: 'X-Bacon', comment: 'Bacon caprichado, ingredientes frescos e atendimento muito atencioso.' },
  { id: 6, name: 'Lucas F.', rating: 5, order: 'Copo 400 ml', comment: 'Gostei de poder escolher os complementos. Tudo chegou certinho e gelado.' },
]

