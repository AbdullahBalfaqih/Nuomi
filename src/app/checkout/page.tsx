'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/app/layout';

const SALES_WHATSAPP_NUMBER = '966550376786';

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function CheckoutPage() {
  const { items } = useCart();
  const [isMounted, setIsMounted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!name.trim()) {
      setErrorMessage('يرجى كتابة اسمك قبل إرسال رسالة التواصل.');
      return;
    }

    if (items.length === 0) {
      setErrorMessage('سلتك فارغة. أضف منتجًا قبل التواصل مع المبيعات.');
      return;
    }

    const itemsList = items.map((item, index) =>
      `*${index + 1}. ${item.name}*\n` +
      `- الموديل: ${item.model || 'غير محدد'}\n` +
      `- الفئة: ${item.category || 'غير محددة'}\n` +
      `- الكمية: ${item.quantity}`
    ).join('\n\n');

    const message = [
      '*طلب تواصل جديد من Wood Craft*',
      '',
      '*بيانات العميل:*',
      `الاسم: ${name.trim()}`,
      ...(phone.trim() ? [`الهاتف: ${phone.trim()}`] : []),
      '',
      '*المنتجات المطلوبة:*',
      itemsList,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${SALES_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(whatsappUrl, '_blank');

    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setSuccessMessage('تم فتح واتساب وتجهيز الرسالة. أرسلها من نافذة واتساب لإرسال طلب التواصل إلى فريق المبيعات.');
    } else {
      setErrorMessage('تعذر فتح واتساب. اسمح للنوافذ المنبثقة في المتصفح ثم حاول مرة أخرى.');
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="bg-secondary min-h-screen">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-24 sm:py-32">
        <div className="mb-8">
          <Link href="/catalog" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors">
            <ArrowRight className="me-2 h-4 w-4" />
            العودة إلى الكتالوج
          </Link>
        </div>

        <div className="mb-10 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold">تواصل مع فريق المبيعات</h1>
          <p className="mt-3 text-muted-foreground">
            اكتب اسمك ثم أرسل طلبك عبر واتساب. لا يلزم تسجيل الدخول أو الدفع عبر الإنترنت.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="lg:order-last">
            <Card className="bg-background sticky top-24">
              <CardHeader>
                <CardTitle>ملخص المنتجات</CardTitle>
                <CardDescription>تظهر هذه التفاصيل داخل رسالة واتساب.</CardDescription>
              </CardHeader>
              <CardContent>
                {items.length > 0 ? (
                  <div className="space-y-5">
                    {items.map(item => (
                      <div key={item.id} className="flex items-center gap-4">
                        <div className="relative w-20 h-24 rounded-md bg-secondary overflow-hidden shrink-0">
                          {item.imageUrl && <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />}
                        </div>
                        <div className="flex-grow min-w-0">
                          <p className="font-medium truncate">{item.name}</p>
                          <p className="text-sm text-muted-foreground">الموديل: {item.model || 'غير محدد'}</p>
                          <p className="text-sm text-muted-foreground">الكمية: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-6">سلتك فارغة.</p>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="bg-background">
            <CardHeader>
              <CardTitle>بيانات طلب التواصل</CardTitle>
              <CardDescription>الحقل المطلوب هو الاسم.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="customerName">الاسم الكامل <span className="text-destructive">*</span></Label>
                  <Input
                    id="customerName"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    placeholder="اكتب اسمك قبل إرسال الرسالة"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">رقم الهاتف (اختياري)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={event => setPhone(event.target.value)}
                    placeholder="+966..."
                  />
                </div>

                {errorMessage && <p role="alert" className="text-sm text-destructive">{errorMessage}</p>}
                {successMessage && <p role="status" className="text-sm text-green-700">{successMessage}</p>}

                <Button type="submit" size="lg" className="w-full bg-green-600 hover:bg-green-700" disabled={items.length === 0}>
                  <WhatsAppIcon className="h-6 w-6" />
                  تواصل مع المبيعات عبر واتساب
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  سيتم فتح واتساب على رقم المبيعات. أرسل الرسالة من هناك لإتمام طلب التواصل.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
