import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { useHomeContent } from "@/hooks/use-content";

export function Footer() {
  const { data: homeContent } = useHomeContent();

  return (
    <footer className="bg-slate-900 text-slate-400 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold shadow-lg">
                {homeContent?.candidateListNumber || "AL"}
              </div>
              <span className="text-white text-xl font-bold">
                {homeContent?.allianceName || "ALIANZA POR EL CAMBIO"}
              </span>
            </div>
            <p className="mb-6">
              Trabajando por un futuro mejor para Carlos Antonio López.
              Honestidad, transparencia y compromiso real con el pueblo.
            </p>
            <div className="flex gap-4">
              {homeContent?.facebookUrl && (
                <a href={homeContent.facebookUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {homeContent?.instagramUrl && (
                <a href={homeContent.instagramUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {homeContent?.twitterUrl && (
                <a href={homeContent.twitterUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>{homeContent?.address || "Carlos Antonio López, Itapúa, Paraguay"}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+{homeContent?.whatsappNumber || "595981123456"}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>{homeContent?.contactEmail || "contacto@electoralpro.com"}</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#hero" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#propuestas" className="hover:text-white transition-colors">Propuestas</a></li>
              <li><a href="#actividades" className="hover:text-white transition-colors">Actividades</a></li>
              <li><a href="/auth" className="hover:text-white transition-colors">Admin</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© 2026 Plataforma Electoral. Carlos Antonio López, Itapúa.</p>
        </div>
      </div>
    </footer>
  );
}
