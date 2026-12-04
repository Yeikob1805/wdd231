export function saveTasks(tasks){
    localStorage.setItem(STORAGE_KEY,JSON.stringify(tasks));
}

export function loadTasks(){
    const savedTasks=localStorage.getItem(STORAGE_KEY);

    if(!savedTasks){
        return [];
    }

    try{
        return JSON.parse(savedTasks);
    }catch(error){
        console.error("Error loading tasks:",error);
        return [];
    }
}

export function clearTasks(){
    localStorage.removeItem(STORAGE_KEY);
}