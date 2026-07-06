import React, { useId, useState } from "react";

export default function StateNext(){
    const [form, setForm] = useState({
        name:'Tom',
        adress:{
            prefecture:'東京都',
            city:'江東区'
        }
    });

    const handleForm = (e:React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.currentTarget;

        setForm(prev => ({
            ...prev,
            [ name ]:value,
        }));
    };

    const handleNextForm = (e:React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.currentTarget;

        setForm(prev => ({
            ...prev,
            adress: {
                ...prev.adress,
                [ name ]: value,
            }
        }));
    };

    const show = () => {
        console.log(`${form.name}(${form.adress.prefecture} /${form.adress.city})`);
    }

    const id = useId();

    return (
        <form>
            <div>
                <label htmlFor={`${id}-name`}>名前：</label>
                <input 
                id={`${id}-name`}
                name="name"
                type="text" 
                onChange={handleForm}
                value={form.name}
                />
            </div>

            <div>
                <label htmlFor={`${id}-prefecture`}>住所（都道府県）</label>
                <input 
                id={`${id}-prefecture`}
                name="prefecture"
                type="text"
                onChange={handleNextForm}
                value={form.adress.prefecture}
                 />
            </div>

            <div>
                <label htmlFor={`${id}-city`}>住所（市町村）</label>
                <input 
                id={`${id}-city`}
                name="city"
                type="text"
                onChange={handleNextForm}
                value={form.adress.city} />
            </div>

            <button type="button" onClick={show}>送信</button>
        </form>
    );
}