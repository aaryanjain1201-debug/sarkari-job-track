import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Sarkari Naukri Blog — Exam Tips, Guides & Updates | Sarkari Govt Job",
  description:
    "Sarkari Govt Job blog mein padhein SSC CGL, UPSC, Banking, Railway aur anya sarkari exams ki complete guides, preparation tips, aur latest updates. Hinglish mein samjhein.",
  keywords: [
    "sarkari naukri blog",
    "government job tips",
    "SSC CGL guide",
    "UPSC preparation",
    "banking exam tips",
    "railway jobs",
    "sarkari exam guide",
  ],
  openGraph: {
    title: "Sarkari Naukri Blog — Sarkari Govt Job",
    description: "SSC, UPSC, Banking, Railway — sabki complete guides Hinglish mein.",
  },
};

export default function BlogPage() {
  const categories = [...new Set(blogPosts.map((p) => p.category))];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Sarkari Naukri <span className="text-[#FF6B35]">Blog</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            SSC, UPSC, Banking, Railway, Police — sabhi exams ki complete guides,
            preparation tips aur latest updates ek hi jagah. Hinglish mein samjhein.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((cat) => (
            <Badge
              key={cat}
              className="bg-[#FF6B35]/10 text-[#FF6B35] hover:bg-[#FF6B35]/20 cursor-pointer"
            >
              {cat}
            </Badge>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="h-full hover:shadow-lg transition-all duration-200 group overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-[#FF6B35]/10 text-[#FF6B35] border-0">
                      {post.category}
                    </Badge>
                  </div>
                  <h2 className="text-lg font-semibold mb-2 group-hover:text-[#FF6B35] transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {post.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-3 text-sm text-[#FF6B35] font-medium">
                    Padhein <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
