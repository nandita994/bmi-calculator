import './App.css';
import './index.css';
import { FaWeight } from "react-icons/fa";
import { GiBodyHeight } from "react-icons/gi";
import { FaMoon, FaSun } from "react-icons/fa";
import {React ,useState} from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App(){
  //making state of our application
  
  const [weight,setWeight]=useState("");
  const [height,setHeight]=useState("");
  const [bmi,setBmi]=useState('');
  const [message,setMessage]=useState('');
  const [darkMode, setDarkMode] = useState(false);


  //logic

  let calcBmi=(e)=>{ 
    e.preventDefault();
      if (
        weight === "" ||
        height === "" ||
        Number(weight) <= 0 ||
        Number(height) <= 0
      ){
      toast.error("Please enter a valid weight and height");
      return;
    }
    else{
      const weightInLbs = Number(weight) * 2.20462;
      const heightInInches = Number(height) * 12;

      let bmi = (weightInLbs / (heightInInches * heightInInches)) * 703;
      setBmi(bmi.toFixed(1))


      if(bmi<18.5){
        setMessage('You are underweight')
      }
      else if(bmi>=18.5 && bmi<25){
        setMessage('You are a healthy weight person')
      }
      else{
        setMessage('You are overweight')
      }
    }
  };

//reload
let reload=()=>{
  window.location.reload()
}





  return(
    <div className={darkMode ? "App dark" : "App"}>
      <div className='container'>
        <div className="theme-toggle">
          <button
            type="button"
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
          <h2>BMI Calculator</h2>
            <form onSubmit={calcBmi}> 
              <div className="input-group">
                <label>
                  <FaWeight className="input-icon" />
                  Weight (Kg)
                </label>
                <input type="text"inputMode="decimal" placeholder="Enter weight" value={weight}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d*\.?\d*$/.test(value)) {
                      setWeight(value);
                    }
                  }}
                />
              </div>

              <div className="input-group">
                <label>
                  <GiBodyHeight className="input-icon" />
                  Height (ft)
                </label>
                <input
                  type="text" inputMode="decimal" placeholder="Enter height" value={height}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d*\.?\d*$/.test(value)) {
                      setHeight(value);
                    }
                  }}
                />
              </div>
              <div className="button-container">
                <button className="btn" type="submit" disabled={!weight || !height}>Submit</button>
                <button className='btn btn-outline' onClick={reload} type='button'>Reload</button>
              </div>
              <div
                className={`result-card ${
                  bmi
                    ? Number(bmi) < 18.5
                      ? "underweight"
                      : Number(bmi) < 25
                      ? "healthy"
                      : "overweight"
                    : ""
                }`}
              >
                {bmi && (
                  <>
                    <h4>Your BMI</h4>

                    <div className="bmi-value">{bmi}</div>

                    <div className="status">
                      {Number(bmi) < 18.5
                        ? "Underweight"
                        : Number(bmi) < 25
                        ? "Healthy"
                        : "Overweight"}
                    </div>

                    <p>{message}</p>
                  </>
                )}
              </div>
            </form>
        </div>      

    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      draggable
      theme="colored"
    />
    </div>
  );
}

export default App;
