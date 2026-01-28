// import { Button } from "./components/button.jsx";
// import Greeting from "./components/greeting.jsx";
// import PersonalBio from "./components/personal.jsx";
// import HobbiesList from "./components/hobbies.jsx";
// import WelcomeMessage from "./components/welcome.jsx";
// import ClickCounter from "./components/counter.jsx";
// import Clock from "./components/timer.jsx";
// import StudentList from "./components/student.jsx";
// import TaskManager from "./components/taskmanager.jsx";
// import NumberFilter from "./components/number filter.jsx";
// import { useState } from "react";
// import TodoList from "./components/Todo list.jsx";
// import LoginForm from "./components/login form.jsx";
// import ContactForm  from "./components/contact.jsx"; 
// import SubscriptionForm from "./components/sunscription.jsx";
// import React from "react";
// import { Routes, Route, NavLink, Link } from "react-router-dom";
// import Navbar from "./components/navbar.jsx";
// import Home from "./components/pages.js/home.jsx";
// import About from "./components/pages.js/about.jsx";
// import Contact from "./components/pages.js/contact.jsx";
// import './App.css';
// import Services from "./components/pages.js/services.jsx";
//  import Post from "./components/post.jsx"; 
// import MovieList from "./components/movies.jsx";
// import MovieDetails from "./components/moviesdetail.jsx";




// function App() {
//     const myHobbies = ["Reading", "Cycling", "Cooking", "Photography"];
//     const isVisible = true;

//     const tasks = [
//         { id: 1, text: "Learn React basics", completed: false },
//         { id: 2, text: "Build a Task Manager", completed: false },
//         { id: 3, text: "Teach students with demo", completed: false },
//     ];


//  const [movies, setMovies] = useState([]);


//     const handleClick = () => {
//         alert("Button clicked!");
//     };



//     const posts = [
//   { id: 1, title: "React Basics", content: "This post explains React basics..." },
//   { id: 2, title: "Routing in React", content: "This post explains routing in React..." },
//   { id: 3, title: "State Management", content: "This post explains state management..." }
// ];


//     return (
//         <>
//             <div>
//                 <Button label="Click Me" onClick={handleClick} />
//             </div>
//             <div>
//                 <Greeting name="karthi" />
//             </div>
//             <div>
//                 <PersonalBio
//                     name="karthi"
//                     age="25"
//                     bio="i am a software developer" />
//             </div>
//             <main>
//                 <HobbiesList hobbies={myHobbies} />
//             </main>
//               <div>
//                 <WelcomeMessage />
//                </div>
                  

//              <div>
//                 <h2>Welcome to My React App</h2>
//                 <ClickCounter />
//              </div>
                
//               <div>
//                 {isVisible && <p>Hello, World!</p>}
//             </div>

//             <div>
//                 <h1>React Class Component Timer Demo</h1>
//                    <Clock />
//              </div>
              

//          <div>
//           <h1>Welcome to My App</h1>
//          <StudentList /> 
//          </div>

//           <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
//            <h2> Task Manager</h2>
//           <TaskManager initialTasks={tasks} />
//           </div>

//          <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
//            <h1> Welcome to My React App</h1>
//          <Greeting />
//        </div>


//         <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
//       <h1> Number Filter </h1>
//       <NumberFilter />
//     </div>


//    <div>
//       <LoginForm />
//     </div>

//          <div >
//             <TodoList/>
//           </div> 

//           <div>
//             <ContactForm />
//           </div>

//          <div>
//             <SubscriptionForm />
//          </div>

//          <div>
//           <Navbar />
//           {/* Navigation Bar */}
//           <nav className="navbar">
//             <NavLink to="/" className="nav-link">
//               Home
//             </NavLink>
//             <NavLink to="/services" className="nav-link">
//               Services
//             </NavLink>
//             <NavLink to="/contact" className="nav-link">
//               Contact
//             </NavLink>
          
//           </nav>
          
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/services" element={<Services />} />
//             <Route path="/post/:id" element={<Post />} />
//             <Route path="/movies" element={<MovieList />} />
//             <Route path="/movie/:id" element={<MovieDetails />} />  

//           </Routes>
//           </div>

    
//  <div>
//       <h1>Movies</h1>
//       <ul>
//         {movies.map(movie => (
//           <li key={movie.id}>
//             <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
//           </li>
//         ))}
//       </ul>
//     </div>


//         </>
//     );
// }

// export default App;

import { useState } from "react"
import React from "react";
import './App.css';
import Message from "./components1/message.jsx";
import Name from "./components1/Name.jsx";
import Counter from "./components1/Counter.jsx";
import Counter1 from "./components1/Counter1.jsx";
import NumberCounter from "./components1/NumberCounter.jsx";  
import ShowInput from "./components1/ShowInput.jsx";  
import ClearInput from "./components1/ClearInput.jsx";  
import UppercaseInput from "./components1/UppercaseInput.jsx";
import LowercaseInput from "./components1/LowercaseInput.jsx";  
import FruitsList from "./components1/FruitsList.jsx";
import ListItems from "./components1/ListItems.jsx";
import ListWithIndex from "./components1/ListWithIndex.jsx";  
import ConditionalMessage from "./components1/ConditionalMessage.jsx";
import BgColorChange from "./components1/BgColorChange.jsx";
import DisableButton from "./components1/DisavleButton.jsx";  
import ShowImage from "./components1/ShowImage.jsx";  
import ToggleImage from "./components1/ToggleImage.jsx";
import LoginForm from "./components/login form.jsx";  
import UserLogin from "./components1/UserLogin.jsx";  
import Header from "./components1/Header.jsx";
import Greeting from "./components1/Greeting.jsx";
import Child from "./components1/Child.jsx";
import TextColor from "./components1/TextColor.jsx";
import Box from "./components1/Box.jsx";
import EvenOdd from "./components1/EvenOdd.jsx";
import CheckboxStatus from "./components1/CheckboxStatus.jsx";  
import DropdownValue from "./components1/DropdownValue.jsx";  
import ChangeHeading from "./components1/ChangeHeading.jsx";  
import ConditionalRender from "./components1/ConditionalRender.jsx";  
import MultipleButtons from "./components1/MultipleButtons.jsx";
import ClickCounter from "./components1/ClickCounter.jsx";
import TopBar from "./components1/TopBar.jsx";
import Card from "./components1/Card.jsx";
import InputButtonOutput from "./components1/InputButtonOutput.jsx";  









  export function App() {
    const today = new Date().toDateString()
     const [show, setShow] = useState(false)
    
  const [text, setText] = useState("Hello React")
  return (
    <>
    <div style={{ padding: 20, fontSize: 24 }}>
      Hello React
    </div>


     <div>
     <Message />
      </div>

    <div>
      <Name />
    </div>

    <div>
      <h2>Today’s Date:</h2>
      <p>{today}</p>
    </div>

 <div>
      <button onClick={() => setShow(true)}>
        Show Text
      </button>

      {show && <p>Hello React</p>}
    </div>

   <div>
      <p>{text}</p>

      <button onClick={() => setText("Text Changed!")}>
        Change Text
      </button>
    </div>

  <div>
      <Counter />
    </div>

    <div>
      <Counter1 />
    </div>

   <div>
      <NumberCounter />
   </div>

 <div>
      <ShowInput />
    </div>


<div>
   <ClearInput />
</div>


<div>
  <h2>Uppercase Input Component</h2>
  <UppercaseInput />
</div>

<div>
    <h2>Lowercase Input Component</h2>
    <LowercaseInput />
</div>

<div>
     <FruitsList />
</div>

 <div>
  < ListItems />
 </div>

<div>
      <ListWithIndex />
</div>


<div>
      <h2>Conditional Message Component</h2>
      < ConditionalMessage />
</div>

<div>
      <h2>Background Color Changer</h2>
      < BgColorChange />
</div>

<div>
  <h2>Disable Button Component</h2> 
  <DisableButton />
</div>

<div>
  <h2>Show Image Component</h2>
  <ShowImage />
</div>

<div>
    <ToggleImage />
</div>

<div>
  <LoginForm />
</div>

<div>
<userLogin /> 
</div>

<div>
  <Header />  
</div>

<div>
  <Greeting name="karthi" />
</div>

    <div>
      <Child username="Ram" age={22} />
    </div>

<div>
  <TextColor />
</div>

<div>
  <Box />
</div>

<div>
  <EvenOdd />
</div>


<div>
  <CheckboxStatus />  
</div>

<div>
  <DropdownValue /> 
</div>


<div>
  <ChangeHeading />
</div>

<div>
  <ConditionalMessage />  
</div>

<div>
  <ConditionalRender />
</div>

<div>
  <MultipleButtons />
</div>

<div>
  <ClickCounter />  

</div>


<div>
  <TopBar />
</div>

<div>
  <Card title="Card Title" description="This is a description of the card." />
</div>


<div>
  <InputButtonOutput />
</div>
     </>
  );

}
