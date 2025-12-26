import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const messages = [
  "🤖 AI is analyzing your document...",
  "📄 Reading instructions carefully...",
  "🧠 Understanding complexity level...",
  "✨ Generating insights for you...",
];

const LOOP_INTERVAL = 3000;

const LlmResponseUi = () => {
  window.history.pushState(null, "",window.location.href);
  const { state } = useLocation();
  const { file, description } = state || {};

  const [statusMessage, setStatusMessage] = useState(messages[0]);
  const [loading, setLoading] = useState(true);
  const [response, setResponse] = useState<any>(null);

  /* Rotate messages ONLY ONCE */
  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      index++;

      if (index >= messages.length) {
        clearInterval(interval);
        setStatusMessage("✨ Generating insights for you...");
        return;
      }

      setStatusMessage(messages[index]);
    }, LOOP_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  /* Submit file */
  useEffect(() => {
    if (!file || !description) return;

    const submitForm = async () => {
      try {
        const form = new FormData();
        form.append("file", file);
        form.append("description", description);

        const res = await axios.post(
          "http://127.0.0.1:8000/api/submit",
          form
        );

        setResponse(res.data);
        localStorage.setItem("responseData", JSON.stringify(res.data));
      } catch (err: any) {
        setStatusMessage(
          err?.response?.data?.message || "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    submitForm();
  }, [file, description]);

  return (
    <div className="mt-6">
      {/* Loading */}
      {loading && (
        <div className="flex items-center gap-3 text-gray-600">
          <span className="animate-spin h-5 w-5 border-2 border-gray-400 border-t-transparent rounded-full" />
          <p>{statusMessage}</p>
        </div>
      )}

      {/* AI Response */}
      {!loading && response?.llm_response && (
        <div className="mt-4 p-4 bg-gray-100 rounded-lg shadow-sm">
          <h3 className="font-semibold mb-2">AI Analysis</h3>
          <p className="text-gray-800 whitespace-pre-line">
            {response.llm_response}
          </p>
        </div>
      )}

      {/* Error */}
      {!loading && !response && (
        <p className="text-red-600 mt-4">{statusMessage}</p>
      )}
    </div>
  );
};

export default LlmResponseUi;