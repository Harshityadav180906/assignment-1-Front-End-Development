let eventobj = {
  title: "",
  date: "",
  category: "",
  description: ""
};

const card = document.querySelector(".event_tile");

function submitEvent(event) {
  event.preventDefault();

    eventobj.title = document.getElementById("event_title").value;
    eventobj.date = document.getElementById("event_date").value;
    eventobj.category = document.getElementById("category").value;
    eventobj.description = document.getElementById("description").value;


  console.log(eventobj);

  const eachcard = document.createElement("div");
  eachcard.classList.add("eachcard");

  eachcard.innerHTML = `
    <p>Event Name: ${eventobj.title}</p>
    <p>Event Date: ${eventobj.date}</p>
    <p>Category: ${eventobj.category}</p>
    <p>Description: ${eventobj.description}</p>
    <p class ="cross_btn">&#10006 </p>
  `;
  eachcard.querySelector(".cross_btn").addEventListener("click", ()=>{
    eachcard.remove()
  })
  card.append(eachcard);
}
