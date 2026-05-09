import {isValid} from 'date-fns';

const createTask = (title,description,dueDate,priority,status) => {
    return {
        id: 0,
        title:title,
        description: description,
        dueDate:dueDate,
        priority:priority,
        status:status
    };
}

function toggleStatus(taskStatus){
    return !taskStatus;
}

function setPriority(taskPriority,priority){
    var priorities = ["HIGH","MEDIUM","LOW"];
    if(!priorities.includes(priority)){
        return "INVALID_OPTION";
    }
    else{
        return priority;
    }
}

function setDate(tdate,date){
    if(!isValid(date)){
        return "INVALID_OPTION";
    }
    else{
        return date; 
    }
}

const createProject = (name,dueDate,notes="",tasks) => {
    return{
        id : 0, 
        name : name,
        dueDate :  dueDate,
        notes : notes,
        tasks : tasks,
    }
}



export {createTask,createProject,toggleStatus,setPriority,setDate}