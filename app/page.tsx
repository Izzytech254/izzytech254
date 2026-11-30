import PortfolioApp from '@/components/PortfolioApp';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function HomePage() {
  return (
    <PortfolioApp
      initialProjects={PORTFOLIO_DATA.fallbackProjects}
      initialProjectSource="fallback"
    />
  );
}
