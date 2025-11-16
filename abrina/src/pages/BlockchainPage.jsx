import { useEffect, useState } from "react";
import SHA256 from "crypto-js/sha256";
import { useNavigate } from "react-router-dom";

export default function BlockchainPage() {
  const [blockchain, setBlockchain] = useState([]);
  const [validationMessage, setValidationMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const chain = JSON.parse(localStorage.getItem("blockchain")) || [];
    setBlockchain(chain);
  }, []);

  useEffect(() => {
    // Validate blockchain
    for (let i = 1; i < blockchain.length; i++) {
      const current = blockchain[i];
      const previous = blockchain[i - 1];
      const dataString = JSON.stringify({
        caseId: current.caseId,
        role: current.role,
        name: current.name,
        result: current.result,
      });
      const recalculatedHash = SHA256(dataString + current.previousHash).toString();
      if (recalculatedHash !== current.hash || current.previousHash !== previous.hash) {
        setValidationMessage(`Blockchain INVALID at block ${i + 1}`);
        return;
      }
    }
    setValidationMessage("Data is here!");
  }, [blockchain]);

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">Blockchain</h1>
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600"
      >
        Back
      </button>

      <p className="mb-4 font-semibold text-xl">{validationMessage}</p>

      {blockchain.map((block, index) => (
        <div
          key={index}
          className="bg-white rounded-xl p-4 w-full max-w-4xl mb-4 border shadow"
        >
          <p><strong>Block {index + 1}</strong></p>
          <p><strong>Case ID:</strong> {block.caseId}</p>
          <p><strong>Role:</strong> {block.role}</p>
          <p><strong>Name:</strong> {block.name}</p>
          <p><strong>Result:</strong> {JSON.stringify(block.result, null, 2)}</p>
          <p><strong>Previous Hash:</strong> {block.previousHash}</p>
          <p><strong>Hash:</strong> {block.hash}</p>
        </div>
      ))}
    </div>
  );
}
