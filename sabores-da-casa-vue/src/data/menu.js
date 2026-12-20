export const menuSections = [
  {
    title: 'Para começar',
    note: 'Pequenos começos, grandes sabores.',
    items: [
      { name: 'Creme de Camarão', description: 'Aveludado, aromático e finalizado com ervas frescas.', price: '6,10 €' },
      { name: 'Creme de Cogumelos Trufados', description: 'Cogumelos selecionados e um delicado toque de trufa.', price: '5,10 €' },
      { name: 'Amêijoas à Bolhão Pato', description: 'Alho, coentros e azeite — um clássico português.', price: '12,80 €' },
      { name: 'Salada de Polvo', description: 'Polvo tenro, tempero cítrico e coentros.', price: '8,50 €' }
    ]
  },
  {
    title: 'Pratos principais',
    note: 'Da nossa cozinha, com tempo e cuidado.',
    items: [
      { name: 'Lombo de Salmão Grelhado', description: 'Crosta gremolata, quinotto de lima e legumes salteados.', price: '14,80 €' },
      { name: 'Tornedó de Novilho', description: 'Novilho tenro acompanhado de legumes salteados.', price: '16,00 €' },
      { name: 'Ravioli de Cabra', description: 'Queijo de cabra, cebola caramelizada e molho de tomate.', price: '14,50 €' }
    ]
  },
  {
    title: 'Para terminar',
    note: 'Porque há sempre espaço para sobremesa.',
    items: [
      { name: 'Brownie de Chocolate', description: 'Chocolate intenso e textura húmida.', price: '6,80 €' },
      { name: 'Cheesecake de Coco', description: 'Cremoso, delicado e com notas tropicais.', price: '6,80 €' },
      { name: 'Tarte de Lima', description: 'Fresca, cítrica e equilibrada.', price: '6,40 €' }
    ]
  }
]

export const groupMenus = [
  {
    name: 'Menu Essencial',
    price: '30 €',
    people: 'por pessoa',
    courses: [
      { title: 'Entrada', choices: ['Creme de Camarão'] },
      { title: 'Prato principal', choices: ['Lombo de Salmão Grelhado', 'ou Tornedó de Novilho'] },
      { title: 'Sobremesa', choices: ['Brownie de Chocolate', 'ou Cheesecake de coco'] }
    ]
  },
  {
    name: 'Menu da Casa',
    price: '32 €',
    people: 'por pessoa',
    courses: [
      { title: 'Entrada', choices: ['Creme de Cogumelos Trufados'] },
      { title: 'Prato principal', choices: ['Ravioli de Cabra', 'ou Tornedó de Novilho'] },
      { title: 'Sobremesa', choices: ['Tarte de Lima', 'ou Cheesecake de coco'] }
    ]
  }
]

export const specialties = [
  {
    name: 'Tornedó de Novilho',
    detail: 'Um clássico da casa, preparado no ponto e servido com legumes da estação.',
    image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?auto=format&fit=crop&w=1200&q=85'
  },
  {
    name: 'Salmão Grelhado',
    detail: 'Leve, fresco e equilibrado, com notas cítricas e ervas aromáticas.',
    image: 'https://images.unsplash.com/photo-1784571246476-ae530d147e2e?auto=format&fit=crop&w=1200&q=85'
  },
  {
    name: 'Brownie de Chocolate',
    detail: 'O final perfeito para uma refeição sem pressa.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=85'
  }
]
