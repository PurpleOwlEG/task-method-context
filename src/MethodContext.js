import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,
    clickHandler: null,

    subscribe() {
        if (this.clickHandler) return;

        this.clickHandler = () => {
            this.count += 1;
        };
        EventEmitter.on('click', this.clickHandler);
    },

    unsubscribe() {
        if (!this.clickHandler) return;

        EventEmitter.off('click', this.clickHandler);
        this.clickHandler = null;
    },
};

export const obj1 = {
    first(...args) {
        this.second(...args.reverse());
    },

    second() {
        // здесь ничего писать не нужно
    },
};
