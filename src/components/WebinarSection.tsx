import Image from 'next/image'
import Link from 'next/link'

const WebinarSection = () => {
  return (
    <Link href={"/webinar/stock-market-analysis"}>
        <Image src={"/images/WebinarWebBanner.png"} alt='Stock Market Analysis Webinar' height={400} width={1200} className='hidden md:flex w-full object-cover'/>
        <Image src={"/images/WebinarMobileBanner.png"} alt='Stock Market Analysis Webinar' height={400} width={1200} className='flex md:hidden w-full object-cover'/>
    </Link>
  )
}

export default WebinarSection
