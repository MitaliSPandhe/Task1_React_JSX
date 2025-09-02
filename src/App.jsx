import './App.css'

function App() {
  const name = "Rahul";
  const age = 21;

  const productName = "Wireless Mouse";
  const quantity = 3;
  const price = 499;

  const nameA = "Anjali";
  const isPresent = true;

  const firstName = "Amit";
  const lastName = "Sharma";

  const loanAmount = 500000;
  const P = loanAmount;
  const interestRate = 8;
  const R = interestRate / (12 * 100);
  const tenureYears = 5;
  const N = tenureYears * 12;

  const names = "Priya";
  const subjects = ['Math', 'Science', 'English'];

  const employeeName = "Suresh";
  const basic = 25000;
  const hra = 10000;

  const item = "Smartphone";
  const product_price = 20000;
  const discount = 10;

  const orderId = "ORD1234";
  const customer = "Meena";
  const items = 4;
  const totalPrice = 3200;

  const city = "Mumbai";
  const temperatureC = 30;


  return (
    <>
      <h2>Student Greeting</h2>
      <p>Hello,{name}</p>
      <p>Your Age is : {age}</p>
      <hr />

      <h2>Product Price Calculation</h2>
      <p>Product Name : {productName}</p>
      <p>Quantity : {quantity}</p>
      <p>Price : {price}</p>
      <p>Total_Cost : {quantity * price}</p>
      <hr />

      <h2>Conditional Attendance Status</h2>
      {isPresent ? <p>{nameA} is Present</p> : <p>{nameA} is Absent</p>}
      <hr />

      <h2>Full Name Formatting</h2>
      <p>Full Name : {firstName}{" "}{lastName} </p>
      <hr />

      <h2>Loan EMI Display</h2>
      <p>Loan Amount : {loanAmount}</p>
      <p>Interest Rate: {interestRate}</p>
      <p>Tenure Years : {tenureYears}</p>
      <p>EMI : {((P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)).toFixed(4)}</p>
      <hr />

      <h2>Favourite Subjects List</h2>
      <p>Favourite Subjects Of {names}</p>
      <ul>
        {
          subjects.map((list) =>
          (
            <li key={list}>{list}</li>
          ))
        }
      </ul>
      <hr />

      <h2>Employee Salary Breakdown</h2>
      <p>Employee Name : {employeeName}</p>
      <p>Basic Salary : {basic}</p>
      <p>HRA : {hra}</p>
      <p>Total Salary :{basic + hra}</p>
      <hr />

      <h2>Product Discounted Price</h2>
      <p>Item : {item}</p>
      <p>Product_Price : {product_price}</p>
      <p>Discount : {discount}</p>
      <p>Final Price: {product_price - (product_price * discount / 100)}</p>
      <hr />

      <h2>Online Order Summary</h2>
      <p>Order Id : {orderId}</p>
      <p>Customer : {customer}</p>
      <p>Items : {items}</p>
      <p>Total Price : {totalPrice}</p>
      <hr />

      <h2>Weather Report</h2>
      <p>City : {city}</p>
      <p>Temprature in Celsius : {temperatureC}°C</p>
      <p>Temprature in Fahrenheit: {(temperatureC * 9 / 5) + 32}°F</p>

    </>
  )
}

export default App
