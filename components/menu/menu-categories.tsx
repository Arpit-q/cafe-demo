"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Leaf, Wheat, Milk } from "lucide-react"

type DietaryTag = "vegetarian" | "vegan" | "gluten-free"

interface MenuItem {
  name: string
  description: string
  price: string
  image: string
  tags?: DietaryTag[]
}

interface MenuCategory {
  id: string
  label: string
  items: MenuItem[]
}

const dietaryIcons: Record<DietaryTag, { icon: typeof Leaf; label: string; color: string }> = {
  vegetarian: { icon: Leaf, label: "Vegetarian", color: "text-green-600" },
  vegan: { icon: Leaf, label: "Vegan", color: "text-emerald-600" },
  "gluten-free": { icon: Wheat, label: "Gluten Free", color: "text-amber-600" },
}

const menuData: MenuCategory[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    items: [
      { name: "Classic Eggs Benedict", description: "Two poached eggs on toasted English muffin with Canadian bacon, hollandaise sauce, served with breakfast potatoes", price: "$16", image: "/images/brunch.jpg" },
      { name: "Avocado Toast", description: "Sourdough toast topped with smashed avocado, poached eggs, cherry tomatoes, and microgreens", price: "$14", image: "/images/sandwich.jpg", tags: ["vegetarian"] },
      { name: "Belgian Waffles", description: "Fluffy waffles with fresh seasonal berries, whipped cream, and pure maple syrup", price: "$15", image: "/images/pancakes.jpg", tags: ["vegetarian"] },
      { name: "Granola Bowl", description: "House-made granola with Greek yogurt, local honey, and seasonal fruits", price: "$12", image: "/images/dessert.jpg", tags: ["vegetarian", "gluten-free"] },
      { name: "Smoked Salmon Bagel", description: "Everything bagel with cream cheese, smoked salmon, capers, red onion, and fresh dill", price: "$18", image: "/images/sandwich.jpg" },
      { name: "Breakfast Burrito", description: "Scrambled eggs, black beans, avocado, cheddar cheese, and pico de gallo in a warm tortilla", price: "$14", image: "/images/sandwich.jpg", tags: ["vegetarian"] },
    ],
  },
  {
    id: "brunch",
    label: "Brunch",
    items: [
      { name: "Shakshuka", description: "Baked eggs in spiced tomato sauce with feta cheese, served with crusty bread", price: "$18", image: "/images/brunch.jpg", tags: ["vegetarian"] },
      { name: "French Toast", description: "Thick-cut brioche dipped in vanilla custard, topped with caramelized bananas and maple syrup", price: "$16", image: "/images/pancakes.jpg", tags: ["vegetarian"] },
      { name: "Smoked Salmon Plate", description: "Premium smoked salmon with cream cheese, capers, red onion, and a fresh bagel", price: "$22", image: "/images/sandwich.jpg" },
      { name: "Brunch Burger", description: "Wagyu beef patty with fried egg, aged cheddar, bacon, and truffle aioli on brioche bun", price: "$19", image: "/images/sandwich.jpg" },
      { name: "Eggs Florentine", description: "Poached eggs on spinach and English muffin with hollandaise sauce", price: "$17", image: "/images/brunch.jpg", tags: ["vegetarian"] },
      { name: "Chicken & Waffles", description: "Crispy fried chicken with Belgian waffles, honey butter, and maple syrup", price: "$21", image: "/images/pancakes.jpg" },
    ],
  },
  {
    id: "lunch",
    label: "Lunch",
    items: [
      { name: "Truffle Pasta", description: "Fresh tagliatelle with black truffle, wild mushrooms, and aged parmesan", price: "$24", image: "/images/pasta.jpg", tags: ["vegetarian"] },
      { name: "Grilled Salmon", description: "Atlantic salmon with citrus glaze, seasonal vegetables, and quinoa pilaf", price: "$28", image: "/images/pasta.jpg", tags: ["gluten-free"] },
      { name: "Caesar Salad", description: "Crisp romaine, anchovies, croutons, aged parmesan, and house-made Caesar dressing", price: "$16", image: "/images/sandwich.jpg" },
      { name: "Wagyu Steak Sandwich", description: "Sliced Wagyu beef on ciabatta with caramelized onions, arugula, and horseradish aioli", price: "$26", image: "/images/sandwich.jpg" },
      { name: "Buddha Bowl", description: "Quinoa, roasted vegetables, chickpeas, avocado, and tahini dressing", price: "$18", image: "/images/brunch.jpg", tags: ["vegan", "gluten-free"] },
      { name: "Lobster Roll", description: "Fresh Maine lobster with lemon aioli on a butter-toasted brioche roll", price: "$32", image: "/images/sandwich.jpg" },
    ],
  },
  {
    id: "dinner",
    label: "Dinner",
    items: [
      { name: "Filet Mignon", description: "8oz prime beef tenderloin with truffle butter, roasted potatoes, and seasonal vegetables", price: "$45", image: "/images/pasta.jpg", tags: ["gluten-free"] },
      { name: "Pan-Seared Duck", description: "Duck breast with cherry reduction, sweet potato puree, and braised greens", price: "$38", image: "/images/pasta.jpg", tags: ["gluten-free"] },
      { name: "Seafood Risotto", description: "Creamy arborio rice with shrimp, scallops, and saffron", price: "$34", image: "/images/pasta.jpg", tags: ["gluten-free"] },
      { name: "Mushroom Wellington", description: "Wild mushrooms and spinach in puff pastry with red wine reduction", price: "$28", image: "/images/pasta.jpg", tags: ["vegetarian"] },
      { name: "Rack of Lamb", description: "Herb-crusted lamb with mint pesto, roasted potatoes, and grilled asparagus", price: "$42", image: "/images/pasta.jpg", tags: ["gluten-free"] },
      { name: "Butternut Squash Ravioli", description: "House-made ravioli with sage brown butter and toasted walnuts", price: "$26", image: "/images/pasta.jpg", tags: ["vegetarian"] },
    ],
  },
  {
    id: "coffee",
    label: "Coffee",
    items: [
      { name: "Signature Espresso", description: "Single-origin beans, expertly crafted with rich crema", price: "$4.50", image: "/images/espresso.jpg", tags: ["vegan", "gluten-free"] },
      { name: "Oat Milk Latte", description: "Smooth espresso with creamy oat milk and beautiful latte art", price: "$6", image: "/images/latte-art.jpg", tags: ["vegan", "gluten-free"] },
      { name: "Cold Brew Reserve", description: "24-hour steeped perfection, available with nitro infusion", price: "$6.50", image: "/images/cold-brew.jpg", tags: ["vegan", "gluten-free"] },
      { name: "Affogato", description: "Vanilla bean gelato drowned in a double shot of espresso", price: "$8", image: "/images/espresso.jpg", tags: ["vegetarian", "gluten-free"] },
      { name: "Mocha", description: "Rich espresso with premium chocolate and steamed milk", price: "$6", image: "/images/latte-art.jpg", tags: ["vegetarian"] },
      { name: "Cappuccino", description: "Classic Italian style with perfect foam and espresso balance", price: "$5", image: "/images/espresso.jpg", tags: ["vegetarian", "gluten-free"] },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      { name: "Chocolate Lava Cake", description: "Warm cake with molten chocolate center, served with vanilla ice cream", price: "$12", image: "/images/dessert.jpg", tags: ["vegetarian"] },
      { name: "Tiramisu", description: "Classic Italian dessert with mascarpone, espresso-soaked ladyfingers, and cocoa", price: "$11", image: "/images/dessert.jpg", tags: ["vegetarian"] },
      { name: "Crème Brûlée", description: "Silky vanilla custard with caramelized sugar crust", price: "$10", image: "/images/dessert.jpg", tags: ["vegetarian", "gluten-free"] },
      { name: "Seasonal Fruit Tart", description: "Buttery pastry shell with vanilla pastry cream and fresh fruits", price: "$9", image: "/images/dessert.jpg", tags: ["vegetarian"] },
      { name: "New York Cheesecake", description: "Creamy cheesecake with berry compote and whipped cream", price: "$11", image: "/images/dessert.jpg", tags: ["vegetarian"] },
      { name: "Affogato al Cioccolato", description: "Chocolate gelato with espresso and chocolate shavings", price: "$10", image: "/images/dessert.jpg", tags: ["vegetarian", "gluten-free"] },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      { name: "Fresh Orange Juice", description: "Freshly squeezed daily from Valencia oranges", price: "$6", image: "/images/cold-brew.jpg", tags: ["vegan", "gluten-free"] },
      { name: "House Lemonade", description: "Fresh lemon juice with a hint of lavender and honey", price: "$5", image: "/images/cold-brew.jpg", tags: ["vegan", "gluten-free"] },
      { name: "Berry Smoothie", description: "Mixed berries, banana, and Greek yogurt", price: "$8", image: "/images/cold-brew.jpg", tags: ["vegetarian", "gluten-free"] },
      { name: "Matcha Latte", description: "Ceremonial grade matcha with your choice of milk", price: "$6", image: "/images/latte-art.jpg", tags: ["vegetarian", "gluten-free"] },
      { name: "Hot Chocolate", description: "Premium Belgian chocolate with steamed milk and whipped cream", price: "$5", image: "/images/espresso.jpg", tags: ["vegetarian"] },
      { name: "Chai Latte", description: "House-spiced chai with steamed milk and honey", price: "$5.50", image: "/images/latte-art.jpg", tags: ["vegetarian"] },
    ],
  },
]

export function MenuCategories() {
  const [activeCategory, setActiveCategory] = useState("breakfast")
  const currentCategory = menuData.find((cat) => cat.id === activeCategory)

  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 sticky top-20 bg-cream/95 backdrop-blur-sm py-4 z-30 -mx-4 px-4">
          {menuData.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all",
                activeCategory === category.id
                  ? "bg-coffee text-cream shadow-lg"
                  : "bg-warm-white text-charcoal hover:bg-coffee/10"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Dietary Legend */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {Object.entries(dietaryIcons).map(([key, { icon: Icon, label, color }]) => (
            <div key={key} className="flex items-center gap-2 text-sm text-charcoal/70">
              <Icon className={cn("w-4 h-4", color)} />
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentCategory?.items.map((item) => (
            <div
              key={item.name}
              className="group bg-warm-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-gold text-charcoal px-4 py-2 rounded-full text-sm font-semibold">
                  {item.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-serif text-xl font-semibold text-coffee group-hover:text-gold transition-colors">
                    {item.name}
                  </h3>
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex gap-1 flex-shrink-0">
                      {item.tags.map((tag) => {
                        const { icon: Icon, color } = dietaryIcons[tag]
                        return (
                          <div
                            key={tag}
                            className="w-6 h-6 rounded-full bg-cream flex items-center justify-center"
                            title={dietaryIcons[tag].label}
                          >
                            <Icon className={cn("w-3.5 h-3.5", color)} />
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
                <p className="text-charcoal/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
