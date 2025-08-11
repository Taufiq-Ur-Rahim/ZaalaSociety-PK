import ToastContainers from "./Utils/ToastContainer";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Base from "./Pages/Base";
import Home from "./Pages/Home";
import Project from "./Pages/Project";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import ServiceDetails from "./Pages/ServiceDetails";
import AIModel from "./Pages/AIModel";
import ProjectDetail from "./Pages/ProjectDetail";
import AiModelList from "./Pages/AiModelList";


function App() {
    return (
        <>
            <BrowserRouter>

                {/* ToastContainer */}
                <ToastContainers/>

                {/* Routes */}
                <Routes>

                    {/* Web Routes */}
                    <Route path='/' element={<Base><Home/></Base>}/>
                    <Route path='/projects' element={<Base><Project title="Project"/></Base>}/>
                    <Route path='/project-details'
                           element={<Base><ProjectDetail title="Project Details"/></Base>}/>
                    <Route path='/services' element={<Base><Services title="Services"/></Base>}/>
                    <Route path='/service-details' element={<Base><ServiceDetails title="Service Details"/></Base>}/>
                    <Route path='/ai-models-details' element={<Base><AIModel title="AI Models"/></Base>}/>
                    <Route path='/ai-models' element={<Base><AiModelList title="AI Models"/></Base>}/>
                    <Route path='/about-us' element={<Base><About title="About Us"/></Base>}/>
                    <Route path='/contact-us' element={<Base><Contact title="Contact Us"/></Base>}/>

                </Routes>

            </BrowserRouter>
        </>
    );
}

export default App;
