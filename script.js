// 💰 Plan Price Mapping
const planPrices = {
    "Basic": 199,
    "Standard": 499,
    "Premium": 799,
    "Mobile": 149,
    "Family": 999
};




// 🎯 Auto-fill price when plan selected
document.addEventListener("DOMContentLoaded", () => {

    const planSelect = document.getElementById("planname");
    const priceInput = document.getElementById("monthlyprice");

    if (planSelect) {

        planSelect.addEventListener("change", () => {

            const selectedPlan = planSelect.value;

            if (planPrices[selectedPlan]) {
                priceInput.value = planPrices[selectedPlan];
            } else {
                priceInput.value = "";
            }

        });

    }

});




// ➕ Add Subscription Plan
async function addPlan()
{

    try
    {

        const planname =
        document.getElementById("planname").value;

        const monthlyprice =
        document.getElementById("monthlyprice").value;

        const videoquality =
        document.getElementById("videoquality").value;

        const screens =
        document.getElementById("screens").value;

        const status =
        document.getElementById("status").value;


        if(
            !planname ||
            !monthlyprice ||
            !videoquality ||
            !screens ||
            !status
        )
        {
            alert("Fill all fields");
            return;
        }


        const res =
        await fetch('/addPlan',{

            method:'POST',

            headers:{
                'Content-Type':'application/json'
            },

            body:JSON.stringify({

                planname,
                monthlyprice,
                videoquality,
                screens,
                status

            })

        });


        const msg =
        await res.text();

        alert(msg);

        loadPlans();

        // reset fields
        document.getElementById("planname").value = "";
        document.getElementById("monthlyprice").value = "";
        document.getElementById("videoquality").value = "";
        document.getElementById("screens").value = "";
        document.getElementById("status").value = "";

    }
    catch(err)
    {

        console.log(err);
        alert("Error");

    }

}




// 📄 Load Subscription Plans
async function loadPlans()
{

    try
    {

        const res =
        await fetch('/plans');

        const data =
        await res.json();

        const list =
        document.getElementById("list");

        if(!list)
        {
            return;
        }

        list.innerHTML = "";


        data.forEach(plan => {

            list.innerHTML += `

            <tr>

            <td>${plan.id}</td>
            <td>${plan.planname}</td>
            <td>${plan.monthlyprice}</td>
            <td>${plan.videoquality}</td>
            <td>${plan.screens}</td>
            <td>${plan.status}</td>

            <td>

            <button onclick="openUpdate(
            '${plan.id}',
            '${plan.planname}',
            '${plan.monthlyprice}',
            '${plan.videoquality}',
            '${plan.screens}',
            '${plan.status}'
            )">
            Edit
            </button>

            <button onclick="deleteDirect('${plan.id}')">
            Delete
            </button>

            </td>

            </tr>

            `;

        });

    }
    catch(err)
    {
        console.log(err);
    }

}




// ✏️ Open Update Page
function openUpdate(
    id,
    planname,
    monthlyprice,
    videoquality,
    screens,
    status
)
{

    localStorage.setItem("id",id);
    localStorage.setItem("planname",planname);
    localStorage.setItem("monthlyprice",monthlyprice);
    localStorage.setItem("videoquality",videoquality);
    localStorage.setItem("screens",screens);
    localStorage.setItem("status",status);

    window.location.href = "update.html";

}




// ✏️ Load Data Into Update Page
window.onload = function()
{

    if(document.getElementById("editId"))
    {

        document.getElementById("editId").value =
        localStorage.getItem("id");

        document.getElementById("editPlanname").value =
        localStorage.getItem("planname");

        document.getElementById("editMonthlyprice").value =
        localStorage.getItem("monthlyprice");

        document.getElementById("editVideoquality").value =
        localStorage.getItem("videoquality");

        document.getElementById("editScreens").value =
        localStorage.getItem("screens");

        document.getElementById("editStatus").value =
        localStorage.getItem("status");

    }

    loadPlans();

};




// ✏️ Update Plan
async function updatePlan()
{

    try
    {

        const id =
        document.getElementById("editId").value;

        const planname =
        document.getElementById("editPlanname").value;

        const monthlyprice =
        document.getElementById("editMonthlyprice").value;

        const videoquality =
        document.getElementById("editVideoquality").value;

        const screens =
        document.getElementById("editScreens").value;

        const status =
        document.getElementById("editStatus").value;


        const res =
        await fetch(`/update/${id}`,{

            method:'PUT',

            headers:{
                'Content-Type':'application/json'
            },

            body:JSON.stringify({

                planname,
                monthlyprice,
                videoquality,
                screens,
                status

            })

        });


        const msg = await res.text();

        alert(msg);

        window.location.href = "plans.html";

    }
    catch(err)
    {
        console.log(err);
        alert("Error");
    }

}




// ❌ Delete In Plans Page
async function deleteDirect(id)
{

    try
    {

        await fetch(`/delete/${id}`,{
            method:'DELETE'
        });

        alert("Subscription Deleted ✅");

        loadPlans();

    }
    catch(err)
    {
        console.log(err);
        alert("Error");
    }

}




// ❌ Delete In Update Page
async function deletePlan()
{

    try
    {

        const id =
        document.getElementById("editId").value;

        await fetch(`/delete/${id}`,{
            method:'DELETE'
        });

        alert("Subscription Deleted ✅");

        window.location.href = "plans.html";

    }
    catch(err)
    {
        console.log(err);
        alert("Error");
    }

}