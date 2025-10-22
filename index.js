import { ElectronicCart } from './ElectronicCart.js';

const cart1 = new ElectronicCart(1, ['Ноутбук', 'Мышь'], 1500, 'session123');
const cart2 = new ElectronicCart(2, ['Клавиатура', 'Наушники'], 800, 'session456');

cart1.saveCart();

cart1.addItem('Монитор');
cart2.addItem('Коврик для мыши');

console.log('=== Корзина 1 ===');
cart1.show();

console.log('\n=== Корзина 2 ===');
cart2.show();

console.log('\n=== Дополнительные операции ===');
const cart1Copy = cart1.copy();
console.log('Создана копия корзины 1');

const cart1Clone = ElectronicCart.clone(cart1);
console.log('Создан клон корзины 1');

console.log('Сравнение оригинала и копии:', cart1 === cart1Copy);
console.log('Сравнение оригинала и клона:', cart1 === cart1Clone);

console.log('\n=== Удаление корзины 2 ===');
cart2.delete();
cart2.show();