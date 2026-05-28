
import { useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import firmaMilton from "./assets/firma-milton.png";

export default function RomanticContractPage() {

  const sigCanvas = useRef(null);

  const [signed, setSigned] = useState(false);
  const [girlfriendName, setGirlfriendName] = useState("");
  const [signature, setSignature] = useState("");

  // =========================================
  // LIMPIAR FIRMA
  // =========================================

  const clearSignature = () => {
    sigCanvas.current.clear();
  };

  // =========================================
  // GUARDAR FIRMA
  // =========================================

  const saveSignature = () => {

    if (!girlfriendName.trim()) {
      alert("Debes escribir tu nombre 😤");
      return;
    }

    if (sigCanvas.current.isEmpty()) {
      alert("Debes firmar el contrato ✍");
      return;
    }

    const signatureImage = sigCanvas.current.toDataURL();

    setSignature(signatureImage);
    setSigned(true);
  };

  // =========================================
  // PANTALLA FINAL
  // =========================================

  if (signed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-white flex items-center justify-center p-6">

        <div className="w-full max-w-5xl bg-white rounded-[32px] shadow-2xl border border-rose-200 p-8 md:p-12">

          {/* HEADER */}
          <div className="text-center">

            <h1 className="text-5xl font-black text-rose-600 mb-4">
              CONTRATO APROBADO ❤️
            </h1>

            <p className="text-xl text-gray-600">
              Legalmente válido por amor eterno
            </p>

          </div>

          {/* TEXTO */}
          <div className="mt-10 bg-rose-50 rounded-3xl p-8 border border-rose-200">

            <p className="text-lg leading-relaxed text-gray-700">
              Mediante este documento, ambas partes aceptan amarse,
              cuidarse, molestarse, abrazarse y permanecer juntos para toda la vida 👵👴
            </p>

          </div>

          {/* FIRMAS */}
          <div className="grid md:grid-cols-2 gap-10 mt-14">

            {/* FIRMA NOVIO */}
            <div className="text-center">

              <h2 className="text-2xl font-bold text-rose-600 mb-6">
                Firma del Novio
              </h2>

              <div className="bg-white border-2 border-dashed border-rose-300 rounded-2xl p-6">

                <img
                  src={firmaMilton}
                  alt="Firma Milton"
                  className="mx-auto h-40 object-contain"
                />

                <p className="text-2xl font-semibold mt-4">
                  Milton Sebastian Monteros Mogrovejo
                </p>

                <p className="text-gray-500 mt-2">
                  Firma autorizada digitalmente
                </p>

              </div>

            </div>

            {/* FIRMA NOVIA */}
            <div className="text-center">

              <h2 className="text-2xl font-bold text-rose-600 mb-6">
                Firma de la Novia
              </h2>

              <div className="bg-white border-2 border-dashed border-rose-300 rounded-2xl p-6">

                <img
                  src={signature}
                  alt="Firma Novia"
                  className="mx-auto h-40 object-contain"
                />

                <p className="text-2xl font-semibold mt-4">
                  {girlfriendName}
                </p>

                <p className="text-gray-500 mt-2">
                  Firma autorizada digitalmente
                </p>

              </div>

            </div>

          </div>

          {/* FOOTER */}
          <div className="text-center mt-14">

            <p className="text-lg text-gray-500">
              Fecha oficial del contrato:
            </p>

            <p className="text-2xl font-bold text-rose-600 mt-2">
              {new Date().toLocaleDateString()}
            </p>

            <p className="text-5xl mt-8">
              💍 ❤️ 
            </p>

          </div>

        </div>

      </div>
    );
  }

  // =========================================
  // PANTALLA PRINCIPAL
  // =========================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-white flex items-center justify-center p-4">

      <div className="w-full max-w-4xl bg-white rounded-[32px] shadow-2xl overflow-hidden border border-rose-200">

        {/* Header */}
        <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white p-8 text-center relative overflow-hidden">

          <div className="absolute inset-0 opacity-10 text-[200px] flex items-center justify-center font-bold">
            ❤
          </div>

          <h1 className="relative text-4xl md:text-5xl font-black tracking-tight mb-3">
            CONTRATO OFICIAL
          </h1>

        </div>

        {/* Body */}
        <div className="p-6 md:p-10 space-y-8 text-gray-800">

          {/* INTRO */}
          <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6 leading-relaxed text-lg">

            <p>
              Yo, la hermosa, increíble, espectacular y claramente perfecta en todo,
              <span className="font-bold text-rose-600">
                {" "}Lesly Nicol Campo Cevallos
              </span>,
              establezco el presente contrato sentimental con el individuo conocido como
              <span className="font-bold text-rose-600">
                {" "}Milton Sebastian Monteros Mogrovejo
              </span>,
              quien acepta los siguientes términos y condiciones.
            </p>

          </div>

          {/* CLAUSULAS */}
          <div>

            <h2 className="text-3xl font-bold mb-6 text-center text-rose-600">
              Cláusulas Oficiales
            </h2>

            <div className="space-y-4">

              {[
                'Se deben casar a los 25 años o antes',
                'Deben ser papás muy jóvenes',
                'Milton tiene que pagar toda la boda puesto que incumplió su promesa de nunca ingerir alcohol en su vida',
                'Deben tener un máximo de dos hijos, si es posible un niño y una niña',
                'En caso de que salga niño, el nombre deberá ser \"Matías\"',
                'En caso de que salga niña, el nombre deberá ser \"Sofía\"',
                'Deberán amarse hasta viejitos',
                'No deben pelear mucho porque Milton es muy llorón y sensible ahora mismo',
              ].map((clause, index) => (

                <div
                  key={index}
                  className="bg-white border border-rose-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
                >

                  <div className="flex gap-4 items-start">

                    <div className="min-w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold">
                      {index + 1}
                    </div>

                    <p className="text-lg leading-relaxed">
                      {clause}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* CLAUSULA IMPORTANTE */}
          <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-3xl p-8 shadow-xl text-center">

            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Cláusula Más Importante
            </h2>

            <p className="text-xl md:text-2xl leading-relaxed font-medium">
              En caso de boda oficial...
            </p>

            <p className="text-2xl md:text-4xl font-black mt-6 leading-relaxed">
              Si el novio NO llora cuando la novia camine hacia el altar...
            </p>

            <p className="text-2xl md:text-3xl font-black mt-6">
              EL MATRIMONIO QUEDARÁ CANCELADO.
            </p>

          </div>

          {/* FIRMA */}
          <div className="bg-pink-50 rounded-3xl border border-pink-200 p-8">

            <h2 className="text-3xl font-bold text-center text-rose-600 mb-8">
              Firma del Contrato
            </h2>

            <div className="space-y-6 max-w-2xl mx-auto">

              {/* INPUT */}
              <div>

                <label className="block mb-2 font-semibold text-lg">
                  Nombre de la novia:
                </label>

                <input
                  type="text"
                  value={girlfriendName}
                  onChange={(e) => setGirlfriendName(e.target.value)}
                  placeholder="Escribe tu nombre completo"
                  className="w-full p-4 rounded-2xl border border-rose-200 focus:outline-none focus:ring-4 focus:ring-rose-200 text-lg"
                />

              </div>

              {/* FIRMA TACTIL */}
              <div>

                <label className="block mb-2 font-semibold text-lg">
                  Firma oficial:
                </label>

                <div className="bg-white rounded-2xl border-2 border-dashed border-rose-300 overflow-hidden">

                  <SignatureCanvas
                    ref={sigCanvas}
                    penColor="black"
                    canvasProps={{
                      className: "w-full h-52"
                    }}
                  />

                </div>

              </div>

              {/* BOTONES */}
              <div className="flex gap-4">

                <button
                  onClick={clearSignature}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 transition-all py-4 rounded-2xl text-lg font-bold"
                >
                  Limpiar Firma
                </button>

                <button
                  onClick={saveSignature}
                  className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 hover:scale-[1.02] transition-all text-white py-4 rounded-2xl text-lg font-bold shadow-lg"
                >
                  Acepto
                </button>

              </div>

            </div>

          </div>

          {/* FOOTER */}
          <div className="text-center pt-6 border-t border-rose-100">

            <p className="text-gray-500 text-lg">
              Documento legalmente válido por el Papa Francisco
            </p>

            <p className="text-3xl mt-4">
              💍 ❤ 
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

