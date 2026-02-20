import { Layout } from "@/components/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeContent } from "@/components/home/HomeContent";
import { HomeSocial } from "@/components/home/HomeSocial";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <HomeContent />
      <HomeSocial />
      <CTASection />
    </Layout>
  );
};

export default Index;
