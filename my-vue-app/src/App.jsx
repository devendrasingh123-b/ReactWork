import {  Route, Routes } from 'react-router-dom'
import Buttontoggle from '../Componects/Buttontoggle'
import HeadingPart from '../Componects/C2Q13/HeadingPart'
import One from '../Componects/One'

import './App.css'
import C2Q14 from '../Componects/C2Q14/C2Q14'
import Form from '../Componects/C2Q16/Form'
import FormC2Q17 from '../Componects/C2Q17/FormC2Q17'
import ParentCom from '../Componects/ReactContexts/ParentCom'
import FirstForm from '../Componects/Formmanagment.js/FirstForm'
import FormSecond from '../Componects/Formmanagment.js/SecondForm'
import TodoList from '../Componects/Class3/C3Q11'
import C4Q1 from '../Componects/Class4/C4Q1'
import C3Q12Form from '../Componects/Class3/C3Q12/C3Q12Form'
import C3Q13 from '../Componects/Class3/C3Q13'
import ParentTask from '../Componects/Class3/C3Q15/ParentTask'
import FetchData from '../Componects/Class4/C4Q3/FetchData'
import Fromvaldtion from '../Componects/ReactContexts/Fromvaldtion'
import C5Q1 from '../Component02/Class05/C5Q1'
import C5Q3 from '../Component02/Class05/C5Q3'
import C5Q4 from '../Component02/Class05/C5Q4'
import PatentContext from '../Component02/Class06/C5Q12/PatentContext'
import ParentNavbar from '../Component02/Class06/C6Q13/ParentNavbar'
import FetchData01 from '../Component02/Class07/C7Q1/FetchData'
import PaginationExample from '../Component02/Class07/Pagination.jsx/PaginationExample'
import PaginationTry from '../Component02/Class07/Pagination.jsx/PaginationTry'
import Posts from '../Component02/CustomHooks/FetchHooks/Posts'
import UseCout from '../Component02/CustomHooks/counterHooks/useCount'
import ParenMemo from '../Component02/Memoigation/ParentMemo'
import Axiosget from '../Axios/Axiosget'
import Counter from '../Component03/useReducer'

function App() {

  return (
<>
<Routes>

<Route path='/' element={<Buttontoggle/>} />

{/* Class2 */}
<Route path="/C2Q14" element={<C2Q14 /> } />
<Route path='/C2Q16' element={<Form/>}  />
<Route path="/C2Q17" element={<FormC2Q17/>} />


{/* class3 */}
<Route path='/C3Q11' element={<TodoList/>} />
<Route path='/C3Q12' element={<C3Q12Form/>} />
<Route path='/C3Q13' element={<C3Q13/>} />
<Route path='/C3Q15' element={<ParentTask/>} />


{/* class04 */}
<Route path="/C4Q1" element={<C4Q1/>}/>
<Route path='/C4Q3' element={<FetchData/>} />


{/* Class05 */}
<Route path='/C5Q1' element={<C5Q1/>} />
<Route path='/C5Q3' element={<C5Q3/>} />
<Route path='/C5Q4' element={<C5Q4/>} />

{/* Class06 */}
<Route path='/C6Q12'  element={<PatentContext/>} />
<Route path='/C6Q13' element={<ParentNavbar/>} />


{/* Class07 */}
<Route path='/C7Q1' element={<FetchData01/>}/>

{/* React Context */}
<Route path='/Contxt'  element={<ParentCom/>} />
<Route path="/FormLearning" element={<Fromvaldtion/>} />


{/* Pagination */}
<Route path="/pagination" element={<PaginationExample/>} />
<Route path='/paginationtry' element={<PaginationTry/>} />

{/* Form management */}
<Route path='/fistForm' element={<FirstForm/>} />
<Route path="/formSecond" element={<FormSecond/>} />

{/* custom Hooks */}
<Route path='/customHooks' element={<Posts/>} />
<Route path="/useCount" element={<UseCout/>}/>

{/* Memoization */}

<Route path='/memoization' element={<ParenMemo/>}/>

{/* Axios Library */}
<Route path='/AxiosGet' element={<Axiosget/>}/>



<Route path='/reducer' element={<Counter/>} />

</Routes>

</>
  )
}

export default App
