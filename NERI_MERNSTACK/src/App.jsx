import StudentCard from "./components/StudentCard.jsx";

function App() {

    return (


        <div className="p-4 font-bold text-3xl flex flex-row justify-center">
            <StudentCard
                name="Clark Kent Neri"
                age={20}
                studentNum={202404030}
                gender="Male"
                course="BSIT"
                section="3-3"


            ></StudentCard>
        </div>

    )




}
export default App
