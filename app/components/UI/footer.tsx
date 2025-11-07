"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 py-6 mt-12 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          © {new Date().getFullYear()} Almaz Project. Все права защищены.
        </p>
        <div className="flex gap-4 mt-3 sm:mt-0">
          <a href="https://github.com" target="_blank" className="text-gray-600 hover:text-blue-500 dark:text-gray-300">
            GitHub
          </a>
          <a href="https://t.me" target="_blank" className="text-gray-600 hover:text-blue-500 dark:text-gray-300">
            Telegram
          </a>
          <a href="mailto:almaz@example.com" className="text-gray-600 hover:text-blue-500 dark:text-gray-300">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
