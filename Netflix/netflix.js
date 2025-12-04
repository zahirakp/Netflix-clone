let english=[
    "Unlimited movies, TV shows and mor",
    "Starts at ₹149. Cancel at any time.",
    "Ready to watch? Enter your email to create or restart your membership.",
    "Enjoy on your TV",
    "Download your shows to watch offline"]
let hindi=[
    "अनलिमिटेड फ़िल्में, टीवी शो, और बहुत कुछ",
    "₹149 से शुरू होता है. कभी भी कैंसल करें.",
    "देखने के लिए तैयार हैं? अपनी मेंबरशिप बनाने या रीस्टार्ट करने के लिए अपना ईमेल एड्रेस डालें.",
    "अपने टीवी पर आनंद लें",
    "ऑफ़लाइन देखने के लिए अपने शो डाउनलोड करें"
]
let dropdown=document.querySelector("#a1")
let p=document.querySelectorAll(".switch")
dropdown.addEventListener("change", ()=>{
    if(dropdown.value == "eng"){
        p.forEach((value, index)=> {
            value.textContent=english[index]
        })
    }
    else{
        p.forEach((value,index)=>{
            value.textContent=hindi[index]
        })
    }
})
   
   