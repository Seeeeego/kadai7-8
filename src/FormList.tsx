import React, { useId, useState } from "react";

export default function FormList() {
    const [form, setForm] = useState<{ animal: string[] }>({
        animal: ['dog', 'cat']
    });
    const handleFormList = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const values: string[] = Array.from(e.currentTarget.selectedOptions, (opt) => opt.value);

        setForm(prev => ({
            ...prev,
            animal: values,
        }));
    };

    const show = () => {
        console.log(`好きな動物: ${form.animal.join(", ")}`);
    }

    const id = useId();
    return (
        <form>
            <label htmlFor={`${id}-animal`}></label><br />
            <select 
                name="animal" 
                id={`${id}-animal`}
                value={form.animal} 
                size={4} 
                multiple={true}
                onChange={handleFormList}
            >
                <option value="dog">犬</option>
                <option value="cat">猫</option>
                <option value="rabbit">兎</option>
                <option value="fox">狐</option>
            </select>
            <button type="button" onClick={show}>送信</button>
        </form>
    );
}