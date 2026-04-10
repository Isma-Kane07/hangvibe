import { ShipWheelIcon } from 'lucide-react';
import { useState } from 'react'
import { Link } from 'react-router';
import useLogin from '../hooks/useLogin';

const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const {isPending,error,loginMutation} = useLogin();

  const handleLogin = (e) => {
    e.preventDefault();
    loginMutation(loginData);
  }

  return (
    <div className='h-screen flex items-center justify-center p-4 sm:p-8 md:p-8' data-theme="forest">
      <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100
      rounded-xl shadow-lg overflow-hidden">
        {/* FORM */}
        <div className="w-full lg:h-1/2 p-4 sm:p-8 flex flex-col">
          <div className="mb-4 flex items-center justify-start gap-2">
            <ShipWheelIcon className='size-9 text-primary' />
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
              HangVibe
            </span>
          </div>
          {error && (
            <div className="alert alert-error mb-4">
              <span>{error.response.data.message}</span>
            </div>
          )}

          <div className="w-full">
            <form onSubmit={handleLogin}>
              <div className="space-y-4">
                <div>
                  <h2 className='text-xl font-semibold'>Content de vous revoir</h2>
                  <p className='text-sm opacity-70'>Connectez-vous à votre compte pour continuer votre aventure</p>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="form-control w-full space-y-2">
                    <label className="label">
                      <span className="label-text">Email</span>
                    </label>
                    <input
                      type="email"
                      placeholder="exemple@gmail.com"
                      className="input input-bordered w-full"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-control w-full space-y-2">
                    <label className="label">
                      <span className="label-text">Mot de Passe</span>
                    </label>
                    <input
                      type="password"
                      placeholder="**********"
                      className="input input-bordered w-full"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      required
                    />
                  </div>

                  <button className="btn btn-primary w-full" type="submit" disabled={isPending}>
                    {isPending ? (
                      <>
                        <span className="loading loading-spinner loading-xs"></span>
                        Connexion...
                      </>
                    ) : (
                      "Se Connecter"
                    )}
                  </button>

                  <div className="text-center mt-4">
                    <p className="text-sm">
                      Vous n'avez pas un compte ?{" "}
                      <Link to="/signup" className="text-primary hover:underline">
                        Creer un compte
                      </Link>
                    </p>
                  </div>

                </div>

              </div>
            </form>
          </div>
        </div>

        <div className="hidden lg:flex lg:w-1/2 bg-primary/10 items-center justify-center">
          <div className="max-w-md p-8">
            <div className="relative aspect-square max-w-sm mx-auto">
              <img src="/i.png" alt="Language illustration" className="w-full h-full" />
            </div>
            <div className="text-center space-y-3 mt-6">
              <h2 className="text-xl font-semibold">Connectez-vous avec des personnes du monde entier</h2>
              <p className="opacity-70">
                Lancez des discussions, faites des amis, et améliorez votre sociabilité ensemble
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default LoginPage