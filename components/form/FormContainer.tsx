'use client';

import { useActionState, useEffect } from 'react';
import { toast } from 'sonner';
import { ActionFunction, ToastType } from '@/utils/types';
import { useRouter } from 'next/navigation';

const initialState: ToastType = {
    message: '',
    type: 'default',
};

function FormContainer({
    action,
    children,
}: {
    action: ActionFunction;
    children: React.ReactNode;
}) {
    const [state, formAction] = useActionState(action, initialState);
    const { replace, refresh } = useRouter();

    useEffect(() => {
        const msg = state.message;
        const type = state.type;

        if (msg) {
            if (type === 'default') {
                toast(msg);
            } else if (type === 'info') {
                toast.info(msg);
            } else if (type === 'success') {
                toast.success(msg);

                if (msg === 'product created') {
                    replace('/admin/products');
                }
            } else {
                toast.error(msg);
            }
        }

        // refresh();
    }, [state]);

    return <form action={formAction}>{children}</form>;
}

export default FormContainer;
