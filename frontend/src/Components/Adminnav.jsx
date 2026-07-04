import { Link } from "react-router-dom";

function Adminnav(){
  return(
    <div>

      <Link to="/admindashboard/add">Add</Link>
      <Link to="/admindashboard/update">Update</Link>
      <Link to="/admindashboard/delete">Delete</Link>
      <Link to="/admindashboard/orderdetail">order</Link>

    </div>
  )
}

export default Adminnav;