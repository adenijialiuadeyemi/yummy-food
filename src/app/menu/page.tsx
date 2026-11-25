"use client";

import { useState } from "react";
import Image from "next/image";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import Link from "next/link";

const categories = [
  "All",
  "Breakfast",
  "Dessert",
  "Ice Cream",
  "Noodles",
  "Pasta",
  "Pizza",
  "Rolls",
  "Vegetables",
];

const menuItems = [
  {
    name: "Creamy Alfredo Pasta",
    description:
      "Creamy pasta tossed with parmesan, herbs, and a rich garlic sauce.",
    price: 12.99,
    image: "/images/pasta.jpg",
    category: "Pasta",
    rating: 4.9,
  },
  {
    name: "Margherita Pizza",
    description:
      "Classic pizza topped with tomato sauce, mozzarella, and fresh basil.",
    price: 14.99,
    image: "/images/pizza.jpg",
    category: "Pizza",
    rating: 4.8,
  },
  {
    name: "Chicken Noodles",
    description:
      "Stir-fried noodles with tender chicken, vegetables, and savory sauce.",
    price: 11.99,
    image: "/images/noodles.jpg",
    category: "Noodles",
    rating: 4.7,
  },
  {
    name: "Chocolate Cake",
    description: "Soft chocolate cake layered with smooth chocolate cream.",
    price: 7.99,
    image: "/images/cakes.jpg",
    category: "Dessert",
    rating: 4.9,
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <FrontendLayout>
      <main className="min-h-screen pb-16">
        {/* header */}
        <section className="mx-auto max-w-3xl px-6 pt-10 text-center">
          <p className="text-sm font-medium text-primary">Explore our menu</p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
            Delicious food for every craving
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Browse our selection of delicious meals, desserts, and drinks from
            restaurants near you.
          </p>
        </section>

        {/* category filter */}
        <section className="mx-auto mt-8 max-w-7xl px-6">
          <div className="flex justify-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-white text-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {/* menu */}
        <section className="mx-auto mt-8 max-w-7xl px-6">
          <div>
            <p className="text-sm text-muted">
              {visibleItems.length} delicious meals
            </p>
            <h2 className="mt-1 text-2xl font-bold text-text sm:text-3xl">
              All dishes
            </h2>
          </div>

           {/* dish grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {menuItems.map((dish) => (
          <Link
            key={dish.name}
            href={`/menu/${dish.name.toLowerCase().replaceAll(" ", "-")}`}
            className="group overflow-hidden rounded-xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg"
          >
            {/* image */}
            <div className="relative aspect-4/3 overflow-hidden">
              <Image
                src={dish.image}
                alt={dish.name}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </div>

            {/* content */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-text transition group-hover:text-primary">
                {dish.name}
              </h3>

              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
                {dish.description}
              </p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-primary">
                  ${dish.price.toFixed(2)}
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-lg text-white transition group-hover:bg-primary-hover">
                  +
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
        </section>
      </main>
    </FrontendLayout>
  );
}