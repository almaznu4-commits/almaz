"use client";

import { Button, Card, CardBody, CardHeader } from "@heroui/react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-800 px-4">
      {/* HERO SECTION */}
      <section className="text-center mt-10">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
          Welcome to <span className="text-indigo-600">Almaz Project 🚀</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Мощное веб-приложение, созданное на Next.js с использованием Tailwind и HeroUI.
        </p>
        <Button color="primary" size="lg" variant="shadow">
          Начать
        </Button>
      </section>

      {/* FEATURES SECTION */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 mb-20 w-full max-w-5xl">
        <Card shadow="md" className="hover:shadow-xl transition">
          <CardHeader>
            <h3 className="text-xl font-semibold text-indigo-600">⚡ Быстродействие</h3>
          </CardHeader>
          <CardBody>
            <p>
              Next.js и Turbopack обеспечивают невероятную скорость загрузки и отклик интерфейса.
            </p>
          </CardBody>
        </Card>

        <Card shadow="md" className="hover:shadow-xl transition">
          <CardHeader>
            <h3 className="text-xl font-semibold text-indigo-600">🎨 Современный дизайн</h3>
          </CardHeader>
          <CardBody>
            <p>
              Tailwind CSS + HeroUI позволяют быстро создавать красивые, адаптивные интерфейсы.
            </p>
          </CardBody>
        </Card>

        <Card shadow="md" className="hover:shadow-xl transition">
          <CardHeader>
            <h3 className="text-xl font-semibold text-indigo-600">🔐 Безопасность</h3>
          </CardHeader>
          <CardBody>
            <p>
              Используются лучшие практики защиты данных: HTTPS, JWT и безопасные cookie.
            </p>
          </CardBody>
        </Card>
      </section>
    </main>
  );
}
