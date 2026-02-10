let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

/* LOGIN SYSTEM */
function login(){
    let user=document.getElementById("username").value;
    let pass=document.getElementById("password").value;

    if(user==="admin" && pass==="1234"){
        document.getElementById("loginSection").style.display="none";
        document.getElementById("app").style.display="block";
    } else {
        document.getElementById("loginError").innerText="Invalid credentials";
    }
}

/* ADD EXPENSE */
function addExpense(){
    let name=getVal("name");
    let amount=getVal("amount");
    let category=getVal("category");
    let period=getVal("period");

    if(!name || !amount) return alert("Fill fields");

    expenses.push({name,amount:+amount,category,period});
    localStorage.setItem("expenses",JSON.stringify(expenses));
    updateUI();
}

/* HELPERS */
function getVal(id){return document.getElementById(id).value}

/* UI UPDATE */
function updateUI(){
    renderCards();
    calculateTotal();
    showInsight();
    drawChart();
}

/* CARDS */
function renderCards(){
    let container=document.getElementById("expenseCards");
    container.innerHTML="";

    expenses.forEach((e,i)=>{
        container.innerHTML+=`
        <div class="card">
            <h3>${e.name}</h3>
            <p>Rs ${e.amount}</p>
            <span class="category ${e.category}">${e.category}</span>
            <br><br>
            <button onclick="deleteExpense(${i})">Delete</button>
        </div>`;
    });
}

/* DELETE */
function deleteExpense(i){
    expenses.splice(i,1);
    localStorage.setItem("expenses",JSON.stringify(expenses));
    updateUI();
}

/* TOTAL */
function calculateTotal(){
    let total=expenses.reduce((sum,e)=>sum+e.amount,0);
    document.getElementById("total").innerText=total;
    updateBudgetBar(total);
}

/* BUDGET BAR */
function updateBudgetBar(total){
    let budget=getVal("budget");
    if(!budget) return;

    let percent=(total/budget)*100;
    document.getElementById("budgetFill").style.width=percent+"%";

    if(percent>100){
        document.getElementById("budgetWarning").innerText="Budget exceeded!";
    } else document.getElementById("budgetWarning").innerText="";
}

/* INSIGHT */
function showInsight(){
    let totals={};
    expenses.forEach(e=>totals[e.category]=(totals[e.category]||0)+e.amount);

    let maxCat="",max=0;
    for(let c in totals){
        if(totals[c]>max){max=totals[c];maxCat=c;}
    }

    document.getElementById("insightMsg").innerText=
    maxCat?"Highest spending: "+maxCat:"";
}

/* RESET */
function resetData(){
    expenses=[];
    localStorage.removeItem("expenses");
    updateUI();
}

/* EXPORT */
function exportCSV(){
    let csv="Name,Amount,Category\n";
    expenses.forEach(e=>csv+=`${e.name},${e.amount},${e.category}\n`);

    let blob=new Blob([csv]);
    let a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="expenses.csv";
    a.click();
}

/* CHART */
function drawChart(){
    let ctx=document.getElementById("chart").getContext("2d");
    ctx.clearRect(0,0,500,200);

    let totals={};
    expenses.forEach(e=>totals[e.category]=(totals[e.category]||0)+e.amount);

    let x=10;
    for(let c in totals){
        ctx.fillRect(x,200-totals[c],40,totals[c]);
        ctx.fillText(c,x,195);
        x+=60;
    }
}

updateUI();
