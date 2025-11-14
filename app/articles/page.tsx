"use client"

import { useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Search, Calendar, User } from "lucide-react"

interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  author: string
  date: string
  category: string
  readTime: number
  image: string
}

const articles: Article[] = [
  {
    id: "1",
    slug: "understanding-life-path-numbers",
    title: "Understanding Life Path Numbers",
    excerpt:
      "Discover how your life path number shapes your personality, talents, and destiny. Learn what your number reveals about your true calling.",
    author: "Sarah Numerologist",
    date: "Nov 15, 2024",
    category: "Life Path",
    readTime: 8,
    image: "/life-path-numbers-numerology.jpg",
  },
  {
    id: "2",
    slug: "angel-numbers-meanings",
    title: "Angel Numbers: Divine Messages Through Numerology",
    excerpt:
      "Explore the spiritual significance of repeating numbers and how guardian angels communicate through numerical sequences.",
    author: "Michael Spiritual Guide",
    date: "Nov 10, 2024",
    category: "Angel Numbers",
    readTime: 6,
    image: "/angel-numbers-spiritual-guidance.jpg",
  },
  {
    id: "3",
    slug: "destiny-numbers-explained",
    title: "Destiny Numbers Explained",
    excerpt:
      "Uncover the power of your destiny number and how it guides you toward your life purpose and greatest achievements.",
    author: "Emma Divine Numbers",
    date: "Nov 5, 2024",
    category: "Destiny",
    readTime: 7,
    image: "/destiny-numbers-personal-journey.jpg",
  },
  {
    id: "4",
    slug: "numerology-compatibility",
    title: "Numerology and Relationship Compatibility",
    excerpt:
      "Learn how numerology reveals compatibility between partners and helps create harmonious, meaningful relationships.",
    author: "Rachel Love Numbers",
    date: "Oct 28, 2024",
    category: "Relationships",
    readTime: 10,
    image: "/relationship-numerology-compatibility.jpg",
  },
  {
    id: "5",
    slug: "master-numbers-power",
    title: "The Power of Master Numbers",
    excerpt:
      "Understand the rare and powerful master numbers 11, 22, and 33, and how they elevate spiritual consciousness.",
    author: "David Master Numbers",
    date: "Oct 22, 2024",
    category: "Master Numbers",
    readTime: 9,
    image: "/master-numbers-11-22-33.jpg",
  },
  {
    id: "6",
    slug: "numerology-career-path",
    title: "Using Numerology to Find Your Perfect Career",
    excerpt:
      "Discover how numerology can guide you toward the right career path and professional fulfillment aligned with your essence.",
    author: "Lisa Career Guidance",
    date: "Oct 15, 2024",
    category: "Career",
    readTime: 8,
    image: "/career-numerology-professional-path.jpg",
  },
]

export default function ArticlesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = ["All", ...new Set(articles.map((a) => a.category))]

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-primary/10 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-4">
                Numerology Articles & Insights
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our collection of articles exploring the mysteries of numbers and their profound impact on your
                life.
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative mb-8">
                <Search className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
                <Input
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 py-3 text-base rounded-full border-primary/20"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary/50 text-foreground hover:bg-secondary"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredArticles.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-lg text-muted-foreground">No articles found matching your search.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.map((article) => (
                  <Link key={article.id} href={`/articles/${article.slug}`}>
                    <Card className="h-full overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden bg-secondary">
                        <img
                          src={article.image || "/placeholder.svg"}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col h-full">
                        <div className="mb-3">
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                            {article.category}
                          </span>
                        </div>

                        <h3 className="font-heading text-xl font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {article.title}
                        </h3>

                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-grow">{article.excerpt}</p>

                        {/* Meta */}
                        <div className="space-y-2 border-t border-border pt-4">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <User size={14} />
                            <span>{article.author}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Calendar size={14} />
                              <span>{article.date}</span>
                            </div>
                            <span>{article.readTime} min read</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
