import NavBar from './pages/Navbar'
import ContactPage from './pages/Contact';
import Home from './pages/Home';
import {Routes,Route} from 'react-router-dom';
import About from './pages/About';
import Services from './pages/Services';
import InternationalRecruitment from './pages/international';
import VisaProcessing from './pages/Visa';
import Assessment from './pages/Assessment';
import ContractStaffingPage from './pages/Staffing';
import  TrainingPage from './pages/Training';
import PayrollPage from './pages/Payroll';
import PayrollExpertPage from './pages/ExpertPayroll';
import BackgroundCheckPage from './pages/Background';
import HousingSupportPage from './pages/Housing';
import PostPlacementSupportPage from './pages/Placement';
import RecruitmentPage from './pages/Global';
import BlogPage from './pages/Blog';
function App() {
 

  return (
<div>
<NavBar/>
  <Routes>

    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/services' element={<Services/>}/>
    <Route path='/contact' element={<ContactPage/>}/>
   <Route path='/international' element={<InternationalRecruitment/>}/>
   <Route path='/visa' element={<VisaProcessing/>}/>
    <Route path='/assessment' element={<Assessment/>}/>
    <Route path='/staffing' element={<ContractStaffingPage/>}/>
     <Route path='/training' element={< TrainingPage/>}/>
      <Route path='/payroll' element={< PayrollPage/>}/>
       <Route path='/expertpayroll' element={<PayrollExpertPage/>}/>
         <Route path='/background' element={<BackgroundCheckPage/>}/>
      <Route path='/housing' element={<HousingSupportPage/>}/>
      <Route path='/placement' element={<PostPlacementSupportPage/>}/>
      <Route path='/global' element={<RecruitmentPage/>}/>
      <Route path='/blog' element={<BlogPage/>}/>
    
  
  </Routes>
  

</div>
 
  )
}

export default App
