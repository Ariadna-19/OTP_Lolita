import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OtpPage.css";

function OtpPage() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,6}$/.test(value)) {
      setOtp(value);
      setError("");
    } else {
      setError("El código OTP debe tener hasta 6 dígitos numéricos");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (otp.length < 4 || otp.length > 6) {
      setError("El código OTP debe tener entre 4 y 6 dígitos");
      return;
    }

    try {
      const email = localStorage.getItem("email");
      const response = await fetch("http://localhost:8080/api/auth/validate-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        navigate("/dashboard");
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Error de conexión con el servidor");
      console.error(error);
    }
  };

  return (
    <div className="otp-fondo">
      <div className="otp-card">
        <h1 className="otp-titulo"> Verificación OTP</h1>
        <p className="otp-subtitulo">
          Ingresa el código que te enviamos al correo 💌
        </p>

        <form onSubmit={handleSubmit} className="otp-form" noValidate>
          <input
            type="text"
            placeholder="Código de 6 dígitos"
            value={otp}
            onChange={handleChange}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">Verificar </button>
        </form>

        <p className="otp-info">Asegúrate de revisar tu bandeja de entrada o spam 📨</p>
      </div>
    </div>
  );
}

export default OtpPage;
