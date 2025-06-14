import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, RefreshCw, Download, Filter } from "lucide-react";

interface SearchAndActionsProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  onRefresh: () => void;
  onExport?: () => void;
  onFilter?: () => void;
  placeholder?: string;
  showExport?: boolean;
  showFilter?: boolean;
}

export default function SearchAndActions({
  searchQuery,
  onSearch,
  onRefresh,
  onExport,
  onFilter,
  placeholder = "Search...",
  showExport = true,
  showFilter = true,
}: SearchAndActionsProps) {
  return (
    <Card
      className="bg-white/80 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 shadow-lg backdrop-blur-sm mb-6"
      data-oid="cge2l69"
    >
      <CardContent className="p-6" data-oid="gcfh5si">
        <div
          className="flex flex-col sm:flex-row gap-4 items-center justify-between"
          data-oid="yyux9s0"
        >
          <div className="relative flex-1 max-w-md" data-oid="0p55twr">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4"
              data-oid="tkfm8u_"
            />
            <Input
              placeholder={placeholder}
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              className="pl-10"
              data-oid="_km_pd6"
            />
          </div>
          <div className="flex gap-2" data-oid="9omso8y">
            <Button variant="outline" onClick={onRefresh} data-oid=":h6j6:s">
              <RefreshCw className="h-4 w-4 mr-2" data-oid="u30i7q3" />
              Refresh
            </Button>
            {showExport && onExport && (
              <Button variant="outline" onClick={onExport} data-oid="8q_z4qo">
                <Download className="h-4 w-4 mr-2" data-oid="hj2vi-_" />
                Export
              </Button>
            )}
            {showFilter && onFilter && (
              <Button variant="outline" onClick={onFilter} data-oid="1bubixj">
                <Filter className="h-4 w-4 mr-2" data-oid="29hxph4" />
                Filter
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
