import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useFooterVisible } from '@/hooks/useFooterVisible'
import { useLanguage } from '@/i18n/LanguageContext'
import { cn } from '@/lib/utils'

const socialLinks = [
  { label: 'YAMATO', href: 'https://yamato.digital/' },
  { label: 'Newsletter', href: 'https://pulsodiario.igonigonzalez.com' },
]

export function Navigation() {
  const activeSection = useActiveSection()
  const footerVisible = useFooterVisible()
  const { t, locale } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'work', label: t.nav.work },
    { id: 'education', label: t.nav.education },
    { id: 'mentoring', label: t.nav.mentoring },
    { id: 'writing', label: t.nav.writing },
    { id: 'speaking', label: t.nav.speaking },
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-start md:hidden">
        <div className="relative">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="relative flex h-11 w-11 -ml-2 items-center justify-center text-white mix-blend-difference focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? t.nav.close : t.nav.menu}
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span className={cn('absolute left-0 top-0 h-px w-full origin-center bg-current transition-transform duration-300 ease-out', mobileMenuOpen && 'translate-y-[6.5px] rotate-45')} />
              <span className={cn('absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current transition-opacity duration-300 ease-out', mobileMenuOpen && 'opacity-0')} />
              <span className={cn('absolute left-0 bottom-0 h-px w-full origin-center bg-current transition-transform duration-300 ease-out', mobileMenuOpen && '-translate-y-[6.5px] -rotate-45')} />
            </span>
          </button>
          <div id="mobile-nav" className={cn('flex flex-col items-start gap-3 mt-6 transition-all duration-300', mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none')}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn('text-sm text-white mix-blend-difference transition-all duration-300 relative py-1', 'hover:opacity-60', activeSection === item.id && 'after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white')}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white mix-blend-difference hover:opacity-60 transition-opacity">
              {link.label}
            </a>
          ))}
          <span className="text-white/30 mix-blend-difference">·</span>
          <Link to="/" className={`text-sm mix-blend-difference transition-opacity ${locale === 'es' ? 'text-white' : 'text-white/50 hover:opacity-60'}`}>ES</Link>
          <Link to="/en" className={`text-sm mix-blend-difference transition-opacity ${locale === 'en' ? 'text-white' : 'text-white/50 hover:opacity-60'}`}>EN</Link>
        </div>
      </div>

      <div className="hidden md:block fixed top-0 right-0 z-50 p-6 md:p-10">
        <div className="flex items-center gap-6 justify-end">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white mix-blend-difference hover:opacity-60 transition-opacity">
              {link.label}
            </a>
          ))}
          <span className="text-white/30 mix-blend-difference">·</span>
          <Link to="/" className={`text-sm mix-blend-difference transition-opacity ${locale === 'es' ? 'text-white' : 'text-white/50 hover:opacity-60'}`}>ES</Link>
          <Link to="/en" className={`text-sm mix-blend-difference transition-opacity ${locale === 'en' ? 'text-white' : 'text-white/50 hover:opacity-60'}`}>EN</Link>
        </div>
      </div>

      <nav className={cn('hidden md:block fixed bottom-0 right-0 z-50 p-6 md:p-10 transition-[opacity,visibility] duration-300', footerVisible && 'opacity-0 invisible')}>
        <div className="flex flex-col items-end gap-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={cn('text-sm text-white mix-blend-difference transition-all duration-300 relative py-1', 'hover:opacity-60', activeSection === item.id && 'after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white')}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  )
}
