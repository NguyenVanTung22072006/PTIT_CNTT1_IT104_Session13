import './App.css'
import Exercise02 from './component/Bai_2/Exercise02'
import Exercise03 from './component/Bai_3/Exercise03'
import Exercises01 from './component/Bai_1/Exercises01'
import Parent_Comp from './component/Bai_4/Parent_Comp'
import ParentComponent from './component/Bai_5/ParentComponent'
import ListPost from './component/Bai_6/ListPost'
import AppState from './component/Bai_7/AppState'

function App() {
  return (
    <>
    {/* Bai_1 */}
    <Exercises01 />


    {/* Bai_2 */}
    <Exercise02 />


    {/* Bai_3 */}
    <Exercise03 />


    {/* Bai_4 */}
    <Parent_Comp />


    {/* Bai_5 */}
    <ParentComponent />


    {/* Bai_6 */}
    <ListPost />


    {/* Bai_7 */}
    <AppState />
    </>
  )
}

export default App
