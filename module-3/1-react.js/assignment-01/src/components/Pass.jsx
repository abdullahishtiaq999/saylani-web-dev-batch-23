import Data from "./Data"

function Pass() {

  const filteredStudents =  Data.filter((student) => student.marks >= 50)

    return (
        filteredStudents.map((student => <div>
            <h3>Name : {student.name}</h3>
            <h3>Marks : {student.marks}</h3>
            
            <hr />
        </div>))
    )
}

export default Pass;