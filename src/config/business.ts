export const businessConfig = {
  name: 'Lanches da Su',
  shortName: 'Lanches da Su',
  description: 'A�a� montado no capricho, lanches artesanais e cachorros-quentes feitos na hora.',
  address: {
    street: 'R. Manoel Gon�alves Dias, 504',
    district: 'Po�o 5',
    city: 'Buti�',
    state: 'RS',
    postalCode: '96750-000',
  },
  openingHours: 'Todos os dias, das 18h �s 23h',
  phoneDisplay: '',
}

export const fullAddress = [
  businessConfig.address.street,
  businessConfig.address.district,
  `${businessConfig.address.city} - ${businessConfig.address.state}`,
  businessConfig.address.postalCode,
].join(', ')

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`
export const mapsRouteUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`

