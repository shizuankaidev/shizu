import { Hero } from '../components/about/Hero'
import { AboutIntro } from '../components/about/AboutIntro'
import { Skills } from '../components/about/Skills'
import { Principles } from '../components/about/Principles'
import { AboutCta } from '../components/about/AboutCta'

export function AboutPage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <Skills />
      <Principles />
      <AboutCta />
    </>
  )
}
