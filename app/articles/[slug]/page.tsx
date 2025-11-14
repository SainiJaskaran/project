import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Button } from "@/components/ui/button"
import { Calendar, User, Clock, ArrowLeft } from "lucide-react"

interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  category: string
  readTime: number
  image: string
}

const articlesData: Record<string, Article> = {
  "understanding-life-path-numbers": {
    id: "1",
    slug: "understanding-life-path-numbers",
    title: "Understanding Life Path Numbers",
    excerpt:
      "Discover how your life path number shapes your personality, talents, and destiny. Learn what your number reveals about your true calling.",
    content: `Life Path Numbers are one of the most important aspects of numerology. Calculated from your birth date, your Life Path Number reveals your natural talents, abilities, and life purpose.

Each Life Path Number carries unique characteristics and challenges. Understanding your number helps you navigate life decisions with greater clarity and confidence.

The Life Path Numbers range from 1 to 9, with Master Numbers 11, 22, and 33 carrying special significance. Each number has distinct traits and potential.

Life Path 1 individuals are natural leaders and pioneers. They possess strong willpower and ambition, often creating new paths where none existed before. These are independent thinkers who thrive on innovation and taking charge.

Life Path 2 individuals are peacemakers and diplomats. They excel at collaboration and understanding others' perspectives. These sensitive souls bring harmony and balance to their relationships and environments.

Life Path 3 individuals are creative and communicative. With natural charisma and artistic talents, they express themselves through various mediums. They bring joy and inspiration to those around them.

Understanding your Life Path Number is just the beginning. Combine this knowledge with your Destiny Number, Soul Urge Number, and Personal Year cycles for a complete numerological profile.`,
    author: "Sarah Numerologist",
    date: "Nov 15, 2024",
    category: "Life Path",
    readTime: 8,
    image: "/life-path-numbers-numerology-spiritual.jpg",
  },
  "angel-numbers-meanings": {
    id: "2",
    slug: "angel-numbers-meanings",
    title: "Angel Numbers: Divine Messages Through Numerology",
    excerpt:
      "Explore the spiritual significance of repeating numbers and how guardian angels communicate through numerical sequences.",
    content: `Angel Numbers are recurring number sequences that carry spiritual messages and guidance from the divine realm. When you repeatedly see certain numbers, it's no coincidence—it's a message meant for you.

The most common Angel Numbers include:

111 - Alignment and manifestation. Your thoughts are becoming reality. Stay positive and focused on what you desire.

222 - Trust and balance. This number encourages you to have faith in your journey and maintain equilibrium in all areas of life.

333 - Protection and creativity. Your guardian angels are with you, encouraging you to express your authentic self.

444 - Stability and foundation. This grounded number suggests you're on the right path and protected.

555 - Change and transformation. Prepare for positive shifts and new opportunities coming your way.

666 - Harmony and peace. This number reminds you to focus on love, family, and your spiritual connection.

777 - Spiritual awakening and enlightenment. You're aligned with your higher purpose.

888 - Abundance and success. This powerful number signals incoming prosperity and achievement.

999 - Completion and spiritual maturity. One chapter ends as another begins.

When you see repeating numbers, pause and notice your thoughts and feelings. These messages are tailored to your current circumstances and spiritual journey. Trust the guidance coming through these divine numbers.`,
    author: "Michael Spiritual Guide",
    date: "Nov 10, 2024",
    category: "Angel Numbers",
    readTime: 6,
    image: "/angel-numbers-divine-spiritual-guidance.jpg",
  },
  "destiny-numbers-explained": {
    id: "3",
    slug: "destiny-numbers-explained",
    title: "Destiny Numbers Explained",
    excerpt:
      "Uncover the power of your destiny number and how it guides you toward your life purpose and greatest achievements.",
    content: `Your Destiny Number, calculated from your full birth name, reveals your life's purpose and the path you're meant to walk. While your Life Path Number shows your natural talents, your Destiny Number shows what you're called to achieve.

The Destiny Number provides insight into:
- Your natural talents and abilities
- The opportunities that will come your way
- The direction your life is meant to take
- Your ultimate potential and achievements

Calculating your Destiny Number is simple: assign each letter a number (A=1, B=2... Z=26), add all values together, and reduce to a single digit (or Master Number).

Each Destiny Number carries specific meanings:

Destiny 1: You're meant to be a leader and innovator. Your path involves pioneering new frontiers and creating positive change.

Destiny 2: You're called to be a peacemaker and collaborator. Your gift is bringing harmony and understanding to conflicts.

Destiny 3: You're meant to express yourself creatively. Your path involves bringing joy, inspiration, and beauty to the world.

Destiny 4: You're called to build solid foundations. Your strength lies in creating stability, order, and lasting structures.

Destiny 5: You're meant to experience freedom and adventure. Your path involves embracing change and helping others adapt.

Your Destiny Number doesn't limit you—it empowers you by showing you where your greatest potential lies. Embrace your destiny and watch your life align with your true purpose.`,
    author: "Emma Divine Numbers",
    date: "Nov 5, 2024",
    category: "Destiny",
    readTime: 7,
    image: "/destiny-numbers-life-purpose-journey.jpg",
  },
  "numerology-compatibility": {
    id: "4",
    slug: "numerology-compatibility",
    title: "Numerology and Relationship Compatibility",
    excerpt:
      "Learn how numerology reveals compatibility between partners and helps create harmonious, meaningful relationships.",
    content: `Numerology offers profound insights into relationship compatibility by comparing the numerical vibrations of partners. Understanding these dynamics can help create stronger, more harmonious connections.

Life Path compatibility is the primary factor in numerology-based relationship analysis. Certain numbers naturally complement each other, while others require more work and understanding.

Compatible Life Path Combinations:

1 & 5: Both adventurous and independent. They understand each other's need for freedom while building something meaningful together.

2 & 9: The peacemaker and the humanitarian. Together they create deep emotional connections and shared values.

3 & 6: The creative and the caregiver. They balance each other well, with 3 bringing inspiration and 6 providing stability.

4 & 8: Both grounded and ambitious. They work well together building solid foundations and achieving success.

6 & 9: The caregiver and the humanitarians. Both nurturing and compassionate, they create deeply fulfilling partnerships.

However, compatibility is about more than just Life Path Numbers. Consider:
- Personal Year Numbers (especially important for major relationship decisions)
- Expression Numbers (how you naturally express yourself)
- Soul Urge Numbers (what you truly desire)

Even numbers that don't naturally align can create beautiful partnerships with understanding, effort, and mutual respect. Numerology is a tool for understanding, not destiny. Use it to strengthen your relationships.`,
    author: "Rachel Love Numbers",
    date: "Oct 28, 2024",
    category: "Relationships",
    readTime: 10,
    image: "/relationship-numerology-compatibility-love.jpg",
  },
  "master-numbers-power": {
    id: "5",
    slug: "master-numbers-power",
    title: "The Power of Master Numbers",
    excerpt:
      "Understand the rare and powerful master numbers 11, 22, and 33, and how they elevate spiritual consciousness.",
    content: `Master Numbers are the rare and powerful numbers 11, 22, and 33. They're considered double-digit numbers that possess heightened spiritual significance and are not reduced to single digits.

People with Master Numbers in their charts often experience intense life lessons and greater opportunities for spiritual growth and transformation.

Master Number 11: The Intuitive Visionary
11 represents intuition, insight, and spiritual awareness. Those with Master Number 11 are spiritual messengers meant to inspire and enlighten others. They often experience heightened intuition and psychic abilities. The challenge: managing nervous energy and staying grounded while balancing idealism with reality.

Master Number 22: The Master Builder
22 is the most powerful Master Number, representing the ability to turn dreams into reality. Those with Master Number 22 have the potential to create lasting legacies and significant impact. They're natural leaders with vision and practical ability. The challenge: avoiding perfectionism and self-doubt that can paralyze action.

Master Number 33: The Master Healer
33 represents compassion, healing, and spiritual mastery. Those with Master Number 33 are called to serve humanity with love and wisdom. They possess extraordinary emotional intelligence and healing abilities. The challenge: not sacrificing their own needs while caring for others.

Master Numbers carry greater responsibility. The spiritual gifts they bring come with the duty to use them wisely for the highest good. If you have Master Numbers in your numerology chart, understand that your journey may be more intense, but your potential for positive impact is extraordinary.`,
    author: "David Master Numbers",
    date: "Oct 22, 2024",
    category: "Master Numbers",
    readTime: 9,
    image: "/master-numbers-11-22-33-spiritual-power.jpg",
  },
  "numerology-career-path": {
    id: "6",
    slug: "numerology-career-path",
    title: "Using Numerology to Find Your Perfect Career",
    excerpt:
      "Discover how numerology can guide you toward the right career path and professional fulfillment aligned with your essence.",
    content: `Your numerology chart contains valuable insights about your ideal career path and professional fulfillment. By understanding your numbers, you can align your work with your natural talents and life purpose.

Your Destiny Number reveals your professional calling:

Destiny 1: Entrepreneur, leader, manager, or innovator. You're meant to pioneer new ventures and lead organizations.

Destiny 2: Team player, mediator, counselor, or diplomat. You excel in roles requiring cooperation and understanding.

Destiny 3: Creative professional, artist, writer, or entertainer. Your talents shine in expressive, creative fields.

Destiny 4: Organizer, planner, accountant, or builder. You excel in structured, foundational roles.

Destiny 5: Sales, marketing, travel, or change management. Dynamic, flexible careers suit your nature.

Destiny 6: Teaching, counseling, nursing, or service roles. Helping professions fulfill your purpose.

Destiny 7: Research, analysis, spirituality, or philosophy. Your path involves deep thinking and wisdom.

Destiny 8: Business, finance, management, or entrepreneurship. Success and material achievement are your domains.

Destiny 9: Humanitarian work, nonprofit leadership, or global causes. Your purpose involves serving humanity.

Beyond your Destiny Number, consider your Personal Year cycle. During a "1 Personal Year," opportunities for new ventures appear. During a "5 Personal Year," career changes and adventures are likely.

Use numerology not as a limitation but as guidance. Your chart shows where your greatest potential and fulfillment lie. Trust these insights as you make professional decisions and navigate your career journey.`,
    author: "Lisa Career Guidance",
    date: "Oct 15, 2024",
    category: "Career",
    readTime: 8,
    image: "/career-numerology-professional-path-purpose.jpg",
  },
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = articlesData[slug]

  if (!article) {
    return (
      <>
        <Navbar />
        <main className="pt-32 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-heading text-4xl font-bold text-foreground mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">Sorry, this article doesn't exist.</p>
            <Link href="/articles">
              <Button>Back to Articles</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="pt-20 min-h-screen">
        {/* Hero Section with Overlay Title */}
        <div className="relative h-96 w-full overflow-hidden bg-secondary">
          {/* Background Image */}
          <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-full object-cover" />
          {/* Dark overlay and title positioning */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />

          {/* Title Overlay */}
          <div className="absolute inset-0 flex items-end p-8">
            <div className="max-w-3xl w-full">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-semibold text-accent bg-accent/80 px-3 py-1 rounded-full">
                  {article.category}
                </span>
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-white drop-shadow-lg">{article.title}</h1>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <article className="py-16 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Back Button */}
            <Link href="/articles" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
              <ArrowLeft size={16} />
              <span>Back to Articles</span>
            </Link>

            {/* Meta Information */}
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground border-b border-border pb-6 mb-8">
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{article.readTime} min read</span>
              </div>
            </div>

            {/* Article Body */}
            <div className="prose prose-invert max-w-none">
              {article.content.split("\n\n").map((paragraph, index) => (
                <p key={index} className="text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* CTA Section */}
            <div className="mt-16 p-8 bg-primary/10 border border-primary/20 rounded-xl text-center">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                Ready to Discover Your Numerology?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Schedule a personalized consultation to explore how numerology can guide your journey.
              </p>
              <Link href="/appointment">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
