import { HighlightName } from '@/components/highlight-name'
import Link from 'next/link'
import { Fragment } from 'react'
import { connection } from 'next/server'
import { panchangamWeek } from '@/lib/panchangam'
import { notFound } from 'next/navigation'
import { paths, details, metadata, schema } from '@/lib/seo'
import { legal } from '@/content/info'
import { spiritual } from '@/content/home'
import { services } from '@/content/services'
import { locales, type Lang } from '@/lib/business'
import {
  About,
  Faq,
  Cards,
  ServicePage,
  SpiritualPage,
  Gallery,
  Details,
  CTA,
  Testimonials,
} from '@/components/common'
import { Home } from '@/components/home'
import { Signs } from '@/components/signs'
import { Calendar } from '@/components/astro'
import { EnquiryForm } from '@/components/interactive'
import { ContactForm } from '@/components/contact-form'
type Params = { params: Promise<{ lang: Lang; slug?: string[] }> }
export function generateStaticParams() {
  return paths.map((path) => ({ slug: path ? path.split('/') : [] }))
}
async function parse({ params }: Params) {
  const { lang: l, slug } = await params
  const path = slug?.join('/') ?? ''
  if (!paths.includes(path) || !locales.includes(l)) notFound()
  return { l, path } as const
}
export async function generateMetadata(props: Params) {
  const { path, l } = await parse(props)
  return metadata(path, l)
}
export default async function Page(props: Params) {
  const { path, l } = await parse(props)
  const { s, ritual, title, description, crumbs } = details(path, l)
  if (path === 'panchangam') await connection()
  const info = legal[path as keyof typeof legal]
  const topics = [
    ...services,
    ...spiritual
      .filter((item) => !item.bookingSlug)
      .map((item) => ({ slug: item.slug, name: item.title })),
  ]
  const options = topics.map((s) => s.name[l])
  const slugs = topics.map((s) => s.slug)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema(path, l)).replace(/</g, '\\u003c'),
        }}
      />
      {path ? (
        <div className="mast">
          <div className="wrap">
            <div
              role="navigation"
              className="crumbs"
              aria-label={l === 'en' ? 'Breadcrumb' : 'పేజీ మార్గం'}
            >
              {crumbs.map((c, i) => (
                <Fragment key={c.url}>
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page">
                      <HighlightName>{c.name}</HighlightName>
                    </span>
                  ) : (
                    <Link href={new URL(c.url).pathname + new URL(c.url).hash}>
                      <HighlightName>{c.name}</HighlightName>
                    </Link>
                  )}
                </Fragment>
              ))}
            </div>
            <h1>
              <HighlightName>{title}</HighlightName>
            </h1>
            {!info && (
              <p>
                <HighlightName>{description}</HighlightName>
              </p>
            )}
          </div>
        </div>
      ) : (
        <Home l={l} />
      )}
      {path === 'about' && (
        <>
          <About l={l} full />
          <Testimonials />
          <Faq l={l} />
        </>
      )}
      {path === 'services' && (
        <div className="wrap blockpad">
          <Cards l={l} />
        </div>
      )}
      {s && <ServicePage s={s} l={l} />}
      {ritual && <SpiritualPage item={ritual} l={l} />}
      {path === 'gallery' && <Gallery l={l} />}
      {path === 'horoscope' && (
        <div className="wrap blockpad">
          <Signs l={l} full />
        </div>
      )}
      {path === 'panchangam' && (
        <div className="wrap narrow blockpad">
          <Calendar l={l} initial={panchangamWeek(new Date(), l)} />
        </div>
      )}
      {path === 'book' && (
        <div className="wrap narrow blockpad">
          <EnquiryForm l={l} options={options} slugs={slugs} />
        </div>
      )}
      {path === 'contact' && (
        <div className="wrap split blockpad">
          <ContactForm l={l} />
          <Details l={l} />
        </div>
      )}
      {info && (
        <div className="wrap narrow blockpad prose">
          {info.map(([h, t]) => (
            <section key={h.en}>
              <h2>{h[l]}</h2>
              <p>
                <HighlightName>{t[l]}</HighlightName>
              </p>
            </section>
          ))}
        </div>
      )}
      {!['contact', 'book'].includes(path) && <CTA l={l} home={!path} />}
    </>
  )
}
