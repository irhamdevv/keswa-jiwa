import React, { useState } from "react";
import { Link } from "react-router-dom";
import logoKeswa from "../../assets/img/logo-keswa.avif";

export default function Login() {
  const [form, setForm] = useState({
    whatsapp: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phone = form.whatsapp.trim();

    // Validasi basic
    if (!phone.match(/^08[0-9]{8,12}$/)) {
      setError("Nomor WhatsApp tidak valid");
      return;
    }

    setError("");

    // simulasi validasi (misalnya cek ke API nanti)
    const isRegistered = true; // nanti bisa diganti API

    if (!isRegistered) {
      setError("Nomor belum terdaftar");
      return;
    }

    const userData = {
      whatsapp: phone,
      name: "Lalu Muhammad Trump",
    };

    sessionStorage.setItem("user", JSON.stringify(userData));

    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100 font-['Exo']">
      <div className="w-[360px] h-[640px] bg-white shadow-2xl rounded-[30px] overflow-hidden border-4 border-green-200 flex flex-col font-['Exo']">

        <div className="flex-1 overflow-y-auto p-6">
          <h2 className="text-xl font-semibold text-green-700 text-center mb-6">
            Masuk Akun
          </h2>
          <center>
          <img src={logoKeswa} width={200} />
          </center>
          {/* <div className="text-center mb-4">Skrining, Konseling Online Kesehatan Jiwa <br/>
        RSUD H. Moh. Ruslan</div> */}
          <br />
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* WhatsApp */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nomor WhatsApp
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.52 3.48A11.8 11.8 0 0012.03 0C5.4 0 .07 5.33.07 11.97c0 2.11.55 4.16 1.6 5.97L0 24l6.24-1.63a11.93 11.93 0 005.79 1.48h.01c6.63 0 11.96-5.33 11.96-11.97 0-3.2-1.25-6.2-3.48-8.4zM12.04 21.5a9.5 9.5 0 01-4.84-1.32l-.35-.21-3.7.97.99-3.6-.23-.37a9.46 9.46 0 01-1.46-5.01c0-5.25 4.27-9.52 9.53-9.52 2.54 0 4.93.99 6.72 2.78a9.45 9.45 0 012.78 6.72c0 5.25-4.27 9.52-9.52 9.52zm5.2-7.13c-.28-.14-1.66-.82-1.92-.92-.26-.1-.45-.14-.64.14-.19.28-.73.92-.9 1.11-.17.19-.34.21-.62.07-.28-.14-1.2-.44-2.29-1.4-.85-.76-1.43-1.7-1.6-1.98-.17-.28-.02-.43.12-.57.12-.12.28-.31.42-.46.14-.16.19-.28.28-.47.09-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.56-.46-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.28-1 1-1 2.43 0 1.43 1.02 2.81 1.17 3 .14.19 2.02 3.09 4.9 4.33.68.29 1.21.46 1.63.59.68.22 1.3.19 1.79.11.55-.08 1.66-.68 1.9-1.33.23-.65.23-1.21.16-1.33-.07-.12-.26-.19-.54-.33z" />
                  </svg>
                </span>
                <input
                  type="tel"
                  name="whatsapp"
                  value={form.whatsapp}
                  onChange={handleChange}
                  placeholder="Contoh: 08123456789"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                  required
                />
              </div>
              {error && (
                <p className="text-red-500 text-xs mt-1">{error}</p>
              )}
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-green-600 active:scale-95 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-200"
            >
              Masuk Sekarang
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-2">
            Belum punya akun?{" "}
            <Link
              to="/register"
              className="text-green-600 font-medium"
            >
              Daftar
            </Link>
          </p>

          <p className="text-center text-sm text-gray-500 mt-4">
            Masuk untuk melanjutkan ke aplikasi
          </p>
        </div>
      </div>
    </div>
  );
}