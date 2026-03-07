"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const menuCategories = [
  {
    id: "breakfast",
    label: "Breakfast",
    items: [
      { name: "Classic Eggs Benedict", price: "$16", desc: "Poached eggs, hollandaise, English muffin" },
      { name: "Avocado Toast", price: "$14", desc: "Sourdough, smashed avocado, poached egg" },
      { name: "Belgian Waffles", price: "$15", desc: "Fresh berries, whipped cream, maple syrup" },
      { name: "Granola Bowl", price: "$12", desc: "Greek yogurt, honey, seasonal fruits" },
    ],
  },
  {
    id: "brunch",
    label: "Brunch",
    items: [
      { name: "Shakshuka", price: "$18", desc: "Baked eggs, tomato sauce, crusty bread" },
      { name: "French Toast", price: "$16", desc: "Brioche, vanilla custard, caramelized bananas" },
      { name: "Smoked Salmon Plate", price: "$22", desc: "Cream cheese, capers, red onion, bagel" },
      { name: "Brunch Burger", price: "$19", desc: "Wagyu beef, fried egg, truffle aioli" },
    ],
  },
  {
    id: "lunch",
    label: "Lunch",
    items: [
      { name: "Truffle Pasta", price: "$24", desc: "Fresh tagliatelle, black truffle, parmesan" },
      { name: "Grilled Salmon", price: "$28", desc: "Citrus glaze, seasonal vegetables, quinoa" },
      { name: "Caesar Salad", price: "$16", desc: "Romaine, anchovies, croutons, aged parmesan" },
      { name: "Wagyu Steak Sandwich", price: "$26", desc: "Ciabatta, caramelized onions, rocket" },
    ],
  },
  {
    id: "coffee",
    label: "Coffee",
    items: [
      { name: "Signature Espresso", price: "$4.50", desc: "Single origin, rich and bold" },
      { name: "Oat Milk Latte", price: "$6", desc: "Smooth, creamy, with latte art" },
      { name: "Cold Brew Reserve", price: "$6.50", desc: "24-hour steeped, nitro optional" },
      { name: "Affogato", price: "$8", desc: "Vanilla gelato, double shot espresso" },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      { name: "Chocolate Lava Cake", price: "$12", desc: "Molten center, vanilla ice cream" },
      { name: "Tiramisu", price: "$11", desc: "Classic Italian, mascarpone, espresso" },
      { name: "Crème Brûlée", price: "$10", desc: "Vanilla bean, caramelized sugar" },
      { name: "Seasonal Fruit Tart", price: "$9", desc: "Pastry cream, fresh fruits, glaze" },
    ],
  },
]

export function MenuPreview() {
  const [activeTab, setActiveTab] = useState("breakfast")
  const activeCategory = menuCategories.find((cat) => cat.id === activeTab)

  return (
    <section className="py-24 bg-cream">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Discover
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee mt-4 mb-6">
            Our Menu
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto text-lg leading-relaxed">
            From morning favorites to evening indulgences, explore our carefully
            curated selection of dishes and beverages.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-medium transition-all",
                activeTab === category.id
                  ? "bg-coffee text-cream"
                  : "bg-warm-white text-charcoal hover:bg-coffee/10"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="max-w-3xl mx-auto">
          <div className="grid gap-6">
            {activeCategory?.items.map((item, index) => (
              <div
                key={item.name}
                className="flex justify-between items-start p-6 bg-warm-white rounded-xl hover:shadow-md transition-shadow"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-1">
                  <h3 className="font-serif text-xl font-semibold text-coffee mb-1">
                    {item.name}
                  </h3>
                  <p className="text-charcoal/60 text-sm">{item.desc}</p>
                </div>
                <span className="text-gold font-semibold text-lg ml-4">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="bg-coffee text-cream hover:bg-coffee/90 rounded-full px-8"
          >
            <Link href="/menu">View Full Menu</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
