import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SwiftAI Agency — AI Automation That Drives Revenue | Done-For-You AI Integration",
  description:
    "We build and deploy custom AI systems that save your business 20+ hours/week and increase revenue by 30%. AI chatbots, review response automation, content pipelines, and custom AI tools. Results in 7 days.",
  keywords: [
    "AI automation agency",
    "AI integration services",
    "AI chatbot for business",
    "AI review response",
    "AI content automation",
    "custom AI tools",
    "AI for restaurants",
    "AI for real estate",
    "business AI solutions",
    "AI automation consultant",
    "done for you AI",
    "AI implementation agency",
  ],
  openGraph: {
    title: "SwiftAI Agency — AI Automation That Drives Revenue",
    description:
      "Done-for-you AI integration. Chatbots, review automation, content pipelines. Results in 7 days or less.",
    type: "website",
    url: "https://swiftai.agency",
    siteName: "SwiftAI Agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "SwiftAI Agency — AI Automation That Drives Revenue",
    description:
      "Done-for-you AI integration. Chatbots, review automation, content pipelines. Results in 7 days.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "SwiftAI Agency",
  description:
    "AI automation agency providing done-for-you AI integration services for businesses.",
  url: "https://swiftai.agency",
  priceRange: "$500-$5000",
  areaServed: "Worldwide",
  serviceType: [
    "AI Chatbot Development",
    "AI Review Response Automation",
    "AI Content Pipeline Setup",
    "Custom AI Tool Development",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
