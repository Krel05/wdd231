//Select container for year
const yearSpan = document.getElementById("year");
const date = new Date();

//Set year inside the container
yearSpan.textContent = date.getFullYear();


//Select container for last modification
const lmParagraph = document.getElementById("lm");
//Set last modification into the container
lmParagraph.textContent = `Last Modification: ${document.lastModified}`;