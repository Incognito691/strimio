import { Globe, Building2, Tv } from "lucide-react";
import type { TVShowDetails } from "@/features/movies/types";

interface ProductionDetailsProps {
  show: TVShowDetails;
}

export function ProductionDetails({ show }: ProductionDetailsProps) {
  if (
    !show.production_countries?.length &&
    !show.production_companies?.length &&
    !show.networks?.length
  ) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-1.5 h-12 bg-linear-to-b from-purple-500 to-fuchsia-600 rounded-full" />
        <h2 className="font-outfit text-3xl md:text-4xl font-bold text-white">Production Details</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {show.production_countries && show.production_countries.length > 0 && (
          <div className="p-6 rounded-2xl bg-linear-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
            <div className="flex items-center gap-3 mb-2">
              <Globe className="h-5 w-5 text-blue-400" />
              <span className="text-sm text-gray-400 font-medium">Countries</span>
            </div>
            <p className="text-sm font-medium text-white line-clamp-2">
              {show.production_countries.map(c => c.name).join(", ")}
            </p>
          </div>
        )}
        {show.production_companies && show.production_companies.length > 0 && (
          <div className="p-6 rounded-2xl bg-linear-to-br from-fuchsia-500/10 to-pink-500/10 border border-fuchsia-500/20">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="h-5 w-5 text-fuchsia-400" />
              <span className="text-sm text-gray-400 font-medium">Companies</span>
            </div>
            <p className="text-sm font-medium text-white line-clamp-2">
              {show.production_companies.slice(0, 2).map(c => c.name).join(", ")}
            </p>
          </div>
        )}
        {show.networks && show.networks.length > 0 && (
          <div className="p-6 rounded-2xl bg-linear-to-br from-purple-500/10 to-indigo-500/10 border border-purple-500/20">
            <div className="flex items-center gap-3 mb-2">
              <Tv className="h-5 w-5 text-purple-400" />
              <span className="text-sm text-gray-400 font-medium">Networks</span>
            </div>
            <p className="text-sm font-medium text-white line-clamp-2">
              {show.networks.map(n => n.name).join(", ")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
