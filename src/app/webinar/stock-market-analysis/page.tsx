import StockMarketAnalysisWebinar from '@/components/StockMarketAnalysisWebinar'
import StockMarketWebinarEmbed from '@/components/StockMarketWebinar';

export const metadata = {
  title: "Webinar - Stock Market Analysis | Prashanti Academy",
  description:
    "Presented by Rajat Prasad. Learn market foundations, fundamental & technical analysis, investment products, portfolio & currency essentials, and an overview of algorithmic trading.",
};

const StockMarketAnalysisWebinarPage = () => {
  return (
    // <StockMarketAnalysisWebinar/>
    <StockMarketWebinarEmbed/>
  )
}

export default StockMarketAnalysisWebinarPage
