import { generateStreamToken } from "../lib/stream.js";

export async function getStreamToken(req,res) {
    try {
        const token = generateStreamToken(req.user.id);

        res.status(200).json({token});
    } catch (error) {
        console.log("Erreur dans getSTreamToken controller", error.message);
        res.status(500).json({message:"Erreur Interne du serveur"});
    }
}