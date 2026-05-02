let task_position = "all"

// Creating an array to store permanent data 

let array = JSON.parse(localStorage.getItem("data")) || [];

// <----------Global variable---------->
const ul = document.querySelector(".unordered")

const inp_of_add = document.querySelector(".input_with-placeholder");





// <-----------Function to display content on UI ----------------->

function render_function(v) {

    // Creting required elements 

    const li = document.createElement("li");
    const label = document.createElement("label");
    const input = document.createElement("input");
    const span = document.createElement("span");
    const span_new = document.createElement("span");
    const button_edit = document.createElement("button");
    const i_edit = document.createElement("i");
    const button_cross = document.createElement("button");
    const i_cross = document.createElement("i");

    // Adding class to respective elements 

    li.classList.add("list");
    label.classList.add("label-style");
    input.classList.add("input-of-checkbox");
    span.classList.add("checkbox-span");
    span_new.classList.add("new-span");
    span_new.innerText = v.text;
    li.id = v.id;
    button_edit.classList.add("edit-button");
    i_edit.classList.add("fa-solid", "fa-pen-to-square")
    i_cross.classList.add("fa-solid", "fa-xmark")
    button_cross.classList.add("cross-button");
    

    // To show elements on UI sequentially

    label.append(input);
    label.append(span);
    label.append(span_new);
    li.append(label);
    button_edit.append(i_edit);
    li.append(button_edit);
    button_cross.append(i_cross);
    li.append(button_cross);
    ul.append(li);

    if (v.completed_object_condition == true) {
        li.classList.add("done");
        span.classList.add("checkbox-done")

    }

    

}

// <-----Global variables ----->

const pending_button_selecotor = document.querySelector(".pending")
const completed_button_selector = document.querySelector(".completed")
const all_button_selector = document.querySelector(".all")


// <-----Function to remove class from previous button if another button is clicked----->


function remove_old_clicked_class() {

    all_button_selector.classList.remove("clicked-button")
    pending_button_selecotor.classList.remove("clicked-button")
    completed_button_selector.classList.remove("clicked-button")
}


//<------------- Function to help in rendring---------->



function second_render_function(v) {
    remove_old_clicked_class()

    task_position = v
    ul.innerHTML = "";

    // For pending button

    if (task_position === "pending") {
        pending_button_selecotor.classList.add("clicked-button");

        let pending_array = array.filter(e => {

            if (e.completed_object_condition === false) {
                return e;
            }
        })
        pending_array.forEach((element) => {
            render_function(element)
        })
    }
    // For completed button

    else if (task_position === "completed") {
        completed_button_selector.classList.add("clicked-button");

        let completed_array = array.filter((e) => {
            if (e.completed_object_condition === true) {
                return e;
            }
        })

        completed_array.forEach(e => {
            render_function(e);
        })
    }

    // For all button
    else if (task_position === "all") {
        all_button_selector.classList.add("clicked-button");

        array.forEach(e => {
            render_function(e);
        })
    }

     if (array.length === 0) {
        document.querySelector(".empty").style.display = "block";
    } else {
        document.querySelector(".empty").style.display = "none";
    }

}



//<--------Function that invoke when add button is clicked and causes add the task in list------------->



function add_function() {

    if (inp_of_add.value.trim() == "") {
        return;
    }
    const obj = {
        id: Date.now(),
        text: inp_of_add.value,
        completed_object_condition: false
    }


    array.push(obj);
    inp_of_add.value = ""

    localStorage.setItem("data", JSON.stringify(array));
    second_render_function(task_position)

}


// <--------------Function to delete a specific task form list--------->


function Delete_function(e) {
    const cross = e.target.closest(".cross-button");
    const li = e.target.closest(".list");

    if (!cross) {
        return;
    }
    else {
        array = array.filter((element) => {
            return element.id !== Number(li.id);
        })
        localStorage.setItem("data", JSON.stringify(array));
        // console.log(array)
        second_render_function(task_position)

    }
}

// <--------------Function that invoke when edit button is clicked ------------------>
function edit_function(e) {
    const edit_btn = e.target.closest(".edit-button");

    if (!edit_btn) {
        return;
    }
    else {
        const edit_btn_li = e.target.closest(".list");
        const edit_btn_id = Number(edit_btn_li.id);

        const promp = prompt("Edit task: ");
        const emp_prom = promp.trim() === ""
        if (emp_prom) {
            return;
        }
        else {


            array = array.map((element) => {
                if (element.id !== edit_btn_id) {
                    return element;
                }
                return {
                    ...element,
                    text: promp

                }

            })
        }
        localStorage.setItem("data", JSON.stringify(array));
        second_render_function(task_position)
    }
}



// <----------Function to create a completion line as the task is clickes------------>

function completion_line_function(e) {
    const new_span_check = e.target.closest(".new-span");
    const check_span_check = e.target.closest(".checkbox-span");
    const li = e.target.closest(".list");

    if (!new_span_check && !check_span_check) return;
    else if (new_span_check || check_span_check) {




        array = array.map(element => {
            if (element.id === Number(li.id)) {

                element.completed_object_condition = !element.completed_object_condition;
            }
            return {
                ...element,

            }
        })

        // console.log("done")
        localStorage.setItem("data", JSON.stringify(array))
        second_render_function(task_position)


    }
}


// <---------------Clear All-function--------------->
function clear_all_lists_function() {
    array = [];
    localStorage.setItem("data", JSON.stringify(array))
    // ul.innerHTML = "";
    // console.log(array)
    // console.log("E")
    second_render_function(task_position)
}


//<-----------------To show data on UI on reloading-------------->

second_render_function("all")




// <------------------Selecting add button------------------->


document.querySelector(".plus-btn").addEventListener("click", add_function)



// <---------------Pressing enter to invoke add_function ----------------------->

inp_of_add.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        add_function();
    }
})





// <--------------Selecting delete button----------------->

ul.addEventListener("click", Delete_function)




// <---------------Selecting edit button------------------->

ul.addEventListener("click", edit_function)





// <-------------Selecting the task to invoke completion_line_function---------------->

ul.addEventListener("click", completion_line_function)





// <------------Selecting clear all button---------------->

document.querySelector(".clear").addEventListener("click", clear_all_lists_function)




// <-----------Selecting All button to show all the tasks----------->

document.querySelector(".all").addEventListener("click", () => {
    second_render_function("all")
})





// <---------Selecting pending button to show only pending tasks--------------->

document.querySelector(".pending").addEventListener("click", () => {
    second_render_function("pending")
})



// <--------------Selecting completed button to show only completed tasks------------------->

document.querySelector(".completed").addEventListener("click", () => {
    second_render_function("completed")
})
