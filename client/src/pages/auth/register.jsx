import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { registerFormeControls } from '@/config'
import CommunForm from '@/components/commun/form'
import { signIn } from '@/store/auth-slice'

const initialState = {
  matricule: '',
  password: ''
}

function AuthRegister() {
    const [errorMessage, setErrorMessage] = useState("")
    const [formData, setFormData] = useState(initialState)
    const dispatch = useDispatch()
    const navigate = useNavigate()


          // Fonction de soumission du formulaire
  async function onSubmit(event) {
    setErrorMessage("")
    event.preventDefault()
    try {
      const resultAction = await dispatch(signIn(formData))
      const data = resultAction.payload
      console.log("Résultat reçu :", data)

      if (signIn.fulfilled.match(resultAction)) {
        //  Succès : redirige l'utilisateur
        navigate("/auth/login") // Change selon ta route réelle
      } else {
        //  Échec : affiche une erreur
        console.error("Erreur lors de l'inscription :", resultAction.error)
        setErrorMessage('account already exist')
      }
    } catch (error) {
      console.error("Erreur inattendue :", error)
    }
  }
    return (
        <div className='mx-auto w-full max-w-md space-y-6'>
            <div className='text-center'>
                <h1 className='text-3xl font-bold tracking-tight text-foreground'>Create new account</h1>
                <p className='mt-2'>Already have an account?
                    <Link className='font-medium hover:underline ml-2' to='/auth/login'> Login </Link>
                </p>
            </div>
            <CommunForm
                formControls={registerFormeControls}
                buttonText={'التسجيل'}
                formData={formData}
                setFormData={setFormData}
                onSubmit={onSubmit}
                errorMessage={errorMessage}
            />
        </div>
    )
}

export default AuthRegister