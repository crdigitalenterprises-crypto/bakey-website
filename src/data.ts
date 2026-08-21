export const BUSINESS = {
  name: "Kim's Kakes",
  tagline: "Custom Home Bakery",
  owner: "Kimberly Suddith",
  ownerShort: "Kim",
  phone: '(951) 757-4310',
  phoneHref: 'tel:+19517574310',
  email: 'kimskakesandmore@gmail.com',
  address: '4005 Flat Top Ct, Weatherford, TX 76087, United States',
  hours: 'Monday – Sunday: 9:00 AM – 9:00 PM (Everyday)',
  logo: '/geode-logo.svg',
  facebook: 'https://www.facebook.com/kimskakesllc',
  facebookLabel: "Kim's Kakes, LLC | Weatherford TX",
  instagram: 'https://www.instagram.com/kimskakes_sandiego',
  instagramLabel: '@kimskakes_sandiego',
  poweredBy: 'https://cr-digital-enterprises.netlify.app',
}

export const HERO_SLIDES = [
  'https://images.pexels.com/photos/17001742/pexels-photo-17001742.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/26774588/pexels-photo-26774588.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/9375417/pexels-photo-9375417.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/29388920/pexels-photo-29388920.jpeg?auto=compress&cs=tinysrgb&w=1600',
]

export type MenuItem = {
  id: string
  name: string
  description: string
  image: string
  basePrice: number
  sizes: { label: string; price: number }[]
  flavors: string[]
}

export const MENU: MenuItem[] = [
  {
    id: 'cupcakes',
    name: 'Signature Cupcakes',
    description: 'Hand-piped buttercream swirls on tender scratch-made cake. A dozen mini works of art, perfect for showers, parties, and dessert tables.',
    image: 'https://images.pexels.com/photos/8874017/pexels-photo-8874017.jpeg?auto=compress&cs=tinysrgb&w=900',
    basePrice: 36,
    sizes: [
      { label: 'Half Dozen', price: 22 },
      { label: 'One Dozen', price: 36 },
      { label: 'Two Dozen', price: 68 },
    ],
    flavors: ['Vanilla Bean', 'Chocolate Fudge', 'Lemon Berry', 'Red Velvet', 'Funfetti'],
  },
  {
    id: 'bento',
    name: 'Mini Bento Cakes',
    description: 'The viral personal-sized cake phenomenon. A 4-inch single-serving cake with custom piping and a message of your choice — a Kim\'s Kakes bestseller.',
    image: 'https://images.pexels.com/photos/1055271/pexels-photo-1055271.jpeg?auto=compress&cs=tinysrgb&w=900',
    basePrice: 28,
    sizes: [
      { label: '4-inch Single', price: 28 },
      { label: '4-inch Set of 2', price: 52 },
      { label: '6-inch Small', price: 45 },
    ],
    flavors: ['Vanilla Bean', 'Chocolate Fudge', 'Strawberry Cream', 'Cookies & Cream', 'Lemon'],
  },
  {
    id: 'holiday-cookies',
    name: 'Decorated Holiday Cookies',
    description: 'Royal-iced sugar cookies hand-decorated to match your celebration theme. Crisp edges, soft centers, and edible art in every bite.',
    image: 'https://images.pexels.com/photos/10499605/pexels-photo-10499605.jpeg?auto=compress&cs=tinysrgb&w=900',
    basePrice: 42,
    sizes: [
      { label: 'Set of 6', price: 24 },
      { label: 'Set of 12', price: 42 },
      { label: 'Set of 24', price: 78 },
    ],
    flavors: ['Classic Vanilla Sugar', 'Gingerbread Spice', 'Chocolate Cutout', 'Lemon Glaze'],
  },
  {
    id: 'holiday-treats',
    name: 'Holiday Treats Box',
    description: 'A curated assortment of seasonal bites — rice krispie treats, cake bites, mini cupcakes, and decorated cookies. The ultimate gifting box.',
    image: 'https://images.pexels.com/photos/20677473/pexels-photo-20677473.jpeg?auto=compress&cs=tinysrgb&w=900',
    basePrice: 55,
    sizes: [
      { label: 'Small Box (8 pcs)', price: 35 },
      { label: 'Medium Box (16 pcs)', price: 55 },
      { label: 'Large Box (30 pcs)', price: 98 },
    ],
    flavors: ['Assorted Seasonal', 'All Chocolate', 'Berry & Vanilla', 'Custom Mix'],
  },
]

export const DESIGN_CATEGORIES = [
  { name: 'Tiered Wedding Cakes', icon: 'cake' },
  { name: 'Themed Birthdays', icon: 'gift' },
  { name: 'Blue Geode', icon: 'gem' },
  { name: 'Drunk Barbie', icon: 'sparkle' },
  { name: 'Mushum Cakes', icon: 'leaf' },
  { name: 'Buttercream Succulents', icon: 'flower' },
  { name: 'Baby Shower Desserts', icon: 'rattle' },
  { name: 'Rice Krispie Treats', icon: 'square' },
]

export const TIME_SLOTS = [
  '9:00 – 10:00 AM',
  '10:00 – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 – 1:00 PM',
  '1:00 – 2:00 PM',
  '2:00 – 3:00 PM',
  '3:00 – 4:00 PM',
  '4:00 – 5:00 PM',
  '5:00 – 6:00 PM',
  '6:00 – 7:00 PM',
]
