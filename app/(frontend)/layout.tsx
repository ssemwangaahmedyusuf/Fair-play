import AnimatedParticlesFooter from '@/components/frontend/footer';
import DeveloperPlatformNavbar from '@/components/frontend/navigation-bar';

export default function FrontendLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <DeveloperPlatformNavbar />
      {children}
      <AnimatedParticlesFooter />
    </>
  );
}
