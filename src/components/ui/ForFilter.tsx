import type { Item } from './ForList';
import ForItem from "./ForItem";

type ForFilterProps = {
    item: Item[];
    price: number;
}

export default function ForFilter({ item, price }: ForFilterProps){
    const lowPrice = item.filter(item => item.price < price);
    return (
        <dl>
            {
                lowPrice.map((item) => (
                    <ForItem item={item} key={item.isbn} />
                ))
            }
        </dl>
    );
}