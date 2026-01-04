import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

function RatingInput({
    name,
    labelText,
}: {
    name: string;
    labelText?: string;
}) {
    const numbers = Array.from({ length: 5 }, (_, index) => {
        const value = index + 1;

        return value.toString();
    }).reverse();

    return (
        <div className="mb-4 max-w-xs">
            <Label htmlFor={name} className="capitalize mb-2">
                {labelText || name}
            </Label>
            <Select name={name} defaultValue={numbers[0]} required>
                <SelectTrigger className="hover:cursor-pointer">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {numbers.map((number) => {
                        return (
                            <SelectItem
                                key={number}
                                value={number}
                                className="hover:cursor-pointer"
                            >
                                {number}
                            </SelectItem>
                        );
                    })}
                </SelectContent>
            </Select>
        </div>
    );
}

export default RatingInput;
