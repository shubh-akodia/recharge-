   let selectedSim = "";
   function SIM() {
    var simSelect = document.getElementById("sim_optr");
    selectedSim = simSelect.value;

    
        
        checkFields(); 
    }

    function checkFields() {
    var name = document.getElementById("custname").value;
    var mobile = document.getElementById("mob1").value;
    var mobileError = document.getElementById("mobile_error");
    var planDropdown = document.getElementById("select");
    var simDropdown = document.getElementById("sim_optr");
    

    if (mobile.length > 0 && !/^\d{10}$/.test(mobile)) {
        mobileError.innerText = "❌ Mobile number must be 10 digits";
        mobileError.style.color = "red";
        // planDropdown.disabled = true;  
         simDropdown.disabled = true;
    } else {
        mobileError.innerText = " ";
        mobileError.style.color = "green";
    }
    if (name !== "" && /^\d{10}$/.test(mobile)) {
        simDropdown.disabled = false;
    } else {
        simDropdown.disabled = true;
    }
  




function SIM() {
    const simSelect = document.getElementById("sim_optr");
    selectedSim = simSelect.value;

    const planDropdown = document.getElementById("select");
    
    if (selectedSim !== "") {
        planDropdown.disabled = false;
    } else {
        planDropdown.disabled = true;
    }
}


    
      if (name !== "" && mobile.length === 10 && selectedSim !== "" && selectedSim !== "select SIM") {
        planDropdown.disabled = false;
    } else {
        planDropdown.disabled = true;
    }
    function showPlanDetails() {
    var sel = document.getElementById("select").value;
    var detailsDiv = document.getElementById("planDetails");
    
    if (sel == "299") {
        detailsDiv.innerHTML = "1.5 GB/day | Unlimited Local + STD calls | 100 SMS/day | Free OTT subscription (SonyLIV, Disney+ Hotstar, AltBalaji)";
    } else if (sel == "399") {
        detailsDiv.innerHTML = "2 GB/day | Unlimited Local + STD calls | 100 SMS/day | Free OTT subscription (SonyLIV, Disney+ Hotstar, AltBalaji)";
    } else if (sel == "799") {
        detailsDiv.innerHTML = "3 GB/day | Unlimited Local + STD calls | 100 SMS/day | Free OTT subscription (SonyLIV, Disney+ Hotstar, AltBalaji)";
    } else {
        detailsDiv.innerHTML = "";
    }

    
   calculateGST(sel);
}
    }
    
  
function calculateGST(planPrice) {
    var gst = 18; // %
    if (planPrice === "") return;

    var finalPrice = planPrice * (1 + gst / 100);
    document.getElementById("tagst").value = finalPrice.toFixed(2);

    // Enable recharge button
    document.getElementById("btn").disabled = false;
}


function showSummary(modeText) {
    var mob_sum = document.getElementById("mob1").value;
    var cus_name_sum = document.getElementById("custname").value;
    var b = document.getElementById("tagst").value;
    var sel = document.getElementById("select").value;

 

// function SIM() {
//     const simSelect = document.getElementById("sim");
//     selectedSim = simSelect.value; 


//     checkFields();
// }





    // Common details
    document.getElementById("mbl_summary").innerText = "Mobile Number = " + mob_sum;
    document.getElementById("sum_total_payment").innerText = "Total Payment = " + b;
    document.getElementById("sim_optr").innerText = "Sim Name "+selectedSim;
    document.getElementById("coustmer_name_summary").innerText = "Customer Name = " + cus_name_sum;

    // Plan details
    var today = new Date();
    var rechargeDate = today.toLocaleDateString();
    var expiry = new Date();
    expiry.setDate(expiry.getDate() + 25);
    var expiryDate = expiry.toLocaleDateString();
    var time = new Date();
    var time1 = time.toLocaleTimeString();

    document.getElementById('one_sum').innerText = "Plan Price = " + sel;
    document.getElementById('two_sum').innerText = "Your Date of Recharge = " + rechargeDate;
    document.getElementById('three_sum').innerText = "Your Plan Expiry Date = " + expiryDate;
    document.getElementById('four_sum').innerText = "Total Days in Plan = 25";
    document.getElementById('five_sum').innerText = "Recharge Time = " + time1;
    document.getElementById("mode_sum").innerText = "Payment Mode = " + modeText;
}

// gst section start
function sel() {

    var price = 299;
    var gst = 18;
    var final_price = price * (1 + gst / 100);
    a = document.getElementById("select").value
    if (a == "299") {
        document.getElementById("tagst").value = final_price;
    
    }

    var price1 = 399
    gst1 = 18;
    var final_price = price1 * (1 + gst1 / 100);
    a = document.getElementById("select").value
    if (a == "399") {
        document.getElementById("tagst").value = final_price;
    }

    var price2 = 799
    gst2 = 18;
    var final_price = price2 * (1 + gst2 / 100);
    a = document.getElementById("select").value
    if (a == "799") {
        document.getElementById("tagst").value = final_price;
    }
    document.getElementById("btn").disabled = false;

    // gst section end  
    // div first section
}
function paym() {

    document.getElementById("div1").style.display = "block";
    var a = document.getElementById("mob1").value;
    document.getElementById("mob").innerText = "Mobile number =" + a;
    var b = document.getElementById("tagst").value
    document.getElementById("tpayment").innerText = "Total payment =" + b;
    document.getElementById("sim").innerText = "Sim name ="+selectedSim;
}
// div1 end section
function sel2() {

    var c = document.getElementById("selct1").value
    if (c == "cash") {
        document.getElementById("btn2").style.display = "block";
    }
    else if (c == "upi") {
        document.getElementById("upidiv").style.display = "block";
    }
    else if (c == "credit_card") {
        document.getElementById("creditdiv").style.display = "block";
    }
    else if (c == "debit_card") {
        document.getElementById("debit_div").style.display = "block";
    }
    else if (c == "netbanking") {

        document.getElementById("sel_bank").style.display = "block";
    }


}
// div2 section start

function paym2() {
    document.getElementById("div2").style.display = "block";
    var d = document.getElementById("custname").value;
    document.getElementById("custname2").value = d;
    var e = document.getElementById("tagst").value;
    document.getElementById("totalpayment2").value = e;
}
// div2 section end


   

function rechargebtn() {
    var sel = document.getElementById("select").value
    if (sel == 299) {
        var today = new Date()
        // console.log(today)
        // var rechargeDate = today.toLocaleDateString("en-us")
        var rechargeDate = today.toLocaleDateString();
        var expiry = new Date()
        var expiry1 = expiry.setDate(expiry.getDate() + 25);
        var expiryDate = expiry.toLocaleDateString()
        var time = new Date()
        var time1 = time.toLocaleTimeString()

        document.getElementById('one').innerText = "Plan Price = 299"
        document.getElementById('two').innerText = "your Date of Recharge = " + rechargeDate;
        document.getElementById('three').innerText = "your plan Expiry Date = " + expiryDate;
        document.getElementById('plan_price').innerText = "total days in plan = 25";
        document.getElementById('time').innerText = "Recharge Time = " + time1;
        document.getElementById("mode").innerText = " payment mode=cash"
    }

    else if (sel == 399) {
        var today = new Date()
        // console.log(today)
        // var rechargeDate = today.toLocaleDateString("en-us")
        var rechargeDate = today.toLocaleDateString();
        var expiry = new Date()
        var expiry1 = expiry.setDate(expiry.getDate() + 25);
        var expiryDate = expiry.toLocaleDateString()
        var time = new Date()
        var time1 = time.toLocaleTimeString()

        document.getElementById('one').innerText = "Plan Price = 399"
        document.getElementById('two').innerText = "your Date of Recharge = " + rechargeDate;
        document.getElementById('three').innerText = "your plan Expiry Date = " + expiryDate;
        document.getElementById('plan_price').innerText = "total days in plan = 25";
        document.getElementById('time').innerText = "Recharge Time = " + time1;
        document.getElementById("mode").innerText = " payment mode=cash"
        
    }
    else if (sel == 799) {
        var today = new Date()
        // console.log(today)
        // var rechargeDate = today.toLocaleDateString("en-us")
        var rechargeDate = today.toLocaleDateString();
        var expiry = new Date()
        var expiry1 = expiry.setDate(expiry.getDate() + 25);
        var expiryDate = expiry.toLocaleDateString()
        var time = new Date()
        var time1 = time.toLocaleTimeString()

        document.getElementById('one').innerText = "Plan Price = 799"
        document.getElementById('two').innerText = "your Date of Recharge = " + rechargeDate;
        document.getElementById('three').innerText = "your plan Expiry Date = " + expiryDate;
        document.getElementById('plan_price').innerText = "total days in plan = 25";
        document.getElementById('time').innerText = "Recharge Time = " + time1;
        document.getElementById("mode").innerText = " payment mode=cash"

    }
    Swal.fire({
  title: 'Recharge Successful!',
  text: '🎉 Your recharge was completed successfully.',
  icon: 'success',
  confirmButtonText: 'OK'
});

    showSummary("cash");

}
// upi section start
function validateUpi() {
    var upi = document.getElementById("upiid").value.trim();
    var upiBtn = document.getElementById("upibtn");
    var errorSpan = document.getElementById("upi_error");

    var upiPattern = /^[0-9]{10}(@ybl|@upi|@paytm)$/;

    if (upiPattern.test(upi)) {
        errorSpan.innerText = "✅ Valid UPI ID";
        errorSpan.style.color = "green";
        upiBtn.disabled = false;   // button enable
    } else {
        errorSpan.innerText = "❌ Invalid UPI ID (format: 10digit@ybl)";
        errorSpan.style.color = "red";
        upiBtn.disabled = true;    // button disable
    }
}

function upipay() {
    var upi = document.getElementById("upiid").value;
    document.getElementById("spanupi").innerText = "UPI ID = " + upi;

    document.getElementById("upi_recharge_sucess").innerText = "Recharge Successfully!";
    document.getElementById("upi_recharge_sucess").style.color = "green";

    document.getElementById("all_summary").style.display = "block";
    Swal.fire({
  title: 'Recharge Successful!',
  text: '🎉 Your recharge was completed successfully.',
  icon: 'success',
  confirmButtonText: 'OK'
});


    showSummary("UPI");
}

// var mob_sum = document.getElementById("mob1").value;
// var cus_name_sum = document.getElementById("custname").value;
// document.getElementById("mbl_summary").innerText = "mobile_number =" + mob_sum;
// var b = document.getElementById("tagst").value
// document.getElementById("sum_total_payment").innerText = "Total_Payment =" + b;
// document.getElementById("sim_summary").innerText = "Sim_Name = jio";
// document.getElementById("coustmer_name_summary").innerText = "Coustmer_Name = " + cus_name_sum;


// var sel = document.getElementById("selct").value
// if (sel == 299) {
//     var today = new Date()
//     // console.log(today)
//     // var rechargeDate = today.toLocaleDateString("en-us")
//     var rechargeDate = today.toLocaleDateString();
//     var expiry = new Date()
//     var expiry1 = expiry.setDate(expiry.getDate() + 25);
//     var expiryDate = expiry.toLocaleDateString()
//     var time = new Date()
//     var time1 = time.toLocaleTimeString()

//     document.getElementById('one_sum').innerText = "Plan Price = 299"
//     document.getElementById('two_sum').innerText = "your Date of Recharge = " + rechargeDate;
//     document.getElementById('three_sum').innerText = "your plan Expiry Date = " + expiryDate;
//     document.getElementById('four_sum').innerText = "total days in plan = 25";
//     document.getElementById('five_sum').innerText = "Recharge Time = " + time1;
//     document.getElementById("mode_sum").innerText = " payment mode= netbanking"
// }

// else if (sel == 399) {
//     var today = new Date()
//     // console.log(today)
//     // var rechargeDate = today.toLocaleDateString("en-us")
//     var rechargeDate = today.toLocaleDateString();
//     var expiry = new Date()
//     var expiry1 = expiry.setDate(expiry.getDate() + 25);
//     var expiryDate = expiry.toLocaleDateString()
//     var time = new Date()
//     var time1 = time.toLocaleTimeString()

//     document.getElementById('one_sum').innerText = "Plan Price = 399"
//     document.getElementById('two_sum').innerText = "your Date of Recharge = " + rechargeDate;
//     document.getElementById('three_sum').innerText = "your plan Expiry Date = " + expiryDate;
//     document.getElementById('four_sum').innerText = "total days in plan = 25";
//     document.getElementById('five_sum').innerText = "Recharge Time = " + time1;
//     document.getElementById("mode_sum").innerText = " payment mode= netbanking"
// }

// else if (sel == 799) {
//     var today = new Date()
//     // console.log(today)
//     // var rechargeDate = today.toLocaleDateString("en-us")
//     var rechargeDate = today.toLocaleDateString();
//     var expiry = new Date()
//     var expiry1 = expiry.setDate(expiry.getDate() + 25);
//     var expiryDate = expiry.toLocaleDateString()
//     var time = new Date()
//     var time1 = time.toLocaleTimeString()

//     document.getElementById('one_sum').innerText = "Plan Price = 799"
//     document.getElementById('two_sum').innerText = "your Date of Recharge = " + rechargeDate;
//     document.getElementById('three_sum').innerText = "your plan Expiry Date = " + expiryDate;
//     document.getElementById('four_sum').innerText = "total days in plan = 25";
//     document.getElementById('five_sum').innerText = "Recharge Time = " + time1;
//     document.getElementById("mode_sum").innerText = " payment mode=netbanking"
// }
// showSummary("upi");



//    upi section end
function validateBank() {
    var bank = document.getElementById("netbanking_sel").value;
    var btn = document.getElementById("netbankbtn");

    if (bank !== "") {
        btn.disabled = false;
    } else {
        btn.disabled = true;
    }
}

// function validateCredit() {
//     var card = document.getElementById("card_num").value;
//     var btn = document.getElementById("card_btn");
//     btn.disabled = card.length !== 16; 
// }


function checkCardCVV() {
    const card = document.getElementById("card_num").value.trim();
    const cvv = document.getElementById("cvv").value.trim();
    const btn = document.getElementById("card_btn");

    // Enable button only if card is 16 digits AND CVV is 3 digits
    btn.disabled = !(card.length === 16 && cvv.length === 3);
}

// Payment function
function credit_card() {
    Swal.fire({
        title: 'Recharge Successful!',
        text: '🎉 Your recharge was completed successfully.',
        icon: 'success',
        confirmButtonText: 'OK'
    });
}


// function validateDebit() {
//     var card = document.getElementById("d_card").value;
//     var btn = document.getElementById("d_btn");
//     btn.disabled = card.length !== 16; 
// }
function dcheckCardCVV() {
    const card = document.getElementById("d_card").value.trim();
    const cvv = document.getElementById("cvvd").value.trim();
    const btn = document.getElementById("d_btn");

    // Enable button only if card is 16 digits AND CVV is 3 digits
    btn.disabled = !(card.length === 16 && cvv.length === 3);
}

// Payment function
function debit_card() {
    Swal.fire({
        title: 'Recharge Successful!',
        text: '🎉 Your recharge was completed successfully.',
        icon: 'success',
        confirmButtonText: 'OK'
    });
}



// credit card section start
function credit_card() {
    var card = document.getElementById("card_num").value;
    var errorSpan = document.getElementById("span_length_error");

    if (card === "") {
        errorSpan.innerText = "Please enter the value";
        errorSpan.style.color = "red";
        return;
    }
    if (card.length !== 16) {
        errorSpan.innerText = "Please enter a 16-digit number";
        errorSpan.style.color = "red";

    }

    errorSpan.innerText = "✅ Valid card number";
    errorSpan.style.color = "green";

    document.getElementById("credit_card_num").innerText = "Credit Card Number = " + card;
    document.getElementById("all_summary").style.display = "block";
    Swal.fire({
  title: 'Recharge Successful!',
  text: '🎉 Your recharge was completed successfully.',
  icon: 'success',
  confirmButtonText: 'OK'
});

    showSummary("Credit Card");
}


//   credit card section end


// debit card section start
// Validation on input
function validateDebit() {
    var card = document.getElementById("d_card").value;
    var btn = document.getElementById("d_btn"); // payment button
    var errorSpan = document.getElementById("span_dlength_error");

    if (card.length === 16) {
        errorSpan.innerText = "Valid card number";
        errorSpan.style.color = "green";
        btn.disabled = false; // enable button
    } else if (card.length > 0) {
        errorSpan.innerText = "Please enter a 16-digit number";
        errorSpan.style.color = "red";
        btn.disabled = true; // disable button
    } else {
        errorSpan.innerText = "Please enter the value";
        errorSpan.style.color = "red";
        btn.disabled = true; // disable button
    }
}

// Payment button click function
function debit_card() {
    var card = document.getElementById("d_card").value.trim();

    // Extra safety check
    if (card.length !== 16) {
        alert("Enter a valid 16-digit card number!");
        return;
    }

    document.getElementById("debit_card_num").innerText = "Debit Card Number = " + card;
    document.getElementById("all_summary").style.display = "block";
    Swal.fire({
  title: 'Recharge Successful!',
  text: '🎉 Your recharge was completed successfully.',
  icon: 'success',
  confirmButtonText: 'OK'
});

    showSummary("Debit Card");
}


// debit card section end
// net banking section star
function netbanking_pay() {
    var select = document.getElementById("netbanking_sel").value;
    //  var sel = document.getElementById("selct").value

    document.getElementById("sbi").innerText = "";
    document.getElementById("hdfc").innerText = "";
    document.getElementById("axic").innerText = "";
    document.getElementById("icici").innerText = "";
    if (select == "") {
        document.getElementById("not_selected_bank").innerText = "plzz select bank";
        document.getElementById("not_selected_bank").style.color = "red";
    }
    else if (select == "SBI") {
        document.getElementById("all_summary").style.display = "block";
        document.getElementById("not_selected_bank").innerText = "";
        document.getElementById("plz_select_plan").innerText = "your bank is selected ";
        document.getElementById("plz_select_plan").style.color = "green";
        document.getElementById("sbi").innerText = "Bank_Name = SBI";
        document.getElementById("sbi").style.color = "green";
    }
    else if (select == "HDFC") {
        document.getElementById("all_summary").style.display = "block";
        document.getElementById("not_selected_bank").innerText = "";
        document.getElementById("plz_select_plan").innerText = "your bank is selected ";
        document.getElementById("plz_select_plan").style.color = "green";
        document.getElementById("hdfc").innerText = "Bank_Name = HDFC";
        document.getElementById("hdfc").style.color = "green";
    }
    else if (select == "ICICI") {
        document.getElementById("all_summary").style.display = "block";
        document.getElementById("not_selected_bank").innerText = "";
        document.getElementById("plz_select_plan").innerText = "your bank is selected ";
        document.getElementById("plz_select_plan").style.color = "green";
        document.getElementById("icici").innerText = "Bank_Name = ICICI";
        document.getElementById("icici").style.color = "green";
    }

    else if (select == "AXIS") {
        document.getElementById("all_summary").style.display = "block";
        document.getElementById("not_selected_bank").innerText = "";
        document.getElementById("plz_select_plan").innerText = "your bank is selected ";
        document.getElementById("plz_select_plan").style.color = "green";
        document.getElementById("axic").innerText = "Bank_Name = AXIS";
        document.getElementById("axic").style.color = "green";
    }
 Swal.fire({
  title: 'Recharge Successful!',
  text: '🎉 Your recharge was completed successfully.',
  icon: 'success',
  confirmButtonText: 'OK'
});
    showSummary("Netbanking");

    function validateBank() {
        var bank = document.getElementById("netbanking_sel").value;
        var btn = document.getElementById("netbankbtn");
        var error = document.getElementById("bank_error");

        if (bank !== "") {
            error.innerText = "✅ Bank Selected";
            error.style.color = "green";
            btn.disabled = false;
        } else {
            error.innerText = "❌ Please select a bank";
            error.style.color = "red";
            btn.disabled = true;
        }
    }



}



