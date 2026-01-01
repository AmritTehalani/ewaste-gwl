export default function HelpWidget() {
  const phone = "919516907440"; // your support number
  const message = encodeURIComponent(
    "Hi, I need help regarding my e-waste pickup."
  );

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        width: 260,
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 14,
        boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
        zIndex: 999,
        fontFamily: "system-ui",
      }}
    >
      <p style={{ fontWeight: 600, marginBottom: 6 }}>
        Need help with pickup?
      </p>

      <p style={{ fontSize: 13, color: "#555", marginBottom: 12 }}>
        Call or WhatsApp our support team
      </p>

      <div style={{ display: "flex", gap: 10 }}>
        <a
          href={`tel:${phone}`}
          style={{
            flex: 1,
            textAlign: "center",
            padding: "8px 0",
            borderRadius: 8,
            background: "#f3f4f6",
            textDecoration: "none",
            color: "#111",
            fontWeight: 500,
          }}
        >
          📞 Call
        </a>

        <a
          href={`https://wa.me/${phone}?text=${message}`}
          target="_blank"
          rel="noreferrer"
          style={{
            flex: 1,
            textAlign: "center",
            padding: "8px 0",
            borderRadius: 8,
            background: "#dcfce7",
            textDecoration: "none",
            color: "#065f46",
            fontWeight: 500,
          }}
        >
          💬 WhatsApp
        </a>
      </div>
    </div>
  );
}
