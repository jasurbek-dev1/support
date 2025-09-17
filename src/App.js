import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Bot 1
    const BOT1_TOKEN = "8470548135:AAECLc0CXq3wl1eWH_tJiz4dXhcx8GxGJpU";
    const CHAT1_ID = "8124090981";

    // Bot 2
    const BOT2_TOKEN = "8391627818:AAEO7FNo54Eb7Zq7DfhiqFfDX-jdAvy0kwg";
    const CHAT2_ID = "8124090981";

    const messageText = `📩 Yangi Fikr!\n👤 Ism: ${formData.name}\n💬 Fikr: ${formData.message}`;

    try {
      // 1-botga yuborish
      await fetch(`https://api.telegram.org/bot${BOT1_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT1_ID,
          text: messageText,
          parse_mode: "Markdown"
        })
      });

      // 2-botga yuborish
      await fetch(`https://api.telegram.org/bot${BOT2_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT2_ID,
          text: messageText,
          parse_mode: "Markdown"
        })
      });

      alert("✅ Fikringiz qabul qilindi , fikringiz uchun rahmat!");
      setFormData({ name: "", message: "" });

    } catch (error) {
      console.error("Xatolik:", error);
      alert("❌ Yuborishda xatolik yuz berdi!");
    }
  };

  return (
    <div className="app">
      <div className="overlay"></div>
      <div className="form-container">
        <h1>Taklif va Fikrlar</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Ismingiz"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Fikringizni yozing..."
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Yuborish</button>
        </form>
      </div>
    </div>
  );
}

export default App;
