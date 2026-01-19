export default function SnackCard({ snack, onOrder }) {
  // Simple image mapping (you can change URLs anytime)
  const snackImages = {
    Samosa: "https://t3.ftcdn.net/jpg/16/67/08/52/360_F_1667085202_j0AI0MSfbv76RVxuYF6Jv53rlXXl8ykk.jpg",
    Burger: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    Juice: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7uslAx5N9-ZzPVV9G_U-VHu4YlfnaAT-ncA&s"
  };

  const imageUrl =
    snackImages[snack.name] ||
    "https://images.unsplash.com/photo-1600891964599-f61ba0e24092";

  return (
    <div className="col-lg-4 col-md-6 d-flex justify-content-center mb-4">
      <div
        className="card shadow-sm border-0 text-center"
        style={{ width: "18rem" }}
      >

        {/* Image */}
        <img
          src={imageUrl}
          className="card-img-top"
          alt={snack.name}
          style={{ height: "160px", objectFit: "cover" }}
        />

        {/* Card Body */}
        <div className="card-body d-flex flex-column">

          <h5 className="card-title fw-bold">
            {snack.name}
          </h5>

          <h6 className="text-success mb-2">
            ₹{snack.price}
          </h6>

          <p className="card-text text-muted mb-3">
            Ordered <strong>{snack.ordersCount}</strong> times
          </p>

          <button
            className="btn btn-primary mt-auto"
            onClick={onOrder}
          >
            Order
          </button>

        </div>
      </div>
    </div>
  );
}




