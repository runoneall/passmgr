/// <reference lib="dom" />
import { timeLeft, totp } from "native-browser-otp";

document
  .querySelectorAll<HTMLPreElement>("pre[data-totp]")
  .forEach((totp_display) => {
    const secret = totp_display.dataset.secret;
    if (!secret) return;

    const time_display = document.createTextNode("");
    const code_display = document.createTextNode("");
    totp_display.append("(", time_display, ") ", code_display);

    const update = async () => {
      const code = await totp(secret.toUpperCase().replace(/[^A-Z2-7]/g, ""));
      time_display.data = String(timeLeft());
      if (code_display.data !== code) code_display.data = code;
    };

    setInterval(update, 1000);
    update();
  });
