

const API_URL = "http://localhost:3000/tasks";



async function getTasks(){

    let response = await fetch(API_URL);

    let tasks = await response.json();

    displayTasks(tasks);
}



function displayTasks(tasks){

    let rows = "";

    for(let task of tasks){

        rows += `

        <tr>

            <td>${task.task}</td>

            <td>${task.time}</td>

            <td>

                <button 
                    class="edit-btn"
                    onclick="editTask('${task.id}')"
                >
                    Edit
                </button>

            </td>

            <td>

                <button 
                    class="delete-btn"
                    onclick="deleteTask('${task.id}')"
                >
                    Delete
                </button>

            </td>

        </tr>
        `;
    }



    let table = `

    <table>

        <tr>

            <th>Task</th>

            <th>Time</th>

            <th>Edit</th>

            <th>Delete</th>

        </tr>

        ${rows}

    </table>
    `;


    document.getElementById("taskContainer").innerHTML = table;
}





async function addTask(e){
 e.preventDefault();

    let taskInput = document.getElementById("taskInput");

    let timeInput = document.getElementById("timeInput");



    let taskValue = taskInput.value;

    let timeValue = timeInput.value;

    if(taskValue.trim() == ""){

        alert("Please enter task");

        return;
    }


    if(timeValue == ""){

        alert("Please select time");

        return;
    }




    let taskObject = {

        task: taskValue,

        time: timeValue
    };

    let response = await fetch(

        API_URL,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"
            },

            body: JSON.stringify(taskObject)
        }
    );



    let data = await response.json();

    console.log(data);





    taskInput.value = "";

    timeInput.value = "";


    getTasks();
}





async function deleteTask(id){

    let result = confirm(
        
        "Do you want to delete?"
    );


    if(result == false){

        return;
    }



    await fetch(

        `${API_URL}/${id}`,

        {

            method: "DELETE"
        }
    );



    getTasks();
}




// EDIT TASK

async function editTask(id){



    // GET SINGLE TASK

    let response = await fetch(

        `${API_URL}/${id}`
    );



    let task = await response.json();




    // PROMPTS

    let newTask = prompt(

        "Enter new task",

        task.task
    );



    let newTime = prompt(

        "Enter new time",

        task.time
    );




    // VALIDATION

    if(newTask == null || newTime == null){

        return;
    }



    if(newTask.trim() == "" || newTime.trim() == ""){

        alert("Fields cannot be empty");

        return;
    }




    // UPDATED OBJECT

    let updatedTask = {

        task: newTask,

        time: newTime
    };




    // UPDATE DATABASE

    await fetch(

        `${API_URL}/${id}`,

        {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"
            },

            body: JSON.stringify(updatedTask)
        }
    );




    // REFRESH TASKS

    getTasks();
}




// INITIAL LOAD

getTasks();