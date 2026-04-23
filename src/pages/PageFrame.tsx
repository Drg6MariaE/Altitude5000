import type { PropsWithChildren, ReactNode } from "react";
import { Container } from "../components/ui/Container";
import { SectionHeader } from "../components/ui/SectionHeader";
import "../styles/PageFrame.css";

interface PageFrameProps extends PropsWithChildren {
  title: string;
  subtitle: string;
  hero?: ReactNode;
}

export const PageFrame = ({ title, subtitle, hero, children }: PageFrameProps) => {
  return (
    <Container>
      <SectionHeader title={title} subtitle={subtitle} />
      {hero}
      <section className="page-panel page-frame-panel">
        {children}
      </section>
    </Container>
  );
};
