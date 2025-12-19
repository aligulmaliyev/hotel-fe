import { ShieldX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link } from "react-router"

export default function Forbidden() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8 flex justify-center">
          <div className="rounded-full bg-destructive/10 p-6">
            <ShieldX className="h-16 w-16 text-destructive" strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="mb-3 font-bold text-6xl text-foreground tracking-tight">403</h1>

        <h2 className="mb-4 font-semibold text-2xl text-foreground text-balance">Giriş qadağandır</h2>

        <p className="mb-8 text-muted-foreground leading-relaxed text-balance">
          Bu səhifəyə daxil olmaq üçün icazəniz yoxdur. Əgər bunun səhv olduğunu düşünürsünüzsə, sistem administratoru
          ilə əlaqə saxlayın.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link to="/">Ana səhifəyə qayıt</Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
            <Link to="/orders">Sifarişlər</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
