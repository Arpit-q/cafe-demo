import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MenuHero } from "@/components/menu/menu-hero"
import { MenuCategories } from "@/components/menu/menu-categories"

export const metadata = {
  title: "Menu | Aurora Cafe",
  description: "Explore our full menu of artisan coffee, gourmet dishes, and delectable desserts at Aurora Cafe.",
}

export default function MenuPage() {
  return (
    <main>
      <Navbar />
      <MenuHero />
      <MenuCategories />
      <Footer />
    </main>
  )
}
