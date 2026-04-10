import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import { useQuery } from "@tanstack/react-query";
import { getStreamToken } from "../lib/api";
import toast from "react-hot-toast";

import { 
  StreamVideo, 
  StreamVideoClient, 
  StreamCall, 
  CallControls, 
  SpeakerLayout, 
  StreamTheme, 
  CallingState, 
  useCallStateHooks 
} from "@stream-io/video-react-sdk";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import PageLoader from "../components/PageLoader";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const CallPage = () => {
  const { id: callId } = useParams();
  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);
  const [isConnecting, setIsConnecting] = useState(true);

  const { authUser, isLoading: authLoading } = useAuthUser();

  const { data: tokenData, isLoading: tokenLoading } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser && !authLoading,
  });

  useEffect(() => {
    const initCall = async () => {
      // Vérifier si toutes les données sont disponibles
      if (!tokenData?.token || !authUser || !callId) {
        setIsConnecting(false);
        return;
      }

      try {
        console.log("Initialisation appel Stream...");

        const user = {
          id: authUser._id,
          name: authUser.fullName,
          image: authUser.profilePic,
        };
        
        const videoClient = new StreamVideoClient({
          apiKey: STREAM_API_KEY,
          user,
          token: tokenData.token,
        });

        const callInstance = videoClient.call("default", callId);
        await callInstance.join({ create: true });

        setClient(videoClient);
        setCall(callInstance);
        setIsConnecting(false);

      } catch (error) {
        console.error("Erreur rejoignant l'appel vidéo", error);
        toast.error("Impossible de rejoindre l'appel. Réessayez plus tard.");
        setIsConnecting(false);
      }
    };

    initCall();

    // Cleanup function
    return () => {
      if (call) {
        call.leave();
      }
      if (client) {
        client.disconnectUser();
      }
    };
  }, [tokenData, authUser, callId]);

  // Afficher le loader pendant le chargement
  if (authLoading || tokenLoading || isConnecting) {
    return <PageLoader />;
  }

  // Si pas de données nécessaires
  if (!tokenData?.token || !authUser || !callId) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-4">Données manquantes</h2>
          <p className="mb-4">Impossible de lancer l'appel vidéo.</p>
          <button 
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Rafraîchir
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen"> 
      {client && call ? (
        <StreamVideo client={client}>
          <StreamCall call={call}>
            <StreamTheme>
              <SpeakerLayout />
              <CallControls />
            </StreamTheme>
          </StreamCall>
        </StreamVideo>
      ) : (
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <p className="mb-4">Impossible de lancer l'appel.</p>
            <button 
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Rafraîchir
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CallPage;