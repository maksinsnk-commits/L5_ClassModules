import { ShoppingCart } from './ShoppingCart.js';

export class ElectronicCart extends ShoppingCart {
    #sessionId;
    #lastActivity;
    #isSaved;

    constructor(id = 0, items = [], totalPrice = 0, sessionId = '') {
        super(id, items, totalPrice);
        this.#sessionId = sessionId;
        this.#lastActivity = new Date();
        this.#isSaved = false;
    }

    get sessionId() {
        return this.#sessionId;
    }

    get lastActivity() {
        return this.#lastActivity;
    }

    get isSaved() {
        return this.#isSaved;
    }

    set sessionId(value) {
        if (typeof value === 'string') {
            this.#sessionId = value;
        }
    }

    set lastActivity(value) {
        if (value instanceof Date) {
            this.#lastActivity = value;
        }
    }

    set isSaved(value) {
        this.#isSaved = Boolean(value);
    }

    show() {
        console.log('=== Информация об электронной корзине ===');
        console.log(`ID: ${this.id}`);
        console.log(`ID сессии: ${this.#sessionId}`);
        console.log(`Количество товаров: ${this.items.length}`);
        console.log(`Общая стоимость: ${this.totalPrice} руб.`);
        console.log(`Активна: ${this.isActive ? 'Да' : 'Нет'}`);
        console.log(`Сохранена: ${this.#isSaved ? 'Да' : 'Нет'}`);
        console.log(`Последняя активность: ${this.#lastActivity.toLocaleString()}`);
        console.log('Товары в корзине:', this.items.join(', '));
    }

    delete() {
        this.items = [];
        this.totalPrice = 0;
        this.isActive = false;
        this.#isSaved = false;
        this.#sessionId = '';
        console.log('Электронная корзина полностью очищена');
    }

    copy() {
        const copy = new ElectronicCart(
            this.id,
            [...this.items],
            this.totalPrice,
            this.#sessionId
        );
        copy.lastActivity = new Date(this.#lastActivity);
        copy.isSaved = this.#isSaved;
        return copy;
    }

    saveCart() {
        this.#isSaved = true;
        this.#lastActivity = new Date();
        console.log('Корзина сохранена');
    }

    static clone(original) {
        if (!(original instanceof ElectronicCart)) {
            throw new Error('Можно клонировать только объекты класса ElectronicCart');
        }
        const clone = new ElectronicCart(
            original.id,
            [...original.items],
            original.totalPrice,
            original.sessionId
        );
        clone.lastActivity = new Date(original.lastActivity);
        clone.isSaved = original.isSaved;
        return clone;
    }

    addItem(productName) {
        const result = super.addItem(productName);
        if (result) {
            this.#lastActivity = new Date();
        }
        return result;
    }
}