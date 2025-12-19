import { Button } from "@/components/ui/button"
import { Home, Search } from "lucide-react"
import { Link } from "react-router"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* 404 Number */}
        <div className="space-y-4">
          <h1 className="text-9xl font-bold text-foreground/10 select-none">404</h1>
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold text-foreground">Səhifə tapılmadı</h2>
            <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
              Axtardığınız səhifə mövcud deyil və ya köçürülüb. Zəhmət olmasa URL-i yoxlayın və ya əsas səhifəyə
              qayıdın.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button asChild size="lg" className="min-w-[200px]">
            <Link to="/orders" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              İdarə Panelinə Qayıt
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="min-w-[200px] bg-transparent">
            <Link to="/orders" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              Əsas Səhifə
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}