import '../globals.css'

import Link from 'next/link'
import { MapPin, Phone } from 'lucide-react'
import { Welcome } from '@/components/welcome'
import { AddressBar } from '@/components/address-bar'
import Header from '@/components/header'
import { Brand, WA } from '@/components/brand'
import { locales, siteRoot, business, phone, whatsapp, mapEmbed, mapSearch, branches } from '@/lib/business'
import { services } from '@/content/services'
import { pages, routes, ui } from '@/content/ui'
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const l = (await params).lang === 'te' ? 'te' : 'en'
  return (
    <html lang={l + '-IN'}>
      <body>
        <a className="skip" href="#main">
          {l === 'en' ? 'Skip to main content' : 'ప్రధాన విషయానికి వెళ్లండి'}
        </a>
        <Welcome l={l} />
        <Header l={l} items={services.map((s) => ({ slug: s.slug, name: s.name[l] }))} />
        <main id="main">{children}</main>
        <section
          className="branchesBand"
          aria-label={l === 'en' ? 'Our Branches' : 'మా శాఖలు'}
        >
          <div className="wrap branchesInner">
            <div className="mainBranchPill">
              <strong>{l === 'en' ? 'Main Branch :' : 'ప్రధాన శాఖ :'}</strong>{' '}
              <span>{business.city[l]}</span>
            </div>
            <p className="branchList">
              <strong className="branchesLabel">
                {l === 'en' ? 'Our Branches :' : 'మా శాఖలు :'}
              </strong>{' '}
              {branches.map((branch, i) => (
                <span key={branch.en}>
                  {i > 0 && (
                    <span className="branchSep" aria-hidden="true">
                      {' '}
                      |{' '}
                    </span>
                  )}
                  {branch[l]}
                </span>
              ))}
            </p>
            <a className="branchesPhone" href={phone}>
              6366888444
            </a>
            <p className="branchesNote">
              {l === 'en'
                ? 'All Branches Available & Online Services'
                : 'అన్ని శాఖలు అందుబాటులో ఉన్నాయి & ఆన్‌లైన్ సేవలు'}
            </p>
          </div>
        </section>
        <footer className="wrap">
          <div className="footerVisit">
            <div>
              <Brand l={l} />
              <AddressBar l={l} />
              <div className="footerActions">
                <a
                  className="footerIconBtn"
                  href={phone}
                  aria-label={`${ui.call[l]} ${business.phone}`}
                  title={business.phone}
                >
                  <Phone aria-hidden size={20} />
                </a>
                <a
                  className="footerIconBtn wa"
                  href={whatsapp}
                  aria-label={ui.wa[l]}
                  title={ui.wa[l]}
                >
                  <WA />
                </a>
                <a
                  className="btn secondary"
                  href={mapSearch}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin aria-hidden size={18} />
                  {l === 'en' ? 'View on Google Maps' : 'గూగుల్ మ్యాప్స్‌లో చూడండి'}
                </a>
              </div>
            </div>
            <iframe
              className="footerMap"
              title={business.name[l] + ', ' + business.city[l]}
              src={mapEmbed(l)}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="footerLinks">
            {routes.slice(1).map((r) => (
              <Link href={siteRoot(l) + '/' + r} key={r}>
                {pages[r][l]}
              </Link>
            ))}
          </div>
          <small>© {business.name[l]}</small>
        </footer>
        <a className="floatWa" href={whatsapp} aria-label={ui.wa[l]}>
          <WA />
        </a>
        <div className="bottom">
          <a href={phone}>
            <Phone size={20} />
            {ui.call[l]}
          </a>
          <a href={whatsapp}>
            <WA />
            {ui.wa[l]}
          </a>
        </div>
      </body>
    </html>
  )
}
