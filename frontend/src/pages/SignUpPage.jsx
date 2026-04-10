import { ShipWheelIcon } from "lucide-react";
import { useState } from "react"
import { Link } from "react-router";
import useSignUp from "../hooks/useSignUp";

const SignUpPage = () => {
    const [signupData, setSignUpData] = useState({
        fullName: "",
        email: "",
        password: ""
    });

    
    const {isPending,error,signupMutation} = useSignUp();


    const handleSignup = (e) => {
        e.preventDefault();
        signupMutation(signupData);
    }

    return (
        <div className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8" data-theme="forest">
            <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100
        rounded-xl shadow-lg overflow-hidden">
                {/* Left Side */}
                <div className="w-full lg:w-1/2 p-4 sm:p-8 flex flex-col">

                    <div className="mb-4 flex items-center justify-start gap-2">
                        <ShipWheelIcon className="size-9 text-primary" />
                        <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary 
                    to-secondary tracking-wider">
                            HangVibe
                        </span>
                    </div>

                    {error && (
                        <div className="alert alert-error mb-4">
                            <span>{error.response.data.message}</span>
                        </div>
                    )}

                    <div className="w-full">
                        <form onSubmit={handleSignup}>
                            <div className="space-y-4">
                                <div>
                                    <h2 className="text-xl font-semibold">Créer un Compte</h2>
                                    <p className="text-sm opacity-70">
                                        Rejoins HangVibe pour une nouvelle aventure !
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Nom Complet</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Moussa Sow"
                                            className="input input-bordered w-full"
                                            value={signupData.fullName}
                                            onChange={(e) => setSignUpData({ ...signupData, fullName: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Email</span>
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="exemple@gmail.com"
                                            className="input input-bordered w-full"
                                            value={signupData.email}
                                            onChange={(e) => setSignUpData({ ...signupData, email: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-control w-full">
                                        <label className="label">
                                            <span className="label-text">Mot de Passe</span>
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="**********"
                                            className="input input-bordered w-full"
                                            value={signupData.password}
                                            onChange={(e) => setSignUpData({ ...signupData, password: e.target.value })}
                                            required
                                        />
                                        <p className="text-xs opacity-70 mt-1">
                                            Le mot de passe doit avoir 6 caractères au moins !
                                        </p>
                                    </div>
                                    <div className="form-control">
                                        <label className="label cursor-pointer justify-start gap-2">
                                            <input type="checkbox" className="checkbox checkbox-sm" required />
                                            <span className="text-xs leading-tight">
                                                J'accepte {" "}
                                                <span className="text-primary hover:underline">les conditions d'utilisation </span> et{" "}
                                                <span className="text-primary hover:underline">la politique de confidentialité</span>
                                            </span>
                                        </label>
                                    </div>
                                </div>

                                <button className="btn btn-primary w-full" type="submit">
                                    {isPending ? (
                                        <>
                                            <span className="loading loading-spinner loading-xs"></span>
                                            Chargement...
                                        </>
                                    ) : (
                                        "Créer un Compte"
                                    )}
                                </button>

                                <div className="text-center mt-4">
                                    <p className="text-sm">
                                        Vous avez déjà un compte ?{" "}
                                        <Link to="/login" className="text-primary hover:underline">
                                            Connectez-vous
                                        </Link>
                                    </p>
                                </div>

                            </div>
                        </form>
                    </div>
                </div>

                {/* right Side */}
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

export default SignUpPage