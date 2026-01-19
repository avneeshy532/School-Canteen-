import { useState } from "react";
import { useCanteen } from "../context/CanteenContext";
import SnackCard from "../components/SnackCard";
import OrderModal from "../components/OrderModal";

export default function Snacks() {
  const { snacks } = useCanteen();
  const [selectedSnack, setSelectedSnack] = useState(null);

  return (
    <>
      <h1 className="mb-4">Snacks</h1>

      <div className="row">
        {snacks.map((snack) => (
          <SnackCard
            key={snack.id}
            snack={snack}
            onOrder={() => setSelectedSnack(snack)}
          />
        ))}
      </div>

      {selectedSnack && (
        <OrderModal
          snack={selectedSnack}
          close={() => setSelectedSnack(null)}
        />
      )}
    </>
  );
}




