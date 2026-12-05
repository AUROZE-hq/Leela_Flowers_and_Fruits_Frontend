import { index, route } from '@react-router/dev/routes'

export default [
  index('../src/pages/Home.jsx'),
  route('about', '../src/pages/About.jsx'),
  route('contact', '../src/pages/Contact.jsx'),
  route('flower-delivery-doha', '../src/pages/FlowerDeliveryDoha.jsx'),
  route('flower-bouquets-qatar', '../src/pages/FlowerBouquetsQatar.jsx'),
  route('home-flower-decoration', '../src/pages/HomeFlowerDecoration.jsx'),
  route('wholesale-flowers-qatar', '../src/pages/WholesaleFlowersQatar.jsx'),
  route('fresh-fruits-qatar', '../src/pages/FreshFruitsQatar.jsx'),
  route('*', '../src/pages/NotFound.jsx'),
]
