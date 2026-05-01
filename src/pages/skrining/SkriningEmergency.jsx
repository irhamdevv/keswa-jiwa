import { useState } from "react";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export default function SkriningEmergency() {
    const questions = [
        {
            key: "suicidal_ideation",
            label: "Apakah Anda pernah terpikir untuk mengakhiri hidup Anda?",
        },
        {
            key: "suicide_plan",
            label:
                "Apakah Anda sudah memikirkan cara atau rencana untuk mengakhiri hidup Anda?",
        },
        {
            key: "previous_attempt",
            label:
                "Apakah Anda pernah mencoba menyakiti diri sendiri sebelumnya?",
        },
        {
            key: "unsafe_now",
            label:
                "Apakah saat ini Anda merasa tidak aman atau takut menyakiti diri sendiri?",
        },
    ];

    const options = [
        { label: "Ya", value: "Ya", color: "red" },
        { label: "Tidak", value: "Tidak", color: "green" },
    ];

    const [form, setForm] = useState({
        suicidal_ideation: null,
        suicide_plan: null,
        previous_attempt: null,
        unsafe_now: null,
    });

    const handleChange = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const QuestionItem = ({ label, value, onChange }) => (
        <div className="bg-white rounded-3xl shadow-md p-5 mb-5 border border-gray-50 transition hover:shadow-lg">
            <div className="flex items-start justify-between mb-4">
                <p className="text-gray-800 font-medium pr-2">
                    {label}
                </p>

                {value === "Ya" && (
                    <AlertCircle
                        size={44}
                        className="text-red-500 mt-1 flex-shrink-0"
                    />
                )}
            </div>

            <div className="flex bg-gray-100 rounded-full p-1">
                {options.map((opt, index) => {
                    const isActive = value === opt.value;
                    return (
                        <button
                            key={opt.value}
                            onClick={() => onChange(opt.value)}
                            className={`flex-1 py-2 rounded-full text-sm font-medium transform transition-all duration-300 ease-out ${
                                isActive
                                    ? opt.color === "red"
                                        ? "bg-red-500 text-white shadow-lg scale-105 ring-2 ring-red-300"
                                        : "bg-green-500 text-white shadow-lg scale-105 ring-2 ring-green-300"
                                    : "text-gray-600 hover:scale-95"
                            }`}
                        >
                            <span className="flex items-center justify-center gap-2">
                                {isActive && <CheckCircle2 size={20} />}
                                {opt.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex justify-center">
            <div className="w-full max-w-md min-h-screen">
                {/* AppBar */}
                <div className="bg-white/80 backdrop-blur-md px-4 py-4 flex items-center sticky top-0 z-10 border-b border-gray-100">
                    <button
                        onClick={() => window.history.back()}
                        className="p-2 rounded-full hover:bg-gray-100 transition"
                    >
                        <ArrowLeft size={22} className="text-gray-700" />
                    </button>
                    <h1 className="ml-3 text-lg font-semibold text-gray-800">
                        Screening Kesehatan Mental
                    </h1>
                </div>

                {/* Content */}
                <div className="px-4 pt-6 pb-28">
                    {questions.map((q) => (
                        <QuestionItem
                            key={q.key}
                            label={q.label}
                            value={form[q.key]}
                            onChange={(val) => handleChange(q.key, val)}
                        />
                    ))}

                    <div className="fixed bottom-0 left-0 right-0 flex justify-center bg-white/90 backdrop-blur-md border-t border-gray-100 p-4">
                        <button
                            className="w-full max-w-md bg-gradient-to-r from-blue-600 to-blue-500 text-white py-4 rounded-2xl shadow-lg active:scale-95 transition-all duration-150"
                            onClick={() => window.location.href = "NotifEmergency"}
                        >
                            Simpan & Lanjutkan
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}