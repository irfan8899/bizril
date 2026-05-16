import axios from "axios";

const formatPhone = (phone) => {
  if (phone.startsWith("08")) {
    return "628" + phone.slice(2);
  }
  return phone;
};

export const sendWhatsApp = async (phone, message) => {
  try {
    const res = await axios.post(
      "https://api.fonnte.com/send",
      {
        target: formatPhone(phone),
        message
      },
      {
        headers: {
          Authorization: process.env.FONNTE_TOKEN
        }
      }
    );

    console.log("WA SENT:", res.data);
  } catch (err) {
    console.error("WA ERROR:", err.response?.data || err.message);
  }
};