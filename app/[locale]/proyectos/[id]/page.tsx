import React from "react";
import { getDictionary } from "@/dictionaries";
import { getPortfolioData } from "@/data/portfolio";
import ProjectDetailClient from "./ProjectDetailClient";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const portfolioData = getPortfolioData(locale);
  const project = portfolioData.projects.find((p) => p.id === id);

  if (!project) {
    return {
      title: locale === "en" ? "Project Not Found" : "Proyecto No Encontrado",
    };
  }

  return {
    title: `${project.title} | Elbio Irala`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { locale, id } = await params;
  const dict = await getDictionary(locale);
  const portfolioData = getPortfolioData(locale);
  const project = portfolioData.projects.find((p) => p.id === id);

  return (
    <ProjectDetailClient
      project={project!}
      dict={dict}
      locale={locale}
    />
  );
}
