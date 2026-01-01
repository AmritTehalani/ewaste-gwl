export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8 space-y-6">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
          <p className="mt-2 text-gray-600">
            Need help with pickup, pricing, or order changes?  
            Our support team is here to help.
          </p>
        </div>

        {/* CONTACT METHODS */}
        <div className="grid sm:grid-cols-3 gap-4">
<br />
          {/* CALL */}
          <a
            href="tel:9516907440"
            className="flex flex-col items-center justify-center border rounded-lg p-4 hover:bg-gray-50 transition"
          >
            <span className="text-2xl">📞</span>
            <span className="mt-2 font-medium">Call Us</span>
            <span className="text-sm text-gray-600">+91 95169 07440</span>
          </a>
<br />
          {/* WHATSAPP */}
          <a
            href="https://wa.me/919516907440"
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center border rounded-lg p-4 hover:bg-green-50 transition"
          >
            <span className="text-2xl">💬</span>
            <span className="mt-2 font-medium">WhatsApp</span>
            <span className="text-sm text-gray-600">Chat with support</span>
          </a>
<br />
          {/* EMAIL */}
          <a
            href="mailto:tehalaniamrit@gmail.com"
            className="flex flex-col items-center justify-center border rounded-lg p-4 hover:bg-blue-50 transition"
          >
            <span className="text-2xl">📧</span>
            <span className="mt-2 font-medium">Email</span>
            <span className="text-sm text-gray-600">
              tehalaniamrit@gmail.com
            </span>
          </a>
        </div>
<br />
        {/* INFO BOX */}
        <div className="border-t pt-4 space-y-2 text-gray-700">
          <p>🕘 <strong>Support Hours:</strong> 8 AM – 7 PM</p>
          <p>📍 <strong>Service Area:</strong> Gwalior only</p>
          <p>🚚 <strong>Pickup:</strong> Free & confirmed before arrival</p>
        </div>

        {/* NOTE */}
        <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-700">
          For urgent changes to pickup time or address, please call or WhatsApp us
          before the scheduled pickup.
        </div>
      </div>
    </div>
  );
}
