import Hero from "@/components/Hero";
import Gate from "@/components/Gate";
import TabletContainer from "@/components/TabletContainer";
import ProcessScreen from "@/components/ProcessScreen";
import ServicesScreen from "@/components/ServicesScreen";
import IndustriesScreen from "@/components/IndustriesScreen";
import Community from "@/components/Community";
import Invitation from "@/components/Invitation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Gate />
        <TabletContainer id="aldea-tablet">
          <ProcessScreen />
          <ServicesScreen />
          <IndustriesScreen />
        </TabletContainer>
        <Community />
        <Invitation />
      </main>
      <Footer />
    </>
  );
}
