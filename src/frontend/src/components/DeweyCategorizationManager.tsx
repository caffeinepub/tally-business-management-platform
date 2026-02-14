import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  BookOpen, 
  ChevronRight, 
  Search, 
  Filter,
  Package,
  FileText,
  Folder,
  FolderTree,
  Hash
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';

// Dewey Decimal Classification System (simplified)
export const DEWEY_CATEGORIES = {
  '000': { name: 'Computer Science, Information & General Works', color: 'bg-blue-100 text-blue-800' },
  '100': { name: 'Philosophy & Psychology', color: 'bg-purple-100 text-purple-800' },
  '200': { name: 'Religion', color: 'bg-indigo-100 text-indigo-800' },
  '300': { name: 'Social Sciences', color: 'bg-green-100 text-green-800' },
  '400': { name: 'Language', color: 'bg-yellow-100 text-yellow-800' },
  '500': { name: 'Science', color: 'bg-cyan-100 text-cyan-800' },
  '600': { name: 'Technology', color: 'bg-orange-100 text-orange-800' },
  '700': { name: 'Arts & Recreation', color: 'bg-pink-100 text-pink-800' },
  '800': { name: 'Literature', color: 'bg-rose-100 text-rose-800' },
  '900': { name: 'History & Geography', color: 'bg-amber-100 text-amber-800' },
};

export const DEWEY_SUBCATEGORIES: Record<string, Record<string, string>> = {
  '000': {
    '000': 'Computer Science',
    '010': 'Bibliography',
    '020': 'Library & Information Sciences',
    '030': 'General Encyclopedic Works',
    '040': 'Unassigned',
    '050': 'General Serial Publications',
    '060': 'General Organizations & Museums',
    '070': 'News Media, Journalism & Publishing',
    '080': 'General Collections',
    '090': 'Manuscripts & Rare Books',
  },
  '600': {
    '600': 'Technology (Applied Sciences)',
    '610': 'Medicine & Health',
    '620': 'Engineering',
    '630': 'Agriculture',
    '640': 'Home & Family Management',
    '650': 'Management & Public Relations',
    '660': 'Chemical Engineering',
    '670': 'Manufacturing',
    '680': 'Manufacture for Specific Uses',
    '690': 'Building & Construction',
  },
  '700': {
    '700': 'Arts',
    '710': 'Landscaping & Area Planning',
    '720': 'Architecture',
    '730': 'Sculpture',
    '740': 'Drawing & Decorative Arts',
    '750': 'Painting',
    '760': 'Graphic Arts',
    '770': 'Photography',
    '780': 'Music',
    '790': 'Sports, Games & Entertainment',
  },
};

interface DeweyCategorizationManagerProps {
  items: any[];
  onCategorySelect?: (category: string) => void;
  onItemUpdate?: (itemId: string, category: string) => void;
}

export default function DeweyCategorizationManager({ 
  items = [], 
  onCategorySelect,
  onItemUpdate 
}: DeweyCategorizationManagerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMainCategory, setSelectedMainCategory] = useState<string>('');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('');
  const [viewMode, setViewMode] = useState<'hierarchy' | 'list'>('hierarchy');

  const getItemsByCategory = (mainCat: string, subCat?: string) => {
    return items.filter(item => {
      const itemCategory = item.deweyCategory || '';
      if (subCat) {
        return itemCategory.startsWith(subCat);
      }
      return itemCategory.startsWith(mainCat);
    });
  };

  const getCategoryStats = () => {
    const stats: Record<string, number> = {};
    Object.keys(DEWEY_CATEGORIES).forEach(cat => {
      stats[cat] = getItemsByCategory(cat).length;
    });
    return stats;
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = !selectedMainCategory || 
      (item.deweyCategory || '').startsWith(selectedMainCategory);
    
    const matchesSubCategory = !selectedSubCategory || 
      (item.deweyCategory || '').startsWith(selectedSubCategory);
    
    return matchesSearch && matchesCategory && matchesSubCategory;
  });

  const categoryStats = getCategoryStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-tech">
          <BookOpen className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Dewey Decimal Classification</h2>
          <p className="text-muted-foreground">
            Hierarchical subject-based organization system
          </p>
        </div>
      </div>

      {/* Search and View Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, description, or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={viewMode} onValueChange={(v: any) => setViewMode(v)}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hierarchy">Hierarchy View</SelectItem>
                <SelectItem value="list">List View</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {viewMode === 'hierarchy' ? (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Categories */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <FolderTree className="h-4 w-4" />
                Main Categories
              </CardTitle>
              <CardDescription>
                Select a primary classification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px] pr-4">
                <div className="space-y-2">
                  {Object.entries(DEWEY_CATEGORIES).map(([code, category]) => (
                    <button
                      key={code}
                      onClick={() => {
                        setSelectedMainCategory(code);
                        setSelectedSubCategory('');
                        onCategorySelect?.(code);
                      }}
                      className={`
                        w-full p-3 rounded-lg border-2 text-left transition-all duration-200
                        ${selectedMainCategory === code 
                          ? 'border-primary bg-primary/5 shadow-sm' 
                          : 'border-border hover:border-primary/30 hover:bg-muted/50'
                        }
                      `}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={category.color}>
                          {code}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {categoryStats[code] || 0}
                        </Badge>
                      </div>
                      <p className="text-sm font-medium">{category.name}</p>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Subcategories */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Folder className="h-4 w-4" />
                Subcategories
              </CardTitle>
              <CardDescription>
                {selectedMainCategory 
                  ? `Divisions of ${DEWEY_CATEGORIES[selectedMainCategory]?.name}`
                  : 'Select a main category first'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedMainCategory && DEWEY_SUBCATEGORIES[selectedMainCategory] ? (
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-2">
                    {Object.entries(DEWEY_SUBCATEGORIES[selectedMainCategory]).map(([code, name]) => {
                      const count = getItemsByCategory(selectedMainCategory, code).length;
                      return (
                        <button
                          key={code}
                          onClick={() => {
                            setSelectedSubCategory(code);
                            onCategorySelect?.(code);
                          }}
                          className={`
                            w-full p-3 rounded-lg border-2 text-left transition-all duration-200
                            ${selectedSubCategory === code 
                              ? 'border-primary bg-primary/5 shadow-sm' 
                              : 'border-border hover:border-primary/30 hover:bg-muted/50'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <Badge variant="outline" className="text-xs">
                              {code}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {count}
                            </Badge>
                          </div>
                          <p className="text-sm">{name}</p>
                        </button>
                      );
                    })}
                  </div>
                </ScrollArea>
              ) : (
                <div className="h-[500px] flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Folder className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Select a main category to view subcategories</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Items in Selected Category */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Package className="h-4 w-4" />
                Items
              </CardTitle>
              <CardDescription>
                {filteredItems.length} items in selected category
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px] pr-4">
                {filteredItems.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p className="text-sm">No items in this category</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-lg border-2 border-border hover:border-primary/30 hover:bg-muted/50 transition-all duration-200"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-semibold text-sm">{item.name}</h4>
                          {item.deweyCategory && (
                            <Badge variant="outline" className="text-xs flex-shrink-0">
                              <Hash className="h-3 w-3 mr-1" />
                              {item.deweyCategory}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {item.description}
                        </p>
                        {item.quantity !== undefined && (
                          <div className="mt-2">
                            <Badge variant="secondary" className="text-xs">
                              Qty: {item.quantity.toString()}
                            </Badge>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      ) : (
        /* List View */
        <Card>
          <CardHeader>
            <CardTitle>All Items</CardTitle>
            <CardDescription>
              {filteredItems.length} items found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredItems.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No items found</p>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg border-2 border-border hover:border-primary/30 hover:bg-muted/50 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold truncate">{item.name}</h4>
                          {item.deweyCategory && (
                            <Badge 
                              className={
                                DEWEY_CATEGORIES[item.deweyCategory.substring(0, 3)]?.color || 
                                'bg-gray-100 text-gray-800'
                              }
                            >
                              <Hash className="h-3 w-3 mr-1" />
                              {item.deweyCategory}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {item.description}
                        </p>
                        {item.deweyCategory && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {DEWEY_CATEGORIES[item.deweyCategory.substring(0, 3)]?.name}
                            {DEWEY_SUBCATEGORIES[item.deweyCategory.substring(0, 3)]?.[item.deweyCategory] && 
                              ` → ${DEWEY_SUBCATEGORIES[item.deweyCategory.substring(0, 3)][item.deweyCategory]}`
                            }
                          </p>
                        )}
                      </div>
                      {item.quantity !== undefined && (
                        <Badge variant="secondary">
                          Qty: {item.quantity.toString()}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Category Distribution</CardTitle>
          <CardDescription>
            Items organized by Dewey Decimal Classification
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {Object.entries(DEWEY_CATEGORIES).map(([code, category]) => (
              <div
                key={code}
                className="p-3 rounded-lg border-2 border-border text-center"
              >
                <Badge className={`${category.color} mb-2`}>
                  {code}
                </Badge>
                <p className="text-2xl font-bold">{categoryStats[code] || 0}</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {category.name}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
