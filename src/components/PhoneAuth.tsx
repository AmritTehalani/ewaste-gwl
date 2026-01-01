// src/components/PhoneAuth.tsx
import React, { useRef, useState } from "react";
import { auth, db } from "../firebase";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";
import type { ConfirmationResult } from "firebase/auth";

import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const PhoneAuth: React.FC = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState<string>("+91");
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [code, setCode] = useState<string>("");
  const confirmationRef = useRef<ConfirmationResult | null>(null);
  const recaptchaReady = useRef(false);

  const setupRecaptcha = () => {
  if (recaptchaReady.current) return;

  (window as any).recaptchaVerifier = new RecaptchaVerifier(
    auth,                // correct order
    "recaptcha-container",
    { size: "invisible" }
  );

  recaptchaReady.current = true;
};


  const sendOtp = async () => {
    try {
      if (!phone || phone.length < 10) {
        alert("Enter a valid phone number including country code (eg +91XXXXXXXXXX)");
        return;
      }
      setupRecaptcha();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const appVerifier = (window as any).recaptchaVerifier;
      const result = await signInWithPhoneNumber(auth, phone, appVerifier);
      confirmationRef.current = result;
      setOtpSent(true);
      alert("OTP sent to " + phone);
    } catch (err) {
      console.error("sendOtp error", err);
      alert("Error sending OTP: " + ((err as Error).message || err));
    }
  };

  const verifyOtp = async () => {
    try {
      if (!confirmationRef.current) throw new Error("No confirmation available. Request OTP again.");
      const userCred = await confirmationRef.current.confirm(code);
      const user = userCred.user;
      // Save basic user doc in Firestore (merge so repeated logins won't overwrite other fields)
      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          phone: user.phoneNumber || phone,
          city: "Gwalior",
          lastLogin: serverTimestamp(),
        },
        { merge: true }
      );

      alert("Phone verified: " + (user.phoneNumber || phone));
      // navigate to sell page after successful login
      navigate("/sell");
    } catch (err) {
      console.error("verifyOtp error", err);
      alert("OTP verification failed: " + ((err as Error).message || err));
    }
  };

  return (
    <div style={{ minHeight: "80vh", padding: 20 }}>
      <div style={{ maxWidth: 540, margin: "0 auto", background: "#fff", padding: 20, borderRadius: 8 }}>
        <h2>Login with Phone (OTP)</h2>

        <div id="recaptcha-container" />

        {!otpSent ? (
          <>
            <label style={{ display: "block", marginTop: 12 }}>Phone number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91XXXXXXXXXX"
              style={{ width: "100%", padding: 8, marginTop: 6 }}
            />
            <div style={{ marginTop: 12 }}>
              <button onClick={sendOtp} style={{ padding: "8px 12px", background: "#2563eb", color: "#fff", borderRadius: 6 }}>
                Send OTP
              </button>
            </div>
          </>
        ) : (
          <>
            <label style={{ display: "block", marginTop: 12 }}>Enter OTP</label>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              style={{ width: "100%", padding: 8, marginTop: 6 }}
            />
            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
              <button onClick={verifyOtp} style={{ padding: "8px 12px", background: "#059669", color: "#fff", borderRadius: 6 }}>
                Verify & Continue
              </button>
              <button onClick={() => { setOtpSent(false); setCode(""); }} style={{ padding: "8px 12px", borderRadius: 6 }}>
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PhoneAuth;
