import "./App.css";
// Todo 1: นำคอมโพเนนต์ทั้งหมดกลับเข้ามาใช้แบบ Named Import
import { Header, MainContent, ProductSection, FAQ, Footer } from "./components/MainSections";

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;