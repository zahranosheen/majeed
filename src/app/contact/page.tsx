export default function Contact() {
  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-4xl font-bold text-pink-800 mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 max-w-2xl mb-6">
        Have questions or want to know more about our collection?  
        We’d love to hear from you! Reach out to us through the details below.
      </p>

      {/* Contact Information */}
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <p className="text-gray-700 mb-2">
          📍 Address: 123 Fashion Street, Karachi, Pakistan
        </p>
        <p className="text-gray-700 mb-2">📞 Phone: +92 300 1234567</p>
        <p className="text-gray-700 mb-4">📧 Email: info@ladiesbags.com</p>

        {/* Contact Form */}
        <form className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-2 border rounded-md"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-2 border rounded-md"
            required
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="p-2 border rounded-md"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-pink-600 text-white py-2 rounded-md hover:bg-pink-700"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
