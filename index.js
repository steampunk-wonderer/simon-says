let boxes = document.querySelectorAll(".box")
let titleContainer = document.querySelector(".title-container")
let start = titleContainer.querySelector(".start>span")


const Color = Object.freeze({
    RED: "red",
    GREEN: "green",
    BLUE: "blue",
    YELLOW: "yellow"
});

const Colors = Object.values(Color)

let globalColors 
let colorsClicked = []
let level = 1
let canClickButtons = false 
// ---------------------------------------- //
// FUNCTIONS
function arraysEqual(arr1, arr2) {
    return (
        arr1.length === arr2.length &&
        arr1.every((element, index) => element === arr2[index])
    );
}

function getElement(color) { 
    return document.querySelector(`.box.${color}`)
    
}
function addFlashAnimation(el) { 
    el.classList.add("flash");

    setTimeout(() => {
        el.classList.remove("flash");
    }, 100);
}

function pickRandomElement(arr) { 
    const randIndex = Math.floor(Math.random() * arr.length)
    return arr[randIndex]
}

function gatherRandomElements(arr,num) { 
    gathered = []
    for (let i=0;i<num;i++) { 
        gathered.push(pickRandomElement(arr))
    }
    return gathered
}

function randomAnimationSequence(colorsArr,num) {
    randColors = gatherRandomElements(colorsArr,num)
    console.log("randColors:",randColors)
    globalColors = randColors
    randColors.forEach((color,index)=>{ 
        let element = getElement(color)
        setTimeout(() => {
            addFlashAnimation(element)
        }, index*400);
    })

}

function resetGame() { 
    console.log("reset game functions runs ")
    level = 1 
    let h1 = titleContainer.querySelector("h1")
    console.log("h1:",h1)
    h1.classList.add("start")
    h1.querySelector("span").textContent = `Start`
    globalColors = []
    colorsClicked = []

}
// ---------------------------------------- //
// EVENT LISTENERS 
boxes.forEach((box,index)=> { 
    box.addEventListener("click",function(e) { 
        console.log("can click buttons : ",canClickButtons)
        if (!canClickButtons) { 
            return ;
        }
        console.log("clicked ",e.currentTarget)
        let element = e.currentTarget
        color = element.dataset.color
        console.log("color:",color)
        colorsClicked.push(color)
        if (colorsClicked.length == level) { 
            //check if we have the correct solution 
            if (arraysEqual(colorsClicked,globalColors)) { 
                canClickButtons = false 
                level += 1
                globalColors = []
                colorsClicked = []
                document.querySelector(".title > span").textContent = `level ${level}`
                setTimeout(() => {
                    randomAnimationSequence(Colors,level)
                    canClickButtons = true 
                }, 400);
            }
            else { 
                resetGame()
                
                alert("game over ")
            }
        }

    })
})

start.addEventListener("click",function(e) { 
    canClickButtons = false 
    let span = e.currentTarget
    let h1 = span.closest("h1")
    h1.classList.remove("start")
    h1.querySelector("span").textContent = `level ${level}`
    console.log("h1:",h1)
    
    setTimeout(() => {
        randomAnimationSequence(Colors,level)
        canClickButtons = true 
    }, 400);
    
})
// ---------------------------------------- //

setTimeout(() => {
    
}, 1000);
