const validStatuses = ["todo", "doing", "done"]; //List of allowed statuses
const tasks = []; //Empty array to store tasks

// Function to prompt for a valid status
function getValidStatus(taskNumber) { 
    let status;
    do {  
        // Prompt the user for a valid status, convert it to lowercase
        status = prompt(`Enter status for task ${taskNumber} (todo, doing, done):`).toLowerCase(); 
    } while (!validStatuses.includes(status)); // Repeat until a valid status is entered
    return status; // Return the valid status
}

for (let i = 1; i <= 3; i++) { // Loop to collect details for 3 tasks
    const title = prompt(`Enter title for task ${i}:`); // Ask for task title
    const description = prompt(`Enter description for task ${i}:`); // Ask for task description
    const status = getValidStatus(i);  // Get a valid status using the helper function
    tasks.push({ title, description, status }); // Store the task details in the tasks array
}

const doneTasks = tasks.filter(task => task.status === "done"); // Filter tasks with status "done"

// Display the results

if (doneTasks.length > 0) { // Check if there are any completed tasks marked as "done"
    console.log("done"); // Print "done" to indicate completed tasks
    doneTasks.forEach(task => { // Loop through each completed task
      console.log(`- ${task.title} [${task.status}]`) // Print the title and status of each completed task
    });
} else {
    // If If no tasks are done, some words of encouragement :)
    console.log("No tasks completed, let's get to work!") 
}