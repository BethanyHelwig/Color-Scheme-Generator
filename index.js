const schemeType = document.getElementById('scheme-type')
const submitBtn = document.getElementById('submit-btn')
const colorPicker = document.getElementById('color-picker')
const hexText = document.querySelectorAll("div.hex-text")

console.log(hexText)

let schemeArray = []

submitBtn.addEventListener('click', function(e){
    const hex = colorPicker.value.substring(1) 
    const scheme = schemeType.value

    fetchColorScheme(hex, scheme)
})

hexText.forEach((hex) => {
    hex.addEventListener('click', function(e){
        console.log(e.target.textContent)
        navigator.clipboard.writeText(hex.textContent);
        document.getElementById('toast').style.display = "block";
        document.getElementById('toast').innerText = "Copied: " + hex.textContent
        setTimeout(function(){
            document.getElementById('toast').style.display = "none";
        }, 1500)
    })
})

function fetchColorScheme(hex, scheme){
    const url = `https://www.thecolorapi.com/scheme?hex=${hex}&mode=${scheme}&count=5`

    console.log(url)
    fetch(url)
        .then(response => response.json())
        .then(data => {
            schemeArray = data.colors.map((object) => object.hex.value)
            console.log(schemeArray)
            renderColorScheme()
        })

}

function renderColorScheme() {
    let htmlString = ''
    for (let i = 0; i < schemeArray.length; i++){

        document.getElementById(`${i}`).style.backgroundColor = schemeArray[i]
        document.getElementById(`${i}text`).textContent = schemeArray[i]

        // htmlString += `
        //     <div id="${i}"></div>
        //     <div>${schemeArray[i]}</div>
        // `
    }

    // document.getElementById('colors').innerHTML = htmlString
}