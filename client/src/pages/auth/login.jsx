import CommunForm from '@/components/commun/form';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { loginFormeControls } from '@/config';
import { useDispatch } from 'react-redux';
import { login } from '@/store/auth-slice';
const initialState = {
  matricule: "",
  password: ""

}

export const AuthLogin = () => {
    const [errorMessage, setErrorMessage] = useState("");

    const [formData, setFormData] = useState(initialState);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    async function onSubmit(event) {
        event.preventDefault();
        setErrorMessage("");
        try {

            const resultAction = await dispatch(login(formData));

            if (login.fulfilled.match(resultAction)) {
                const data = resultAction.payload;
                console.log("Connexion réussie :", data);

                localStorage.setItem("token", data.token);
                console.log('connexion done')
                navigate("/attes/home");
            } else {
                console.error("Erreur login :", resultAction.error?.message || resultAction.error);
                setErrorMessage("matricule ou mot de passe incorrect.");
            }
        } catch (error) {
            console.error("Erreur inattendue :", error);
            setErrorMessage("Une erreur est survenue. Veuillez réessayer.");
        }
    }

    return (



        <div className="mx-auto w-full max-w-md space-y-6">
            <div className="text-center">
                <h1 className="text-3xl font-bold tracking-tight text-foreground">
                    Login to your account
                </h1>
                <p className="mt-2">
                    Create a new account
                    <Link className="font-medium hover:underline ml-2" to="/auth/register">
                        Sign Up
                    </Link>
                </p>
            </div>
            <CommunForm
                formControls={loginFormeControls}
                buttonText={"Sign In"}
                formData={formData}
                setFormData={setFormData}
                onSubmit={onSubmit}
                errorMessage={errorMessage}
            />

        </div>
    );

}

export default AuthLogin