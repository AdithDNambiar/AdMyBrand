// components/Contact.tsx
export default function Contact() {
  return (
    <section className="px-6 py-20 bg-gray-100 dark:bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-10">Contact Us</h2>
      <form className="max-w-xl mx-auto grid gap-4">
        <input placeholder="Your Name" className="p-3 rounded border" />
        <input placeholder="Your Email" type="email" className="p-3 rounded border" />
        <textarea placeholder="Your Message" className="p-3 rounded border rows-5" />
        <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">Send Message</button>
      </form>
    </section>
  );
}
