
// alert("JS loaded");
let empbtn = document.getElementById("empbtn")
let allemps = document.getElementById("allemp")
let empform = document.getElementById("empForm")

let tbody = document.getElementById("tbody")

function loademp() {

    let alldata = JSON.parse(localStorage.getItem("emps"))
    // console.log(alldata,"alldata")
    tbody.innerHTML = ""
    alldata.forEach((x) => {
        console.log(x)

        let Trow = document.createElement("tr")
        Trow.innerHTML = `
        <td>${x.id}</td>
        <td>${x.name}</td>
    <td>${x.email}</td>
    <td>${x.salary}</td>
    <td>
        
        <button onclick="editEmp(${x.id})" class="edit-btn">Edit</button>
        <button onclick="deleteEmp(${x.id})" class="delete-btn">Delete</button>
    </td>`
        tbody.append(Trow)
    })


}


function editEmp(id){
    // alert(id,"edit")
    let a = JSON.parse(localStorage.getItem("emps"));
    let editable= a.find((x)=>x.id===id);
    console.log(editable);
    document.getElementById("empname").value=editable.name
    document.getElementById("empemail").value=editable.email
    document.getElementById("empsalary").value=editable.salary
    document.getElementById("empbtn").style.display="none"
    document.getElementById("editbtn").style.display="block"
    document.getElementById("editbtn"),addEventListener("click",(e)=>{
        e.preventDefault()

        let updatedEmp = {
        id: id,
        name: document.getElementById("empname").value,
        email: document.getElementById("empemail").value,
        salary: document.getElementById("empsalary").value
    };
    fetch(`/api/edit_emp/${id}/`, {
        method: "PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify()
    }) .then(res => res.json())
        .then(res => {
            console.log(res);

            let allData = JSON.parse(localStorage.getItem("emps"))
            let i=allData.findIndex(x=>x.id==id)
            console.log(i)
        });
    
    })
    // fetch(`/api/edit_emp/${id}/`, {
    //     method: "PUT",
    //     headers:{
    //         "Content-Type":"application/json"
    //     },
    //     body:JSON.stringify()
    // })
    //     .then(res => res.json())
    //     .then(res => {
    //         console.log(res);

    //         let allData = JSON.parse(localStorage.getItem("emps")) || [];
    //         let updated_data = allData.filter(x => x.id != id);

    //         localStorage.setItem("emps", JSON.stringify(updated_data));
    //         loademp();
    //     });
}


function deleteEmp(id) {
    if (!confirm("Are you sure you want to delete?")) return;

    fetch(`/api/delete_emp/${id}/`, {
        method: "DELETE"
    })
        .then(res => res.json())
        .then(res => {
            console.log(res);

            let allData = JSON.parse(localStorage.getItem("emps")) || [];
            let updated_data = allData.filter(x => x.id != id);

            localStorage.setItem("emps", JSON.stringify(updated_data));
            loademp();
        });
}


let allempgetbtn = document.getElementById("allemp")

allempgetbtn.addEventListener("click", (e) => {
    e.preventDefault()
    // alert("get all employees")
    loademp()


})

empbtn.addEventListener("click", (e => {
    let allemps = JSON.parse(localStorage.getItem("emps")) || []
    //    if (!Array.isArray(allemps)) allemps = []
    e.preventDefault()

    let newEmp = {
        id: allemps.length + 1,
        name: document.getElementById("empname").value,
        email: document.getElementById("empemail").value,
        salary: document.getElementById("empsalary").value
    }
    fetch("/api/create_emp/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newEmp)
    }).then(res => res.json()).then(res => {
        console.log(res)

        allemps.push(newEmp)
        localStorage.setItem("emps", JSON.stringify(allemps))
        // EmpForm.reset()
        loademp()
        // alert("emp added to ls")
    })
    // console.log(newEmp)
}))
document.addEventListener("DOMContentLoaded", loademp)
