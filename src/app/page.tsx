import { HomePageIntro } from "@/components/home-page-intro";
import { StreetscapePortfolio } from "@/components/streetscape-portfolio";

export default function Home() {
	return (
		<main className="w-full">
			<HomePageIntro />
			<StreetscapePortfolio />
		</main>
	);
}
