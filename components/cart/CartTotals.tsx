import { Cart } from '@prisma/client';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/utils/format';
import FormContainer from '../form/FormContainer';
import { SubmitButton } from '../form/Buttons';
import { createOrderAction } from '@/utils/actions';

function CartTotals({ cart }: { cart: Cart }) {
    const { cartTotal, shipping, tax, orderTotal } = cart;

    return (
        <div>
            <Card className="p-8">
                <CardContent className="p-0">
                    <CartTotalRow label="Subtotal" amount={cartTotal} />
                    <CartTotalRow label="Shipping" amount={shipping} />
                    <CartTotalRow label="Tax" amount={tax} />
                </CardContent>
                <CardTitle>
                    <CartTotalRow
                        label="Order Total"
                        amount={orderTotal}
                        lastRow={true}
                    />
                </CardTitle>
            </Card>
            <FormContainer action={createOrderAction}>
                <SubmitButton text="Place Order" className="w-full mt-8" />
            </FormContainer>
        </div>
    );
}

function CartTotalRow({
    label,
    amount,
    lastRow = false,
}: {
    label: string;
    amount: number;
    lastRow?: boolean;
}) {
    return (
        <>
            <p className="flex justify-between text-sm">
                <span>{label}</span>
                <span>{formatCurrency(amount)}</span>
            </p>
            {lastRow ? null : <Separator className="my-2" />}
        </>
    );
}

export default CartTotals;
