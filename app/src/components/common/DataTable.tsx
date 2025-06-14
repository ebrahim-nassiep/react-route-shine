import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, Trash2, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";

export interface TableColumn<T> {
  key: string;
  header: string;
  render: (item: T) => ReactNode;
  className?: string;
}

export interface TableAction<T> {
  icon: typeof Edit | typeof Trash2;
  label: string;
  onClick: (item: T) => void;
  className?: string;
  variant?: "globe" | "userplus" | "edit" | "delete" | "default";
}

interface DataTableProps<T> {
  title: string;
  data: T[];
  columns: TableColumn<T>[];
  actions?: TableAction<T>[];
  loading?: boolean;
  emptyIcon?: React.ComponentType<{ className?: string }>;
  emptyMessage?: string;
  searchQuery?: string;
  onClearSearch?: () => void;
  itemCount?: number;
}

export default function DataTable<T extends { id: string }>({
  title,
  data,
  columns,
  actions = [],
  loading = false,
  emptyIcon: EmptyIcon,
  emptyMessage = "No items found",
  searchQuery,
  onClearSearch,
  itemCount,
}: DataTableProps<T>) {
  const getActionClasses = (variant?: string) => {
    switch (variant) {
      case "edit":
        return "text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300";
      case "delete":
        return "text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300";
      case "globe":
        return "text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300";
      case "userplus":
        return "text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300";
      default:
        return "text-slate-600 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300";
    }
  };

  return (
    <Card
      className="bg-white/80 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 shadow-lg backdrop-blur-sm"
      data-oid="fyx8n_4"
    >
      <CardHeader
        className="border-b border-slate-200 dark:border-slate-700"
        data-oid="opdd85."
      >
        <CardTitle
          className="text-lg font-semibold text-slate-900 dark:text-white"
          data-oid="6z9r:6."
        >
          {title} ({itemCount ?? data.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0" data-oid="csvu50n">
        {loading ? (
          <div
            className="flex items-center justify-center py-12"
            data-oid="voe24oz"
          >
            <RefreshCw
              className="h-6 w-6 animate-spin text-blue-600"
              data-oid="6_-pwxm"
            />
            <span
              className="ml-2 text-slate-600 dark:text-gray-400"
              data-oid="7t490k9"
            >
              Loading...
            </span>
          </div>
        ) : data.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-12"
            data-oid="2b8.te1"
          >
            {EmptyIcon && (
              <EmptyIcon
                className="h-12 w-12 text-gray-400 mb-4"
                data-oid="e09i9j6"
              />
            )}
            <p className="text-gray-500 dark:text-gray-400" data-oid="p19ge2q">
              {emptyMessage}
            </p>
            {searchQuery && onClearSearch && (
              <Button
                variant="outline"
                onClick={onClearSearch}
                className="mt-2"
                data-oid="pktowj8"
              >
                Clear search
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto" data-oid=".drp00b">
            <table className="w-full" data-oid="irow-76">
              <thead
                className="bg-slate-50 dark:bg-slate-700/50"
                data-oid="xr6td9e"
              >
                <tr data-oid="yb_:tmr">
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      className={`px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-gray-400 uppercase tracking-wider ${column.className || ""}`}
                      data-oid="wypz345"
                    >
                      {column.header}
                    </th>
                  ))}
                  {actions.length > 0 && (
                    <th
                      className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-gray-400 uppercase tracking-wider"
                      data-oid=":dqdfcf"
                    >
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody
                className="divide-y divide-slate-200 dark:divide-slate-700"
                data-oid="e5eq2ja"
              >
                {data.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30"
                    data-oid="isg7w.-"
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={`px-6 py-4 whitespace-nowrap ${column.className || ""}`}
                        data-oid="3eod01k"
                      >
                        {column.render(item)}
                      </td>
                    ))}
                    {actions.length > 0 && (
                      <td
                        className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
                        data-oid="2snutdk"
                      >
                        <div
                          className="flex items-center space-x-2"
                          data-oid="xiozufg"
                        >
                          {actions.map((action, index) => (
                            <Button
                              key={index}
                              variant="ghost"
                              size="sm"
                              onClick={() => action.onClick(item)}
                              className={`${getActionClasses(action.variant)} ${action.className || ""}`}
                              title={action.label}
                              data-oid="z8-f4pl"
                            >
                              <action.icon
                                className="h-4 w-4"
                                data-oid="77h5.04"
                              />
                            </Button>
                          ))}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
