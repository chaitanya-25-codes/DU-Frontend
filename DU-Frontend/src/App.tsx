import "./App.css";
import Card from "./components/Card";
import { MultiStepForm } from "./components/multistepform/main";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LlmResponseUi from "./components/llmResponseUi";
function App() {

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {/* subtle background glow */}

      <Card>
        <h1 className="text-2xl font-semibold mb-1">Upload your document</h1>
        <p className="text-text-muted mb-6">
          AI will read and understand it for you
        </p>

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MultiStepForm />} />
            <Route path="/analysis" element={<LlmResponseUi/>} />
          </Routes>
        </BrowserRouter>
      </Card>
    </div>
  );
}

export default App;