import {Card, CardTitle, CardDescription} from "@/components/ui/card"
import {BookEmbed} from "@/components/book-embed";
import {books} from "@/lib/books";
import {BooksSchema} from "@/lib/jsonLd";

export default function BooksPage() {
  return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Favorite Books</h1>
        <div className="grid gap-6">
          {books.map((book) => (
              <Card key={book.asin} className="overflow-hidden">
                <div className="flex flex-col sm:flex-row">
                  <div className="w-full sm:w-48 shrink-0">
                    <BookEmbed asin={book.asin} title={book.title}/>
                  </div>
                  <div className="flex flex-col justify-center p-6">
                    <CardTitle>{book.title}</CardTitle>
                    <CardDescription className="mt-1.5">{book.author}</CardDescription>
                  </div>
                </div>
              </Card>
          ))}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(BooksSchema)}}/>
      </div>
  )
}
