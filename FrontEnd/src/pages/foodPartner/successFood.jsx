import { Link } from "react-router-dom";
import "../../Styles/create-food.css";

const FoodSuccess = () => {
  return (
    <div className="success-page">
      <div className="success-card">
        <h2>🎉 Food Uploaded Successfully!</h2>
        <p>Your food item has been added.</p>

        <div className="success-actions">
          <Link to="/create-food">
            <button>Add Another</button>
          </Link>

          <Link to="/">
            <button className="secondary">Go Home</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodSuccess;
