export class ShoppingCart {
    #id;
    #items;
    #totalPrice;
    #isActive;

    constructor(id = 0, items = [], totalPrice = 0) {
        this.#id = id;
        this.#items = items;
        this.#totalPrice = totalPrice;
        this.#isActive = true;
    }

    get id() {
        return this.#id;
    }

    get items() {
        return [...this.#items];
    }

    get totalPrice() {
        return this.#totalPrice;
    }

    get isActive() {
        return this.#isActive;
    }

    set id(value) {
        if (value >= 0) {
            this.#id = value;
        }
    }

    set items(value) {
        if (Array.isArray(value)) {
            this.#items = [...value];
            this.#calculateTotalPrice();
        }
    }

    set totalPrice(value) {
        if (value >= 0) {
            this.#totalPrice = value;
        }
    }

    set isActive(value) {
        this.#isActive = Boolean(value);
    }

    show() {
        console.log('=== Информация о корзине ===');
        console.log(`ID: ${this.#id}`);
        console.log(`Количество товаров: ${this.#items.length}`);
        console.log(`Общая стоимость: ${this.#totalPrice} руб.`);
        console.log(`Активна: ${this.#isActive ? 'Да' : 'Нет'}`);
        console.log('Товары в корзине:', this.#items.join(', '));
    }

    delete() {
        this.#items = [];
        this.#totalPrice = 0;
        this.#isActive = false;
        console.log('Корзина очищена и деактивирована');
    }

    copy() {
        return this;
    }

    #calculateTotalPrice() {
        this.#totalPrice = this.#items.length * 100;
    }

    addItem(productName) {
        if (this.#isActive && productName && typeof productName === 'string') {
            this.#items.push(productName);
            this.#calculateTotalPrice();
            console.log(`Товар "${productName}" добавлен в корзину`);
            return true;
        }
        return false;
    }

    removeItem(productName) {
        if (this.#isActive) {
            const index = this.#items.indexOf(productName);
            if (index !== -1) {
                this.#items.splice(index, 1);
                this.#calculateTotalPrice();
                console.log(`Товар "${productName}" удален из корзины`);
                return true;
            }
        }
        return false;
    }

    static clone(original) {
        if (!(original instanceof ShoppingCart)) {
            throw new Error('Можно клонировать только объекты класса ShoppingCart');
        }
        return new ShoppingCart(original.id, [...original.items], original.totalPrice);
    }
}