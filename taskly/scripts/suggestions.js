const suggestionsContainer=document.querySelector("#suggestedTasks");
const suggestionMessage=document.querySelector("#suggestion-message");
const taskDialog=document.querySelector("#taskDialog");
const dialogTitle=document.querySelector("#dialogTitle");
const dialogDetails=document.querySelector("#dialogDetails");
const closeDialog=document.querySelector("#closeDialog");

async function loadSuggestions(){
    try{
        const response=await fetch("data/suggestions.json");

        if(!response.ok){
            throw new Error("Could not load suggestions");
        }

        const suggestions=await response.json();

        const randomSuggestions=shuffleSuggestions(suggestions);
        displaySuggestions(randomSuggestions);
        suggestionMessage.textContent=`${suggestions.length} suggestions available`;

    }catch(error){
        console.error("Error:",error);
        suggestionMessage.textContent="Suggestions could not be loaded. Please try again later.";
    }
}

function shuffleSuggestions(suggestions){
    return suggestions.sort(()=>Math.random()-0.5);
}

function displaySuggestions(suggestions){
    suggestionsContainer.innerHTML="";

    suggestions.forEach(suggestion=>{
        const card=document.createElement("article");
        card.classList.add("suggestion-card");

        const title=document.createElement("h3");
        title.textContent=suggestion.title;

        const description=document.createElement("p");
        description.textContent=suggestion.description;

        const category=document.createElement("p");
        category.classList.add("suggestion-details");
        category.textContent=`Category: ${suggestion.category}`;

        const time=document.createElement("p");
        time.classList.add("suggestion-details");
        time.textContent=`Estimated time: ${suggestion.time}`;

        const button=document.createElement("button");
        button.textContent="View Details";
        button.addEventListener("click",()=>{
            showDetails(suggestion);
        });

        card.append(title,description,category,time,button);
        suggestionsContainer.append(card);
    });
}

function showDetails(suggestion){
    dialogTitle.textContent=suggestion.title;
    dialogDetails.innerHTML="";

    const description=document.createElement("p");
    description.textContent=suggestion.description;

    const category=document.createElement("p");
    category.textContent=`Category: ${suggestion.category}`;

    const time=document.createElement("p");
    time.textContent=`Estimated time: ${suggestion.time}`;

    const benefit=document.createElement("p");
    benefit.textContent=`Benefit: ${suggestion.benefit}`;

    dialogDetails.append(description,category,time,benefit);
    taskDialog.showModal();
}

closeDialog.addEventListener("click",()=>{
    taskDialog.close();
});

taskDialog.addEventListener("click",event=>{
    if(event.target===taskDialog){
        taskDialog.close();
    }
});

loadSuggestions();
