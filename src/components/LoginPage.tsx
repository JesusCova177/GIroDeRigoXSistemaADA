import { useState } from "react";
import { Loader2 } from "lucide-react";
import { IdCardIcon } from "./IdCardIcon";

interface LoginPageProps {
  onLogin: (cedula: string) => Promise<void>;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [cedula, setCedula] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!cedula) {
      setError("Ingrese una cédula válida");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await onLogin(cedula);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to log in");
      setLoading(false);
    }
  };

  return (
    <div
      className="h-dvh grid-rows-1
     bg-[#f8fbf2] flex flex-col justify-center items-center p-12 md:grid md:grid-cols-2 md:bg-[#41563F] relative overflow-hidden"
    >
      <div className="hidden md:block absolute top-0 left-0 w-[36rem] h-auto transform -rotate-12">
        <img src="/img/rosas.webp" alt="" />
      </div>

      <div className="hidden md:block absolute bottom-0 right-0 w-[36rem] h-auto transform rotate-[160deg]">
        <img src="/img/rosas.webp" alt="" />
      </div>

      <div className="bg-[#f8fbf2] md:flex md:flex-col md:items-center md:justify-center md:rounded-2xl md:grid-rows-1 md:p-8 md:shadow-xl w-full max-w-md md:z-10 md:justify-self-center">
        <img
          src="./img/roadmaplogo.webp"
          alt="Logo"
          className="md:w-64 md:h-auto"
        />
        <div className="flex items-center justify-center mb-8"></div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <div className="relative">
              <IdCardIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#41563F]" />
              <input
                id="cedula"
                type="cedula"
                value={cedula}
                onChange={(e) => setCedula(e.target.value)}
                placeholder="Ingrese su cédula"
                className="font-montserrat w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl text-md focus:outline-none focus:ring-1 focus:ring-[#41563F] focus:border-transparent transition-all text-[#41563F] placeholder-[#41563F]"
                disabled={loading}
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#41563F] hover:from-[#2a4833] hover:to-[#1f3626] text-white font-black py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 italic uppercase tracking-widest"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Iniciando sesion...
              </>
            ) : (
              <p className="uppercase font-montserrat not-italic">Continuar</p>
            )}
          </button>
        </form>
        <img className="mt-5" src="./img/giroderigoweb_.webp" alt="x" />
      </div>
      <img
        src="./img/inicio.webp"
        alt=""
        className="-translate-x-1/3 hidden md:flex"
      />
      <div className=" inset-0 overflow-hidden"></div>
    </div>
  );
}
