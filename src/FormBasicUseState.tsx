import React, { useId, useState } from "react";
import "./FormBasic.css";

type FormValues = {
    name: string;
    email: string;
    gender: "male" | "female" | " ";
    memo: string;
};

type FormErrors = {
    name?: string;
    email?: string;
    gender?: string;
    memo?: string;
};

export default function FormBasicUseState(){
    const defaultValues: FormValues = {
        name: "Bob",
        email: "@gameil.com",
        gender: "male",
        memo: "",
    };

    const [ values, setValues ] = useState<FormValues>(defaultValues);
    const [ errors, setErrors ] = useState<FormErrors>({});

    const id = useId();

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setValues((prev) => ({
            ...prev,
            [ name ]: value,
        }));
    };

    const validate = (data: FormValues): FormErrors => {
        const newErrors: FormErrors = {};

        if( !data.name ){
            newErrors.name = "名前は必須入力です";
        } else if (data.name.length > 20){
            newErrors.name = "名前は20文字以内にしてください";
        }

        if( !data.gender ){
            newErrors.gender = "性別は必須です";
        }

        const emailPattern = /^[a-z\-\d._%+]+@[a-z\-\d]+(?:\.[a-z\-\d]+)*\.[a-z]{2,}$/i;
        
        if( !data.email ){
            newErrors.email = "メールアドレスは必須入力です";
        } else if( !emailPattern.test(data.email) ){
            newErrors.email = "メールアドレスの形式が不正です";
        }
        if( !data.memo ){
            newErrors.memo = "備考は必須入力です";
        } else if( data.memo.length < 10 ){
            newErrors.memo = "備考は10文字以上にしてください";
        }

         return newErrors;
    };

    const handleSubmitt = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const validationErrors = validate( values );
        setErrors(validationErrors);

        if( Object.keys( validationErrors ).length === 0 ){
            console.log(values);
        } else {
            console.log(validationErrors);
        }
    };

    return (
        <form onSubmit={handleSubmitt} noValidate>
            <div>
                <label htmlFor={`${id}-name`}></label>
                <input 
                id={`${id}-name`}
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                />
                <div className="error">{errors.name}</div>
            </div>

            <div>
                <label>性別：</label><br />
                <label>
                <input 
                id="male"
                name="gender"
                type="radio"
                value="male"
                checked={values.gender === "male"}
                onChange={handleChange}
                />男性
                </label>
                <label>
                <input 
                id="female"
                name="gender"
                type="radio"
                value="female"
                checked={values.gender === "female"}
                onChange={handleChange}
                />女性
                </label>
                <div className="error">{errors.gender}</div>
            </div>

            <div>
                <label htmlFor={`${id}-email`}></label>
                <input 
                id={`${id}-email`}
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                />
                <div className="error">{errors.email}</div>
            </div>

            <div>
                <label htmlFor={`${id}-memo`}>備考：</label>
                <input 
                id={`${id}-memo`}
                name="memo"
                value={values.memo}
                onChange={handleChange}
                />
                <div className="error">{errors.memo}</div>
            </div>

            <div>
                <button type="submit">送信</button>
            </div>
        </form>
    )
}