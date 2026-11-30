import "./App.css";
import {Header} from "./components/header";
import {MainContent} from "./components/main-content";
import {ProductSection} from "./components/product-section";
import {FAQ} from "./components/faq";
import {Footer} from "./components/footer";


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
