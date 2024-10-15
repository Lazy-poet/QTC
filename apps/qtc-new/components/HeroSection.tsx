import dynamic from 'next/dynamic'
import Feature1 from '@qtc-repo/assets/images/feature-1.png'
import Feature2 from '@qtc-repo/assets/images/feature-2.png'
import Feature3 from '@qtc-repo/assets/images/feature-3.png'
import Feature4 from '@qtc-repo/assets/images/feature-4.png'

export const _data = [
  {
    href: 'https://www.itv.com/thismorning/articles/did-you-know-you-can-get-ppi-payout-tax-back',
    image: Feature1,
  },

  {
    href: 'https://www.dailymail.co.uk/news/article-8610431/New-PPI-gold-rush-Ruling-hidden-fees-spark-millions-fresh-payout-claims.html',
    image: Feature2,
  },
  {
    href: 'https://www.mirror.co.uk/money/martin-lewis-tells-millions-brits-21425465',
    image: Feature3,
  },
  {
    href: 'https://www.bbc.co.uk/news/business-15701101',
    image: Feature4,
  },
]

const Spinner = dynamic(() => import('@/components/BackdropSpinner'))
const QtcHero = dynamic(() => import('@/components/QtcHero'), {
  loading: () => <Spinner />,
})
const Features = dynamic(() => import('@qtc-repo/ui/components/Features/Features'), {
  loading: () => <Spinner />,
})

const HeroSection = () => {
  return (
    <>
      <section className="bg-gradient-to-b from-gray-50 to-transparent dark:from-gray-900 dark:to-gray-900">
        <QtcHero />
      </section>

      <Features features={_data} header="PPI tax refunds has featured on" />
    </>
  )
}

export default HeroSection
