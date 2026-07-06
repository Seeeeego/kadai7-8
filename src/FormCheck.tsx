// import { useId, useState } from "react";
import { useId, useState } from "react";
import React  from "react";

export default function FormCheck(){
    const [ form, setForm] = useState({
        agreement: true, 
    });

    const handleFormCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.currentTarget;

        setForm(prev => ({
            ...prev,
            [ name ]: checked,
        }));
    } ;

    const show = () => {
        console.log(`同意確認:${form.agreement ? "同意": "反対"}`);
    };

    const id = useId();

    return (
        <form>
            <label htmlFor={`${id}-agreement`}>同意します：</label>
            <input
            id={`${id}-agreement`}
            name="agreement"
            type="checkbox"
            checked={form.agreement}
            onChange={handleFormCheck}/>
            <br/>
            <button type="button" onClick={show}>送信</button>
        </form>
    );
}