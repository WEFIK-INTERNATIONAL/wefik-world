import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProducts } from '@/lib/data/products';
import { USE_CASE_PAGES } from '@/lib/seo/programmatic-data';
import { getPageMetadata } from '@/lib/seo/programmatic-pages';
import { ProgrammaticPageView } from '@/components/seo/programmatic-page-view';

interface Props {
  params: Promise<{ useCase: string }>;
}

export async function generateStaticParams() {
  return [
    { useCase: 'for-agencies' },
    { useCase: 'for-saas' },
    { useCase: 'for-portfolios' },
    { useCase: 'for-dashboards' },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { useCase } = await params;
  const key = `html-templates-${useCase}`;
  const data = USE_CASE_PAGES[key];

  if (!data) return {};

  return getPageMetadata(data, `/html-templates/${useCase}`, await getProducts());
}

export default async function HtmlTemplateUseCasePage({ params }: Props) {
  const { useCase } = await params;
  const key = `html-templates-${useCase}`;
  const data = USE_CASE_PAGES[key];

  if (!data) {
    notFound();
  }

  const products = await getProducts();

  return (
    <ProgrammaticPageView
      data={data}
      parentHub={{ label: 'HTML Templates', url: '/html-templates' }}
      products={products}
      canonicalUrl={`https://www.wefik.world/html-templates/${useCase}`}
    />
  );
}
