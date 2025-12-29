import './App.css';
import Calendar from "./Calendar/Calendar";

function App() {
  return (
     <div style={{ padding: 20 }} className='Container_calendar'>
      <Calendar date={new Date("2022-10-03")} />
      <br />
      <Calendar date={new Date("2020-03-23")} />
    </div>
  );
}

export default App;
