export default function Contact() {
  return (
    <section className="py-32 px-4 bg-white dark:bg-gray-800">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">
          Contact Me
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          Want to work together? Reach out via email or LinkedIn!
        </p>
        <a
          href="mailto:youremail@example.com"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          Email Me
        </a>
      </div>
    </section>
  );
}
