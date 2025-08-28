let annualIncome = document.getElementById("annualIncome");
    let loan = document.getElementById("loan");
    let creditHistory = document.getElementById("creditHistory");
    let accountType = document.getElementById("accountType");
    let lastLoan = document.getElementById("lastLoan");
    let lastDeposit = document.getElementById("lastDeposit");
    let repayPeriod = document.getElementById("repayPeriod");

    let hide2 = document.getElementById("hide2");
    let hide3 = document.getElementById("hide3");
    let hide4 = document.getElementById("hide4");
    let hide5 = document.getElementById("hide5");
    let hide6 = document.getElementById("hide6");
    let hide7 = document.getElementById("hide7");

    let btn = document.getElementById("btn");
    let resultBox = document.getElementById("result");

    btn.addEventListener("click", check);

    function check() {
      let score = 0;

      if (Number(loan.value) <= 0.45 * Number(annualIncome.value)) {
        hide2.innerHTML = "10 points";
        score += 10;
      } else {
        hide2.innerHTML = "-10 points";
        score -= 10;
      }


      if (creditHistory.value === "yes") {
        hide3.innerHTML = "10 points";
        score += 10;
      } else {
        hide3.innerHTML = "0 points";
        score += 0;
      }


      if (accountType.value === "current") {
        hide4.innerHTML = "10 points";
        score += 10;
      } else if (accountType.value === "savings") {
        hide4.innerHTML = "5 points";
        score += 5;
      }

      
      let today = new Date();
      let lastLoanDate = new Date(lastLoan.value);
      let monthsSinceLoan = (today.getFullYear() - lastLoanDate.getFullYear()) * 12 +
        (today.getMonth() - lastLoanDate.getMonth());
      if (monthsSinceLoan > 6) {
        hide5.innerHTML = "10 points";                                  //Last loan taken more than 6 months ago
        score += 10;
      } else {
        hide5.innerHTML = "0 points";
        score += 0;
      }

    
      let lastDepositDate = new Date(lastDeposit.value);
      if (today.getFullYear() === lastDepositDate.getFullYear() &&
        today.getMonth() === lastDepositDate.getMonth()) {
        hide6.innerHTML = "5 points";                               //Last deposit made in the current month
        score += 5;
      } else {
        hide6.innerHTML = "0 points";
        score += 0;
      }


      let repayday = new Date();
      let repayPeriodDate = new Date(repayPeriod.value);
      let repayLoan = (repayday.getFullYear() - repayPeriodDate.getFullYear()) * 12 +
        (repayday.getMonth() - repayPeriodDate.getMonth());
      if (repayLoan < 6) {
        hide7.innerHTML = "5 points";                                  
        score += 5;
      } else {
        hide7.innerHTML = "0 points";
        score += 0;
      }



      if (score >= 30) {
        resultBox.innerHTML = `Loan Status: Loan Approved!, Total Score: ${score}`;
      } else {
        resultBox.innerHTML = `Loan Status: Loan Denied, Total Score: ${score}`;
      }

      console.log("Final Score:", score);
    }

    // if (Number(repayPeriod.value) < 6) {
      //   hide7.innerHTML = "5 points";
      //   score += 5;
      // } else {
      //   hide7.innerHTML = "0 points";
      //   score += 0;
      // }