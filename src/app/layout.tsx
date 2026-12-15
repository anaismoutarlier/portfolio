import type { Metadata } from "next";
import { Space_Grotesk, Caveat } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const spaceSans = Space_Grotesk({
	variable: "--font-space-sans",
});

const agencyFb = localFont({
	src: "../fonts/agencyr.ttf",
	variable: "--font-agency-fb",
});

const firaCode = localFont({
	src: "../fonts/FiraCode-Regular.ttf",
	variable: "--font-fira-code",
});

const caveat = Caveat({
	variable: "--font-caveat",
});

export const metadata: Metadata = {
	title: "Anaïs Moutarlier Fullstack Software Engineer",
	description:
		"From authorization engines and workflow automation to tricky word games, I enjoy making complex systems intuitive, reliable, and genuinely useful. Based in California. Building for the web.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${spaceSans.variable} ${agencyFb.variable} ${firaCode.variable} ${caveat.variable} h-full w-screen overflow-hidden antialiased bg-surface`}>
			<body className="min-h-screen w-full flex flex-col bg-[url('/dot-matrix.svg')] bg-repeat">
				<Header />
				{children}
				<Footer />
			</body>
		</html>
	);
}
