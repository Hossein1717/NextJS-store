import { Prisma } from '@prisma/client';

export type CartItemWithProduct = Prisma.CartItemGetPayload<{
    include: { product: true };
}>;

export type ToastMessageType = 'default' | 'info' | 'success' | 'error';
export type ToastType = { message: string; type: ToastMessageType };

export type ActionFunction = (
    prevState: ToastType,
    formData: FormData
) => Promise<ToastType>;

export type CartItem = {
    productId: string;
    image: string;
    title: string;
    price: string;
    amount: number;
    company: string;
};

export type CartState = {
    cartItems: CartItem[];
    numItemsInCart: number;
    cartTotal: number;
    shipping: number;
    tax: number;
    orderTotal: number;
};
