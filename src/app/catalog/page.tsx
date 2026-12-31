
'use client';

import { motion } from 'framer-motion';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Loader2, Search, ListFilter } from 'lucide-react';
import { categories, Product } from '@/lib/products';
import { useCart } from '@/app/layout';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';
import { getSupabaseBrowserClient } from '@/lib/supabase-client';
import React, { Suspense, useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import a from "./1.jpg";
import B from "./2.png";

const preferredCoverProducts: Record<string, string> = {
  'اكسسوارات مطابخ': 'اكسسوار وجه درج المونيوم صغير JANE',
  'اكسسوارات خزائن': 'علاقة ملابس متحركة 80 - 100 سم رالفي',
};

function CatalogContent() {
    const { addToCart, openCart } = useCart();
    const { toast } = useToast();
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = getSupabaseBrowserClient();
    const catalogHeroImage = PlaceHolderImages.find((img) => img.id === 'catalog-hero');
    const categoryKitchenImage = PlaceHolderImages.find(p => p.id === 'category-kitchen-accessories');
    const categoryCabinetImage = PlaceHolderImages.find(p => p.id === 'category-cabinet-accessories');

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const searchParams = useSearchParams();
    const categoryFromUrl = searchParams.get('category');

    useEffect(() => {
        if (categoryFromUrl && categories.some((category) => category.name === categoryFromUrl)) {
            setSelectedCategory(categoryFromUrl);
        }
    }, [categoryFromUrl]);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching products:', error);
                toast({ title: 'فشل في جلب المنتجات', description: error.message, variant: 'destructive' });
            } else {
                setAllProducts(data as Product[]);
            }
            setLoading(false);
        };

        fetchProducts();
    }, [supabase, toast]);


    const handleAddToCart = (product: Product) => {
        addToCart(product, 1);
        toast({
          title: `تمت الإضافة إلى السلة`,
          description: `${product.name} تمت إضافته إلى سلتك.`,
          action: (
            <ToastAction altText="عرض السلة" onClick={openCart}>
              عرض السلة
            </ToastAction>
          ),
        });
    };

    const handleShowCategoryProducts = (categoryName: string) => {
        setSearchTerm('');
        setSelectedCategory(categoryName);
    };

    const isFiltering = useMemo(() => searchTerm.trim() !== '' || selectedCategory !== 'all', [searchTerm, selectedCategory]);

    const filteredAndSortedProducts = useMemo(() => {
        let products = [...allProducts];

        if (isFiltering) {
            if (selectedCategory !== 'all') {
                products = products.filter(p => p.category === selectedCategory);
            }

            if (searchTerm) {
                products = products.filter(p =>
                    p.name.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            products.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        }

        return products;
    }, [allProducts, selectedCategory, searchTerm, isFiltering]);

  const renderProductCard = (product: Product, pIndex: number) => (
     <motion.div
        key={product.id}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: pIndex * 0.05, ease: 'easeOut' }}
        className="group"
      >
        <Link href={`/product/${product.id}`} className="block">
          <div className="bg-secondary/50 p-4 rounded-2xl overflow-hidden flex flex-col h-full">
            <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-muted">
              {product.imageUrl ? (
                  <Image src={product.imageUrl} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
              ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">لا توجد صورة</div>
              )}
            </div>
            <h3 className="font-headline text-lg font-medium truncate text-foreground">{product.name}</h3>
            <div className="flex justify-end items-center mt-2">
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full w-9 h-9 bg-white shadow-sm z-10"
                onClick={(e) => {
                  e.preventDefault();
                  handleAddToCart(product);
                }}
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Link>
      </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-background"
    >
      <Header />
      <main>
        <header className="relative h-screen min-h-[700px] w-full text-white flex items-center justify-center text-center">
            {catalogHeroImage && (
                      <Image
                          src={a}
                          alt="Contact support"
                          fill
                          className="object-fill"   // ← Stretch
                      />
            )}
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 p-4">
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold text-sm mb-4">
                        كتالوج الإكسسوارات
                    </div>
                    <h1 className="font-headline text-5xl md:text-7xl font-bold">
                        اللمسات النهائية المثالية
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-stone-200">
                        استكشف مجموعتنا المختارة من إكسسوارات المطابخ والخزائن المصممة لإضافة الأناقة والوظائف إلى مساحتك.
                    </p>
                </motion.div>
            </div>
        </header>

              <div className="py-4 bg-secondary border-b">
                  <div className="container mx-auto px-4 md:px-6">

                      {/* الصف الأول: البحث + الفلاتر */}
                      <div className="flex flex-col md:flex-row items-center gap-4">
                          <div className="relative w-full md:flex-grow">
                              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                              <Input
                                  placeholder="ابحث عن منتج..."
                                  className="ps-10 h-11"
                                  value={searchTerm}
                                  onChange={(e) => setSearchTerm(e.target.value)}
                              />
                          </div>

                      </div>

                  </div>
              </div>



        <div className="py-16 sm:py-24">
            <div className="container mx-auto px-4 md:px-6">
              <div className="mb-12 flex flex-col items-center gap-4 text-center">
                <h2 className="font-headline text-3xl font-bold">الأصناف</h2>
                <ToggleGroup
                    type="single"
                    value={selectedCategory}
                    onValueChange={(value) => {
                        if (value) {
                            setSelectedCategory(value);
                        }
                    }}
                    className="bg-background rounded-lg p-1 flex-wrap"
                    aria-label="تصفية حسب الصنف"
                >
                    <ToggleGroupItem value="all">الكل</ToggleGroupItem>
                    {categories.map(cat => (
                        <ToggleGroupItem key={cat.name} value={cat.name}>
                            {cat.name}
                        </ToggleGroupItem>
                    ))}
                </ToggleGroup>
              </div>
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                </div>
              ) : isFiltering ? (
                    filteredAndSortedProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                            {filteredAndSortedProducts.map(renderProductCard)}
                        </div>
                    ) : (
                        <div className="text-center py-24">
                            <ListFilter className="h-16 w-16 mx-auto text-muted-foreground/30" strokeWidth={1}/>
                            <h3 className="mt-4 text-xl font-semibold">لم يتم العثور على منتجات</h3>
                            <p className="mt-2 text-muted-foreground">حاول تغيير معايير البحث أو الفلترة.</p>
                        </div>
                    )
              ) : (
                                  <div className="space-y-24">
                                      {categories.map(category => {
                                          const categoryProducts = allProducts.filter(p => p.category === category.name);
                                          if (categoryProducts.length === 0) {
                                              return (
                                                  <section key={category.name} className="relative">
                                                      <div className="rounded-2xl border border-dashed border-border bg-secondary/30 p-8 text-center">
                                                          <h2 className="font-headline text-4xl font-bold">{category.name}</h2>
                                                          <p className="mt-4 text-lg text-muted-foreground">{category.description}</p>
                                                          <p className="mt-4 text-muted-foreground">المنتجات ستُضاف قريبًا.</p>
                                                      </div>
                                                  </section>
                                              );
                                          }
                                          const categoryCoverProduct =
                                            categoryProducts.find(product => product.imageUrl && product.name === preferredCoverProducts[category.name]) ||
                                            categoryProducts.find(product => product.imageUrl);
                                          const fallbackCategoryImage =
                                            category.name === 'اكسسوارات مطابخ'
                                              ? categoryKitchenImage?.imageUrl
                                              : category.name === 'اكسسوارات خزائن'
                                                ? categoryCabinetImage?.imageUrl
                                                : category.imageUrl || undefined;
                                          const categoryImage = categoryCoverProduct?.imageUrl || fallbackCategoryImage;

                                          return (
                                              <section key={category.name} className="relative">
                                                  <div className="grid md:grid-cols-2 gap-12 items-center">
                                                      <div className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
                                                          {categoryImage && <Image src={categoryImage} alt={categoryCoverProduct?.name || category.name} fill className="object-cover" />}
                                                      </div>
                                                      <div className="md:pe-12 text-center md:text-right">
                                                          <h2 className="font-headline text-4xl md:text-5xl font-bold">{category.name}</h2>
                                                          <p className="mt-4 text-lg text-muted-foreground max-w-md mx-auto md:mx-0">{category.description}</p>
                                                          <Button
                                                              type="button"
                                                              className="mt-6 rounded-full px-6 font-semibold"
                                                              onClick={() => handleShowCategoryProducts(category.name)}
                                                          >
                                                              عرض كل المنتجات
                                                          </Button>
                                                      </div>
                                                  </div>
                                                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12">
                                                      {categoryProducts.slice(0, 4).map(renderProductCard)}
                                                  </div>
                                              </section>

                                          )
                                      })}
                                  </div>
              )}
            </div>
        </div>
      </main>
      <Footer />
    </motion.div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
