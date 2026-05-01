import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100  font-['Exo']">
      <div className="w-[360px] h-[640px] bg-white shadow-2xl rounded-[30px] overflow-hidden border-4 border-green-200 flex flex-col">
        
        <div className="flex-1 overflow-y-auto p-6">
          <h2 className="text-xl font-semibold text-green-700 text-center mb-6">
            Daftar Akun KESWA
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nama */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Masukkan nama Anda"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                required
              />
            </div>

            {/* WhatsApp */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nomor WhatsApp
              </label>
              <input
                type="tel"
                name="whatsapp"
                value={form.whatsapp}
                onChange={handleChange}
                placeholder="Contoh: 08123456789"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                required
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-green-600 active:scale-95 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-200"
            >
              Daftar Sekarang
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-4">
            Sudah punya akun?{" "}
            <Link to="/Login" className="text-green-600 font-medium">
              Masuk
            </Link>
          </p>

          <p className="text-center text-sm text-gray-500 mt-2">
            Dengan mendaftar, Anda menyetujui kebijakan kami
          </p>
        </div>
      </div>
    </div>
  );
}