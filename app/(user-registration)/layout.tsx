import AnimatedParticlesFooter from '@/components/frontend/footer';
import DeveloperPlatformNavbar from '@/components/frontend/navigation-bar';

export default function UserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
    </>
  );
}
